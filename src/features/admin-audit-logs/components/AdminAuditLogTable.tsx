import { FileClock, FileText } from 'lucide-react';
import { AdminAuditLogMethodBadge } from '@/features/admin-audit-logs/components/AdminAuditLogMethodBadge';
import { AdminAuditLogStatusBadge } from '@/features/admin-audit-logs/components/AdminAuditLogStatusBadge';
import type { AdminAuditLog } from '@/features/admin-audit-logs/types';
import { Button } from '@/shared/components/Button';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { formatDateTime } from '@/shared/helpers/dateTime';

type AdminAuditLogTableProps = {
  isLoading: boolean;
  logs: AdminAuditLog[];
  onSelectLog: (id: string) => void;
  selectedLogId: string | null;
};

export function AdminAuditLogTable({ isLoading, logs, onSelectLog, selectedLogId }: AdminAuditLogTableProps) {
  if (isLoading && !logs.length) {
    return <AdminAuditLogTableSkeleton />;
  }

  if (!logs.length) {
    return (
      <div className="grid min-h-72 place-items-center p-8 text-center">
        <div>
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
            <FileClock size={22} />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-stone-950">Chưa có audit log phù hợp</h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500">
            Đổi bộ lọc hoặc khoảng thời gian để xem log khác.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-stone-200 text-left text-sm">
        <thead className="bg-stone-50 text-xs uppercase tracking-[0.08em] text-stone-500">
          <tr>
            <th className="px-4 py-3 font-semibold">Thao tác</th>
            <th className="px-4 py-3 font-semibold">Admin</th>
            <th className="px-4 py-3 font-semibold">Entity</th>
            <th className="px-4 py-3 font-semibold">Trạng thái</th>
            <th className="px-4 py-3 font-semibold">Thời gian</th>
            <th className="px-4 py-3 text-right font-semibold">Chi tiết</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {logs.map((log) => (
            <tr className="transition hover:bg-stone-50/70" key={log.id}>
              <td className="px-4 py-4">
                <div className="flex min-w-[340px] items-start gap-3">
                  <AdminAuditLogMethodBadge method={log.httpMethod} />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-stone-950">{log.action}</p>
                    <p className="mt-1 break-all font-mono text-xs text-stone-500">
                      {log.path}
                      {log.queryString ?? ''}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-4">
                <p className="font-semibold text-stone-950">{log.adminUsername ?? 'System'}</p>
                <p className="mt-1 font-mono text-xs text-stone-500">{log.adminId ?? 'Không có adminId'}</p>
              </td>
              <td className="px-4 py-4">
                <p className="text-stone-700">{log.entityName ?? 'Không có'}</p>
                <p className="mt-1 font-mono text-xs text-stone-500">{log.entityId ?? 'Không có entityId'}</p>
              </td>
              <td className="px-4 py-4">
                <div className="flex flex-wrap gap-2">
                  <AdminAuditLogStatusBadge isSuccess={log.isSuccess} statusCode={log.statusCode} />
                  {log.canRollback ? <StatusBadge tone="amber">Rollback</StatusBadge> : null}
                </div>
              </td>
              <td className="px-4 py-4 text-xs leading-5 text-stone-500">
                {formatDateTime(log.createdAtUtc)}
              </td>
              <td className="px-4 py-4">
                <div className="flex justify-end">
                  <Button
                    className="h-9 px-3"
                    leftIcon={<FileText size={15} />}
                    onClick={() => onSelectLog(log.id)}
                    variant={selectedLogId === log.id ? 'primary' : 'secondary'}
                  >
                    Xem
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AdminAuditLogTableSkeleton() {
  return (
    <div className="divide-y divide-stone-100">
      {Array.from({ length: 8 }).map((_, index) => (
        <div className="grid gap-4 p-4 lg:grid-cols-[1fr_220px_220px_140px_180px]" key={index}>
          <div className="h-14 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-14 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-14 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-14 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-14 animate-pulse rounded-lg bg-stone-100" />
        </div>
      ))}
    </div>
  );
}
