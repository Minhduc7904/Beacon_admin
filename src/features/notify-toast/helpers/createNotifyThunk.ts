import { createAsyncThunk } from '@reduxjs/toolkit';
import type { AsyncThunkPayloadCreator } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { showErrorNotify, showSuccessNotify } from '@/features/notify-toast/store/notifyToastSlice';
import { normalizeApiError } from '@/services/apiError';
import type { ApiErrorPayload } from '@/services/apiTypes';
import type { AppDispatch, RootState } from '@/store/store';

type NotifyThunkConfig = {
  state: RootState;
  dispatch: AppDispatch;
  rejectValue: ApiErrorPayload;
};

type NotifyPayloadCreator<Returned, ThunkArg> = (
  arg: ThunkArg,
  thunkApi: Parameters<AsyncThunkPayloadCreator<Returned, ThunkArg, NotifyThunkConfig>>[1],
) => Promise<Returned> | Returned;

type NotifyMessageResolver<Returned, ThunkArg> = string | ((payload: Returned, arg: ThunkArg) => string);
type ErrorMessageResolver<ThunkArg> = string | ((error: ApiErrorPayload, arg: ThunkArg) => string);

type CreateNotifyThunkOptions<Returned, ThunkArg> = {
  successMessage?: NotifyMessageResolver<Returned, ThunkArg>;
  errorMessage?: ErrorMessageResolver<ThunkArg>;
  showSuccessNotify?: boolean;
  showErrorNotify?: boolean;
};

export const createNotifyThunk = <Returned, ThunkArg = void>(
  typePrefix: string,
  payloadCreator: NotifyPayloadCreator<Returned, ThunkArg>,
  options: CreateNotifyThunkOptions<Returned, ThunkArg> = {},
) =>
  createAsyncThunk<Returned, ThunkArg, NotifyThunkConfig>(typePrefix, async (arg, thunkApi) => {
    try {
      const result = await payloadCreator(arg, thunkApi);

      if (options.showSuccessNotify ?? true) {
        thunkApi.dispatch(
          showSuccessNotify({
            message: resolveSuccessMessage(options.successMessage, result, arg),
          }),
        );
      }

      return result;
    } catch (error) {
      const apiError = normalizeApiError(error);
      const message = resolveErrorMessage(options.errorMessage, apiError, arg);
      const normalizedError = {
        ...apiError,
        code: apiError.code ?? ERROR_CODES.UNKNOWN_ERROR,
        message,
      };

      if (options.showErrorNotify ?? true) {
        thunkApi.dispatch(
          showErrorNotify({
            code: normalizedError.code,
            message,
          }),
        );
      }

      return thunkApi.rejectWithValue(normalizedError);
    }
  });

const resolveSuccessMessage = <Returned, ThunkArg>(
  resolver: NotifyMessageResolver<Returned, ThunkArg> | undefined,
  payload: Returned,
  arg: ThunkArg,
) => {
  if (typeof resolver === 'function') {
    return resolver(payload, arg);
  }

  return resolver ?? 'Thao tác thành công.';
};

const resolveErrorMessage = <ThunkArg>(
  resolver: ErrorMessageResolver<ThunkArg> | undefined,
  error: ApiErrorPayload,
  arg: ThunkArg,
) => {
  if (typeof resolver === 'function') {
    return resolver(error, arg);
  }

  return resolver ?? getErrorMessageByCode(error.code, error.message);
};
