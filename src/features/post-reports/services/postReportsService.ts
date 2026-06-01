import { API_ENDPOINTS } from '@/config/endpoints';
import type {
  CreatePostReportRequest,
  ListPostReportsQuery,
  PostReport,
  UpdatePostReportRequest,
} from '@/features/post-reports/types';
import { unwrapApiResponse } from '@/services/apiError';
import { httpClient } from '@/services/httpClient';
import type { ApiResponse, PaginatedList } from '@/services/apiTypes';
import { normalizePaginatedList } from '@/services/pagination';

export const postReportsService = {
  list: async (query: ListPostReportsQuery = {}) => {
    const response = await httpClient.get<ApiResponse<PaginatedList<PostReport>>>(API_ENDPOINTS.postReports.list, {
      params: buildListParams(query),
    });
    return normalizePaginatedList(unwrapApiResponse(response.data));
  },

  getById: async (id: string) => {
    const response = await httpClient.get<ApiResponse<PostReport>>(API_ENDPOINTS.postReports.detail(id));
    return unwrapApiResponse(response.data);
  },

  create: async (payload: CreatePostReportRequest) => {
    const response = await httpClient.post<ApiResponse<PostReport>>(API_ENDPOINTS.postReports.create, payload);
    return unwrapApiResponse(response.data);
  },

  update: async (id: string, payload: UpdatePostReportRequest) => {
    const response = await httpClient.put<ApiResponse<PostReport>>(API_ENDPOINTS.postReports.update(id), payload);
    return unwrapApiResponse(response.data);
  },

  delete: async (id: string) => {
    const response = await httpClient.delete<ApiResponse<null>>(API_ENDPOINTS.postReports.delete(id));
    return unwrapApiResponse(response.data);
  },
};

const buildListParams = (query: ListPostReportsQuery) => ({
  page: query.page,
  pageSize: query.pageSize,
  search: query.search?.trim() || undefined,
  status: query.status?.trim() || undefined,
});
