import { configureStore } from '@reduxjs/toolkit';
import adminAuditLogsReducer from '@/features/admin-audit-logs/store/adminAuditLogsSlice';
import adminsReducer from '@/features/admins/store/adminsSlice';
import adminLayoutReducer from '@/features/admin-layout/store/adminLayoutSlice';
import authReducer from '@/features/auth/store/authSlice';
import healthChecksReducer from '@/features/health-checks/store/healthChecksSlice';
import notifyToastReducer from '@/features/notify-toast/store/notifyToastSlice';
import permissionsReducer from '@/features/permissions/store/permissionsSlice';
import postReportsReducer from '@/features/post-reports/store/postReportsSlice';
import postsReducer from '@/features/posts/store/postsSlice';
import rolesReducer from '@/features/roles/store/rolesSlice';
import statisticsReducer from '@/features/statistics/store/statisticsSlice';
import superAdminReducer from '@/features/super-admin/store/superAdminSlice';
import usersReducer from '@/features/users/store/usersSlice';

export const store = configureStore({
  reducer: {
    adminAuditLogs: adminAuditLogsReducer,
    admins: adminsReducer,
    adminLayout: adminLayoutReducer,
    auth: authReducer,
    healthChecks: healthChecksReducer,
    notifyToast: notifyToastReducer,
    permissions: permissionsReducer,
    postReports: postReportsReducer,
    posts: postsReducer,
    roles: rolesReducer,
    statistics: statisticsReducer,
    superAdmin: superAdminReducer,
    users: usersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
