import { useCallback, useEffect, useMemo } from 'react';
import { fetchAdminActivityStatistics } from '@/features/statistics/store/statisticsSlice';
import type { AdminActivityStatisticsQuery } from '@/features/statistics/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useAdminActivityStatistics(query: AdminActivityStatisticsQuery = {}) {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.statistics.adminActivity);
  const normalizedQuery = useMemo(
    () => ({
      fromUtc: query.fromUtc,
      toUtc: query.toUtc,
    }),
    [query.fromUtc, query.toUtc],
  );

  useEffect(() => {
    void dispatch(fetchAdminActivityStatistics(normalizedQuery));
  }, [dispatch, normalizedQuery]);

  const refresh = useCallback(() => dispatch(fetchAdminActivityStatistics(normalizedQuery)), [dispatch, normalizedQuery]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
