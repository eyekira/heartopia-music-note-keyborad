'use client';

import { Upload, X } from 'lucide-react';
import { useRef, useState } from 'react';

interface UploadZoneProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
}

const ACCEPT = 'image/png,image/jpg,image/jpeg';

export function UploadZone({ file, onFileChange }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  return (
    <div className="space-y-3">
      <div
        className={`rounded-lg border-2 border-dashed p-6 text-center transition ${
          dragActive ? 'border-sky-500 bg-sky-500/10' : 'border-slate-600'
        }`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragActive(false);
          const droppedFile = event.dataTransfer.files?.[0] ?? null;
          onFileChange(droppedFile);
        }}
      >
        <Upload className="mx-auto mb-2 h-7 w-7 text-slate-300" />
        <p className="text-sm">Drag and drop PNG/JPG/JPEG here, or click to select.</p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-3 rounded-md bg-slate-200 px-3 py-1 text-sm font-medium text-slate-900"
        >
          Select image
        </button>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={ACCEPT}
          onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
        />
      </div>
      {file ? (
        <div className="flex items-center justify-between rounded-md border border-slate-700 bg-slate-900 p-2 text-sm">
          <span>Selected: {file.name}</span>
          <button
            type="button"
            onClick={() => onFileChange(null)}
            className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1"
          >
            <X className="h-4 w-4" /> Clear image
          </button>
        </div>
      ) : null}
    </div>
  );
}
