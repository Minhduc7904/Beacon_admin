type StatusBadgeTone = 'green' | 'red' | 'stone' | 'amber';

type StatusBadgeProps = {
  children: string;
  tone?: StatusBadgeTone;
};

const toneClasses: Record<StatusBadgeTone, string> = {
  amber: 'border-amber-200 bg-amber-50 text-amber-800',
  green: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  red: 'border-red-200 bg-red-50 text-red-700',
  stone: 'border-stone-200 bg-stone-100 text-stone-600',
};

export function StatusBadge({ children, tone = 'stone' }: StatusBadgeProps) {
  return (
    <span className={`inline-flex rounded-md border px-2 py-1 text-xs font-semibold ${toneClasses[tone]}`}>
      {children}
    </span>
  );
}
