import { useCallback } from 'react';
import { deleteAdmin } from '@/features/admins/store/adminsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useDeleteAdmin() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.admins.mutationStatus);

  const disable = useCallback(
    (id: string) => {
      return dispatch(deleteAdmin(id));
    },
    [dispatch],
  );

  return {
    disable,
    isDisabling: mutationStatus === 'loading',
  };
}
