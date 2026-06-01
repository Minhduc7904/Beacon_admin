import { useEffect } from 'react';
import { fetchRoles } from '@/features/roles/store/rolesSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useAdminRoleOptions() {
  const dispatch = useAppDispatch();
  const { items, listStatus } = useAppSelector((state) => state.roles);

  useEffect(() => {
    void dispatch(fetchRoles({ page: 1, pageSize: 100 }));
  }, [dispatch]);

  return {
    isLoading: listStatus === 'loading',
    roles: items.filter((role) => role.isActive),
    status: listStatus,
  };
}
