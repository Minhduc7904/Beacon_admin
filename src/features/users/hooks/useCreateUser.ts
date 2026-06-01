import { useCallback } from 'react';
import { createUser } from '@/features/users/store/usersSlice';
import type { CreateUserRequest } from '@/features/users/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useCreateUser() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.users.mutationStatus);

  const create = useCallback(
    (values: CreateUserRequest) => {
      return dispatch(createUser(values));
    },
    [dispatch],
  );

  return {
    create,
    isCreating: mutationStatus === 'loading',
  };
}
