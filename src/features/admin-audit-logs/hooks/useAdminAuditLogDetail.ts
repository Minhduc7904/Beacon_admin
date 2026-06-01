import { useCallback, useEffect } from 'react';
import { clearSelectedAdminAuditLog, fetchAdminAuditLogById } from '@/features/admin-audit-logs/store/adminAuditLogsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useAdminAuditLogDetail(id: string | null) {
  const dispatch = useAppDispatch();
  const detail = useAppSelector((state) => state.adminAuditLogs.detail);

  useEffect(() => {
    if (id) {
      void dispatch(fetchAdminAuditLogById(id));
      return undefined;
    }

    dispatch(clearSelectedAdminAuditLog());
    return undefined;
  }, [dispatch, id]);

  const refresh = useCallback(() => {
    if (id) {
      return dispatch(fetchAdminAuditLogById(id));
    }

    return undefined;
  }, [dispatch, id]);

  const clear = useCallback(() => {
    dispatch(clearSelectedAdminAuditLog());
  }, [dispatch]);

  return {
    ...detail,
    clear,
    isLoading: detail.status === 'loading',
    refresh,
  };
}
