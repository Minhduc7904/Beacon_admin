import { API_ENDPOINTS } from '@/config/endpoints';
import type {
  ListManagedPostsQuery,
  ManagedPost,
  SoftDeleteManagedPostRequest,
  UpdateManagedPostRequest,
} from '@/features/posts/types';
import { unwrapApiResponse } from '@/services/apiError';
import { httpClient } from '@/services/httpClient';
import type { ApiResponse, PaginatedList } from '@/services/apiTypes';
import { normalizePaginatedList } from '@/services/pagination';

export const postsService = {
  list: async (query: ListManagedPostsQuery = {}) => {
    const response = await httpClient.get<ApiResponse<PaginatedList<ManagedPost>>>(API_ENDPOINTS.posts.list, {
      params: buildListParams(query),
    });
    return normalizePaginatedList(unwrapApiResponse(response.data));
  },

  getById: async (id: string) => {
    const response = await httpClient.get<ApiResponse<ManagedPost>>(API_ENDPOINTS.posts.detail(id));
    return unwrapApiResponse(response.data);
  },

  update: async (id: string, payload: UpdateManagedPostRequest) => {
    const response = await httpClient.put<ApiResponse<ManagedPost>>(API_ENDPOINTS.posts.update(id), payload);
    return unwrapApiResponse(response.data);
  },

  softDelete: async (id: string, payload: SoftDeleteManagedPostRequest) => {
    const response = await httpClient.delete<ApiResponse<null>>(API_ENDPOINTS.posts.softDelete(id), {
      data: payload,
    });
    return unwrapApiResponse(response.data);
  },
};

const buildListParams = (query: ListManagedPostsQuery) => ({
  page: query.page,
  pageSize: query.pageSize,
  search: query.search?.trim() || undefined,
  isDeleted: query.isDeleted,
});
