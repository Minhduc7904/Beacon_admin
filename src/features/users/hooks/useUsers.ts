import { useCallback, useEffect, useMemo } from 'react';
import { fetchUsers } from '@/features/users/store/usersSlice';
import type { ListUsersQuery } from '@/features/users/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useUsers(query: ListUsersQuery) {
  const dispatch = useAppDispatch();
  const { error, items, listStatus, pagination } = useAppSelector((state) => state.users);
  const normalizedQuery = useMemo(
    () => ({
      page: query.page,
      pageSize: query.pageSize,
      search: query.search?.trim() || undefined,
    }),
    [query.page, query.pageSize, query.search],
  );

  useEffect(() => {
    void dispatch(fetchUsers(normalizedQuery));
  }, [dispatch, normalizedQuery]);

  const refresh = useCallback(() => {
    return dispatch(fetchUsers(normalizedQuery));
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
