import { API_ENDPOINTS } from '@/config/endpoints';
import type {
  AdminAccount,
  CreateAdminRequest,
  ListAdminsQuery,
  UpdateAdminRequest,
} from '@/features/admins/types';
import { unwrapApiResponse } from '@/services/apiError';
import { httpClient } from '@/services/httpClient';
import type { ApiResponse, PaginatedList } from '@/services/apiTypes';

export const adminsService = {
  list: async (query: ListAdminsQuery = {}) => {
    const response = await httpClient.get<ApiResponse<PaginatedList<AdminAccount>>>(API_ENDPOINTS.admins.list, {
      params: buildListParams(query),
    });
    return normalizePaginatedAdmins(unwrapApiResponse(response.data));
  },

  getById: async (id: string) => {
    const response = await httpClient.get<ApiResponse<AdminAccount>>(API_ENDPOINTS.admins.detail(id));
    return normalizeAdmin(unwrapApiResponse(response.data));
  },

  create: async (payload: CreateAdminRequest) => {
    const response = await httpClient.post<ApiResponse<AdminAccount>>(API_ENDPOINTS.admins.create, payload);
    return normalizeAdmin(unwrapApiResponse(response.data));
  },

  update: async (id: string, payload: UpdateAdminRequest) => {
    const response = await httpClient.put<ApiResponse<AdminAccount>>(API_ENDPOINTS.admins.update(id), payload);
    return normalizeAdmin(unwrapApiResponse(response.data));
  },

  delete: async (id: string) => {
    const response = await httpClient.delete<ApiResponse<null>>(API_ENDPOINTS.admins.delete(id));
    return unwrapApiResponse(response.data);
  },
};

const buildListParams = (query: ListAdminsQuery) => ({
  page: query.page,
  pageSize: query.pageSize,
  search: query.search?.trim() || undefined,
});

const normalizePaginatedAdmins = (payload: PaginatedList<AdminAccount>): PaginatedList<AdminAccount> => ({
  ...payload,
  items: Array.isArray(payload.items) ? payload.items.map(normalizeAdmin) : [],
});

const normalizeAdmin = (admin: AdminAccount): AdminAccount => ({
  ...admin,
  roles: Array.isArray(admin.roles) ? admin.roles : [],
});
