type ApiMethodBadgeProps = {
  method: 'POST';
};

const methodClasses: Record<ApiMethodBadgeProps['method'], string> = {
  POST: 'border-emerald-200 bg-emerald-50 text-emerald-700',
};

export function ApiMethodBadge({ method }: ApiMethodBadgeProps) {
  return (
    <span
      className={[
        'inline-flex h-7 min-w-16 items-center justify-center rounded-md border px-2 font-mono text-xs font-semibold',
        methodClasses[method],
      ].join(' ')}
    >
      {method}
    </span>
  );
}
