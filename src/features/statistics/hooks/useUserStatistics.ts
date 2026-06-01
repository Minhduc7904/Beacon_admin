import { useCallback, useEffect } from 'react';
import { fetchUserStatistics } from '@/features/statistics/store/statisticsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useUserStatistics() {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.statistics.users);

  useEffect(() => {
    void dispatch(fetchUserStatistics());
  }, [dispatch]);

  const refresh = useCallback(() => dispatch(fetchUserStatistics()), [dispatch]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
