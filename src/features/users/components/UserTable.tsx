import { Edit3, Power, UserRound } from 'lucide-react';
import { APP_ROUTES } from '@/config/routes';
import type { User } from '@/features/users/types';
import { Button } from '@/shared/components/Button';
import { ConfirmInlineActions } from '@/shared/components/ConfirmInlineActions';
import { LinkButton } from '@/shared/components/LinkButton';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { formatDateTime } from '@/shared/helpers/dateTime';

type UserTableProps = {
  deleteCandidateId: string | null;
  isDeleting: boolean;
  isLoading: boolean;
  onCancelDelete: () => void;
  onConfirmDelete: (id: string) => void;
  onRequestDelete: (id: string) => void;
  users: User[];
};

export function UserTable({
  deleteCandidateId,
  isDeleting,
  isLoading,
  onCancelDelete,
  onConfirmDelete,
  onRequestDelete,
  users,
}: UserTableProps) {
  if (isLoading) {
    return <UserTableSkeleton />;
  }

  if (!users.length) {
    return (
      <div className="grid min-h-72 place-items-center p-8 text-center">
        <div>
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
            <UserRound size={22} />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-stone-950">Chưa có user phù hợp</h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500">
            Tạo user mới hoặc đổi từ khóa tìm kiếm để xem dữ liệu khác.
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
            <th className="px-4 py-3 font-semibold">User</th>
            <th className="px-4 py-3 font-semibold">Liên hệ</th>
            <th className="px-4 py-3 font-semibold">Trạng thái</th>
            <th className="px-4 py-3 font-semibold">Hoạt động</th>
            <th className="px-4 py-3 text-right font-semibold">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {users.map((user) => (
            <UserTableRow
              deleteCandidateId={deleteCandidateId}
              isDeleting={isDeleting}
              key={user.id}
              onCancelDelete={onCancelDelete}
              onConfirmDelete={onConfirmDelete}
              onRequestDelete={onRequestDelete}
              user={user}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

type UserTableRowProps = {
  deleteCandidateId: string | null;
  isDeleting: boolean;
  onCancelDelete: () => void;
  onConfirmDelete: (id: string) => void;
  onRequestDelete: (id: string) => void;
  user: User;
};

function UserTableRow({
  deleteCandidateId,
  isDeleting,
  onCancelDelete,
  onConfirmDelete,
  onRequestDelete,
  user,
}: UserTableRowProps) {
  const isConfirmingDelete = deleteCandidateId === user.id;
  const displayName = `${user.familyName} ${user.givenName}`.trim() || user.username;

  return (
    <tr className="transition hover:bg-stone-50/70">
      <td className="px-4 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-stone-100 text-stone-600">
            <UserRound size={18} />
          </div>
          <div className="min-w-0">
            <p className="truncate font-semibold text-stone-950">{displayName}</p>
            <p className="mt-1 truncate font-mono text-xs text-stone-500">{user.username}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-4">
        <p className="text-stone-700">{user.email}</p>
        <p className="mt-1 text-xs text-stone-500">{user.phoneNumber ?? 'Chưa có số điện thoại'}</p>
      </td>
      <td className="px-4 py-4">
        <div className="flex flex-wrap gap-2">
          <StatusBadge tone={user.isActive ? 'green' : 'red'}>{user.isActive ? 'Active' : 'Inactive'}</StatusBadge>
          <StatusBadge tone={user.isEmailVerified ? 'green' : 'amber'}>
            {user.isEmailVerified ? 'Email verified' : 'Email pending'}
          </StatusBadge>
        </div>
      </td>
      <td className="px-4 py-4 text-xs leading-5 text-stone-500">
        <p>Login: {formatDateTime(user.lastLoginAtUtc)}</p>
        <p>Active: {formatDateTime(user.lastActiveAtUtc)}</p>
      </td>
      <td className="px-4 py-4">
        <div className="flex flex-wrap justify-end gap-2">
          <LinkButton
            className="h-9 px-3"
            leftIcon={<Edit3 size={15} />}
            to={APP_ROUTES.userEdit(user.id)}
            variant="secondary"
          >
            Sửa
          </LinkButton>
          {isConfirmingDelete ? (
            <ConfirmInlineActions
              isLoading={isDeleting}
              loadingLabel="Đang vô hiệu"
              onCancel={onCancelDelete}
              onConfirm={() => onConfirmDelete(user.id)}
            />
          ) : (
            <Button
              className="h-9 px-3"
              disabled={!user.isActive}
              leftIcon={<Power size={15} />}
              onClick={() => onRequestDelete(user.id)}
              variant="secondary"
            >
              Vô hiệu
            </Button>
          )}
        </div>
      </td>
    </tr>
  );
}

function UserTableSkeleton() {
  return (
    <div className="divide-y divide-stone-100">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="grid gap-4 p-4 lg:grid-cols-[1fr_220px_220px_220px]" key={index}>
          <div className="h-12 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-12 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-12 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-12 animate-pulse rounded-lg bg-stone-100" />
        </div>
      ))}
    </div>
  );
}
