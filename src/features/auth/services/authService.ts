import { API_ENDPOINTS } from '@/config/endpoints';
import type {
  AdminAuthResponse,
  AdminLoginRequest,
  AdminLogoutRequest,
  CurrentAdminResponse,
  RefreshTokenRequest,
  UpdateCurrentAdminRequest,
} from '@/features/auth/types';
import { unwrapApiResponse } from '@/services/apiError';
import { httpClient, refreshAuthTokens } from '@/services/httpClient';
import type { ApiResponse } from '@/services/apiTypes';

export const authService = {
  login: async (payload: AdminLoginRequest) => {
    const response = await httpClient.post<ApiResponse<AdminAuthResponse>>(API_ENDPOINTS.adminAuth.login, payload);
    return unwrapApiResponse(response.data);
  },

  logout: async (payload: AdminLogoutRequest) => {
    const response = await httpClient.post<ApiResponse<null>>(API_ENDPOINTS.adminAuth.logout, payload);
    return unwrapApiResponse(response.data);
  },

  me: async () => {
    const response = await httpClient.get<ApiResponse<CurrentAdminResponse>>(API_ENDPOINTS.adminAuth.me);
    return unwrapApiResponse(response.data);
  },

  updateMe: async (payload: UpdateCurrentAdminRequest) => {
    const response = await httpClient.patch<ApiResponse<CurrentAdminResponse>>(API_ENDPOINTS.adminAuth.updateMe, payload);
    return unwrapApiResponse(response.data);
  },

  refreshToken: async (payload: RefreshTokenRequest) => {
    return refreshAuthTokens(payload.refreshToken);
  },
};
