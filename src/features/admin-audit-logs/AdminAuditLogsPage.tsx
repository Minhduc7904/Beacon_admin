import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import {
  AdminAuditLogFilters,
  type AdminAuditLogFilterValues,
} from '@/features/admin-audit-logs/components/AdminAuditLogFilters';
import { AdminAuditLogDetailPanel } from '@/features/admin-audit-logs/components/AdminAuditLogDetailPanel';
import { AdminAuditLogTable } from '@/features/admin-audit-logs/components/AdminAuditLogTable';
import { useAdminAuditLogDetail } from '@/features/admin-audit-logs/hooks/useAdminAuditLogDetail';
import { useAdminAuditLogs } from '@/features/admin-audit-logs/hooks/useAdminAuditLogs';
import { Button } from '@/shared/components/Button';
import { Pagination } from '@/shared/components/Pagination';

const DEFAULT_PAGE_SIZE = 20;

const initialFilters: AdminAuditLogFilterValues = {
  adminId: '',
  entityId: '',
  entityName: '',
  fromLocal: '',
  toLocal: '',
};

export function AdminAuditLogsPage() {
  const [filters, setFilters] = useState<AdminAuditLogFilterValues>(initialFilters);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [selectedLogId, setSelectedLogId] = useState<string | null>(null);

  const query = useMemo(
    () => ({
      adminId: normalizeOptionalText(filters.adminId),
      entityId: normalizeOptionalText(filters.entityId),
      entityName: normalizeOptionalText(filters.entityName),
      fromUtc: toUtcIsoFromVietnam(filters.fromLocal),
      page,
      pageSize,
      toUtc: toUtcIsoFromVietnam(filters.toLocal),
    }),
    [filters.adminId, filters.entityId, filters.entityName, filters.fromLocal, filters.toLocal, page, pageSize],
  );

  const { error, isLoading, items, pagination, refresh } = useAdminAuditLogs(query);
  const {
    clear,
    error: detailError,
    isLoading: isDetailLoading,
    selectedLog,
  } = useAdminAuditLogDetail(selectedLogId);

  const handleFilterChange = (key: keyof AdminAuditLogFilterValues, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setPage(1);
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
    setPage(1);
  };

  const handleCloseDetail = () => {
    setSelectedLogId(null);
    clear();
  };

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.04)]">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div>
            <p className="text-sm font-medium text-stone-500">Giám sát hệ thống</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Admin audit logs</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
              Xem lịch sử thao tác admin, lọc theo admin, entity và khoảng thời gian. Mốc thời gian trên giao diện dùng giờ Việt Nam.
            </p>
          </div>
          <Button
            disabled={isLoading}
            isLoading={isLoading}
            leftIcon={<RefreshCw size={17} />}
            loadingLabel="Đang tải"
            onClick={() => void refresh()}
            variant="secondary"
          >
            Làm mới
          </Button>
        </div>
      </section>

      <section className="rounded-lg border border-stone-200 bg-white">
        <AdminAuditLogFilters
          isLoading={isLoading}
          onChange={handleFilterChange}
          onReset={handleResetFilters}
          totalCount={pagination.totalCount}
          values={filters}
        />

        {error ? (
          <div className="border-b border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">
            {error.message}
          </div>
        ) : null}

        <AdminAuditLogTable
          isLoading={isLoading}
          logs={items}
          onSelectLog={setSelectedLogId}
          selectedLogId={selectedLogId}
        />

        <Pagination
          hasNextPage={pagination.hasNextPage}
          hasPreviousPage={pagination.hasPreviousPage}
          isLoading={isLoading}
          onPageChange={setPage}
          onPageSizeChange={(value) => {
            setPageSize(value);
            setPage(1);
          }}
          page={pagination.page}
          pageSize={pagination.pageSize}
          pageSizeOptions={[10, 20, 50, 100]}
          totalCount={pagination.totalCount}
          totalPages={pagination.totalPages}
        />
      </section>

      <AdminAuditLogDetailPanel
        errorMessage={detailError?.message}
        isLoading={isDetailLoading}
        log={selectedLog}
        onClose={handleCloseDetail}
      />
    </div>
  );
}

const normalizeOptionalText = (value: string) => {
  const text = value.trim();
  return text.length ? text : undefined;
};

const toUtcIsoFromVietnam = (value: string) => {
  if (!value) {
    return undefined;
  }

  const dateTime = value.length === 16 ? `${value}:00` : value;
  const date = new Date(`${dateTime}+07:00`);

  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};
