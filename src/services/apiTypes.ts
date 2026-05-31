export type ApiResponse<T> = {
  success: boolean;
  message: string;
  code: string | null;
  data: T;
  errors: unknown;
};

export type ApiErrorPayload = {
  code: string | null;
  message: string;
  errors?: unknown;
  status?: number;
};

export type PaginatedList<T> = {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type PaginationQuery = {
  page?: number;
  pageSize?: number;
  search?: string;
};

export type PaginationMeta = Omit<PaginatedList<unknown>, 'items'>;
