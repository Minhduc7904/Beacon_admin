import { useCallback } from 'react';
import { deleteUser } from '@/features/users/store/usersSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useDeleteUser() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.users.mutationStatus);

  const disable = useCallback(
    (id: string) => {
      return dispatch(deleteUser(id));
    },
    [dispatch],
  );

  return {
    disable,
    isDisabling: mutationStatus === 'loading',
  };
}
