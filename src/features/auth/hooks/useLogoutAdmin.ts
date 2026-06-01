import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { logoutAdmin } from '@/features/auth/store/authSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useLogoutAdmin() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authStatus = useAppSelector((state) => state.auth.status);

  const logout = useCallback(async () => {
    await dispatch(logoutAdmin());
    navigate(APP_ROUTES.login);
  }, [dispatch, navigate]);

  return {
    isLoggingOut: authStatus === 'loading',
    logout,
  };
}
