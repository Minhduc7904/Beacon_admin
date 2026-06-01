import { ShieldCheck } from 'lucide-react';
import { selectIsSidebarCollapsed } from '@/features/admin-layout/store/adminLayoutSlice';
import { useCurrentAdminMe } from '@/features/auth/hooks/useCurrentAdminMe';
import { useAppSelector } from '@/store/hooks';

export function CurrentAdminSidebarCard() {
  const isSidebarCollapsed = useAppSelector(selectIsSidebarCollapsed);
  const { currentAdminError, currentAdminStatus, user } = useCurrentAdminMe();
  const initial = (user?.fullName ?? user?.username ?? 'B').slice(0, 1).toUpperCase();
  const primaryRole = user?.roles[0] ?? 'Admin';
  const isLoadingWithoutUser = currentAdminStatus === 'loading' && !user;

  return (
    <div
      className={[
        'mb-3 rounded-lg border border-stone-200 bg-white p-3 transition duration-200 hover:border-stone-300',
        isSidebarCollapsed ? 'lg:grid lg:place-items-center lg:p-2.5' : '',
      ].join(' ')}
      title={isSidebarCollapsed ? user?.fullName ?? 'Beacon Admin' : undefined}
    >
      {isSidebarCollapsed ? (
        <div className="hidden h-8 w-8 place-items-center rounded-md bg-stone-100 text-xs font-semibold text-stone-700 lg:grid">
          {initial}
        </div>
      ) : null}

      <div
        className={[
          'overflow-hidden transition-[opacity,width,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          isSidebarCollapsed ? 'lg:w-0 lg:-translate-x-2 lg:opacity-0' : 'lg:w-full lg:translate-x-0 lg:opacity-100',
        ].join(' ')}
      >
        {isLoadingWithoutUser ? (
          <div className="space-y-2">
            <div className="h-4 w-32 animate-pulse rounded bg-stone-100" />
            <div className="h-3 w-24 animate-pulse rounded bg-stone-100" />
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-stone-100 text-xs font-semibold text-stone-700">
                {initial}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-stone-950">{user?.fullName ?? 'Beacon Admin'}</p>
                <p className="mt-0.5 truncate text-xs text-stone-500">{user?.username ?? 'admin'}</p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-stone-100 pt-3">
              <span className="inline-flex min-w-0 items-center gap-1.5 rounded-md bg-stone-100 px-2 py-1 text-xs font-medium text-stone-600">
                <ShieldCheck size={13} />
                <span className="truncate">{primaryRole}</span>
              </span>
              <span className="font-mono text-xs font-semibold tabular-nums text-stone-500">
                {user?.permissions.length ?? 0} quyền
              </span>
            </div>

            {currentAdminError ? (
              <p className="mt-2 line-clamp-2 text-xs leading-5 text-red-700">{currentAdminError.message}</p>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
