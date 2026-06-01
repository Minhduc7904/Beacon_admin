import type { PaginatedList, PaginationMeta } from '@/services/apiTypes';

type PartialPaginatedList<T> = {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages?: number;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
};

export const normalizePaginatedList = <T,>(payload: PartialPaginatedList<T>): PaginatedList<T> => {
  const totalPages = payload.totalPages ?? Math.ceil(payload.totalCount / Math.max(payload.pageSize, 1));

  return {
    items: Array.isArray(payload.items) ? payload.items : [],
    totalCount: payload.totalCount,
    page: payload.page,
    pageSize: payload.pageSize,
    totalPages,
    hasNextPage: payload.hasNextPage ?? payload.page < totalPages,
    hasPreviousPage: payload.hasPreviousPage ?? payload.page > 1,
  };
};

export const toPaginationMeta = <T,>(payload: PaginatedList<T>): PaginationMeta => ({
  totalCount: payload.totalCount,
  page: payload.page,
  pageSize: payload.pageSize,
  totalPages: payload.totalPages,
  hasNextPage: payload.hasNextPage,
  hasPreviousPage: payload.hasPreviousPage,
});
