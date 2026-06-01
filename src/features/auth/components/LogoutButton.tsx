import { LogOut } from 'lucide-react';
import { selectIsSidebarCollapsed } from '@/features/admin-layout/store/adminLayoutSlice';
import { useLogoutAdmin } from '@/features/auth/hooks/useLogoutAdmin';
import { Button } from '@/shared/components/Button';
import { useAppSelector } from '@/store/hooks';

export function LogoutButton() {
  const isSidebarCollapsed = useAppSelector(selectIsSidebarCollapsed);
  const { isLoggingOut, logout } = useLogoutAdmin();

  return (
    <Button
      className={isSidebarCollapsed ? 'lg:px-0' : ''}
      fullWidth
      isLoading={isLoggingOut}
      leftIcon={<LogOut size={17} />}
      loadingLabel="Đang đăng xuất"
      onClick={() => void logout()}
      title="Đăng xuất"
      variant="secondary"
    >
      <span className={isSidebarCollapsed ? 'lg:hidden' : ''}>Đăng xuất</span>
    </Button>
  );
}
