import { useCallback } from 'react';
import { createAdmin } from '@/features/admins/store/adminsSlice';
import type { CreateAdminRequest } from '@/features/admins/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useCreateAdmin() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.admins.mutationStatus);

  const create = useCallback(
    (values: CreateAdminRequest) => {
      return dispatch(createAdmin(values));
    },
    [dispatch],
  );

  return {
    create,
    isCreating: mutationStatus === 'loading',
  };
}
