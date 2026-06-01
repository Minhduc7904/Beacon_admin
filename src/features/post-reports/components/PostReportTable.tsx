import { Edit3, Flag, Trash2 } from 'lucide-react';
import { APP_ROUTES } from '@/config/routes';
import { PostMediaPreview } from '@/features/posts/components/PostMediaPreview';
import { PostStatusBadge } from '@/features/posts/components/PostStatusBadge';
import { PostReportStatusBadge } from '@/features/post-reports/components/PostReportStatusBadge';
import type { PostReport } from '@/features/post-reports/types';
import { Button } from '@/shared/components/Button';
import { ConfirmInlineActions } from '@/shared/components/ConfirmInlineActions';
import { LinkButton } from '@/shared/components/LinkButton';
import { formatDateTime } from '@/shared/helpers/dateTime';

type PostReportTableProps = {
  deleteCandidateId: string | null;
  isDeleting: boolean;
  isLoading: boolean;
  onCancelDelete: () => void;
  onConfirmDelete: (id: string) => void;
  onRequestDelete: (id: string) => void;
  reports: PostReport[];
};

export function PostReportTable({
  deleteCandidateId,
  isDeleting,
  isLoading,
  onCancelDelete,
  onConfirmDelete,
  onRequestDelete,
  reports,
}: PostReportTableProps) {
  if (isLoading) {
    return <PostReportTableSkeleton />;
  }

  if (!reports.length) {
    return (
      <div className="grid min-h-72 place-items-center p-8 text-center">
        <div>
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
            <Flag size={22} />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-stone-950">Không có report cần review</h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500">
            Đổi bộ lọc status hoặc từ khóa để xem các report khác.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="divide-y divide-stone-100">
      {reports.map((report) => {
        const isConfirmingDelete = deleteCandidateId === report.id;

        return (
          <article className="grid gap-4 p-4 transition hover:bg-stone-50/70 xl:grid-cols-[minmax(0,1fr)_280px]" key={report.id}>
            <div className="flex min-w-0 gap-4">
              <PostMediaPreview media={report.post.media} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <PostReportStatusBadge status={report.status} />
                  <PostStatusBadge deletedAtUtc={report.post.deletedAtUtc} status={report.post.status} />
                  <span className="rounded-md bg-stone-100 px-2 py-1 text-xs font-medium text-stone-600">
                    {report.reason}
                  </span>
                </div>
                <p className="mt-3 line-clamp-2 font-semibold text-stone-950">
                  {report.post.caption ?? 'Post không có caption'}
                </p>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-500">
                  {report.description ?? 'Report không có mô tả chi tiết.'}
                </p>
                <div className="mt-3 grid gap-2 text-xs text-stone-500 sm:grid-cols-2">
                  <p className="font-mono">Reporter: {report.reporterUserId}</p>
                  <p>Created: {formatDateTime(report.createdAtUtc)}</p>
                  <p>Reviewed: {formatDateTime(report.reviewedAtUtc)}</p>
                  <p className="line-clamp-1">Note: {report.resolutionNote ?? 'Chưa có ghi chú xử lý'}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-start justify-end gap-2">
              <LinkButton
                className="h-9 px-3"
                leftIcon={<Edit3 size={15} />}
                to={APP_ROUTES.postReportEdit(report.id)}
                variant="secondary"
              >
                Review
              </LinkButton>
              {isConfirmingDelete ? (
                <ConfirmInlineActions
                  isLoading={isDeleting}
                  loadingLabel="Đang xóa"
                  onCancel={onCancelDelete}
                  onConfirm={() => onConfirmDelete(report.id)}
                />
              ) : (
                <Button
                  className="h-9 px-3"
                  leftIcon={<Trash2 size={15} />}
                  onClick={() => onRequestDelete(report.id)}
                  variant="secondary"
                >
                  Xóa
                </Button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function PostReportTableSkeleton() {
  return (
    <div className="divide-y divide-stone-100">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="grid gap-4 p-4 xl:grid-cols-[1fr_280px]" key={index}>
          <div className="h-24 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-24 animate-pulse rounded-lg bg-stone-100" />
        </div>
      ))}
    </div>
  );
}
