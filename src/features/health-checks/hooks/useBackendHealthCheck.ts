import { useCallback, useEffect } from 'react';
import { fetchBackendHealthCheck } from '@/features/health-checks/store/healthChecksSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useBackendHealthCheck() {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.healthChecks.backend);

  useEffect(() => {
    void dispatch(fetchBackendHealthCheck());
  }, [dispatch]);

  const refresh = useCallback(() => dispatch(fetchBackendHealthCheck()), [dispatch]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
