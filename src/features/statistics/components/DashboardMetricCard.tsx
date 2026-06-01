import type { ReactNode } from 'react';

type DashboardMetricCardProps = {
  helper: string;
  icon: ReactNode;
  label: string;
  value: number;
};

export function DashboardMetricCard({ helper, icon, label, value }: DashboardMetricCardProps) {
  return (
    <article className="rounded-lg border border-stone-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-stone-500">{label}</p>
          <p className="mt-2 font-mono text-3xl font-semibold tabular-nums text-stone-950">{value.toLocaleString('vi-VN')}</p>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-stone-100 text-stone-600">{icon}</div>
      </div>
      <p className="mt-4 text-xs leading-5 text-stone-500">{helper}</p>
    </article>
  );
}
