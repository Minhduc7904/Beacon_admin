import { selectIsSidebarCollapsed } from '@/features/admin-layout/store/adminLayoutSlice';
import { CurrentAdminSidebarCard } from '@/features/auth/components/CurrentAdminSidebarCard';
import { LogoutButton } from '@/features/auth/components/LogoutButton';
import { useAppSelector } from '@/store/hooks';

export function AuthSidebarFooter() {
  const isSidebarCollapsed = useAppSelector(selectIsSidebarCollapsed);

  return (
    <div
      className={[
        'border-t border-stone-200 p-4 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        isSidebarCollapsed ? 'lg:p-3' : 'p-4',
      ].join(' ')}
    >
      <CurrentAdminSidebarCard />
      <LogoutButton />
    </div>
  );
}
