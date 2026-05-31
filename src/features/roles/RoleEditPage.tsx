import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { RolePermissionToggleList } from '@/features/permissions/components/RolePermissionToggleList';
import { RoleForm } from '@/features/roles/components/RoleForm';
import type { RoleFormSubmitValues } from '@/features/roles/components/RoleForm';
import {
  clearSelectedRole,
  fetchRoleById,
  togglePermissionForRole,
  updateRole,
} from '@/features/roles/store/rolesSlice';
import { LinkButton } from '@/shared/components/LinkButton';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function RoleEditPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [togglingPermissionId, setTogglingPermissionId] = useState<string | null>(null);
  const { detailStatus, mutationStatus, selectedRole } = useAppSelector((state) => state.roles);
  const selectedRolePermissions = selectedRole?.permissions ?? [];
  const selectedPermissionIds = useMemo(
    () => selectedRolePermissions.map((permission) => permission.id),
    [selectedRolePermissions],
  );
  const isSubmitting = mutationStatus === 'loading';

  useEffect(() => {
    if (id) {
      void dispatch(fetchRoleById(id));
    }

    return () => {
      dispatch(clearSelectedRole());
    };
  }, [dispatch, id]);

  const handleSubmit = async (values: RoleFormSubmitValues) => {
    if (!id) {
      return;
    }

    const result = await dispatch(updateRole({ id, values }));

    if (updateRole.fulfilled.match(result)) {
      navigate(APP_ROUTES.roles);
    }
  };

  const handleTogglePermission = async (permissionId: string) => {
    if (!id || togglingPermissionId) {
      return;
    }

    setTogglingPermissionId(permissionId);

    await dispatch(
      togglePermissionForRole({
        isAssigned: selectedPermissionIds.includes(permissionId),
        permissionId,
        roleId: id,
      }),
    );

    setTogglingPermissionId(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <LinkButton className="h-10 px-3" leftIcon={<ArrowLeft size={16} />} to={APP_ROUTES.roles} variant="secondary">
          Quay lại
        </LinkButton>
        <p className="mt-6 text-sm font-medium text-stone-500">Quản trị truy cập</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Chỉnh sửa role</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
          Cập nhật role và bật tắt permission đang được gắn với role.
        </p>
      </div>

      {detailStatus === 'loading' ? (
        <div className="grid min-h-80 place-items-center rounded-lg border border-stone-200 bg-white p-8">
          <div className="text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
              <ShieldCheck size={22} />
            </div>
            <p className="mt-4 text-sm text-stone-500">Đang tải role...</p>
          </div>
        </div>
      ) : selectedRole ? (
        <>
          <RoleForm
            initialValues={{
              name: selectedRole.name,
              description: selectedRole.description,
              isActive: selectedRole.isActive,
            }}
            isEdit
            isSubmitting={isSubmitting}
            key={selectedRole.id}
            onCancel={() => navigate(APP_ROUTES.roles)}
            onSubmit={handleSubmit}
            submitLabel="Lưu thay đổi"
          />

          <RolePermissionToggleList
            disabled={isSubmitting}
            onTogglePermission={handleTogglePermission}
            selectedPermissionIds={selectedPermissionIds}
            togglingPermissionId={togglingPermissionId}
          />
        </>
      ) : (
        <div className="rounded-lg border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
          Không tìm thấy role cần chỉnh sửa.
        </div>
      )}
    </div>
  );
}
