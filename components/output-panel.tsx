'use client';

interface OutputPanelProps {
  output: string;
  showLineNumbers: boolean;
  onToggleLineNumbers: () => void;
}

export function OutputPanel({ output, showLineNumbers, onToggleLineNumbers }: OutputPanelProps) {
  const lines = output.split('\n');

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Converted keyboard notation</h3>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={showLineNumbers} onChange={onToggleLineNumbers} />
          Show line numbers
        </label>
      </div>
      <pre className="min-h-[10rem] whitespace-pre-wrap rounded-md border border-slate-700 bg-slate-900 p-3 text-sm">
        {lines.map((line, index) =>
          showLineNumbers ? `${index + 1}. ${line || ' '}${index < lines.length - 1 ? '\n' : ''}` : `${line}${index < lines.length - 1 ? '\n' : ''}`
        )}
      </pre>
    </div>
  );
}
