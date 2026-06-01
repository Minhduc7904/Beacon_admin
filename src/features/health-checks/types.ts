export type HealthCheckStatus = 'Healthy' | 'Degraded' | 'Unhealthy' | string;

export type HealthCheckEntry = {
  name: string;
  status: HealthCheckStatus;
  code: string | null;
  description: string | null;
  duration: string;
  error: string | null;
};

export type HealthCheckData = {
  status: HealthCheckStatus;
  totalDuration: string;
  checks: HealthCheckEntry[];
};

export type HealthCheckResponse = {
  success: boolean;
  message: string;
  code: string | null;
  data: HealthCheckData;
  errors: unknown;
};
