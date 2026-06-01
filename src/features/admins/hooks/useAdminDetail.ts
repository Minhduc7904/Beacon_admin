import { useEffect } from 'react';
import { clearSelectedAdmin, fetchAdminById } from '@/features/admins/store/adminsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useAdminDetail(id: string | undefined) {
  const dispatch = useAppDispatch();
  const { detailStatus, error, selectedAdmin } = useAppSelector((state) => state.admins);

  useEffect(() => {
    if (id) {
      void dispatch(fetchAdminById(id));
    }

    return () => {
      dispatch(clearSelectedAdmin());
    };
  }, [dispatch, id]);

  return {
    error,
    isLoading: detailStatus === 'loading',
    selectedAdmin,
    status: detailStatus,
  };
}
