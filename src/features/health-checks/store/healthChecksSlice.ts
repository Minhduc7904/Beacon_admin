import { createSlice } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { healthChecksService } from '@/features/health-checks/services/healthChecksService';
import type { HealthCheckResponse } from '@/features/health-checks/types';
import { createNotifyThunk } from '@/features/notify-toast/helpers/createNotifyThunk';
import type { ApiErrorPayload } from '@/services/apiTypes';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type HealthCheckResource = {
  data: HealthCheckResponse | null;
  error: ApiErrorPayload | null;
  status: RequestStatus;
};

type HealthChecksState = {
  backend: HealthCheckResource;
  database: HealthCheckResource;
  minio: HealthCheckResource;
  server: HealthCheckResource;
};

const createResource = (): HealthCheckResource => ({
  data: null,
  error: null,
  status: 'idle',
});

const initialState: HealthChecksState = {
  backend: createResource(),
  database: createResource(),
  minio: createResource(),
  server: createResource(),
};

export const fetchServerHealthCheck = createNotifyThunk<HealthCheckResponse, void>(
  'healthChecks/fetchServerHealthCheck',
  () => healthChecksService.getServer(),
  {
    showErrorNotify: false,
    showSuccessNotify: false,
  },
);

export const fetchBackendHealthCheck = createNotifyThunk<HealthCheckResponse, void>(
  'healthChecks/fetchBackendHealthCheck',
  () => healthChecksService.getBackend(),
  {
    showErrorNotify: false,
    showSuccessNotify: false,
  },
);

export const fetchDatabaseHealthCheck = createNotifyThunk<HealthCheckResponse, void>(
  'healthChecks/fetchDatabaseHealthCheck',
  () => healthChecksService.getDatabase(),
  {
    showErrorNotify: false,
    showSuccessNotify: false,
  },
);

export const fetchMinioHealthCheck = createNotifyThunk<HealthCheckResponse, void>(
  'healthChecks/fetchMinioHealthCheck',
  () => healthChecksService.getMinio(),
  {
    showErrorNotify: false,
    showSuccessNotify: false,
  },
);

const healthChecksSlice = createSlice({
  name: 'healthChecks',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchServerHealthCheck.pending, (state) => {
        setResourceLoading(state.server);
      })
      .addCase(fetchServerHealthCheck.fulfilled, (state, action) => {
        setResourceSucceeded(state.server, action.payload);
      })
      .addCase(fetchServerHealthCheck.rejected, (state, action) => {
        setResourceFailed(state.server, action.payload);
      })
      .addCase(fetchBackendHealthCheck.pending, (state) => {
        setResourceLoading(state.backend);
      })
      .addCase(fetchBackendHealthCheck.fulfilled, (state, action) => {
        setResourceSucceeded(state.backend, action.payload);
      })
      .addCase(fetchBackendHealthCheck.rejected, (state, action) => {
        setResourceFailed(state.backend, action.payload);
      })
      .addCase(fetchDatabaseHealthCheck.pending, (state) => {
        setResourceLoading(state.database);
      })
      .addCase(fetchDatabaseHealthCheck.fulfilled, (state, action) => {
        setResourceSucceeded(state.database, action.payload);
      })
      .addCase(fetchDatabaseHealthCheck.rejected, (state, action) => {
        setResourceFailed(state.database, action.payload);
      })
      .addCase(fetchMinioHealthCheck.pending, (state) => {
        setResourceLoading(state.minio);
      })
      .addCase(fetchMinioHealthCheck.fulfilled, (state, action) => {
        setResourceSucceeded(state.minio, action.payload);
      })
      .addCase(fetchMinioHealthCheck.rejected, (state, action) => {
        setResourceFailed(state.minio, action.payload);
      });
  },
});

const setResourceLoading = (resource: HealthCheckResource) => {
  resource.error = null;
  resource.status = 'loading';
};

const setResourceSucceeded = (resource: HealthCheckResource, data: HealthCheckResponse) => {
  resource.data = data;
  resource.error = null;
  resource.status = 'succeeded';
};

const setResourceFailed = (resource: HealthCheckResource, error?: ApiErrorPayload) => {
  resource.error = error ?? getUnknownErrorPayload();
  resource.status = 'failed';
};

const getUnknownErrorPayload = (): ApiErrorPayload => ({
  code: ERROR_CODES.UNKNOWN_ERROR,
  message: getErrorMessageByCode(ERROR_CODES.UNKNOWN_ERROR),
});

export default healthChecksSlice.reducer;
