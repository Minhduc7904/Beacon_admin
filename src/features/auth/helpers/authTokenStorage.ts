import { STORAGE_KEYS } from '@/config/storageKeys';
import type { AdminAuthResponse } from '@/features/auth/types';
import { localStorageHelper } from '@/shared/helpers/localStorageHelper';

const TOKEN_EXPIRY_SKEW_MS = 30_000;

export const authTokenStorage = {
  getAccessToken: () => localStorageHelper.getItem(STORAGE_KEYS.auth.accessToken),
  getRefreshToken: () => localStorageHelper.getItem(STORAGE_KEYS.auth.refreshToken),
  getAccessTokenExpiresAt: () => localStorageHelper.getItem(STORAGE_KEYS.auth.accessTokenExpiresAt),

  persistTokens: (payload: Pick<AdminAuthResponse, 'accessToken' | 'refreshToken' | 'accessTokenExpiresAt'>) => {
    localStorageHelper.setItem(STORAGE_KEYS.auth.accessToken, payload.accessToken);
    localStorageHelper.setItem(STORAGE_KEYS.auth.refreshToken, payload.refreshToken);
    localStorageHelper.setItem(STORAGE_KEYS.auth.accessTokenExpiresAt, payload.accessTokenExpiresAt);
  },

  clearTokens: () => {
    localStorageHelper.clearItems([
      STORAGE_KEYS.auth.accessToken,
      STORAGE_KEYS.auth.refreshToken,
      STORAGE_KEYS.auth.accessTokenExpiresAt,
    ]);
  },
};

export const isAccessTokenExpired = (expiresAt: string | null) => {
  if (!expiresAt) {
    return true;
  }

  const expiresAtTime = Date.parse(expiresAt);

  if (!Number.isFinite(expiresAtTime)) {
    return true;
  }

  return expiresAtTime <= Date.now() + TOKEN_EXPIRY_SKEW_MS;
};
