import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchPermissions } from '@/features/permissions/store/permissionsSlice';
import type { ListPermissionsQuery, Permission } from '@/features/permissions/types';
import type { ApiErrorPayload, PaginationMeta } from '@/services/apiTypes';
import { useAppDispatch } from '@/store/hooks';

export const DEFAULT_PERMISSIONS_PAGE_SIZE = 20;

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
type PermissionLoadMode = 'replace' | 'infinite';

type UsePermissionsOptions = Omit<ListPermissionsQuery, 'page'> & {
  enabled?: boolean;
  mode?: PermissionLoadMode;
  page?: number;
};

const createInitialPagination = (pageSize: number): PaginationMeta => ({
  totalCount: 0,
  page: 1,
  pageSize,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
});

export function usePermissions({
  enabled = true,
  group,
  mode = 'replace',
  page = 1,
  pageSize = DEFAULT_PERMISSIONS_PAGE_SIZE,
  search,
}: UsePermissionsOptions = {}) {
  const dispatch = useAppDispatch();
  const requestIdRef = useRef(0);
  const [items, setItems] = useState<Permission[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>(() => createInitialPagination(pageSize));
  const [status, setStatus] = useState<RequestStatus>('idle');
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<ApiErrorPayload | null>(null);
  const normalizedSearch = search?.trim() || undefined;
  const normalizedGroup = group?.trim() || undefined;

  const fetchPage = useCallback(
    async (targetPage: number, append: boolean) => {
      if (!enabled) {
        return false;
      }

      const requestId = requestIdRef.current + 1;
      requestIdRef.current = requestId;
      setError(null);

      if (append) {
        setIsLoadingMore(true);
      } else {
        setStatus('loading');
        setIsLoadingMore(false);
      }

      const result = await dispatch(
        fetchPermissions({
          page: targetPage,
          pageSize,
          search: normalizedSearch,
          group: normalizedGroup,
        }),
      );

      if (requestId !== requestIdRef.current) {
        return false;
      }

      if (fetchPermissions.fulfilled.match(result)) {
        setStatus('succeeded');
        setPagination(toPaginationMeta(result.payload));
        setItems((currentItems) =>
          append ? mergePermissions(currentItems, result.payload.items) : result.payload.items,
        );
        setIsLoadingMore(false);
        return true;
      }

      setStatus('failed');
      setError(result.payload ?? null);
      setIsLoadingMore(false);
      return false;
    },
    [dispatch, enabled, normalizedGroup, normalizedSearch, pageSize],
  );

  useEffect(() => {
    if (!enabled) {
      setStatus('idle');
      return;
    }

    void fetchPage(mode === 'infinite' ? 1 : page, false);
  }, [enabled, fetchPage, mode, page]);

  const refresh = useCallback(() => {
    return fetchPage(mode === 'infinite' ? 1 : page, false);
  }, [fetchPage, mode, page]);

  const loadNextPage = useCallback(() => {
    if (mode !== 'infinite' || status === 'loading' || isLoadingMore || !pagination.hasNextPage) {
      return Promise.resolve(false);
    }

    return fetchPage(pagination.page + 1, true);
  }, [fetchPage, isLoadingMore, mode, pagination.hasNextPage, pagination.page, status]);

  return {
    error,
    hasError: status === 'failed',
    isInitialLoading: status === 'loading' && items.length === 0,
    isLoading: status === 'loading',
    isLoadingMore,
    items,
    loadNextPage,
    pagination,
    refresh,
    status,
  };
}

const toPaginationMeta = <T,>(payload: { items: T[] } & PaginationMeta): PaginationMeta => ({
  totalCount: payload.totalCount,
  page: payload.page,
  pageSize: payload.pageSize,
  totalPages: payload.totalPages,
  hasNextPage: payload.hasNextPage,
  hasPreviousPage: payload.hasPreviousPage,
});

const mergePermissions = (currentItems: Permission[], nextItems: Permission[]) => {
  const knownIds = new Set(currentItems.map((permission) => permission.id));
  const uniqueNextItems = nextItems.filter((permission) => !knownIds.has(permission.id));

  return [...currentItems, ...uniqueNextItems];
};
