import { useEffect } from 'react';
import { fetchPermissionGroups } from '@/features/permissions/store/permissionsSlice';
import { Dropdown } from '@/shared/components/Dropdown';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

type PermissionGroupDropdownProps = {
  disabled?: boolean;
  onChange: (id: string) => void;
  value: string;
};

export function PermissionGroupDropdown({ disabled = false, onChange, value }: PermissionGroupDropdownProps) {
  const dispatch = useAppDispatch();
  const { groups, groupsStatus } = useAppSelector((state) => state.permissions);
  const isLoading = groupsStatus === 'loading';

  useEffect(() => {
    if (groupsStatus === 'idle') {
      void dispatch(fetchPermissionGroups());
    }
  }, [dispatch, groupsStatus]);

  return (
    <Dropdown
      disabled={disabled || isLoading}
      items={[
        { id: '', label: isLoading ? 'Đang tải nhóm...' : 'Tất cả nhóm' },
        ...groups.map((group) => ({
          id: group,
          label: group,
        })),
      ]}
      label="Nhóm quyền"
      onSelect={onChange}
      selectedId={value}
    />
  );
}
