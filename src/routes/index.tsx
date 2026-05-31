import { createBrowserRouter } from 'react-router-dom';
import { APP_ROUTES, ROUTE_SEGMENTS } from '@/config/routes';
import { LoginPage } from '@/features/auth/LoginPage';
import { RequireAuth } from '@/features/auth/RequireAuth';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { NotFoundPage } from '@/features/NotFoundPage';
import { PermissionCreatePage } from '@/features/permissions/PermissionCreatePage';
import { PermissionEditPage } from '@/features/permissions/PermissionEditPage';
import { PermissionManagementPage } from '@/features/permissions/PermissionManagementPage';
import { RoleCreatePage } from '@/features/roles/RoleCreatePage';
import { RoleEditPage } from '@/features/roles/RoleEditPage';
import { RoleManagementPage } from '@/features/roles/RoleManagementPage';
import { SettingsPage } from '@/features/settings/SettingsPage';
import { SuperAdminApiPage } from '@/features/super-admin/SuperAdminApiPage';
import { UsersPage } from '@/features/users/UsersPage';
import { AdminLayout } from '@/layouts/AdminLayout';

export const router = createBrowserRouter([
  {
    path: APP_ROUTES.login,
    element: <LoginPage />,
  },
  {
    element: <RequireAuth />,
    children: [
      {
        path: APP_ROUTES.root,
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: ROUTE_SEGMENTS.roles,
            element: <RoleManagementPage />,
          },
          {
            path: ROUTE_SEGMENTS.rolesCreate,
            element: <RoleCreatePage />,
          },
          {
            path: ROUTE_SEGMENTS.roleEdit,
            element: <RoleEditPage />,
          },
          {
            path: ROUTE_SEGMENTS.permissions,
            element: <PermissionManagementPage />,
          },
          {
            path: ROUTE_SEGMENTS.permissionsCreate,
            element: <PermissionCreatePage />,
          },
          {
            path: ROUTE_SEGMENTS.permissionEdit,
            element: <PermissionEditPage />,
          },
          {
            path: ROUTE_SEGMENTS.superAdminApi,
            element: <SuperAdminApiPage />,
          },
          {
            path: ROUTE_SEGMENTS.users,
            element: <UsersPage />,
          },
          {
            path: ROUTE_SEGMENTS.settings,
            element: <SettingsPage />,
          },
        ],
      },
    ],
  },
  {
    path: APP_ROUTES.notFound,
    element: <NotFoundPage />,
  },
]);
