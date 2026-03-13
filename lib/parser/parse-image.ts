import { cleanupOcrText } from '@/lib/parser/cleanup';
import { normalizeParsedText } from '@/lib/parser/normalize';
import { validateNormalizedText } from '@/lib/parser/validate';
import type { ParsedNotationResult } from '@/types/notation';

export function parseRawTextToNormalizedLines(rawText: string): ParsedNotationResult {
  const cleanedText = cleanupOcrText(rawText);
  const normalized = normalizeParsedText(cleanedText);
  const validation = validateNormalizedText(normalized.normalizedText);

  const warnings = [...normalized.warnings];
  if (!cleanedText) {
    warnings.push({ message: 'OCR returned empty text. Try a cleaner image or manual entry.' });
  }
  warnings.push({
    message:
      'Octave dots are hard to infer from OCR. Please verify ^ and . markers manually in the editor.'
  });

  return {
    rawText,
    cleanedText,
    normalizedText: normalized.normalizedText,
    warnings,
    errors: validation.errors
  };
}
