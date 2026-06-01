export type AdminLoginRequest = {
  username: string;
  password: string;
};

export type AdminLogoutRequest = {
  refreshToken: string;
};

export type RefreshTokenRequest = {
  refreshToken: string;
};

export type AdminAuthResponse = {
  adminId: string;
  username: string;
  fullName: string;
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresAt: string;
  permissions: string[];
};

export type CurrentAdminResponse = {
  adminId: string;
  username: string;
  fullName: string;
  isActive: boolean;
  lastLoginAtUtc: string | null;
  createdAtUtc: string;
  roles: string[];
  permissions: string[];
};

export type UpdateCurrentAdminRequest = {
  username?: string | null;
  fullName?: string | null;
};

export type AuthUser = {
  adminId: string;
  username: string;
  fullName: string;
  isActive?: boolean;
  lastLoginAtUtc?: string | null;
  createdAtUtc?: string;
  roles: string[];
  permissions: string[];
};
