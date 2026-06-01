type AdminAuditLogJsonBlockProps = {
  label: string;
  value: string | null;
};

export function AdminAuditLogJsonBlock({ label, value }: AdminAuditLogJsonBlockProps) {
  return (
    <section className="rounded-lg border border-stone-200 bg-stone-50/80">
      <div className="border-b border-stone-200 px-3 py-2">
        <h3 className="text-sm font-semibold text-stone-950">{label}</h3>
      </div>
      <pre className="max-h-72 overflow-auto p-3 font-mono text-xs leading-5 text-stone-700">
        {formatJson(value)}
      </pre>
    </section>
  );
}

const formatJson = (value: string | null) => {
  if (!value) {
    return 'Không có dữ liệu.';
  }

  try {
    return JSON.stringify(JSON.parse(value), null, 2);
  } catch {
    return value;
  }
};
