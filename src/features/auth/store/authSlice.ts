import { createSlice } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { authTokenStorage } from '@/features/auth/helpers/authTokenStorage';
import { authService } from '@/features/auth/services/authService';
import type {
  AdminAuthResponse,
  AdminLoginRequest,
  AuthUser,
  CurrentAdminResponse,
  UpdateCurrentAdminRequest,
} from '@/features/auth/types';
import { createNotifyThunk } from '@/features/notify-toast/helpers/createNotifyThunk';
import type { ApiErrorPayload } from '@/services/apiTypes';

type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated';
type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  accessTokenExpiresAt: string | null;
  user: AuthUser | null;
  permissions: string[];
  status: AuthStatus;
  currentAdminStatus: RequestStatus;
  currentAdminMutationStatus: RequestStatus;
  error: ApiErrorPayload | null;
  currentAdminError: ApiErrorPayload | null;
  currentAdminMutationError: ApiErrorPayload | null;
};

const storedAccessToken = authTokenStorage.getAccessToken();
const storedRefreshToken = authTokenStorage.getRefreshToken();
const storedAccessTokenExpiresAt = authTokenStorage.getAccessTokenExpiresAt();

const initialState: AuthState = {
  accessToken: storedAccessToken,
  refreshToken: storedRefreshToken,
  accessTokenExpiresAt: storedAccessTokenExpiresAt,
  user: null,
  permissions: [],
  status: storedAccessToken ? 'authenticated' : 'unauthenticated',
  currentAdminStatus: 'idle',
  currentAdminMutationStatus: 'idle',
  error: null,
  currentAdminError: null,
  currentAdminMutationError: null,
};

export const loginAdmin = createNotifyThunk<AdminAuthResponse, AdminLoginRequest>(
  'auth/loginAdmin',
  (payload) => authService.login(payload),
  {
    successMessage: 'Đăng nhập thành công.',
  },
);

export const logoutAdmin = createNotifyThunk<void, void>(
  'auth/logoutAdmin',
  async () => {
    const refreshToken = authTokenStorage.getRefreshToken();

    if (refreshToken) {
      await authService.logout({ refreshToken });
    }
  },
  {
    successMessage: 'Đăng xuất thành công.',
  },
);

export const fetchCurrentAdmin = createNotifyThunk<CurrentAdminResponse, void>(
  'auth/fetchCurrentAdmin',
  () => authService.me(),
  {
    showSuccessNotify: false,
  },
);

export const updateCurrentAdmin = createNotifyThunk<CurrentAdminResponse, UpdateCurrentAdminRequest>(
  'auth/updateCurrentAdmin',
  (payload) => authService.updateMe(payload),
  {
    successMessage: 'Cập nhật thông tin admin thành công.',
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuth: (state) => {
      clearAuthState(state);
      authTokenStorage.clearTokens();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAdmin.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        applyAuthResponse(state, action.payload);
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.status = 'unauthenticated';
        state.error = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(logoutAdmin.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(logoutAdmin.fulfilled, (state) => {
        clearAuthState(state);
        authTokenStorage.clearTokens();
      })
      .addCase(logoutAdmin.rejected, (state, action) => {
        clearAuthState(state);
        authTokenStorage.clearTokens();
        state.error = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(fetchCurrentAdmin.pending, (state) => {
        state.currentAdminStatus = 'loading';
        state.currentAdminError = null;
      })
      .addCase(fetchCurrentAdmin.fulfilled, (state, action) => {
        state.status = 'authenticated';
        state.currentAdminStatus = 'succeeded';
        state.user = mapCurrentAdminToUser(action.payload);
        state.permissions = action.payload.permissions;
        state.currentAdminError = null;
      })
      .addCase(fetchCurrentAdmin.rejected, (state, action) => {
        state.status = state.accessToken ? 'authenticated' : 'unauthenticated';
        state.currentAdminStatus = 'failed';
        state.currentAdminError = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(updateCurrentAdmin.pending, (state) => {
        state.currentAdminMutationStatus = 'loading';
        state.currentAdminMutationError = null;
      })
      .addCase(updateCurrentAdmin.fulfilled, (state, action) => {
        state.status = 'authenticated';
        state.currentAdminMutationStatus = 'succeeded';
        state.currentAdminStatus = 'succeeded';
        state.user = mapCurrentAdminToUser(action.payload);
        state.permissions = action.payload.permissions;
        state.currentAdminError = null;
        state.currentAdminMutationError = null;
      })
      .addCase(updateCurrentAdmin.rejected, (state, action) => {
        state.currentAdminMutationStatus = 'failed';
        state.currentAdminMutationError = action.payload ?? getUnknownErrorPayload();
      });
  },
});

const applyAuthResponse = (state: AuthState, payload: AdminAuthResponse) => {
  state.accessToken = payload.accessToken;
  state.refreshToken = payload.refreshToken;
  state.accessTokenExpiresAt = payload.accessTokenExpiresAt;
  state.user = mapAuthResponseToUser(payload);
  state.permissions = payload.permissions;
  state.status = 'authenticated';
  state.currentAdminStatus = 'idle';
  state.currentAdminMutationStatus = 'idle';
  state.error = null;
  state.currentAdminError = null;
  state.currentAdminMutationError = null;
  authTokenStorage.persistTokens(payload);
};

const clearAuthState = (state: AuthState) => {
  state.accessToken = null;
  state.refreshToken = null;
  state.accessTokenExpiresAt = null;
  state.user = null;
  state.permissions = [];
  state.status = 'unauthenticated';
  state.currentAdminStatus = 'idle';
  state.currentAdminMutationStatus = 'idle';
  state.error = null;
  state.currentAdminError = null;
  state.currentAdminMutationError = null;
};

const getUnknownErrorPayload = (): ApiErrorPayload => ({
  code: ERROR_CODES.UNKNOWN_ERROR,
  message: getErrorMessageByCode(ERROR_CODES.UNKNOWN_ERROR),
});

const mapAuthResponseToUser = (payload: AdminAuthResponse): AuthUser => ({
  adminId: payload.adminId,
  username: payload.username,
  fullName: payload.fullName,
  roles: [],
  permissions: payload.permissions,
});

const mapCurrentAdminToUser = (payload: CurrentAdminResponse): AuthUser => ({
  adminId: payload.adminId,
  username: payload.username,
  fullName: payload.fullName,
  isActive: payload.isActive,
  lastLoginAtUtc: payload.lastLoginAtUtc,
  createdAtUtc: payload.createdAtUtc,
  roles: payload.roles,
  permissions: payload.permissions,
});

export const { clearAuth } = authSlice.actions;
export default authSlice.reducer;
