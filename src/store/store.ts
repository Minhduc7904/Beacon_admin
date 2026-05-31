import { configureStore } from '@reduxjs/toolkit';
import adminLayoutReducer from '@/features/admin-layout/store/adminLayoutSlice';
import authReducer from '@/features/auth/store/authSlice';
import notifyToastReducer from '@/features/notify-toast/store/notifyToastSlice';
import permissionsReducer from '@/features/permissions/store/permissionsSlice';
import rolesReducer from '@/features/roles/store/rolesSlice';
import superAdminReducer from '@/features/super-admin/store/superAdminSlice';

export const store = configureStore({
  reducer: {
    adminLayout: adminLayoutReducer,
    auth: authReducer,
    notifyToast: notifyToastReducer,
    permissions: permissionsReducer,
    roles: rolesReducer,
    superAdmin: superAdminReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
