import { useCallback } from 'react';
import { updateUser } from '@/features/users/store/usersSlice';
import type { UpdateUserRequest } from '@/features/users/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useUpdateUser() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.users.mutationStatus);

  const update = useCallback(
    (id: string, values: UpdateUserRequest) => {
      return dispatch(updateUser({ id, values }));
    },
    [dispatch],
  );

  return {
    isUpdating: mutationStatus === 'loading',
    update,
  };
}
