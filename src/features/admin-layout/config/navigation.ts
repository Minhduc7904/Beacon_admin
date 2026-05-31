import { KeyRound, LayoutDashboard, ServerCog, ShieldCheck } from 'lucide-react';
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
    title: 'Super admin',
    description: 'API hệ thống',
    items: [{ to: APP_ROUTES.superAdminApi, label: 'API console', icon: ServerCog }],
  },
] as const;
