import { useCallback, useEffect } from 'react';
import { fetchReportStatistics } from '@/features/statistics/store/statisticsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useReportStatistics() {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.statistics.reports);

  useEffect(() => {
    void dispatch(fetchReportStatistics());
  }, [dispatch]);

  const refresh = useCallback(() => dispatch(fetchReportStatistics()), [dispatch]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
