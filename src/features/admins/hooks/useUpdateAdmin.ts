import { useCallback } from 'react';
import { updateAdmin } from '@/features/admins/store/adminsSlice';
import type { UpdateAdminRequest } from '@/features/admins/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useUpdateAdmin() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.admins.mutationStatus);

  const update = useCallback(
    (id: string, values: UpdateAdminRequest) => {
      return dispatch(updateAdmin({ id, values }));
    },
    [dispatch],
  );

  return {
    isUpdating: mutationStatus === 'loading',
    update,
  };
}
