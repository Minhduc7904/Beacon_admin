import { useCallback, useEffect, useMemo } from 'react';
import { fetchManagedPosts } from '@/features/posts/store/postsSlice';
import type { ListManagedPostsQuery } from '@/features/posts/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useManagedPosts(query: ListManagedPostsQuery) {
  const dispatch = useAppDispatch();
  const { error, items, listStatus, pagination } = useAppSelector((state) => state.posts);
  const normalizedQuery = useMemo(
    () => ({
      isDeleted: query.isDeleted,
      page: query.page,
      pageSize: query.pageSize,
      search: query.search?.trim() || undefined,
    }),
    [query.isDeleted, query.page, query.pageSize, query.search],
  );

  useEffect(() => {
    void dispatch(fetchManagedPosts(normalizedQuery));
  }, [dispatch, normalizedQuery]);

  const refresh = useCallback(() => dispatch(fetchManagedPosts(normalizedQuery)), [dispatch, normalizedQuery]);

  return {
    error,
    isLoading: listStatus === 'loading',
    items,
    pagination,
    refresh,
    status: listStatus,
  };
}
