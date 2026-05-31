export const APP_ROUTES = {
  root: '/',
  login: '/login',
  dashboard: '/',
  roles: '/roles',
  rolesCreate: '/roles/create',
  roleEdit: (id: string) => `/roles/${id}/edit`,
  permissions: '/permissions',
  permissionsCreate: '/permissions/create',
  permissionEdit: (id: string) => `/permissions/${id}/edit`,
  superAdminApi: '/super-admin/api',
  users: '/users',
  settings: '/settings',
  notFound: '*',
} as const;

export const ROUTE_SEGMENTS = {
  roles: 'roles',
  rolesCreate: 'roles/create',
  roleEdit: 'roles/:id/edit',
  permissions: 'permissions',
  permissionsCreate: 'permissions/create',
  permissionEdit: 'permissions/:id/edit',
  superAdminApi: 'super-admin/api',
  users: 'users',
  settings: 'settings',
} as const;
