'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils/cn';

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  description?: string;
}

export function SectionCard({ title, children, defaultOpen = true, description }: SectionCardProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="rounded-xl border border-border bg-panel/80 p-4 shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          {description ? <p className="text-sm text-slate-300">{description}</p> : null}
        </div>
        <ChevronDown className={cn('h-5 w-5 text-slate-300 transition-transform', open && 'rotate-180')} />
      </button>
      {open ? <div className="mt-4">{children}</div> : null}
    </section>
  );
}
