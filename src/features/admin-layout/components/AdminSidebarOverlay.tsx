import { closeSidebar, selectIsSidebarOpen } from '@/features/admin-layout/store/adminLayoutSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function AdminSidebarOverlay() {
  const dispatch = useAppDispatch();
  const isSidebarOpen = useAppSelector(selectIsSidebarOpen);

  return (
    <div
      aria-hidden="true"
      className={[
        'fixed inset-0 z-30 bg-stone-950/35 backdrop-blur-sm transition-[opacity,backdrop-filter] duration-300 lg:hidden',
        isSidebarOpen ? 'opacity-100' : 'pointer-events-none opacity-0 backdrop-blur-none',
      ].join(' ')}
      onClick={() => dispatch(closeSidebar())}
    />
  );
}
