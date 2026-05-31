import { API_ENDPOINTS } from '@/config/endpoints';
import type {
  AssignRoleToAdminRequest,
  AssignRoleToAdminResponse,
  CreateRoleRequest,
  ListRolesQuery,
  Role,
  TogglePermissionForRoleRequest,
  UpdateRoleRequest,
} from '@/features/roles/types';
import { unwrapApiResponse } from '@/services/apiError';
import { httpClient } from '@/services/httpClient';
import type { ApiResponse, PaginatedList } from '@/services/apiTypes';

export const rolesService = {
  list: async (query: ListRolesQuery = {}) => {
    const response = await httpClient.get<ApiResponse<PaginatedList<Role>>>(API_ENDPOINTS.roles.list, {
      params: buildListParams(query),
    });
    return normalizePaginatedRoles(unwrapApiResponse(response.data));
  },

  getById: async (id: string) => {
    const response = await httpClient.get<ApiResponse<Role>>(API_ENDPOINTS.roles.detail(id));
    return normalizeRole(unwrapApiResponse(response.data));
  },

  create: async (payload: CreateRoleRequest) => {
    const response = await httpClient.post<ApiResponse<Role>>(API_ENDPOINTS.roles.create, payload);
    return normalizeRole(unwrapApiResponse(response.data));
  },

  update: async (id: string, payload: UpdateRoleRequest) => {
    const response = await httpClient.put<ApiResponse<Role>>(API_ENDPOINTS.roles.update(id), payload);
    return normalizeRole(unwrapApiResponse(response.data));
  },

  delete: async (id: string) => {
    const response = await httpClient.delete<ApiResponse<null>>(API_ENDPOINTS.roles.delete(id));
    return unwrapApiResponse(response.data);
  },

  togglePermission: async (roleId: string, payload: TogglePermissionForRoleRequest) => {
    const response = await httpClient.post<ApiResponse<Role>>(API_ENDPOINTS.roles.togglePermission(roleId), payload);
    return normalizeRole(unwrapApiResponse(response.data));
  },

  assignAdmin: async (roleId: string, payload: AssignRoleToAdminRequest) => {
    const response = await httpClient.post<ApiResponse<AssignRoleToAdminResponse>>(
      API_ENDPOINTS.roles.assignAdmin(roleId),
      payload,
    );
    return unwrapApiResponse(response.data);
  },
};

const buildListParams = (query: ListRolesQuery) => ({
  page: query.page,
  pageSize: query.pageSize,
  search: query.search?.trim() || undefined,
});

const normalizePaginatedRoles = (payload: PaginatedList<Role>): PaginatedList<Role> => ({
  ...payload,
  items: Array.isArray(payload.items) ? payload.items.map(normalizeRole) : [],
});

const normalizeRole = (role: Role): Role => ({
  ...role,
  permissions: Array.isArray(role.permissions) ? role.permissions : [],
});
