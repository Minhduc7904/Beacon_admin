import type { PostReportStatus } from '@/features/post-reports/types';
import { StatusBadge } from '@/shared/components/StatusBadge';

type PostReportStatusBadgeProps = {
  status: PostReportStatus;
};

export function PostReportStatusBadge({ status }: PostReportStatusBadgeProps) {
  const tone =
    status === 'pending'
      ? 'amber'
      : status === 'resolved'
        ? 'green'
        : status === 'rejected'
          ? 'red'
          : 'stone';

  return <StatusBadge tone={tone}>{status}</StatusBadge>;
}
