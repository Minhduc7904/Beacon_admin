import { useCallback, useEffect } from 'react';
import { fetchServerHealthCheck } from '@/features/health-checks/store/healthChecksSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useServerHealthCheck() {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.healthChecks.server);

  useEffect(() => {
    void dispatch(fetchServerHealthCheck());
  }, [dispatch]);

  const refresh = useCallback(() => dispatch(fetchServerHealthCheck()), [dispatch]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
