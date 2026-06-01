type AdminAuditLogMethodBadgeProps = {
  method: string;
};

const methodClasses: Record<string, string> = {
  DELETE: 'border-red-200 bg-red-50 text-red-700',
  GET: 'border-stone-200 bg-stone-100 text-stone-700',
  PATCH: 'border-amber-200 bg-amber-50 text-amber-800',
  POST: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  PUT: 'border-sky-200 bg-sky-50 text-sky-700',
};

export function AdminAuditLogMethodBadge({ method }: AdminAuditLogMethodBadgeProps) {
  const normalizedMethod = method.toUpperCase();

  return (
    <span
      className={[
        'inline-flex rounded-md border px-2 py-1 font-mono text-xs font-semibold',
        methodClasses[normalizedMethod] ?? 'border-stone-200 bg-stone-100 text-stone-700',
      ].join(' ')}
    >
      {normalizedMethod}
    </span>
  );
}
