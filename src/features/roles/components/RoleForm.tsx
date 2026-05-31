import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/shared/components/Button';
import { Dropdown } from '@/shared/components/Dropdown';
import { FormInput } from '@/shared/components/FormInput';
import { FormTextarea } from '@/shared/components/FormTextarea';

export type RoleFormSubmitValues = {
  name: string;
  description: string | null;
  isActive: boolean;
};

type RoleFormProps = {
  children?: ReactNode;
  initialValues?: RoleFormSubmitValues;
  isEdit?: boolean;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (values: RoleFormSubmitValues) => void;
  submitLabel: string;
};

const defaultValues: RoleFormSubmitValues = {
  name: '',
  description: '',
  isActive: true,
};

export function RoleForm({
  children,
  initialValues = defaultValues,
  isEdit = false,
  isSubmitting,
  onCancel,
  onSubmit,
  submitLabel,
}: RoleFormProps) {
  const [isActive, setIsActive] = useState(initialValues.isActive);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const isActiveRaw = formData.get('isActive');

    onSubmit({
      name: String(formData.get('name') ?? '').trim(),
      description: normalizeOptionalText(formData.get('description')),
      isActive: isEdit ? isActiveRaw === 'true' : true,
    });
  };

  return (
    <form
      className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.05)]"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_220px]">
        <FormInput
          defaultValue={initialValues.name}
          disabled={isSubmitting}
          label="Tên role"
          leftIcon={<ShieldCheck size={18} />}
          name="name"
          placeholder="Operations Manager"
          required
        />

        {isEdit ? (
          <div>
            <input name="isActive" type="hidden" value={String(isActive)} />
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
        ) : null}
      </div>

      <div className="mt-5">
        <FormTextarea
          defaultValue={initialValues.description ?? ''}
          disabled={isSubmitting}
          label="Mô tả"
          name="description"
          placeholder="Mô tả phạm vi quyền hạn của role"
        />
      </div>

      {children ? <div className="mt-6 border-t border-stone-200 pt-5">{children}</div> : null}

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
