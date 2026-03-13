'use client';

import { SAMPLE_NOTATIONS } from '@/lib/constants/samples';

export function SampleLoader({ onLoad }: { onLoad: (text: string) => void }) {
  return (
    <div className="space-y-2">
      <p className="text-sm text-slate-300">Load sample normalized notation:</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {SAMPLE_NOTATIONS.map((sample) => (
          <button
            key={sample.id}
            type="button"
            onClick={() => onLoad(sample.input)}
            className="rounded-md border border-slate-600 px-3 py-2 text-left text-sm hover:bg-slate-800"
          >
            <div className="font-medium">{sample.label}</div>
            <div className="text-xs text-slate-400">Expected: {sample.expectedOutput}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
