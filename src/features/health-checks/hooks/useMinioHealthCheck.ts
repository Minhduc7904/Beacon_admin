import { useCallback, useEffect } from 'react';
import { fetchMinioHealthCheck } from '@/features/health-checks/store/healthChecksSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useMinioHealthCheck() {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.healthChecks.minio);

  useEffect(() => {
    void dispatch(fetchMinioHealthCheck());
  }, [dispatch]);

  const refresh = useCallback(() => dispatch(fetchMinioHealthCheck()), [dispatch]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
