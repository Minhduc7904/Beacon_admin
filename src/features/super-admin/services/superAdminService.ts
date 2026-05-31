import { API_ENDPOINTS } from '@/config/endpoints';
import type { UpsertPermissionsResponse } from '@/features/super-admin/types';
import { unwrapApiResponse } from '@/services/apiError';
import { httpClient } from '@/services/httpClient';
import type { ApiResponse } from '@/services/apiTypes';

export const superAdminService = {
  upsertPermissions: async () => {
    const response = await httpClient.post<ApiResponse<UpsertPermissionsResponse>>(
      API_ENDPOINTS.superAdmin.permissionsUpsert,
    );

    return unwrapApiResponse(response.data);
  },
};
