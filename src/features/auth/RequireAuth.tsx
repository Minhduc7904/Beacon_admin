import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { useCurrentAdminMe } from '@/features/auth/hooks/useCurrentAdminMe';
import { useAppSelector } from '@/store/hooks';

export function RequireAuth() {
  const token = useAppSelector((state) => state.auth.accessToken);
  const location = useLocation();
  useCurrentAdminMe({ enabled: Boolean(token) });

  if (!token) {
    return <Navigate replace state={{ from: location }} to={APP_ROUTES.login} />;
  }

  return <Outlet />;
}
