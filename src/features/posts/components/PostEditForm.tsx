import type { FormEvent } from 'react';
import { useState } from 'react';
import { MapPin } from 'lucide-react';
import type { ManagedPost, UpdateManagedPostRequest } from '@/features/posts/types';
import { Button } from '@/shared/components/Button';
import { Dropdown } from '@/shared/components/Dropdown';
import { FormInput } from '@/shared/components/FormInput';
import { FormTextarea } from '@/shared/components/FormTextarea';

type PostEditFormProps = {
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (values: UpdateManagedPostRequest) => void;
  post: ManagedPost;
};

export function PostEditForm({ isSubmitting, onCancel, onSubmit, post }: PostEditFormProps) {
  const [visibility, setVisibility] = useState(post.visibility);
  const [status, setStatus] = useState(post.status);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    onSubmit({
      caption: normalizeOptionalText(formData.get('caption')),
      latitude: normalizeOptionalNumber(formData.get('latitude')),
      longitude: normalizeOptionalNumber(formData.get('longitude')),
      status,
      visibility,
    });
  };

  return (
    <form
      className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.05)]"
      onSubmit={handleSubmit}
    >
      <FormTextarea
        defaultValue={post.caption ?? ''}
        disabled={isSubmitting}
        label="Caption"
        name="caption"
        placeholder="Nội dung caption"
      />

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Dropdown
          disabled={isSubmitting}
          items={[
            { id: 'friends', label: 'friends' },
            { id: 'private', label: 'private' },
          ]}
          label="Visibility"
          onSelect={setVisibility}
          selectedId={visibility}
        />
        <Dropdown
          disabled={isSubmitting}
          items={[
            { id: 'active', label: 'active' },
            { id: 'hidden', label: 'hidden' },
          ]}
          label="Status"
          onSelect={setStatus}
          selectedId={status}
        />
        <FormInput
          defaultValue={post.latitude ?? ''}
          disabled={isSubmitting}
          label="Latitude"
          leftIcon={<MapPin size={18} />}
          name="latitude"
          placeholder="10.123456"
          step="any"
          type="number"
        />
        <FormInput
          defaultValue={post.longitude ?? ''}
          disabled={isSubmitting}
          label="Longitude"
          leftIcon={<MapPin size={18} />}
          name="longitude"
          placeholder="106.123456"
          step="any"
          type="number"
        />
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-stone-200 pt-5 sm:flex-row sm:justify-end">
        <Button disabled={isSubmitting} onClick={onCancel} type="button" variant="secondary">
          Hủy
        </Button>
        <Button isLoading={isSubmitting} loadingLabel="Đang lưu" type="submit">
          Lưu thay đổi
        </Button>
      </div>
    </form>
  );
}

const normalizeOptionalText = (value: FormDataEntryValue | null) => {
  const text = String(value ?? '').trim();
  return text.length ? text : null;
};

const normalizeOptionalNumber = (value: FormDataEntryValue | null) => {
  const text = String(value ?? '').trim();

  if (!text.length) {
    return null;
  }

  const numberValue = Number(text);
  return Number.isFinite(numberValue) ? numberValue : null;
};
