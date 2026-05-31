import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { PermissionForm } from '@/features/permissions/components/PermissionForm';
import type { PermissionFormSubmitValues } from '@/features/permissions/components/PermissionForm';
import { createPermission } from '@/features/permissions/store/permissionsSlice';
import { LinkButton } from '@/shared/components/LinkButton';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function PermissionCreatePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const mutationStatus = useAppSelector((state) => state.permissions.mutationStatus);
  const isSubmitting = mutationStatus === 'loading';

  const handleSubmit = async (values: PermissionFormSubmitValues) => {
    const result = await dispatch(createPermission(values));

    if (createPermission.fulfilled.match(result)) {
      navigate(APP_ROUTES.permissions);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <LinkButton className="h-10 px-3" leftIcon={<ArrowLeft size={16} />} to={APP_ROUTES.permissions} variant="secondary">
          Quay lại
        </LinkButton>
        <p className="mt-6 text-sm font-medium text-stone-500">Quản trị truy cập</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Tạo quyền mới</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
          Permission name nên trùng với code backend dùng trong attribute phân quyền.
        </p>
      </div>

      <PermissionForm
        isSubmitting={isSubmitting}
        onCancel={() => navigate(APP_ROUTES.permissions)}
        onSubmit={handleSubmit}
        submitLabel="Tạo quyền"
      />
    </div>
  );
}
