import type { FormEvent } from 'react';
import { useState } from 'react';
import { Flag, MessageSquareText, UserRound } from 'lucide-react';
import type {
  CreatePostReportRequest,
  PostReport,
  PostReportStatus,
  UpdatePostReportRequest,
} from '@/features/post-reports/types';
import { Button } from '@/shared/components/Button';
import { Dropdown } from '@/shared/components/Dropdown';
import { FormInput } from '@/shared/components/FormInput';
import { FormTextarea } from '@/shared/components/FormTextarea';

type PostReportFormMode = 'create' | 'edit';

type PostReportFormProps = {
  initialReport?: PostReport;
  isSubmitting: boolean;
  mode: PostReportFormMode;
  onCancel: () => void;
  onCreate?: (values: CreatePostReportRequest) => void;
  onUpdate?: (values: UpdatePostReportRequest) => void;
};

export function PostReportForm({
  initialReport,
  isSubmitting,
  mode,
  onCancel,
  onCreate,
  onUpdate,
}: PostReportFormProps) {
  const [status, setStatus] = useState<PostReportStatus>(initialReport?.status ?? 'pending');
  const isEdit = mode === 'edit';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (isEdit) {
      onUpdate?.({
        description: normalizeOptionalText(formData.get('description')),
        reason: normalizeOptionalText(formData.get('reason')),
        resolutionNote: normalizeOptionalText(formData.get('resolutionNote')),
        status,
      });
      return;
    }

    onCreate?.({
      description: normalizeOptionalText(formData.get('description')),
      postId: String(formData.get('postId') ?? '').trim(),
      reason: String(formData.get('reason') ?? '').trim(),
      reporterUserId: String(formData.get('reporterUserId') ?? '').trim(),
      status,
    });
  };

  return (
    <form
      className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.05)]"
      onSubmit={handleSubmit}
    >
      {!isEdit ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <FormInput
            disabled={isSubmitting}
            label="Post ID"
            leftIcon={<MessageSquareText size={18} />}
            name="postId"
            placeholder="guid"
            required
          />
          <FormInput
            disabled={isSubmitting}
            label="Reporter user ID"
            leftIcon={<UserRound size={18} />}
            name="reporterUserId"
            placeholder="guid"
            required
          />
        </div>
      ) : null}

      <div className={isEdit ? 'grid gap-5 lg:grid-cols-[1fr_220px]' : 'mt-5 grid gap-5 lg:grid-cols-[1fr_220px]'}>
        <FormInput
          defaultValue={initialReport?.reason ?? ''}
          disabled={isSubmitting}
          label="Reason"
          leftIcon={<Flag size={18} />}
          name="reason"
          placeholder="Spam, abuse, unsafe content..."
          required={!isEdit}
        />
        <Dropdown
          disabled={isSubmitting}
          items={[
            { id: 'pending', label: 'pending' },
            { id: 'reviewed', label: 'reviewed' },
            { id: 'resolved', label: 'resolved' },
            { id: 'rejected', label: 'rejected' },
          ]}
          label="Status"
          onSelect={setStatus}
          selectedId={status}
        />
      </div>

      <div className="mt-5">
        <FormTextarea
          defaultValue={initialReport?.description ?? ''}
          disabled={isSubmitting}
          label="Mô tả"
          name="description"
          placeholder="Mô tả chi tiết lý do report"
        />
      </div>

      {isEdit ? (
        <div className="mt-5">
          <FormTextarea
            defaultValue={initialReport?.resolutionNote ?? ''}
            disabled={isSubmitting}
            label="Ghi chú xử lý"
            name="resolutionNote"
            placeholder="Ghi chú quyết định review"
          />
        </div>
      ) : null}

      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-stone-200 pt-5 sm:flex-row sm:justify-end">
        <Button disabled={isSubmitting} onClick={onCancel} type="button" variant="secondary">
          Hủy
        </Button>
        <Button isLoading={isSubmitting} loadingLabel="Đang lưu" type="submit">
          {isEdit ? 'Lưu review' : 'Tạo report'}
        </Button>
      </div>
    </form>
  );
}

const normalizeOptionalText = (value: FormDataEntryValue | null) => {
  const text = String(value ?? '').trim();
  return text.length ? text : null;
};
