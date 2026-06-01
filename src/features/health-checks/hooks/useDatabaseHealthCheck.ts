import { useCallback, useEffect } from 'react';
import { fetchDatabaseHealthCheck } from '@/features/health-checks/store/healthChecksSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useDatabaseHealthCheck() {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.healthChecks.database);

  useEffect(() => {
    void dispatch(fetchDatabaseHealthCheck());
  }, [dispatch]);

  const refresh = useCallback(() => dispatch(fetchDatabaseHealthCheck()), [dispatch]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
