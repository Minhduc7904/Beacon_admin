import { API_ENDPOINTS } from '@/config/endpoints';
import type { CreateUserRequest, ListUsersQuery, UpdateUserRequest, User } from '@/features/users/types';
import { unwrapApiResponse } from '@/services/apiError';
import { httpClient } from '@/services/httpClient';
import type { ApiResponse, PaginatedList } from '@/services/apiTypes';

export const usersService = {
  list: async (query: ListUsersQuery = {}) => {
    const response = await httpClient.get<ApiResponse<PaginatedList<User>>>(API_ENDPOINTS.users.list, {
      params: buildListParams(query),
    });
    return unwrapApiResponse(response.data);
  },

  getById: async (id: string) => {
    const response = await httpClient.get<ApiResponse<User>>(API_ENDPOINTS.users.detail(id));
    return unwrapApiResponse(response.data);
  },

  create: async (payload: CreateUserRequest) => {
    const response = await httpClient.post<ApiResponse<User>>(API_ENDPOINTS.users.create, payload);
    return unwrapApiResponse(response.data);
  },

  update: async (id: string, payload: UpdateUserRequest) => {
    const response = await httpClient.put<ApiResponse<User>>(API_ENDPOINTS.users.update(id), payload);
    return unwrapApiResponse(response.data);
  },

  delete: async (id: string) => {
    const response = await httpClient.delete<ApiResponse<null>>(API_ENDPOINTS.users.delete(id));
    return unwrapApiResponse(response.data);
  },
};

const buildListParams = (query: ListUsersQuery) => ({
  page: query.page,
  pageSize: query.pageSize,
  search: query.search?.trim() || undefined,
});
