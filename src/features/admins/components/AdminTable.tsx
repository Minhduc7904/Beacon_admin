import { Edit3, Power, UserCog } from 'lucide-react';
import { APP_ROUTES } from '@/config/routes';
import type { AdminAccount } from '@/features/admins/types';
import { Button } from '@/shared/components/Button';
import { ConfirmInlineActions } from '@/shared/components/ConfirmInlineActions';
import { LinkButton } from '@/shared/components/LinkButton';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { formatDateTime } from '@/shared/helpers/dateTime';

type AdminTableProps = {
  admins: AdminAccount[];
  deleteCandidateId: string | null;
  isDeleting: boolean;
  isLoading: boolean;
  onCancelDelete: () => void;
  onConfirmDelete: (id: string) => void;
  onRequestDelete: (id: string) => void;
};

export function AdminTable({
  admins,
  deleteCandidateId,
  isDeleting,
  isLoading,
  onCancelDelete,
  onConfirmDelete,
  onRequestDelete,
}: AdminTableProps) {
  if (isLoading) {
    return <AdminTableSkeleton />;
  }

  if (!admins.length) {
    return (
      <div className="grid min-h-72 place-items-center p-8 text-center">
        <div>
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
            <UserCog size={22} />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-stone-950">Chưa có admin phù hợp</h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500">
            Tạo admin mới hoặc đổi từ khóa tìm kiếm để xem dữ liệu khác.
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
            <th className="px-4 py-3 font-semibold">Admin</th>
            <th className="px-4 py-3 font-semibold">Role</th>
            <th className="px-4 py-3 font-semibold">Trạng thái</th>
            <th className="px-4 py-3 font-semibold">Lần đăng nhập</th>
            <th className="px-4 py-3 text-right font-semibold">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {admins.map((admin) => (
            <AdminTableRow
              admin={admin}
              deleteCandidateId={deleteCandidateId}
              isDeleting={isDeleting}
              key={admin.id}
              onCancelDelete={onCancelDelete}
              onConfirmDelete={onConfirmDelete}
              onRequestDelete={onRequestDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

type AdminTableRowProps = {
  admin: AdminAccount;
  deleteCandidateId: string | null;
  isDeleting: boolean;
  onCancelDelete: () => void;
  onConfirmDelete: (id: string) => void;
  onRequestDelete: (id: string) => void;
};

function AdminTableRow({
  admin,
  deleteCandidateId,
  isDeleting,
  onCancelDelete,
  onConfirmDelete,
  onRequestDelete,
}: AdminTableRowProps) {
  const isConfirmingDelete = deleteCandidateId === admin.id;

  return (
    <tr className="transition hover:bg-stone-50/70">
      <td className="px-4 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-stone-100 text-stone-600">
            <UserCog size={18} />
          </div>
          <div className="min-w-0">
            <p className="truncate font-semibold text-stone-950">{admin.fullName}</p>
            <p className="mt-1 truncate font-mono text-xs text-stone-500">{admin.username}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-4">
        <div className="flex max-w-sm flex-wrap gap-2">
          {admin.roles.length ? (
            admin.roles.map((role) => (
              <span className="rounded-md bg-stone-100 px-2 py-1 text-xs font-medium text-stone-600" key={role.id}>
                {role.name}
              </span>
            ))
          ) : (
            <span className="text-sm text-stone-500">Chưa gắn role</span>
          )}
        </div>
      </td>
      <td className="px-4 py-4">
        <StatusBadge tone={admin.isActive ? 'green' : 'red'}>{admin.isActive ? 'Active' : 'Inactive'}</StatusBadge>
      </td>
      <td className="px-4 py-4 text-xs leading-5 text-stone-500">
        <p>{formatDateTime(admin.lastLoginAtUtc)}</p>
        <p>Created: {formatDateTime(admin.createdAtUtc)}</p>
      </td>
      <td className="px-4 py-4">
        <div className="flex flex-wrap justify-end gap-2">
          <LinkButton
            className="h-9 px-3"
            leftIcon={<Edit3 size={15} />}
            to={APP_ROUTES.adminEdit(admin.id)}
            variant="secondary"
          >
            Sửa
          </LinkButton>
          {isConfirmingDelete ? (
            <ConfirmInlineActions
              isLoading={isDeleting}
              loadingLabel="Đang vô hiệu"
              onCancel={onCancelDelete}
              onConfirm={() => onConfirmDelete(admin.id)}
            />
          ) : (
            <Button
              className="h-9 px-3"
              disabled={!admin.isActive}
              leftIcon={<Power size={15} />}
              onClick={() => onRequestDelete(admin.id)}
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

function AdminTableSkeleton() {
  return (
    <div className="divide-y divide-stone-100">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="grid gap-4 p-4 lg:grid-cols-[1fr_220px_160px_220px]" key={index}>
          <div className="h-12 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-12 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-12 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-12 animate-pulse rounded-lg bg-stone-100" />
        </div>
      ))}
    </div>
  );
}
