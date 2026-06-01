import { useCallback } from 'react';
import { updateCurrentAdmin } from '@/features/auth/store/authSlice';
import type { UpdateCurrentAdminRequest } from '@/features/auth/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useUpdateCurrentAdmin() {
  const dispatch = useAppDispatch();
  const currentAdminMutationError = useAppSelector((state) => state.auth.currentAdminMutationError);
  const currentAdminMutationStatus = useAppSelector((state) => state.auth.currentAdminMutationStatus);

  const updateMe = useCallback(
    (values: UpdateCurrentAdminRequest) => dispatch(updateCurrentAdmin(values)),
    [dispatch],
  );

  return {
    currentAdminMutationError,
    currentAdminMutationStatus,
    isUpdatingCurrentAdmin: currentAdminMutationStatus === 'loading',
    updateMe,
  };
}
