import type { ReactNode } from 'react';

type ApiInfoRowProps = {
  label: string;
  value: ReactNode;
};

export function ApiInfoRow({ label, value }: ApiInfoRowProps) {
  return (
    <div className="grid gap-1 border-b border-stone-100 py-3 last:border-b-0 sm:grid-cols-[160px_1fr]">
      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-400">{label}</dt>
      <dd className="min-w-0 text-sm text-stone-700">{value}</dd>
    </div>
  );
}
