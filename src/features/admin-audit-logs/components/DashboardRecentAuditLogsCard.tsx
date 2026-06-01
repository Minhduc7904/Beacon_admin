import { ArrowRight, FileClock, RefreshCw } from 'lucide-react';
import { APP_ROUTES } from '@/config/routes';
import { AdminAuditLogMethodBadge } from '@/features/admin-audit-logs/components/AdminAuditLogMethodBadge';
import { AdminAuditLogStatusBadge } from '@/features/admin-audit-logs/components/AdminAuditLogStatusBadge';
import { useDashboardAdminAuditLogs } from '@/features/admin-audit-logs/hooks/useDashboardAdminAuditLogs';
import { Button } from '@/shared/components/Button';
import { LinkButton } from '@/shared/components/LinkButton';
import { formatDateTime } from '@/shared/helpers/dateTime';

export function DashboardRecentAuditLogsCard() {
  const { error, isLoading, items, refresh } = useDashboardAdminAuditLogs();

  return (
    <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <p className="text-sm font-medium text-stone-500">Audit logs</p>
          <h2 className="mt-2 text-xl font-semibold text-stone-950">10 log gần nhất</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-500">
            Theo dõi các thao tác admin mới nhất, thời gian hiển thị theo giờ Việt Nam.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className="h-10 px-3"
            disabled={isLoading}
            isLoading={isLoading}
            leftIcon={<RefreshCw size={15} />}
            loadingLabel="Đang tải"
            onClick={() => void refresh()}
            variant="secondary"
          >
            Làm mới
          </Button>
          <LinkButton
            className="h-10 px-3"
            rightIcon={<ArrowRight size={15} />}
            to={APP_ROUTES.adminAuditLogs}
            variant="primary"
          >
            Xem tất cả
          </LinkButton>
        </div>
      </div>

      {error ? (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
          {error.message}
        </div>
      ) : null}

      <div className="mt-5 divide-y divide-stone-100 rounded-lg border border-stone-200">
        {isLoading && !items.length ? (
          <DashboardRecentAuditLogsSkeleton />
        ) : items.length ? (
          items.map((log) => (
            <article className="grid gap-3 p-3 transition hover:bg-stone-50/70 lg:grid-cols-[1fr_180px]" key={log.id}>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <AdminAuditLogMethodBadge method={log.httpMethod} />
                  <AdminAuditLogStatusBadge isSuccess={log.isSuccess} statusCode={log.statusCode} />
                  <span className="truncate text-xs font-medium text-stone-500">
                    {log.adminUsername ?? 'System'}
                  </span>
                </div>
                <p className="mt-2 truncate text-sm font-semibold text-stone-950">{log.action}</p>
                <p className="mt-1 break-all font-mono text-xs text-stone-500">
                  {log.path}
                  {log.queryString ?? ''}
                </p>
              </div>
              <div className="text-xs leading-5 text-stone-500 lg:text-right">
                <p>{formatDateTime(log.createdAtUtc)}</p>
                <p className="mt-1">{log.entityName ?? 'Không có entity'}</p>
              </div>
            </article>
          ))
        ) : (
          <div className="grid min-h-48 place-items-center p-6 text-center">
            <div>
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
                <FileClock size={22} />
              </div>
              <p className="mt-3 text-sm font-semibold text-stone-950">Chưa có audit log</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function DashboardRecentAuditLogsSkeleton() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, index) => (
        <div className="grid gap-3 p-3 lg:grid-cols-[1fr_180px]" key={index}>
          <div className="h-16 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-16 animate-pulse rounded-lg bg-stone-100" />
        </div>
      ))}
    </>
  );
}
