import { useCallback, useEffect, useMemo } from 'react';
import { fetchAdmins } from '@/features/admins/store/adminsSlice';
import type { ListAdminsQuery } from '@/features/admins/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useAdmins(query: ListAdminsQuery) {
  const dispatch = useAppDispatch();
  const { error, items, listStatus, pagination } = useAppSelector((state) => state.admins);
  const normalizedQuery = useMemo(
    () => ({
      page: query.page,
      pageSize: query.pageSize,
      search: query.search?.trim() || undefined,
    }),
    [query.page, query.pageSize, query.search],
  );

  useEffect(() => {
    void dispatch(fetchAdmins(normalizedQuery));
  }, [dispatch, normalizedQuery]);

  const refresh = useCallback(() => {
    return dispatch(fetchAdmins(normalizedQuery));
  }, [dispatch, normalizedQuery]);

  return {
    error,
    isLoading: listStatus === 'loading',
    items,
    pagination,
    refresh,
    status: listStatus,
  };
}
