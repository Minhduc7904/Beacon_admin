import { LogOut } from 'lucide-react';
import { selectIsSidebarCollapsed } from '@/features/admin-layout/store/adminLayoutSlice';
import type { AuthUser } from '@/features/auth/types';
import { Button } from '@/shared/components/Button';
import { useAppSelector } from '@/store/hooks';

type AdminUserPanelProps = {
  onLogout: () => void;
  user: AuthUser | null;
};

export function AdminUserPanel({ onLogout, user }: AdminUserPanelProps) {
  const isSidebarCollapsed = useAppSelector(selectIsSidebarCollapsed);
  const initial = (user?.fullName ?? 'B').slice(0, 1).toUpperCase();

  return (
    <div
      className={[
        'border-t border-stone-200 p-4 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        isSidebarCollapsed ? 'lg:p-3' : 'p-4',
      ].join(' ')}
    >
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
          <p className="truncate text-sm font-semibold text-stone-950">{user?.fullName ?? 'Beacon Admin'}</p>
          <p className="mt-1 truncate text-xs text-stone-500">{user?.username ?? 'admin'}</p>
        </div>
      </div>
      <Button
        className={isSidebarCollapsed ? 'lg:px-0' : ''}
        fullWidth
        leftIcon={<LogOut size={17} />}
        onClick={onLogout}
        title="Đăng xuất"
        variant="secondary"
      >
        <span className={isSidebarCollapsed ? 'lg:hidden' : ''}>Đăng xuất</span>
      </Button>
    </div>
  );
}
