import { createBrowserRouter } from 'react-router-dom';
import { APP_ROUTES, ROUTE_SEGMENTS } from '@/config/routes';
import { AdminAuditLogsPage } from '@/features/admin-audit-logs/AdminAuditLogsPage';
import { AdminCreatePage } from '@/features/admins/AdminCreatePage';
import { AdminEditPage } from '@/features/admins/AdminEditPage';
import { AdminManagementPage } from '@/features/admins/AdminManagementPage';
import { LoginPage } from '@/features/auth/LoginPage';
import { RequireAuth } from '@/features/auth/RequireAuth';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { NotFoundPage } from '@/features/NotFoundPage';
import { PermissionCreatePage } from '@/features/permissions/PermissionCreatePage';
import { PermissionEditPage } from '@/features/permissions/PermissionEditPage';
import { PermissionManagementPage } from '@/features/permissions/PermissionManagementPage';
import { PostReportCreatePage } from '@/features/post-reports/PostReportCreatePage';
import { PostReportEditPage } from '@/features/post-reports/PostReportEditPage';
import { PostReportManagementPage } from '@/features/post-reports/PostReportManagementPage';
import { PostEditPage } from '@/features/posts/PostEditPage';
import { PostManagementPage } from '@/features/posts/PostManagementPage';
import { RoleCreatePage } from '@/features/roles/RoleCreatePage';
import { RoleEditPage } from '@/features/roles/RoleEditPage';
import { RoleManagementPage } from '@/features/roles/RoleManagementPage';
import { SettingsPage } from '@/features/settings/SettingsPage';
import { SuperAdminApiPage } from '@/features/super-admin/SuperAdminApiPage';
import { UserCreatePage } from '@/features/users/UserCreatePage';
import { UserEditPage } from '@/features/users/UserEditPage';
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
            path: ROUTE_SEGMENTS.admins,
            element: <AdminManagementPage />,
          },
          {
            path: ROUTE_SEGMENTS.adminsCreate,
            element: <AdminCreatePage />,
          },
          {
            path: ROUTE_SEGMENTS.adminEdit,
            element: <AdminEditPage />,
          },
          {
            path: ROUTE_SEGMENTS.adminAuditLogs,
            element: <AdminAuditLogsPage />,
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
            path: ROUTE_SEGMENTS.posts,
            element: <PostManagementPage />,
          },
          {
            path: ROUTE_SEGMENTS.postEdit,
            element: <PostEditPage />,
          },
          {
            path: ROUTE_SEGMENTS.postReports,
            element: <PostReportManagementPage />,
          },
          {
            path: ROUTE_SEGMENTS.postReportsCreate,
            element: <PostReportCreatePage />,
          },
          {
            path: ROUTE_SEGMENTS.postReportEdit,
            element: <PostReportEditPage />,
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
            path: ROUTE_SEGMENTS.usersCreate,
            element: <UserCreatePage />,
          },
          {
            path: ROUTE_SEGMENTS.userEdit,
            element: <UserEditPage />,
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
