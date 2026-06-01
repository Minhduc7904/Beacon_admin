import { API_ENDPOINTS } from '@/config/endpoints';
import type { AdminAuditLog, ListAdminAuditLogsQuery } from '@/features/admin-audit-logs/types';
import { unwrapApiResponse } from '@/services/apiError';
import type { ApiResponse, PaginatedList } from '@/services/apiTypes';
import { httpClient } from '@/services/httpClient';
import { normalizePaginatedList } from '@/services/pagination';

export const adminAuditLogsService = {
  list: async (query: ListAdminAuditLogsQuery = {}) => {
    const response = await httpClient.get<ApiResponse<PaginatedList<AdminAuditLog>>>(
      API_ENDPOINTS.adminAuditLogs.list,
      {
        params: buildListParams(query),
      },
    );
    return normalizePaginatedList(unwrapApiResponse(response.data));
  },

  getById: async (id: string) => {
    const response = await httpClient.get<ApiResponse<AdminAuditLog>>(API_ENDPOINTS.adminAuditLogs.detail(id));
    return unwrapApiResponse(response.data);
  },
};

const buildListParams = (query: ListAdminAuditLogsQuery) => ({
  page: query.page,
  pageSize: query.pageSize,
  adminId: normalizeOptionalText(query.adminId),
  entityName: normalizeOptionalText(query.entityName),
  entityId: normalizeOptionalText(query.entityId),
  fromUtc: normalizeOptionalText(query.fromUtc),
  toUtc: normalizeOptionalText(query.toUtc),
});

const normalizeOptionalText = (value: string | undefined) => {
  const text = value?.trim();
  return text?.length ? text : undefined;
};
