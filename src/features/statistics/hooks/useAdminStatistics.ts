import { useCallback, useEffect } from 'react';
import { fetchAdminStatistics } from '@/features/statistics/store/statisticsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useAdminStatistics() {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.statistics.admins);

  useEffect(() => {
    void dispatch(fetchAdminStatistics());
  }, [dispatch]);

  const refresh = useCallback(() => dispatch(fetchAdminStatistics()), [dispatch]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
