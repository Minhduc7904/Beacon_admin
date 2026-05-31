import { createSlice } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { createNotifyThunk } from '@/features/notify-toast/helpers/createNotifyThunk';
import { superAdminService } from '@/features/super-admin/services/superAdminService';
import type { UpsertPermissionsResponse } from '@/features/super-admin/types';
import type { ApiErrorPayload } from '@/services/apiTypes';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type SuperAdminState = {
  permissionsUpsert: {
    error: ApiErrorPayload | null;
    result: UpsertPermissionsResponse | null;
    status: RequestStatus;
  };
};

const initialState: SuperAdminState = {
  permissionsUpsert: {
    error: null,
    result: null,
    status: 'idle',
  },
};

export const upsertPermissionsFromConstants = createNotifyThunk<UpsertPermissionsResponse, void>(
  'superAdmin/upsertPermissionsFromConstants',
  () => superAdminService.upsertPermissions(),
  {
    successMessage: (payload) =>
      `Đồng bộ ${payload.total} permission: ${payload.created} tạo mới, ${payload.updated} cập nhật.`,
  },
);

const superAdminSlice = createSlice({
  name: 'superAdmin',
  initialState,
  reducers: {
    clearPermissionsUpsertResult: (state) => {
      state.permissionsUpsert.error = null;
      state.permissionsUpsert.result = null;
      state.permissionsUpsert.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(upsertPermissionsFromConstants.pending, (state) => {
        state.permissionsUpsert.error = null;
        state.permissionsUpsert.status = 'loading';
      })
      .addCase(upsertPermissionsFromConstants.fulfilled, (state, action) => {
        state.permissionsUpsert.result = action.payload;
        state.permissionsUpsert.status = 'succeeded';
      })
      .addCase(upsertPermissionsFromConstants.rejected, (state, action) => {
        state.permissionsUpsert.error = action.payload ?? getUnknownErrorPayload();
        state.permissionsUpsert.status = 'failed';
      });
  },
});

const getUnknownErrorPayload = (): ApiErrorPayload => ({
  code: ERROR_CODES.UNKNOWN_ERROR,
  message: getErrorMessageByCode(ERROR_CODES.UNKNOWN_ERROR),
});

export const { clearPermissionsUpsertResult } = superAdminSlice.actions;
export default superAdminSlice.reducer;
