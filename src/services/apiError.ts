import { AxiosError, isAxiosError } from 'axios';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import type { ApiErrorPayload, ApiResponse } from '@/services/apiTypes';

export class ApiResponseError extends Error {
  code: string | null;
  errors: unknown;
  status?: number;

  constructor(payload: ApiErrorPayload) {
    super(payload.message);
    this.name = 'ApiResponseError';
    this.code = payload.code;
    this.errors = payload.errors;
    this.status = payload.status;
  }
}

export const unwrapApiResponse = <T>(response: ApiResponse<T>) => {
  if (!response.success || response.code) {
    throw new ApiResponseError({
      code: response.code,
      message: getErrorMessageByCode(response.code, response.message),
      errors: response.errors,
    });
  }

  return response.data;
};

export const normalizeApiError = (error: unknown): ApiErrorPayload => {
  if (error instanceof ApiResponseError) {
    return {
      code: error.code,
      message: error.message,
      errors: error.errors,
      status: error.status,
    };
  }

  if (isAxiosError<ApiResponse<unknown>>(error)) {
    return normalizeAxiosError(error);
  }

  if (error instanceof Error) {
    return {
      code: ERROR_CODES.UNKNOWN_ERROR,
      message: error.message || getErrorMessageByCode(ERROR_CODES.UNKNOWN_ERROR),
    };
  }

  return {
    code: ERROR_CODES.UNKNOWN_ERROR,
    message: getErrorMessageByCode(ERROR_CODES.UNKNOWN_ERROR),
  };
};

const normalizeAxiosError = (error: AxiosError<ApiResponse<unknown>>): ApiErrorPayload => {
  const responseData = error.response?.data;
  const code = responseData?.code ?? (error.response ? ERROR_CODES.UNKNOWN_ERROR : ERROR_CODES.NETWORK_ERROR);

  return {
    code,
    message: getErrorMessageByCode(code, responseData?.message || error.message),
    errors: responseData?.errors,
    status: error.response?.status,
  };
};
