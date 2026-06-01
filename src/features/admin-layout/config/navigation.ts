import {
  FileClock,
  Flag,
  KeyRound,
  LayoutDashboard,
  MessageSquareText,
  ServerCog,
  ShieldCheck,
  UserCog,
  UsersRound,
} from 'lucide-react';
import { APP_ROUTES } from '@/config/routes';

export const adminNavigationGroups = [
  {
    title: 'Tổng quan',
    description: 'Theo dõi vận hành',
    items: [{ to: APP_ROUTES.dashboard, label: 'Dashboard', icon: LayoutDashboard }],
  },
  {
    title: 'Quản trị truy cập',
    description: 'Role và permission',
    items: [
      { to: APP_ROUTES.roles, label: 'Quản lý role', icon: ShieldCheck },
      { to: APP_ROUTES.permissions, label: 'Quản lý quyền', icon: KeyRound },
    ],
  },
  {
    title: 'Tài khoản',
    description: 'Admin và user',
    items: [
      { to: APP_ROUTES.admins, label: 'Quản lý admin', icon: UserCog },
      { to: APP_ROUTES.users, label: 'Quản lý user', icon: UsersRound },
    ],
  },
  {
    title: 'Nội dung',
    description: 'Post và report',
    items: [
      { to: APP_ROUTES.posts, label: 'Quản lý post', icon: MessageSquareText },
      { to: APP_ROUTES.postReports, label: 'Report post', icon: Flag },
    ],
  },
  {
    title: 'Super admin',
    description: 'API hệ thống',
    items: [{ to: APP_ROUTES.superAdminApi, label: 'API console', icon: ServerCog }],
  },
  {
    title: 'Giám sát',
    description: 'Lịch sử thao tác',
    items: [{ to: APP_ROUTES.adminAuditLogs, label: 'Audit logs', icon: FileClock }],
  },
] as const;
