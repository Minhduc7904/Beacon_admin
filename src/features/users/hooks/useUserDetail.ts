import { useEffect } from 'react';
import { clearSelectedUser, fetchUserById } from '@/features/users/store/usersSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useUserDetail(id: string | undefined) {
  const dispatch = useAppDispatch();
  const { detailStatus, error, selectedUser } = useAppSelector((state) => state.users);

  useEffect(() => {
    if (id) {
      void dispatch(fetchUserById(id));
    }

    return () => {
      dispatch(clearSelectedUser());
    };
  }, [dispatch, id]);

  return {
    error,
    isLoading: detailStatus === 'loading',
    selectedUser,
    status: detailStatus,
  };
}
