import { AdminSidebarHeader } from '@/features/admin-layout/components/AdminSidebarHeader';
import { AdminSidebarNavigation } from '@/features/admin-layout/components/AdminSidebarNavigation';
import { AdminUserPanel } from '@/features/admin-layout/components/AdminUserPanel';
import { selectIsSidebarCollapsed, selectIsSidebarOpen } from '@/features/admin-layout/store/adminLayoutSlice';
import type { AuthUser } from '@/features/auth/types';
import { useAppSelector } from '@/store/hooks';

type AdminSidebarProps = {
  onLogout: () => void;
  user: AuthUser | null;
};

export function AdminSidebar({ onLogout, user }: AdminSidebarProps) {
  const isSidebarCollapsed = useAppSelector(selectIsSidebarCollapsed);
  const isSidebarOpen = useAppSelector(selectIsSidebarOpen);

  return (
    <aside
      className={[
        'fixed inset-y-0 left-0 z-40 flex w-[304px] flex-col border-r border-stone-200 bg-[#fbfbfa]',
        'shadow-[24px_0_80px_rgba(28,25,23,0.06)] lg:shadow-none',
        'transition-[width,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform lg:translate-x-0',
        isSidebarCollapsed ? 'lg:w-[88px]' : 'lg:w-[304px]',
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full',
      ].join(' ')}
    >
      <AdminSidebarHeader />
      <AdminSidebarNavigation />
      <AdminUserPanel onLogout={onLogout} user={user} />
    </aside>
  );
}
