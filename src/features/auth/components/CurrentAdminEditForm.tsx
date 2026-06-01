import { useMemo, useState } from 'react';
import { Save, X } from 'lucide-react';
import { useUpdateCurrentAdmin } from '@/features/auth/hooks/useUpdateCurrentAdmin';
import { updateCurrentAdmin } from '@/features/auth/store/authSlice';
import type { AuthUser, UpdateCurrentAdminRequest } from '@/features/auth/types';
import { Button } from '@/shared/components/Button';
import { FormInput } from '@/shared/components/FormInput';

type CurrentAdminEditFormProps = {
  onCancel: () => void;
  onSaved: () => void;
  user: AuthUser;
};

export function CurrentAdminEditForm({ onCancel, onSaved, user }: CurrentAdminEditFormProps) {
  const [fullName, setFullName] = useState(user.fullName);
  const [username, setUsername] = useState(user.username);
  const { currentAdminMutationError, isUpdatingCurrentAdmin, updateMe } = useUpdateCurrentAdmin();

  const payload = useMemo<UpdateCurrentAdminRequest>(() => {
    const normalizedFullName = normalizeOptionalText(fullName);
    const normalizedUsername = normalizeOptionalText(username);

    return {
      ...(normalizedUsername && normalizedUsername !== user.username ? { username: normalizedUsername } : {}),
      ...(normalizedFullName && normalizedFullName !== user.fullName ? { fullName: normalizedFullName } : {}),
    };
  }, [fullName, user.fullName, user.username, username]);

  const hasChanges = Boolean(payload.username || payload.fullName);

  const handleSubmit = async () => {
    if (!hasChanges) {
      return;
    }

    const result = await updateMe(payload);

    if (updateCurrentAdmin.fulfilled.match(result)) {
      onSaved();
    }
  };

  return (
    <div className="rounded-lg border border-stone-200 bg-stone-50/70 p-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          disabled={isUpdatingCurrentAdmin}
          label="Username"
          onChange={(event) => setUsername(event.target.value)}
          placeholder={user.username}
          value={username}
        />
        <FormInput
          disabled={isUpdatingCurrentAdmin}
          label="Họ tên"
          onChange={(event) => setFullName(event.target.value)}
          placeholder={user.fullName}
          value={fullName}
        />
      </div>

      {currentAdminMutationError ? (
        <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
          {currentAdminMutationError.message}
        </div>
      ) : null}

      <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button
          className="h-10 px-3"
          disabled={isUpdatingCurrentAdmin}
          leftIcon={<X size={15} />}
          onClick={onCancel}
          variant="secondary"
        >
          Hủy
        </Button>
        <Button
          className="h-10 px-3"
          disabled={!hasChanges}
          isLoading={isUpdatingCurrentAdmin}
          leftIcon={<Save size={15} />}
          loadingLabel="Đang lưu"
          onClick={() => void handleSubmit()}
        >
          Lưu thay đổi
        </Button>
      </div>
    </div>
  );
}

const normalizeOptionalText = (value: string) => {
  const text = value.trim();
  return text.length ? text : null;
};
