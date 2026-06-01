import { FileText, RotateCcw } from 'lucide-react';
import { AdminAuditLogJsonBlock } from '@/features/admin-audit-logs/components/AdminAuditLogJsonBlock';
import { AdminAuditLogMethodBadge } from '@/features/admin-audit-logs/components/AdminAuditLogMethodBadge';
import { AdminAuditLogStatusBadge } from '@/features/admin-audit-logs/components/AdminAuditLogStatusBadge';
import type { AdminAuditLog } from '@/features/admin-audit-logs/types';
import { Button } from '@/shared/components/Button';
import { formatDateTime } from '@/shared/helpers/dateTime';

type AdminAuditLogDetailPanelProps = {
  errorMessage?: string;
  isLoading: boolean;
  log: AdminAuditLog | null;
  onClose: () => void;
};

export function AdminAuditLogDetailPanel({ errorMessage, isLoading, log, onClose }: AdminAuditLogDetailPanelProps) {
  if (isLoading) {
    return <AdminAuditLogDetailSkeleton />;
  }

  if (errorMessage) {
    return (
      <section className="rounded-lg border border-red-200 bg-red-50 p-5 text-sm leading-6 text-red-700">
        {errorMessage}
      </section>
    );
  }

  if (!log) {
    return (
      <section className="grid min-h-72 place-items-center rounded-lg border border-dashed border-stone-300 bg-white p-6 text-center">
        <div>
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
            <FileText size={22} />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-stone-950">Chọn một log để xem chi tiết</h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500">
            Chi tiết gồm request, response, dữ liệu cũ và dữ liệu mới đã được backend ghi nhận.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-lg border border-stone-200 bg-white p-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <AdminAuditLogMethodBadge method={log.httpMethod} />
            <AdminAuditLogStatusBadge isSuccess={log.isSuccess} statusCode={log.statusCode} />
            {log.canRollback ? (
              <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                <RotateCcw size={13} />
                Can rollback
              </span>
            ) : null}
          </div>
          <h2 className="mt-3 truncate text-lg font-semibold text-stone-950">{log.action}</h2>
          <p className="mt-1 break-all font-mono text-xs leading-5 text-stone-500">
            {log.path}
            {log.queryString ?? ''}
          </p>
        </div>
        <Button className="h-10 px-3" onClick={onClose} variant="secondary">
          Đóng
        </Button>
      </div>

      <dl className="mt-5 grid gap-3 sm:grid-cols-2">
        <InfoTile label="Admin" value={log.adminUsername ?? log.adminId ?? 'Không có'} />
        <InfoTile label="Thời gian" value={formatDateTime(log.createdAtUtc)} />
        <InfoTile label="Controller" value={log.controller} />
        <InfoTile label="Entity" value={formatEntity(log)} />
        <InfoTile label="IP" value={log.ipAddress ?? 'Không có'} />
        <InfoTile label="User agent" value={log.userAgent ?? 'Không có'} />
      </dl>

      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        <AdminAuditLogJsonBlock label="Request" value={log.requestJson} />
        <AdminAuditLogJsonBlock label="Response" value={log.responseJson} />
        <AdminAuditLogJsonBlock label="Old data" value={log.oldDataJson} />
        <AdminAuditLogJsonBlock label="New data" value={log.newDataJson} />
      </div>
    </section>
  );
}

type InfoTileProps = {
  label: string;
  value: string;
};

function InfoTile({ label, value }: InfoTileProps) {
  return (
    <div className="rounded-lg border border-stone-200 bg-stone-50/70 p-3">
      <dt className="text-xs font-medium text-stone-500">{label}</dt>
      <dd className="mt-1 break-words font-mono text-xs font-semibold text-stone-950">{value}</dd>
    </div>
  );
}

function AdminAuditLogDetailSkeleton() {
  return (
    <section className="rounded-lg border border-stone-200 bg-white p-5">
      <div className="h-5 w-40 animate-pulse rounded bg-stone-100" />
      <div className="mt-4 h-10 animate-pulse rounded-lg bg-stone-100" />
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="h-16 animate-pulse rounded-lg bg-stone-100" key={index} />
        ))}
      </div>
      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div className="h-48 animate-pulse rounded-lg bg-stone-100" key={index} />
        ))}
      </div>
    </section>
  );
}

const formatEntity = (log: AdminAuditLog) => {
  if (!log.entityName && !log.entityId) {
    return 'Không có';
  }

  return [log.entityName, log.entityId].filter(Boolean).join(' / ');
};
