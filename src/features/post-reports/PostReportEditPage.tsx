import { ArrowLeft, Flag } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { PostMediaPreview } from '@/features/posts/components/PostMediaPreview';
import { PostSoftDeletePanel } from '@/features/posts/components/PostSoftDeletePanel';
import { PostReportForm } from '@/features/post-reports/components/PostReportForm';
import { PostReportStatusBadge } from '@/features/post-reports/components/PostReportStatusBadge';
import { usePostReportDetail } from '@/features/post-reports/hooks/usePostReportDetail';
import { useUpdatePostReport } from '@/features/post-reports/hooks/useUpdatePostReport';
import { updatePostReport } from '@/features/post-reports/store/postReportsSlice';
import type { UpdatePostReportRequest } from '@/features/post-reports/types';
import { LinkButton } from '@/shared/components/LinkButton';
import { formatDateTime } from '@/shared/helpers/dateTime';

export function PostReportEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isLoading, refresh, selectedReport } = usePostReportDetail(id);
  const { isUpdating, update } = useUpdatePostReport();

  const handleUpdate = async (values: UpdatePostReportRequest) => {
    if (!id) {
      return;
    }

    const result = await update(id, values);

    if (updatePostReport.fulfilled.match(result)) {
      navigate(APP_ROUTES.postReports);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <LinkButton
          className="h-10 px-3"
          leftIcon={<ArrowLeft size={16} />}
          to={APP_ROUTES.postReports}
          variant="secondary"
        >
          Quay lại
        </LinkButton>
        <p className="mt-6 text-sm font-medium text-stone-500">Kiểm duyệt</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Review report post</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
          Cập nhật trạng thái review và ghi chú xử lý cho report.
        </p>
      </div>

      {isLoading ? (
        <div className="grid min-h-80 place-items-center rounded-lg border border-stone-200 bg-white p-8">
          <div className="text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
              <Flag size={22} />
            </div>
            <p className="mt-4 text-sm text-stone-500">Đang tải report...</p>
          </div>
        </div>
      ) : selectedReport ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(320px,540px)_minmax(0,1fr)]">
          <aside className="rounded-lg border border-stone-200 bg-white p-5">
            <PostMediaPreview media={selectedReport.post.media} variant="detail" />
            <div className="mt-5 min-w-0">
                <PostReportStatusBadge status={selectedReport.status} />
              <p className="mt-3 text-sm font-semibold leading-6 text-stone-950">
                  {selectedReport.post.caption ?? 'Post không có caption'}
              </p>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <InfoRow label="Reason" value={selectedReport.reason} />
              <InfoRow label="Reporter" value={selectedReport.reporterUserId} />
              <InfoRow label="Created" value={formatDateTime(selectedReport.createdAtUtc)} />
              <InfoRow label="Reviewed" value={formatDateTime(selectedReport.reviewedAtUtc)} />
            </dl>
            <PostSoftDeletePanel
              deletedAtUtc={selectedReport.post.deletedAtUtc}
              deletedReason={selectedReport.post.deletedReason}
              onDeleted={() => void refresh()}
              postId={selectedReport.post.id}
            />
          </aside>

          <PostReportForm
            initialReport={selectedReport}
            isSubmitting={isUpdating}
            mode="edit"
            onCancel={() => navigate(APP_ROUTES.postReports)}
            onUpdate={handleUpdate}
          />
        </div>
      ) : (
        <div className="rounded-lg border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
          Không tìm thấy report cần review.
        </div>
      )}
    </div>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-400">{label}</dt>
      <dd className="mt-1 break-words text-sm text-stone-700">{value}</dd>
    </div>
  );
}
