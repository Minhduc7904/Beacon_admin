import { ArrowLeft, KeyRound } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { PermissionForm } from '@/features/permissions/components/PermissionForm';
import type { PermissionFormSubmitValues } from '@/features/permissions/components/PermissionForm';
import {
  clearSelectedPermission,
  fetchPermissionById,
  updatePermission,
} from '@/features/permissions/store/permissionsSlice';
import { LinkButton } from '@/shared/components/LinkButton';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function PermissionEditPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { detailStatus, mutationStatus, selectedPermission } = useAppSelector((state) => state.permissions);
  const isSubmitting = mutationStatus === 'loading';

  useEffect(() => {
    if (id) {
      void dispatch(fetchPermissionById(id));
    }

    return () => {
      dispatch(clearSelectedPermission());
    };
  }, [dispatch, id]);

  const handleSubmit = async (values: PermissionFormSubmitValues) => {
    if (!id) {
      return;
    }

    const result = await dispatch(updatePermission({ id, values }));

    if (updatePermission.fulfilled.match(result)) {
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
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Chỉnh sửa quyền</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
          Cập nhật tên, nhóm và mô tả của permission.
        </p>
      </div>

      {detailStatus === 'loading' ? (
        <div className="grid min-h-80 place-items-center rounded-lg border border-stone-200 bg-white p-8">
          <div className="text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
              <KeyRound size={22} />
            </div>
            <p className="mt-4 text-sm text-stone-500">Đang tải quyền...</p>
          </div>
        </div>
      ) : selectedPermission ? (
        <PermissionForm
          initialValues={{
            name: selectedPermission.name,
            description: selectedPermission.description,
            group: selectedPermission.group,
          }}
          isSubmitting={isSubmitting}
          key={selectedPermission.id}
          onCancel={() => navigate(APP_ROUTES.permissions)}
          onSubmit={handleSubmit}
          submitLabel="Lưu thay đổi"
        />
      ) : (
        <div className="rounded-lg border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
          Không tìm thấy quyền cần chỉnh sửa.
        </div>
      )}
    </div>
  );
}
