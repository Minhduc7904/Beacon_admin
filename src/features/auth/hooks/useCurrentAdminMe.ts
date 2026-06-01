import { useCallback, useEffect } from 'react';
import { fetchCurrentAdmin } from '@/features/auth/store/authSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

type UseCurrentAdminMeOptions = {
  enabled?: boolean;
};

export function useCurrentAdminMe({ enabled = false }: UseCurrentAdminMeOptions = {}) {
  const dispatch = useAppDispatch();
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const currentAdminError = useAppSelector((state) => state.auth.currentAdminError);
  const currentAdminStatus = useAppSelector((state) => state.auth.currentAdminStatus);
  const user = useAppSelector((state) => state.auth.user);
  const shouldFetchCurrentAdmin = Boolean(accessToken) && currentAdminStatus === 'idle';

  useEffect(() => {
    if (enabled && shouldFetchCurrentAdmin) {
      void dispatch(fetchCurrentAdmin());
    }
  }, [dispatch, enabled, shouldFetchCurrentAdmin]);

  const fetchMe = useCallback(() => {
    return dispatch(fetchCurrentAdmin());
  }, [dispatch]);

  return {
    currentAdminError,
    currentAdminStatus,
    fetchMe,
    hasFetchedCurrentAdmin: currentAdminStatus === 'succeeded',
    isCurrentAdminLoading: currentAdminStatus === 'loading',
    shouldFetchCurrentAdmin,
    user,
  };
}
