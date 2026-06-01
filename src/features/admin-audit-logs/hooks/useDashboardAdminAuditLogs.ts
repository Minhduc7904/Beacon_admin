import { useCallback, useEffect } from 'react';
import { fetchDashboardAdminAuditLogs } from '@/features/admin-audit-logs/store/adminAuditLogsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useDashboardAdminAuditLogs() {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.adminAuditLogs.dashboardLogs);

  useEffect(() => {
    void dispatch(fetchDashboardAdminAuditLogs());
  }, [dispatch]);

  const refresh = useCallback(() => dispatch(fetchDashboardAdminAuditLogs()), [dispatch]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
