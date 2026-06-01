import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { UserForm } from '@/features/users/components/UserForm';
import { useCreateUser } from '@/features/users/hooks/useCreateUser';
import { createUser } from '@/features/users/store/usersSlice';
import type { UserFormValues } from '@/features/users/types';
import { LinkButton } from '@/shared/components/LinkButton';

export function UserCreatePage() {
  const navigate = useNavigate();
  const { create, isCreating } = useCreateUser();

  const handleSubmit = async (values: UserFormValues) => {
    if (!values.password) {
      return;
    }

    const result = await create({
      ...values,
      password: values.password,
    });

    if (createUser.fulfilled.match(result)) {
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
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Tạo user mới</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
          Tạo tài khoản người dùng cuối với trạng thái hoạt động và xác thực email ban đầu.
        </p>
      </div>

      <UserForm
        isSubmitting={isCreating}
        onCancel={() => navigate(APP_ROUTES.users)}
        onSubmit={handleSubmit}
        submitLabel="Tạo user"
      />
    </div>
  );
}
