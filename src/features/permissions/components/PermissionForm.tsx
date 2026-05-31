import type { FormEvent } from 'react';
import { KeyRound, Layers3 } from 'lucide-react';
import { Button } from '@/shared/components/Button';
import { FormInput } from '@/shared/components/FormInput';
import { FormTextarea } from '@/shared/components/FormTextarea';

export type PermissionFormSubmitValues = {
  name: string;
  description: string | null;
  group: string | null;
};

type PermissionFormProps = {
  initialValues?: PermissionFormSubmitValues;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (values: PermissionFormSubmitValues) => void;
  submitLabel: string;
};

const defaultValues: PermissionFormSubmitValues = {
  name: '',
  description: '',
  group: '',
};

export function PermissionForm({
  initialValues = defaultValues,
  isSubmitting,
  onCancel,
  onSubmit,
  submitLabel,
}: PermissionFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    onSubmit({
      name: String(formData.get('name') ?? '').trim(),
      description: normalizeOptionalText(formData.get('description')),
      group: normalizeOptionalText(formData.get('group')),
    });
  };

  return (
    <form className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.05)]" onSubmit={handleSubmit}>
      <div className="grid gap-5 lg:grid-cols-2">
        <FormInput
          defaultValue={initialValues.name}
          disabled={isSubmitting}
          label="Tên quyền"
          leftIcon={<KeyRound size={18} />}
          name="name"
          placeholder="permissions:read"
          required
        />
        <FormInput
          defaultValue={initialValues.group ?? ''}
          disabled={isSubmitting}
          label="Nhóm quyền"
          leftIcon={<Layers3 size={18} />}
          name="group"
          placeholder="Permission management"
        />
      </div>

      <div className="mt-5">
        <FormTextarea
          defaultValue={initialValues.description ?? ''}
          disabled={isSubmitting}
          label="Mô tả"
          name="description"
          placeholder="Mô tả quyền này dùng để làm gì"
        />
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
