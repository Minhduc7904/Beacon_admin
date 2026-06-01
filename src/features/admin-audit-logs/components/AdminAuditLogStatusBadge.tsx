type AdminAuditLogStatusBadgeProps = {
  isSuccess: boolean;
  statusCode: number | null;
};

export function AdminAuditLogStatusBadge({ isSuccess, statusCode }: AdminAuditLogStatusBadgeProps) {
  return (
    <span
      className={[
        'inline-flex rounded-md border px-2 py-1 text-xs font-semibold',
        isSuccess ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-red-200 bg-red-50 text-red-700',
      ].join(' ')}
    >
      {isSuccess ? 'Success' : 'Failed'}
      {statusCode ? ` ${statusCode}` : ''}
    </span>
  );
}
