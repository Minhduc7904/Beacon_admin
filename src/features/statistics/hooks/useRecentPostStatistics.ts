import { useCallback, useEffect } from 'react';
import { fetchRecentPostStatistics } from '@/features/statistics/store/statisticsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useRecentPostStatistics() {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.statistics.recentPosts);

  useEffect(() => {
    void dispatch(fetchRecentPostStatistics());
  }, [dispatch]);

  const refresh = useCallback(() => dispatch(fetchRecentPostStatistics()), [dispatch]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
