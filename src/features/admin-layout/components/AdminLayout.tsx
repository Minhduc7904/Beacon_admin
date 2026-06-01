import { Outlet } from 'react-router-dom';
import { AdminSidebar } from '@/features/admin-layout/components/AdminSidebar';
import { AdminSidebarOverlay } from '@/features/admin-layout/components/AdminSidebarOverlay';
import { AdminTopBar } from '@/features/admin-layout/components/AdminTopBar';
import { selectIsSidebarCollapsed } from '@/features/admin-layout/store/adminLayoutSlice';
import { useAppSelector } from '@/store/hooks';

export function AdminLayout() {
  const isSidebarCollapsed = useAppSelector(selectIsSidebarCollapsed);

  return (
    <div className="min-h-dvh bg-[#f7f6f3] text-stone-950">
      <AdminSidebarOverlay />
      <AdminSidebar />

      <div
        className={[
          'transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
          isSidebarCollapsed ? 'lg:pl-[88px]' : 'lg:pl-[304px]',
        ].join(' ')}
      >
        <AdminTopBar />
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
