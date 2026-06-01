import { useCallback, useEffect, useMemo } from 'react';
import { fetchAdminAuditLogs } from '@/features/admin-audit-logs/store/adminAuditLogsSlice';
import type { ListAdminAuditLogsQuery } from '@/features/admin-audit-logs/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useAdminAuditLogs(query: ListAdminAuditLogsQuery) {
  const dispatch = useAppDispatch();
  const resource = useAppSelector((state) => state.adminAuditLogs.pageLogs);
  const normalizedQuery = useMemo(
    () => ({
      adminId: query.adminId,
      entityId: query.entityId,
      entityName: query.entityName,
      fromUtc: query.fromUtc,
      page: query.page,
      pageSize: query.pageSize,
      toUtc: query.toUtc,
    }),
    [query.adminId, query.entityId, query.entityName, query.fromUtc, query.page, query.pageSize, query.toUtc],
  );

  useEffect(() => {
    void dispatch(fetchAdminAuditLogs(normalizedQuery));
  }, [dispatch, normalizedQuery]);

  const refresh = useCallback(() => dispatch(fetchAdminAuditLogs(normalizedQuery)), [dispatch, normalizedQuery]);

  return {
    ...resource,
    isLoading: resource.status === 'loading',
    refresh,
  };
}
