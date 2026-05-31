import { API_ENDPOINTS } from '@/config/endpoints';
import type {
  CreatePermissionRequest,
  ListPermissionsQuery,
  Permission,
  UpdatePermissionRequest,
} from '@/features/permissions/types';
import { unwrapApiResponse } from '@/services/apiError';
import { httpClient } from '@/services/httpClient';
import type { ApiResponse, PaginatedList } from '@/services/apiTypes';

export const permissionsService = {
  list: async (query: ListPermissionsQuery = {}) => {
    const response = await httpClient.get<ApiResponse<PaginatedList<Permission>>>(API_ENDPOINTS.permissions.list, {
      params: buildListParams(query),
    });
    return unwrapApiResponse(response.data);
  },

  listGroups: async () => {
    const response = await httpClient.get<ApiResponse<string[]>>(API_ENDPOINTS.permissions.groups);
    return unwrapApiResponse(response.data);
  },

  getById: async (id: string) => {
    const response = await httpClient.get<ApiResponse<Permission>>(API_ENDPOINTS.permissions.detail(id));
    return unwrapApiResponse(response.data);
  },

  create: async (payload: CreatePermissionRequest) => {
    const response = await httpClient.post<ApiResponse<Permission>>(API_ENDPOINTS.permissions.create, payload);
    return unwrapApiResponse(response.data);
  },

  update: async (id: string, payload: UpdatePermissionRequest) => {
    const response = await httpClient.put<ApiResponse<Permission>>(API_ENDPOINTS.permissions.update(id), payload);
    return unwrapApiResponse(response.data);
  },

  delete: async (id: string) => {
    const response = await httpClient.delete<ApiResponse<null>>(API_ENDPOINTS.permissions.delete(id));
    return unwrapApiResponse(response.data);
  },
};

const buildListParams = (query: ListPermissionsQuery) => ({
  page: query.page,
  pageSize: query.pageSize,
  search: query.search?.trim() || undefined,
  group: query.group?.trim() || undefined,
});
