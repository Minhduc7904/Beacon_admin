import { X } from 'lucide-react';
import { env } from '@/config/env';
import { closeSidebar, selectIsSidebarCollapsed } from '@/features/admin-layout/store/adminLayoutSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function AdminSidebarHeader() {
  const dispatch = useAppDispatch();
  const isSidebarCollapsed = useAppSelector(selectIsSidebarCollapsed);

  return (
    <div
      className={[
        'flex h-20 items-center justify-between border-b border-stone-200 px-5 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        isSidebarCollapsed ? 'lg:px-4' : '',
      ].join(' ')}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-stone-200 bg-white text-sm font-semibold shadow-[0_8px_30px_rgba(28,25,23,0.05)]">
          B
        </div>
        <div
          className={[
            'min-w-0 overflow-hidden transition-[opacity,width,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
            isSidebarCollapsed ? 'lg:w-0 lg:-translate-x-2 lg:opacity-0' : 'lg:w-[190px] lg:translate-x-0 lg:opacity-100',
          ].join(' ')}
        >
          <p className="truncate text-sm font-semibold text-stone-950">{env.appName}</p>
          <p className="text-xs text-stone-500">Administration</p>
        </div>
      </div>
      <button
        aria-label="Đóng menu"
        className="cursor-pointer rounded-md p-2 text-stone-500 transition hover:bg-stone-100 hover:text-stone-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-stone-200 lg:hidden"
        onClick={() => dispatch(closeSidebar())}
        type="button"
      >
        <X size={19} />
      </button>
    </div>
  );
}
