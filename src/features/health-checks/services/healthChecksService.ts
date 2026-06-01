import { API_ENDPOINTS } from '@/config/endpoints';
import type { HealthCheckResponse } from '@/features/health-checks/types';
import { httpClient } from '@/services/httpClient';

const requestHealthCheck = async (url: string) => {
  const response = await httpClient.get<HealthCheckResponse>(url, {
    validateStatus: (status) => status >= 200 && status < 600,
  });
  return response.data;
};

export const healthChecksService = {
  getServer: () => requestHealthCheck(API_ENDPOINTS.healthChecks.server),
  getBackend: () => requestHealthCheck(API_ENDPOINTS.healthChecks.backend),
  getDatabase: () => requestHealthCheck(API_ENDPOINTS.healthChecks.database),
  getMinio: () => requestHealthCheck(API_ENDPOINTS.healthChecks.minio),
};
