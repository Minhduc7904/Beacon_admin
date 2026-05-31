import { ArrowLeft } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { RolePermissionToggleList } from '@/features/permissions/components/RolePermissionToggleList';
import { RoleForm } from '@/features/roles/components/RoleForm';
import type { RoleFormSubmitValues } from '@/features/roles/components/RoleForm';
import { createRole } from '@/features/roles/store/rolesSlice';
import { LinkButton } from '@/shared/components/LinkButton';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function RoleCreatePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const mutationStatus = useAppSelector((state) => state.roles.mutationStatus);
  const [selectedPermissionIds, setSelectedPermissionIds] = useState<string[]>([]);
  const isSubmitting = mutationStatus === 'loading';

  const handleTogglePermission = useCallback((permissionId: string) => {
    setSelectedPermissionIds((currentPermissionIds) =>
      currentPermissionIds.includes(permissionId)
        ? currentPermissionIds.filter((currentPermissionId) => currentPermissionId !== permissionId)
        : [...currentPermissionIds, permissionId],
    );
  }, []);

  const handleSubmit = async (values: RoleFormSubmitValues) => {
    const result = await dispatch(
      createRole({
        name: values.name,
        description: values.description,
        permissionIds: selectedPermissionIds,
      }),
    );

    if (createRole.fulfilled.match(result)) {
      navigate(APP_ROUTES.roles);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <LinkButton className="h-10 px-3" leftIcon={<ArrowLeft size={16} />} to={APP_ROUTES.roles} variant="secondary">
          Quay lại
        </LinkButton>
        <p className="mt-6 text-sm font-medium text-stone-500">Quản trị truy cập</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Tạo role mới</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
          Role mới sẽ được tạo ở trạng thái hoạt động và có thể gắn permission ngay trong bước này.
        </p>
      </div>

      <RoleForm
        isSubmitting={isSubmitting}
        onCancel={() => navigate(APP_ROUTES.roles)}
        onSubmit={handleSubmit}
        submitLabel="Tạo role"
      >
        <RolePermissionToggleList
          description="Bật các permission cần gắn ngay khi tạo role."
          disabled={isSubmitting}
          onTogglePermission={handleTogglePermission}
          selectedPermissionIds={selectedPermissionIds}
          title="Permission gắn vào role mới"
          variant="embedded"
        />
      </RoleForm>
    </div>
  );
}
