import { ArrowLeft, UserCog } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { AdminForm } from '@/features/admins/components/AdminForm';
import { useAdminDetail } from '@/features/admins/hooks/useAdminDetail';
import { useUpdateAdmin } from '@/features/admins/hooks/useUpdateAdmin';
import { updateAdmin } from '@/features/admins/store/adminsSlice';
import type { AdminFormValues } from '@/features/admins/types';
import { LinkButton } from '@/shared/components/LinkButton';

export function AdminEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isLoading, selectedAdmin } = useAdminDetail(id);
  const { isUpdating, update } = useUpdateAdmin();

  const handleSubmit = async (values: AdminFormValues) => {
    if (!id) {
      return;
    }

    const result = await update(id, values);

    if (updateAdmin.fulfilled.match(result)) {
      navigate(APP_ROUTES.admins);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <LinkButton className="h-10 px-3" leftIcon={<ArrowLeft size={16} />} to={APP_ROUTES.admins} variant="secondary">
          Quay lại
        </LinkButton>
        <p className="mt-6 text-sm font-medium text-stone-500">Tài khoản nội bộ</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Chỉnh sửa admin</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
          Cập nhật thông tin tài khoản admin, mật khẩu, trạng thái và danh sách role.
        </p>
      </div>

      {isLoading ? (
        <div className="grid min-h-80 place-items-center rounded-lg border border-stone-200 bg-white p-8">
          <div className="text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
              <UserCog size={22} />
            </div>
            <p className="mt-4 text-sm text-stone-500">Đang tải admin...</p>
          </div>
        </div>
      ) : selectedAdmin ? (
        <AdminForm
          initialValues={{
            fullName: selectedAdmin.fullName,
            isActive: selectedAdmin.isActive,
            password: null,
            roleIds: selectedAdmin.roles.map((role) => role.id),
            username: selectedAdmin.username,
          }}
          isEdit
          isSubmitting={isUpdating}
          key={selectedAdmin.id}
          onCancel={() => navigate(APP_ROUTES.admins)}
          onSubmit={handleSubmit}
          submitLabel="Lưu thay đổi"
        />
      ) : (
        <div className="rounded-lg border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
          Không tìm thấy admin cần chỉnh sửa.
        </div>
      )}
    </div>
  );
}
