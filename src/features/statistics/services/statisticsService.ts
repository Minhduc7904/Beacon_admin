import { API_ENDPOINTS } from '@/config/endpoints';
import type {
  AdminActivityStatistics,
  AdminActivityStatisticsQuery,
  AdminStatistics,
  PostStatistics,
  RecentPostStatistics,
  ReportStatistics,
  UserStatistics,
} from '@/features/statistics/types';
import { unwrapApiResponse } from '@/services/apiError';
import { httpClient } from '@/services/httpClient';
import type { ApiResponse } from '@/services/apiTypes';

export const statisticsService = {
  getUsers: async () => {
    const response = await httpClient.get<ApiResponse<UserStatistics>>(API_ENDPOINTS.statistics.users);
    return unwrapApiResponse(response.data);
  },

  getAdmins: async () => {
    const response = await httpClient.get<ApiResponse<AdminStatistics>>(API_ENDPOINTS.statistics.admins);
    return unwrapApiResponse(response.data);
  },

  getAdminActivity: async (query: AdminActivityStatisticsQuery = {}) => {
    const response = await httpClient.get<ApiResponse<AdminActivityStatistics>>(API_ENDPOINTS.statistics.adminActivity, {
      params: {
        fromUtc: query.fromUtc,
        toUtc: query.toUtc,
      },
    });
    return unwrapApiResponse(response.data);
  },

  getPosts: async () => {
    const response = await httpClient.get<ApiResponse<PostStatistics>>(API_ENDPOINTS.statistics.posts);
    return unwrapApiResponse(response.data);
  },

  getRecentPosts: async () => {
    const response = await httpClient.get<ApiResponse<RecentPostStatistics>>(API_ENDPOINTS.statistics.recentPosts);
    return unwrapApiResponse(response.data);
  },

  getReports: async () => {
    const response = await httpClient.get<ApiResponse<ReportStatistics>>(API_ENDPOINTS.statistics.reports);
    return unwrapApiResponse(response.data);
  },
};
