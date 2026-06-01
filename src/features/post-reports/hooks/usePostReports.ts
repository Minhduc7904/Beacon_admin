import { useCallback, useEffect, useMemo } from 'react';
import { fetchPostReports } from '@/features/post-reports/store/postReportsSlice';
import type { ListPostReportsQuery } from '@/features/post-reports/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function usePostReports(query: ListPostReportsQuery) {
  const dispatch = useAppDispatch();
  const { error, items, listStatus, pagination } = useAppSelector((state) => state.postReports);
  const normalizedQuery = useMemo(
    () => ({
      page: query.page,
      pageSize: query.pageSize,
      search: query.search?.trim() || undefined,
      status: query.status?.trim() || undefined,
    }),
    [query.page, query.pageSize, query.search, query.status],
  );

  useEffect(() => {
    void dispatch(fetchPostReports(normalizedQuery));
  }, [dispatch, normalizedQuery]);

  const refresh = useCallback(() => dispatch(fetchPostReports(normalizedQuery)), [dispatch, normalizedQuery]);

  return {
    error,
    isLoading: listStatus === 'loading',
    items,
    pagination,
    refresh,
    status: listStatus,
  };
}
