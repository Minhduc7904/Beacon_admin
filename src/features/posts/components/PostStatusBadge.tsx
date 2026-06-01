import { StatusBadge } from '@/shared/components/StatusBadge';

type PostStatusBadgeProps = {
  deletedAtUtc: string | null;
  status: string;
};

export function PostStatusBadge({ deletedAtUtc, status }: PostStatusBadgeProps) {
  if (deletedAtUtc) {
    return <StatusBadge tone="red">Deleted</StatusBadge>;
  }

  return <StatusBadge tone={status === 'active' ? 'green' : 'amber'}>{status}</StatusBadge>;
}
