import type { FormEvent } from 'react';
import { useState } from 'react';
import { AtSign, Globe2, LockKeyhole, Phone, UserRound } from 'lucide-react';
import { Button } from '@/shared/components/Button';
import { Dropdown } from '@/shared/components/Dropdown';
import { FormInput } from '@/shared/components/FormInput';
import type { UserFormValues } from '@/features/users/types';

type UserFormProps = {
  initialValues?: UserFormValues;
  isEdit?: boolean;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (values: UserFormValues) => void;
  submitLabel: string;
};

const defaultValues: UserFormValues = {
  email: '',
  familyName: '',
  givenName: '',
  isActive: true,
  isEmailVerified: false,
  password: '',
  phoneNumber: '',
  timeZone: 'Asia/Ha_Noi',
  username: '',
};

export function UserForm({
  initialValues = defaultValues,
  isEdit = false,
  isSubmitting,
  onCancel,
  onSubmit,
  submitLabel,
}: UserFormProps) {
  const [isActive, setIsActive] = useState(initialValues.isActive);
  const [isEmailVerified, setIsEmailVerified] = useState(initialValues.isEmailVerified);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    onSubmit({
      email: String(formData.get('email') ?? '').trim(),
      familyName: String(formData.get('familyName') ?? '').trim(),
      givenName: String(formData.get('givenName') ?? '').trim(),
      isActive: String(formData.get('isActive')) === 'true',
      isEmailVerified: String(formData.get('isEmailVerified')) === 'true',
      password: normalizePassword(formData.get('password'), isEdit),
      phoneNumber: normalizeOptionalText(formData.get('phoneNumber')),
      timeZone: String(formData.get('timeZone') ?? '').trim() || 'Asia/Ha_Noi',
      username: String(formData.get('username') ?? '').trim(),
    });
  };

  return (
    <form
      className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.05)]"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <FormInput
          defaultValue={initialValues.username}
          disabled={isSubmitting}
          label="Username"
          leftIcon={<UserRound size={18} />}
          name="username"
          placeholder="user01"
          required
        />
        <FormInput
          defaultValue={initialValues.email}
          disabled={isSubmitting}
          label="Email"
          leftIcon={<AtSign size={18} />}
          name="email"
          placeholder="user@example.com"
          required
          type="email"
        />
        <FormInput
          defaultValue={initialValues.familyName}
          disabled={isSubmitting}
          label="Họ"
          name="familyName"
          placeholder="Nguyen"
          required
        />
        <FormInput
          defaultValue={initialValues.givenName}
          disabled={isSubmitting}
          label="Tên"
          name="givenName"
          placeholder="An"
          required
        />
        <FormInput
          defaultValue={initialValues.phoneNumber ?? ''}
          disabled={isSubmitting}
          label="Số điện thoại"
          leftIcon={<Phone size={18} />}
          name="phoneNumber"
          placeholder="0900000000"
        />
        <FormInput
          defaultValue={initialValues.timeZone}
          disabled={isSubmitting}
          label="Múi giờ"
          leftIcon={<Globe2 size={18} />}
          name="timeZone"
          placeholder="Asia/Ha_Noi"
          required
        />
        <FormInput
          autoComplete={isEdit ? 'new-password' : 'new-password'}
          disabled={isSubmitting}
          helperText={isEdit ? 'Để trống nếu không đổi mật khẩu.' : undefined}
          label={isEdit ? 'Mật khẩu mới' : 'Mật khẩu'}
          leftIcon={<LockKeyhole size={18} />}
          name="password"
          placeholder="Password123!"
          required={!isEdit}
          type="password"
        />
        <div className="grid gap-5 sm:grid-cols-2">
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
          <input name="isActive" type="hidden" value={String(isActive)} />
          <Dropdown
            disabled={isSubmitting}
            items={[
              { id: 'true', label: 'Đã xác thực' },
              { id: 'false', label: 'Chưa xác thực' },
            ]}
            label="Email"
            onSelect={(id) => setIsEmailVerified(id === 'true')}
            selectedId={String(isEmailVerified)}
          />
          <input name="isEmailVerified" type="hidden" value={String(isEmailVerified)} />
        </div>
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

const normalizeOptionalText = (value: FormDataEntryValue | null) => {
  const text = String(value ?? '').trim();
  return text.length ? text : null;
};

const normalizePassword = (value: FormDataEntryValue | null, isEdit: boolean) => {
  const text = String(value ?? '').trim();

  if (!isEdit) {
    return text;
  }

  return text.length ? text : null;
};
