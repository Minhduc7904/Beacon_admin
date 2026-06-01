import type { FormEvent } from 'react';
import { useState } from 'react';
import { LockKeyhole, UserCog, UserRound } from 'lucide-react';
import { AdminRoleSelector } from '@/features/admins/components/AdminRoleSelector';
import type { AdminFormValues } from '@/features/admins/types';
import { Button } from '@/shared/components/Button';
import { Dropdown } from '@/shared/components/Dropdown';
import { FormInput } from '@/shared/components/FormInput';

type AdminFormProps = {
  initialValues?: AdminFormValues;
  isEdit?: boolean;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (values: AdminFormValues) => void;
  submitLabel: string;
};

const defaultValues: AdminFormValues = {
  fullName: '',
  isActive: true,
  password: '',
  roleIds: [],
  username: '',
};

export function AdminForm({
  initialValues = defaultValues,
  isEdit = false,
  isSubmitting,
  onCancel,
  onSubmit,
  submitLabel,
}: AdminFormProps) {
  const [isActive, setIsActive] = useState(initialValues.isActive);
  const [roleIds, setRoleIds] = useState<string[]>(initialValues.roleIds);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    onSubmit({
      fullName: String(formData.get('fullName') ?? '').trim(),
      isActive,
      password: normalizePassword(formData.get('password'), isEdit),
      roleIds,
      username: String(formData.get('username') ?? '').trim(),
    });
  };

  return (
    <form
      className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.05)]"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_1fr_220px]">
        <FormInput
          defaultValue={initialValues.username}
          disabled={isSubmitting}
          label="Username"
          leftIcon={<UserRound size={18} />}
          name="username"
          placeholder="admin"
          required
        />
        <FormInput
          defaultValue={initialValues.fullName}
          disabled={isSubmitting}
          label="Họ tên"
          leftIcon={<UserCog size={18} />}
          name="fullName"
          placeholder="Admin User"
          required
        />
        <Dropdown
          disabled={isSubmitting}
          items={[
            { id: 'true', label: 'Đang hoạt động' },
            { id: 'false', label: 'Vô hiệu hóa' },
          ]}
          label="Trạng thái"
          onSelect={(id) => setIsActive(id === 'true')}
          selectedId={String(isActive)}
        />
      </div>

      <div className="mt-5">
        <FormInput
          autoComplete="new-password"
          disabled={isSubmitting}
          helperText={isEdit ? 'Để trống nếu không đổi mật khẩu.' : undefined}
          label={isEdit ? 'Mật khẩu mới' : 'Mật khẩu'}
          leftIcon={<LockKeyhole size={18} />}
          name="password"
          placeholder="Password123!"
          required={!isEdit}
          type="password"
        />
      </div>

      <div className="mt-5">
        <AdminRoleSelector disabled={isSubmitting} onChange={setRoleIds} selectedRoleIds={roleIds} />
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-stone-200 pt-5 sm:flex-row sm:justify-end">
        <Button disabled={isSubmitting} onClick={onCancel} type="button" variant="secondary">
          Hủy
        </Button>
        <Button isLoading={isSubmitting} loadingLabel="Đang lưu" type="submit">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

const normalizePassword = (value: FormDataEntryValue | null, isEdit: boolean) => {
  const text = String(value ?? '').trim();

  if (!isEdit) {
    return text;
  }

  return text.length ? text : null;
};
