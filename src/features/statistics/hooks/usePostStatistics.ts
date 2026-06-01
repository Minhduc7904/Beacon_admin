import { useCallback, useEffect } from 'react';
import { fetchPostStatistics } from '@/features/statistics/store/statisticsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function usePostStatistics() {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.statistics.posts);

  useEffect(() => {
    void dispatch(fetchPostStatistics());
  }, [dispatch]);

  const refresh = useCallback(() => dispatch(fetchPostStatistics()), [dispatch]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
