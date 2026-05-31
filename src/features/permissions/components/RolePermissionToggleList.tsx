import { KeyRound, RefreshCw } from 'lucide-react';
import { useEffect, useMemo, useRef } from 'react';
import { DEFAULT_PERMISSIONS_PAGE_SIZE, usePermissions } from '@/features/permissions/hooks/usePermissions';
import type { Permission } from '@/features/permissions/types';
import { Button } from '@/shared/components/Button';
import { PermissionToggleSwitch } from '@/features/permissions/components/PermissionToggleSwitch';

type RolePermissionToggleListProps = {
  description?: string;
  disabled?: boolean;
  onTogglePermission: (permissionId: string) => void | Promise<void>;
  selectedPermissionIds: string[];
  title?: string;
  togglingPermissionId?: string | null;
  variant?: 'section' | 'embedded';
};

export function RolePermissionToggleList({
  description = 'Bật hoặc tắt permission để cập nhật quyền được gắn với role.',
  disabled = false,
  onTogglePermission,
  selectedPermissionIds,
  title = 'Permission của role',
  togglingPermissionId = null,
  variant = 'section',
}: RolePermissionToggleListProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const selectedIds = useMemo(() => new Set(selectedPermissionIds), [selectedPermissionIds]);
  const {
    error,
    hasError,
    isInitialLoading,
    isLoading,
    isLoadingMore,
    items,
    loadNextPage,
    pagination,
    refresh,
  } = usePermissions({
    mode: 'infinite',
    pageSize: DEFAULT_PERMISSIONS_PAGE_SIZE,
  });

  useEffect(() => {
    const root = scrollContainerRef.current;
    const sentinel = sentinelRef.current;

    if (!root || !sentinel || !pagination.hasNextPage) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          void loadNextPage();
        }
      },
      {
        root,
        rootMargin: '120px 0px',
        threshold: 0,
      },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [loadNextPage, pagination.hasNextPage]);

  const wrapperClassName =
    variant === 'section'
      ? 'rounded-lg border border-stone-200 bg-white p-5'
      : 'rounded-lg bg-stone-50/60 p-4';

  return (
    <section className={wrapperClassName}>
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-medium text-stone-500">Danh sách permission</p>
          <h2 className="mt-2 text-xl font-semibold text-stone-950">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-500">{description}</p>
          <p className="mt-2 text-sm text-stone-500">
            <span className="font-semibold tabular-nums text-stone-950">{selectedPermissionIds.length}</span> đã bật
            trên <span className="font-semibold tabular-nums text-stone-950">{pagination.totalCount}</span> quyền
          </p>
        </div>

        <Button disabled={isLoading} leftIcon={<RefreshCw size={17} />} onClick={() => void refresh()} variant="secondary">
          Tải lại
        </Button>
      </div>

      <div
        className="mt-4 max-h-[520px] overflow-y-auto rounded-lg border border-stone-200 bg-white"
        ref={scrollContainerRef}
      >
        {isInitialLoading ? (
          <PermissionListSkeleton />
        ) : hasError ? (
          <div className="grid min-h-60 place-items-center p-6 text-center">
            <div>
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
                <KeyRound size={22} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-stone-950">Không tải được permission</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500">
                {error?.message ?? 'Vui lòng tải lại danh sách permission.'}
              </p>
            </div>
          </div>
        ) : items.length ? (
          <div className="divide-y divide-stone-100">
            {items.map((permission) => (
              <PermissionToggleRow
                disabled={disabled}
                isSelected={selectedIds.has(permission.id)}
                isToggling={togglingPermissionId === permission.id}
                key={permission.id}
                onTogglePermission={onTogglePermission}
                permission={permission}
              />
            ))}
            {pagination.hasNextPage ? (
              <div className="grid min-h-14 place-items-center px-4 py-3 text-sm text-stone-500" ref={sentinelRef}>
                {isLoadingMore ? 'Đang tải thêm...' : null}
              </div>
            ) : (
              <div className="px-4 py-3 text-center text-xs font-medium text-stone-400">Đã tải hết permission</div>
            )}
          </div>
        ) : (
          <div className="grid min-h-60 place-items-center p-6 text-center">
            <div>
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
                <KeyRound size={22} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-stone-950">Chưa có permission</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500">
                Tạo permission trước khi gắn vào role.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

type PermissionToggleRowProps = {
  disabled: boolean;
  isSelected: boolean;
  isToggling: boolean;
  onTogglePermission: (permissionId: string) => void | Promise<void>;
  permission: Permission;
};

function PermissionToggleRow({
  disabled,
  isSelected,
  isToggling,
  onTogglePermission,
  permission,
}: PermissionToggleRowProps) {
  return (
    <article className="flex items-center justify-between gap-4 p-4 transition hover:bg-stone-50/70">
      <div className="flex min-w-0 items-center gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-stone-100 text-stone-600">
          <KeyRound size={18} />
        </div>
        <div className="min-w-0">
          <p className="truncate font-mono text-sm font-semibold text-stone-950">{permission.name}</p>
          <p className="mt-1 line-clamp-1 text-sm text-stone-500">{permission.description ?? 'Chưa có mô tả'}</p>
          <span className="mt-2 inline-flex rounded-md bg-stone-100 px-2 py-1 text-xs font-medium text-stone-600">
            {permission.group ?? 'Không có nhóm'}
          </span>
        </div>
      </div>

      <PermissionToggleSwitch
        checked={isSelected}
        disabled={disabled}
        isLoading={isToggling}
        label={`${isSelected ? 'Gỡ' : 'Gắn'} permission ${permission.name}`}
        onChange={() => void onTogglePermission(permission.id)}
      />
    </article>
  );
}

function PermissionListSkeleton() {
  return (
    <div className="divide-y divide-stone-100">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="flex items-center justify-between gap-4 p-4" key={index}>
          <div className="flex flex-1 items-center gap-3">
            <div className="h-10 w-10 animate-pulse rounded-lg bg-stone-100" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-4 w-2/5 animate-pulse rounded bg-stone-100" />
              <div className="h-4 w-3/5 animate-pulse rounded bg-stone-100" />
            </div>
          </div>
          <div className="h-7 w-12 animate-pulse rounded-full bg-stone-100" />
        </div>
      ))}
    </div>
  );
}
