import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { AdminForm } from '@/features/admins/components/AdminForm';
import { useCreateAdmin } from '@/features/admins/hooks/useCreateAdmin';
import { createAdmin } from '@/features/admins/store/adminsSlice';
import type { AdminFormValues } from '@/features/admins/types';
import { LinkButton } from '@/shared/components/LinkButton';

export function AdminCreatePage() {
  const navigate = useNavigate();
  const { create, isCreating } = useCreateAdmin();

  const handleSubmit = async (values: AdminFormValues) => {
    if (!values.password) {
      return;
    }

    const result = await create({
      ...values,
      password: values.password,
    });

    if (createAdmin.fulfilled.match(result)) {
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
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Tạo admin mới</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
          Tạo tài khoản quản trị và gắn role để cấp quyền vận hành trong admin console.
        </p>
      </div>

      <AdminForm
        isSubmitting={isCreating}
        onCancel={() => navigate(APP_ROUTES.admins)}
        onSubmit={handleSubmit}
        submitLabel="Tạo admin"
      />
    </div>
  );
}
