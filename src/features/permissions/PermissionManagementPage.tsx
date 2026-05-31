import { Edit3, KeyRound, Plus, RefreshCw, Search, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { APP_ROUTES } from '@/config/routes';
import { PermissionGroupDropdown } from '@/features/permissions/components/PermissionGroupDropdown';
import { usePermissions } from '@/features/permissions/hooks/usePermissions';
import { deletePermission } from '@/features/permissions/store/permissionsSlice';
import type { Permission } from '@/features/permissions/types';
import { Button } from '@/shared/components/Button';
import { LinkButton } from '@/shared/components/LinkButton';
import { Pagination } from '@/shared/components/Pagination';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

const DEFAULT_PAGE_SIZE = 20;

export function PermissionManagementPage() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.permissions.mutationStatus);
  const [searchInput, setSearchInput] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);
  const debouncedSearch = useDebounce(searchInput.trim());
  const { isLoading, items, pagination, refresh } = usePermissions({
    group: selectedGroup || undefined,
    page,
    pageSize,
    search: debouncedSearch || undefined,
  });
  const isMutating = mutationStatus === 'loading';

  const refreshPermissions = () => {
    void refresh();
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    setPage(1);
  };

  const handleGroupChange = (value: string) => {
    setSelectedGroup(value);
    setPage(1);
  };

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(1);
  };

  const handleDelete = async (id: string) => {
    const result = await dispatch(deletePermission(id));

    if (deletePermission.fulfilled.match(result)) {
      setDeleteCandidateId(null);

      if (items.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        refreshPermissions();
      }
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.04)]">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-stone-500">Quản trị truy cập</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Quản lý quyền</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
              Permission code được phân trang, tìm kiếm và lọc nhóm trực tiếp từ API để dữ liệu luôn đúng theo backend.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              disabled={isLoading}
              leftIcon={<RefreshCw size={17} />}
              onClick={refreshPermissions}
              variant="secondary"
            >
              Tải lại
            </Button>
            <LinkButton leftIcon={<Plus size={18} />} to={APP_ROUTES.permissionsCreate}>
              Tạo quyền
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-stone-200 bg-white">
        <div className="grid gap-4 border-b border-stone-200 p-4 lg:grid-cols-[minmax(260px,360px)_260px_1fr] lg:items-end">
          <div className="relative">
            <label className="mb-2 block text-sm font-medium text-stone-800" htmlFor="permission-search">
              Tìm kiếm
            </label>
            <Search className="absolute left-3 top-[42px] text-stone-400" size={18} />
            <input
              className="h-11 w-full rounded-lg border border-stone-200 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-stone-900 focus:ring-4 focus:ring-stone-200/70"
              id="permission-search"
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Tìm theo tên hoặc mô tả"
              type="search"
              value={searchInput}
            />
          </div>

          <PermissionGroupDropdown disabled={isLoading} onChange={handleGroupChange} value={selectedGroup} />

          <p className="text-sm text-stone-500 lg:justify-self-end">
            <span className="font-semibold tabular-nums text-stone-950">{pagination.totalCount}</span> quyền
          </p>
        </div>

        {isLoading ? (
          <PermissionTableSkeleton />
        ) : items.length ? (
          <div className="divide-y divide-stone-100">
            {items.map((permission) => (
              <PermissionRow
                deleteCandidateId={deleteCandidateId}
                isDeleting={isMutating}
                key={permission.id}
                onCancelDelete={() => setDeleteCandidateId(null)}
                onConfirmDelete={() => void handleDelete(permission.id)}
                onRequestDelete={() => setDeleteCandidateId(permission.id)}
                permission={permission}
              />
            ))}
          </div>
        ) : (
          <div className="grid min-h-72 place-items-center p-8 text-center">
            <div>
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
                <KeyRound size={22} />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-stone-950">Chưa có quyền phù hợp</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500">
                Tạo quyền mới hoặc đổi từ khóa, nhóm lọc để xem dữ liệu khác.
              </p>
            </div>
          </div>
        )}

        <Pagination
          hasNextPage={pagination.hasNextPage}
          hasPreviousPage={pagination.hasPreviousPage}
          isLoading={isLoading}
          onPageChange={setPage}
          onPageSizeChange={handlePageSizeChange}
          page={pagination.page}
          pageSize={pagination.pageSize}
          totalCount={pagination.totalCount}
          totalPages={pagination.totalPages}
        />
      </section>
    </div>
  );
}

type PermissionRowProps = {
  deleteCandidateId: string | null;
  isDeleting: boolean;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
  onRequestDelete: () => void;
  permission: Permission;
};

function PermissionRow({
  deleteCandidateId,
  isDeleting,
  onCancelDelete,
  onConfirmDelete,
  onRequestDelete,
  permission,
}: PermissionRowProps) {
  const isConfirmingDelete = deleteCandidateId === permission.id;

  return (
    <article className="grid gap-4 p-4 transition hover:bg-stone-50/70 lg:grid-cols-[1fr_180px_220px] lg:items-center">
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-stone-100 text-stone-600">
            <KeyRound size={18} />
          </div>
          <div className="min-w-0">
            <p className="truncate font-mono text-sm font-semibold text-stone-950">{permission.name}</p>
            <p className="mt-1 line-clamp-1 text-sm text-stone-500">{permission.description ?? 'Chưa có mô tả'}</p>
          </div>
        </div>
      </div>
      <div>
        <span className="inline-flex rounded-md bg-stone-100 px-2 py-1 text-xs font-medium text-stone-600">
          {permission.group ?? 'Không có nhóm'}
        </span>
      </div>
      <div className="flex flex-wrap justify-start gap-2 lg:justify-end">
        <LinkButton
          className="h-9 px-3"
          leftIcon={<Edit3 size={15} />}
          to={APP_ROUTES.permissionEdit(permission.id)}
          variant="secondary"
        >
          Sửa
        </LinkButton>
        {isConfirmingDelete ? (
          <>
            <Button
              className="h-9 px-3"
              isLoading={isDeleting}
              loadingLabel="Đang xóa"
              onClick={onConfirmDelete}
              variant="danger"
            >
              Xác nhận
            </Button>
            <Button className="h-9 px-3" leftIcon={<X size={15} />} onClick={onCancelDelete} variant="secondary">
              Hủy
            </Button>
          </>
        ) : (
          <Button className="h-9 px-3" leftIcon={<Trash2 size={15} />} onClick={onRequestDelete} variant="secondary">
            Xóa
          </Button>
        )}
      </div>
    </article>
  );
}

function PermissionTableSkeleton() {
  return (
    <div className="divide-y divide-stone-100">
      {Array.from({ length: 5 }).map((_, index) => (
        <div className="grid gap-4 p-4 lg:grid-cols-[1fr_180px_220px]" key={index}>
          <div className="h-12 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-10 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-10 animate-pulse rounded-lg bg-stone-100" />
        </div>
      ))}
    </div>
  );
}
