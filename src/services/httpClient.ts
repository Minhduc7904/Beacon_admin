import axios, { AxiosHeaders, isAxiosError } from 'axios';
import type { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { API_ENDPOINTS } from '@/config/endpoints';
import { env } from '@/config/env';
import { authTokenStorage, isAccessTokenExpired } from '@/features/auth/helpers/authTokenStorage';
import type { AdminAuthResponse } from '@/features/auth/types';
import { unwrapApiResponse } from '@/services/apiError';
import type { ApiResponse } from '@/services/apiTypes';

type RequestMetadata = {
  startedAt: number;
};

type RequestConfigWithMetadata = InternalAxiosRequestConfig & {
  metadata?: RequestMetadata;
};

let activeRefreshRequest: Promise<AdminAuthResponse> | null = null;

export const httpClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeoutMs,
  headers: {
    'Content-Type': 'application/json',
  },
});

const refreshHttpClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeoutMs,
  headers: {
    'Content-Type': 'application/json',
  },
});

attachLoggingInterceptors(refreshHttpClient);

httpClient.interceptors.request.use(async (config: RequestConfigWithMetadata) => {
  const headers = AxiosHeaders.from(config.headers);

  if (!shouldSkipAuth(config.url)) {
    const token = await getValidAccessToken();

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  config.headers = headers;
  config.metadata = {
    startedAt: Date.now(),
  };

  logApiRequest(config);

  return config;
});

attachResponseLoggingInterceptor(httpClient);

export const refreshAuthTokens = async (refreshToken: string) => {
  if (!activeRefreshRequest) {
    activeRefreshRequest = refreshHttpClient
      .post<ApiResponse<AdminAuthResponse>>(API_ENDPOINTS.adminAuth.refreshToken, { refreshToken })
      .then((response) => {
        const data = unwrapApiResponse(response.data);
        authTokenStorage.persistTokens(data);
        return data;
      })
      .catch((error) => {
        authTokenStorage.clearTokens();
        throw error;
      })
      .finally(() => {
        activeRefreshRequest = null;
      });
  }

  return activeRefreshRequest;
};

const getValidAccessToken = async () => {
  const accessToken = authTokenStorage.getAccessToken();

  if (!accessToken) {
    return null;
  }

  if (!isAccessTokenExpired(authTokenStorage.getAccessTokenExpiresAt())) {
    return accessToken;
  }

  const refreshToken = authTokenStorage.getRefreshToken();

  if (!refreshToken) {
    authTokenStorage.clearTokens();
    return null;
  }

  const refreshedAuth = await refreshAuthTokens(refreshToken);
  return refreshedAuth.accessToken;
};

const shouldSkipAuth = (url?: string) => {
  if (!url) {
    return false;
  }

  const normalizedUrl = url.split('?')[0];

  return [API_ENDPOINTS.adminAuth.login, API_ENDPOINTS.adminAuth.refreshToken].some((endpoint) =>
    normalizedUrl.endsWith(endpoint),
  );
};

function attachLoggingInterceptors(client: AxiosInstance) {
  client.interceptors.request.use((config: RequestConfigWithMetadata) => {
    config.metadata = {
      startedAt: Date.now(),
    };

    logApiRequest(config);

    return config;
  });

  attachResponseLoggingInterceptor(client);
}

function attachResponseLoggingInterceptor(client: AxiosInstance) {
  client.interceptors.response.use(
    (response) => {
      logApiResponse(response);
      return response;
    },
    (error) => {
      logApiError(error);
      return Promise.reject(error);
    },
  );
}

const logApiRequest = (config: RequestConfigWithMetadata) => {
  console.groupCollapsed(`[API Request] ${getRequestLabel(config)}`);
  console.log('method:', config.method?.toUpperCase());
  console.log('url:', getRequestUrl(config));
  console.log('baseURL:', config.baseURL);
  console.log('headers:', AxiosHeaders.from(config.headers).toJSON());
  console.log('params:', config.params);
  console.log('data:', config.data);
  console.log('timeout:', config.timeout);
  console.groupEnd();
};

const logApiResponse = (response: AxiosResponse) => {
  const config = response.config as RequestConfigWithMetadata;

  console.groupCollapsed(`[API Response] ${getRequestLabel(config)} ${response.status}`);
  console.log('durationMs:', getDurationMs(config));
  console.log('status:', response.status);
  console.log('statusText:', response.statusText);
  console.log('url:', getRequestUrl(config));
  console.log('request:', {
    method: config.method?.toUpperCase(),
    headers: AxiosHeaders.from(config.headers).toJSON(),
    params: config.params,
    data: config.data,
  });
  console.log('responseHeaders:', response.headers);
  console.log('data:', response.data);
  console.groupEnd();
};

const logApiError = (error: unknown) => {
  if (!isAxiosError(error)) {
    console.groupCollapsed('[API Error] Non-Axios error');
    console.error('error:', error);
    console.groupEnd();
    return;
  }

  const config = error.config as RequestConfigWithMetadata | undefined;

  console.groupCollapsed(`[API Error] ${config ? getRequestLabel(config) : 'Unknown request'}`);
  console.log('durationMs:', config ? getDurationMs(config) : undefined);
  console.log('message:', error.message);
  console.log('code:', error.code);
  console.log('status:', error.response?.status);
  console.log('statusText:', error.response?.statusText);
  console.log('url:', config ? getRequestUrl(config) : undefined);
  console.log('request:', config
    ? {
        method: config.method?.toUpperCase(),
        headers: AxiosHeaders.from(config.headers).toJSON(),
        params: config.params,
        data: config.data,
      }
    : undefined);
  console.log('responseHeaders:', error.response?.headers);
  console.log('responseData:', error.response?.data);
  console.log('stack:', error.stack);
  console.groupEnd();
};

const getRequestLabel = (config: Pick<InternalAxiosRequestConfig, 'method' | 'url'>) =>
  `${config.method?.toUpperCase() ?? 'GET'} ${config.url ?? ''}`;

const getDurationMs = (config: RequestConfigWithMetadata) =>
  config.metadata?.startedAt ? Date.now() - config.metadata.startedAt : undefined;

const getRequestUrl = (config: Pick<InternalAxiosRequestConfig, 'baseURL' | 'url'>) => {
  if (!config.url) {
    return config.baseURL;
  }

  if (/^https?:\/\//i.test(config.url)) {
    return config.url;
  }

  return `${config.baseURL?.replace(/\/$/, '') ?? ''}/${config.url.replace(/^\//, '')}`;
};
