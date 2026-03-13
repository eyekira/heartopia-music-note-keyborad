'use client';

interface NotationEditorProps {
  value: string;
  onChange: (value: string) => void;
  onNormalize: () => void;
}

export function NotationEditor({ value, onChange, onNormalize }: NotationEditorProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="notation-editor" className="text-sm font-medium">
          Editable normalized notation
        </label>
        <button
          type="button"
          onClick={onNormalize}
          className="rounded-md border border-slate-600 px-3 py-1 text-sm"
        >
          Normalize text
        </button>
      </div>
      <textarea
        id="notation-editor"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Example: 5 1^ 2^ 3^ 2^ 1^"
      />
      <p className="text-xs text-slate-400">Use spaces between tokens. Keep line breaks for phrase separation.</p>
    </div>
  );
}
