'use client';

import { useEffect, useMemo, useState } from 'react';
import { ImagePreview } from '@/components/image-preview';
import { MappingCheatsheet } from '@/components/mapping-cheatsheet';
import { NotationEditor } from '@/components/notation-editor';
import { OutputPanel } from '@/components/output-panel';
import { SampleLoader } from '@/components/sample-loader';
import { SectionCard } from '@/components/section-card';
import { UploadZone } from '@/components/upload-zone';
import { ValidationPanel } from '@/components/validation-panel';
import { convertNormalizedNotesToKeys } from '@/lib/parser/convert';
import { normalizeParsedText } from '@/lib/parser/normalize';
import { validateNormalizedText } from '@/lib/parser/validate';
import { copyTextToClipboard } from '@/lib/utils/clipboard';
import { downloadTextFile } from '@/lib/utils/download';

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [normalizedText, setNormalizedText] = useState('');
  const [ocrRawText, setOcrRawText] = useState('');
  const [parseWarnings, setParseWarnings] = useState<string[]>([]);
  const [parseError, setParseError] = useState<string>('');
  const [isParsing, setIsParsing] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const validation = useMemo(() => validateNormalizedText(normalizedText), [normalizedText]);
  const conversion = useMemo(() => convertNormalizedNotesToKeys(normalizedText), [normalizedText]);

  const parseImage = async () => {
    if (!file) {
      setParseError('Please select an image first.');
      return;
    }

    setIsParsing(true);
    setParseError('');
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('/api/parse-image', {
        method: 'POST',
        body: formData
      });
      const payload = await response.json();

      if (!response.ok) {
        setParseError(payload.error ?? 'Failed to parse image.');
        return;
      }

      setOcrRawText(payload.rawText ?? '');
      setNormalizedText(payload.normalizedText ?? '');
      setParseWarnings((payload.warnings ?? []).map((warning: { message: string }) => warning.message));
    } catch (error) {
      setParseError(error instanceof Error ? error.message : 'Unexpected parse error');
    } finally {
      setIsParsing(false);
    }
  };

  const resetAll = () => {
    setFile(null);
    setNormalizedText('');
    setOcrRawText('');
    setParseWarnings([]);
    setParseError('');
    setMessage('');
  };

  const handleNormalize = () => {
    const result = normalizeParsedText(normalizedText);
    setNormalizedText(result.normalizedText);
    if (result.warnings.length) {
      setParseWarnings((prev) => [...prev, ...result.warnings.map((warning) => warning.message)]);
    }
  };

  const copyParsed = async () => {
    const ok = await copyTextToClipboard(normalizedText);
    setMessage(ok ? 'Parsed notation copied.' : 'Clipboard copy failed.');
  };

  const copyOutput = async () => {
    const ok = await copyTextToClipboard(conversion.outputText);
    setMessage(ok ? 'Converted output copied.' : 'Clipboard copy failed.');
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 p-4 md:p-8">
      <header>
        <h1 className="text-2xl font-bold">Numbered Notation → Game Keyboard Converter</h1>
        <p className="mt-1 text-sm text-slate-300">
          OCR is first-pass only: upload an image, parse rough text, manually correct normalized notes, then copy playable keys.
        </p>
      </header>

      <SectionCard title="1) Upload and OCR" description="PNG/JPG/JPEG + drag and drop support">
        <div className="grid gap-4 lg:grid-cols-2">
          <UploadZone file={file} onFileChange={setFile} />
          <ImagePreview previewUrl={previewUrl} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={parseImage}
            disabled={isParsing}
            className="rounded-md bg-sky-500 px-3 py-2 text-sm font-medium text-slate-950 disabled:opacity-50"
          >
            {isParsing ? 'Parsing image...' : 'Parse image'}
          </button>
          <button type="button" onClick={resetAll} className="rounded-md border border-slate-600 px-3 py-2 text-sm">
            Reset all
          </button>
        </div>
        {parseError ? <p className="mt-2 text-sm text-rose-400">{parseError}</p> : null}
        {parseWarnings.length ? (
          <ul className="mt-2 list-disc pl-5 text-xs text-amber-200">
            {parseWarnings.map((warning, index) => (
              <li key={`${warning}-${index}`}>{warning}</li>
            ))}
          </ul>
        ) : null}
        {ocrRawText ? (
          <details className="mt-3 rounded-md border border-slate-700 p-2 text-xs text-slate-300">
            <summary>Raw OCR text</summary>
            <pre className="mt-2 whitespace-pre-wrap">{ocrRawText}</pre>
          </details>
        ) : null}
      </SectionCard>

      <SectionCard title="2) Parsed notation editor" description="Manual correction is first-class and expected.">
        <NotationEditor value={normalizedText} onChange={setNormalizedText} onNormalize={handleNormalize} />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={copyParsed} className="rounded-md border border-slate-600 px-3 py-1 text-sm">
            Copy parsed notation
          </button>
        </div>
      </SectionCard>

      <SectionCard title="3) Converted output">
        <OutputPanel
          output={conversion.outputText}
          showLineNumbers={showLineNumbers}
          onToggleLineNumbers={() => setShowLineNumbers((prev) => !prev)}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={copyOutput} className="rounded-md border border-slate-600 px-3 py-1 text-sm">
            Copy converted output
          </button>
          <button
            type="button"
            onClick={() => downloadTextFile('converted-notation.txt', conversion.outputText)}
            className="rounded-md border border-slate-600 px-3 py-1 text-sm"
          >
            Download TXT
          </button>
        </div>
        <div className="mt-3">
          <ValidationPanel errors={validation.errors} />
        </div>
      </SectionCard>

      <SectionCard title="4) Sample data and help" defaultOpen={false}>
        <SampleLoader onLoad={setNormalizedText} />
        <div className="mt-4 space-y-2 text-sm text-slate-300">
          <p>Normalized syntax examples: 1, 1#, 1^, 1#^, 1., 1#., and optional 1^^ for next high do.</p>
          <p>
            OCR limitation: octave dots above/below numbers may be missed. Always verify and edit ^ / . markers in the editor.
          </p>
        </div>
        <div className="mt-4">
          <h3 className="mb-2 text-sm font-medium">Mapping cheat sheet</h3>
          <MappingCheatsheet />
        </div>
      </SectionCard>

      {message ? <p className="text-sm text-emerald-400">{message}</p> : null}
    </main>
  );
}
