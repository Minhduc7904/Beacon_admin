import { Bell, Menu } from 'lucide-react';
import {
  openSidebar,
  selectIsSidebarCollapsed,
  toggleSidebarCollapsed,
} from '@/features/admin-layout/store/adminLayoutSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function AdminTopBar() {
  const dispatch = useAppDispatch();
  const isSidebarCollapsed = useAppSelector(selectIsSidebarCollapsed);

  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-[#f7f6f3]/85 backdrop-blur-xl">
      <div className="flex h-20 items-center gap-4 px-4 sm:px-6">
        <button
          aria-label="Mở menu"
          className="cursor-pointer rounded-lg border border-stone-200 bg-white p-2.5 text-stone-700 transition hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-stone-200 lg:hidden"
          onClick={() => dispatch(openSidebar())}
          type="button"
        >
          <Menu size={20} />
        </button>

        <button
          aria-label={isSidebarCollapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
          className="hidden cursor-pointer rounded-lg border border-stone-200 bg-white p-2.5 text-stone-700 transition hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-stone-200 lg:inline-flex"
          onClick={() => dispatch(toggleSidebarCollapsed())}
          type="button"
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone-400">Beacon admin</p>
          <h1 className="mt-1 truncate text-lg font-semibold tracking-normal text-stone-950">
            Bảng điều khiển quản trị
          </h1>
        </div>

        <button
          aria-label="Thông báo"
          className="cursor-pointer rounded-lg border border-stone-200 bg-white p-2.5 text-stone-700 transition hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-stone-200"
          type="button"
        >
          <Bell size={19} />
        </button>
      </div>
    </header>
  );
}
