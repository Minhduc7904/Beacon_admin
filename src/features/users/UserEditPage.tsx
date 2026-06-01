import { ArrowLeft, UserRound } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { UserForm } from '@/features/users/components/UserForm';
import { useUpdateUser } from '@/features/users/hooks/useUpdateUser';
import { useUserDetail } from '@/features/users/hooks/useUserDetail';
import { updateUser } from '@/features/users/store/usersSlice';
import type { UserFormValues } from '@/features/users/types';
import { LinkButton } from '@/shared/components/LinkButton';

export function UserEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isLoading, selectedUser } = useUserDetail(id);
  const { isUpdating, update } = useUpdateUser();

  const handleSubmit = async (values: UserFormValues) => {
    if (!id) {
      return;
    }

    const result = await update(id, values);

    if (updateUser.fulfilled.match(result)) {
      navigate(APP_ROUTES.users);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <LinkButton className="h-10 px-3" leftIcon={<ArrowLeft size={16} />} to={APP_ROUTES.users} variant="secondary">
          Quay lại
        </LinkButton>
        <p className="mt-6 text-sm font-medium text-stone-500">Tài khoản</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Chỉnh sửa user</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
          Cập nhật thông tin định danh, liên hệ, trạng thái và mật khẩu của user.
        </p>
      </div>

      {isLoading ? (
        <div className="grid min-h-80 place-items-center rounded-lg border border-stone-200 bg-white p-8">
          <div className="text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
              <UserRound size={22} />
            </div>
            <p className="mt-4 text-sm text-stone-500">Đang tải user...</p>
          </div>
        </div>
      ) : selectedUser ? (
        <UserForm
          initialValues={{
            email: selectedUser.email,
            familyName: selectedUser.familyName,
            givenName: selectedUser.givenName,
            isActive: selectedUser.isActive,
            isEmailVerified: selectedUser.isEmailVerified,
            password: null,
            phoneNumber: selectedUser.phoneNumber,
            timeZone: selectedUser.timeZone,
            username: selectedUser.username,
          }}
          isEdit
          isSubmitting={isUpdating}
          key={selectedUser.id}
          onCancel={() => navigate(APP_ROUTES.users)}
          onSubmit={handleSubmit}
          submitLabel="Lưu thay đổi"
        />
      ) : (
        <div className="rounded-lg border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
          Không tìm thấy user cần chỉnh sửa.
        </div>
      )}
    </div>
  );
}
