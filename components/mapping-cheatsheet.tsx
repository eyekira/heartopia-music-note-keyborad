'use client';

import { NOTE_TO_KEY } from '@/lib/constants/key-mapping';

export function MappingCheatsheet() {
  const entries = Object.entries(NOTE_TO_KEY);
  return (
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map(([note, key]) => (
        <div key={note} className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs">
          <span className="font-semibold text-sky-300">{note}</span> → <span>{key}</span>
        </div>
      ))}
    </div>
  );
}
