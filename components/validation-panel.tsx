'use client';

import type { TokenError } from '@/types/notation';

export function ValidationPanel({ errors }: { errors: TokenError[] }) {
  if (!errors.length) {
    return <p className="text-sm text-emerald-400">No validation errors detected.</p>;
  }

  return (
    <div className="rounded-md border border-amber-700 bg-amber-950/30 p-3 text-sm">
      <p className="font-medium text-amber-300">Invalid tokens detected ({errors.length})</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-amber-100">
        {errors.map((error, index) => (
          <li key={`${error.line}-${error.tokenIndex}-${index}`}>
            Line {error.line}, token {error.tokenIndex} (<code>{error.token}</code>): {error.reason}
          </li>
        ))}
      </ul>
    </div>
  );
}
