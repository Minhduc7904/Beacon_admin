import { useCallback } from 'react';
import {
  clearPermissionsUpsertResult,
  upsertPermissionsFromConstants,
} from '@/features/super-admin/store/superAdminSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useUpsertPermissionsApi() {
  const dispatch = useAppDispatch();
  const { error, result, status } = useAppSelector((state) => state.superAdmin.permissionsUpsert);

  const execute = useCallback(() => {
    return dispatch(upsertPermissionsFromConstants());
  }, [dispatch]);

  const reset = useCallback(() => {
    dispatch(clearPermissionsUpsertResult());
  }, [dispatch]);

  return {
    error,
    execute,
    isLoading: status === 'loading',
    reset,
    result,
    status,
  };
}
