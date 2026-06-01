import { useState } from 'react';
import { PostReportFilters } from '@/features/post-reports/components/PostReportFilters';
import { PostReportManagementHeader } from '@/features/post-reports/components/PostReportManagementHeader';
import { PostReportTable } from '@/features/post-reports/components/PostReportTable';
import { useDeletePostReport } from '@/features/post-reports/hooks/useDeletePostReport';
import { usePostReports } from '@/features/post-reports/hooks/usePostReports';
import { deletePostReport } from '@/features/post-reports/store/postReportsSlice';
import { Pagination } from '@/shared/components/Pagination';
import { useDebounce } from '@/shared/hooks/useDebounce';

const DEFAULT_PAGE_SIZE = 20;

export function PostReportManagementPage() {
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [searchInput, setSearchInput] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const debouncedSearch = useDebounce(searchInput.trim());
  const { isLoading, items, pagination, refresh } = usePostReports({
    page,
    pageSize,
    search: debouncedSearch || undefined,
    status: selectedStatus || undefined,
  });
  const { isDeleting, remove } = useDeletePostReport();

  const handleDelete = async (id: string) => {
    const result = await remove(id);

    if (deletePostReport.fulfilled.match(result)) {
      setDeleteCandidateId(null);
      void refresh();
    }
  };

  const pendingCount = items.filter((item) => item.status === 'pending').length;
  const resolvedCount = items.filter((item) => item.status === 'resolved').length;

  return (
    <div className="space-y-6">
      <PostReportManagementHeader isLoading={isLoading} onRefresh={() => void refresh()} />

      <section className="grid gap-4 md:grid-cols-3">
        <ReviewMetric label="Trong trang này" value={items.length} />
        <ReviewMetric label="Pending" value={pendingCount} tone="amber" />
        <ReviewMetric label="Resolved" value={resolvedCount} tone="green" />
      </section>

      <section className="rounded-lg border border-stone-200 bg-white">
        <PostReportFilters
          onSearchChange={(value) => {
            setSearchInput(value);
            setPage(1);
          }}
          onStatusChange={(value) => {
            setSelectedStatus(value);
            setPage(1);
          }}
          searchInput={searchInput}
          selectedStatus={selectedStatus}
          totalCount={pagination.totalCount}
        />

        <PostReportTable
          deleteCandidateId={deleteCandidateId}
          isDeleting={isDeleting}
          isLoading={isLoading}
          onCancelDelete={() => setDeleteCandidateId(null)}
          onConfirmDelete={(id) => void handleDelete(id)}
          onRequestDelete={setDeleteCandidateId}
          reports={items}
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
          totalCount={pagination.totalCount}
          totalPages={pagination.totalPages}
        />
      </section>
    </div>
  );
}

type ReviewMetricProps = {
  label: string;
  tone?: 'stone' | 'amber' | 'green';
  value: number;
};

function ReviewMetric({ label, tone = 'stone', value }: ReviewMetricProps) {
  const toneClasses = {
    amber: 'border-amber-200 bg-amber-50 text-amber-900',
    green: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    stone: 'border-stone-200 bg-white text-stone-950',
  };

  return (
    <div className={`rounded-lg border p-4 ${toneClasses[tone]}`}>
      <p className="text-sm font-medium opacity-75">{label}</p>
      <p className="mt-2 font-mono text-3xl font-semibold tabular-nums">{value}</p>
    </div>
  );
}
