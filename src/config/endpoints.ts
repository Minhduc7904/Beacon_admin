export const API_ENDPOINTS = {
  adminAuth: {
    login: '/v1/admin/auth/login',
    logout: '/v1/admin/auth/logout',
    me: '/v1/admin/auth/me',
    refreshToken: '/v1/admin/auth/refresh-token',
  },
  roles: {
    list: '/v1/admin/roles',
    create: '/v1/admin/roles',
    detail: (id: string) => `/v1/admin/roles/${id}`,
    update: (id: string) => `/v1/admin/roles/${id}`,
    delete: (id: string) => `/v1/admin/roles/${id}`,
    togglePermission: (roleId: string) => `/v1/admin/roles/${roleId}/permissions`,
    assignAdmin: (roleId: string) => `/v1/admin/roles/${roleId}/admins`,
  },
  permissions: {
    list: '/v1/admin/permissions',
    groups: '/v1/admin/permissions/groups',
    create: '/v1/admin/permissions',
    detail: (id: string) => `/v1/admin/permissions/${id}`,
    update: (id: string) => `/v1/admin/permissions/${id}`,
    delete: (id: string) => `/v1/admin/permissions/${id}`,
  },
  superAdmin: {
    permissionsUpsert: '/v1/admin/super-admin/permissions/upsert',
  },
  users: {
    list: '/users',
    create: '/users',
    detail: (id: string) => `/users/${id}`,
    update: (id: string) => `/users/${id}`,
    delete: (id: string) => `/users/${id}`,
  },
  settings: {
    app: '/settings/app',
  },
} as const;
