import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useSoftDeleteManagedPost } from '@/features/posts/hooks/useSoftDeleteManagedPost';
import { softDeleteManagedPost } from '@/features/posts/store/postsSlice';
import { Button } from '@/shared/components/Button';
import { FormTextarea } from '@/shared/components/FormTextarea';
import { formatDateTime } from '@/shared/helpers/dateTime';

type PostSoftDeletePanelProps = {
  deletedAtUtc: string | null;
  deletedReason: string | null;
  onDeleted?: () => void | Promise<void>;
  postId: string;
};

export function PostSoftDeletePanel({ deletedAtUtc, deletedReason, onDeleted, postId }: PostSoftDeletePanelProps) {
  const [reason, setReason] = useState('');
  const { isDeleting, softDelete } = useSoftDeleteManagedPost();
  const isDeleted = Boolean(deletedAtUtc);
  const canDelete = reason.trim().length > 0 && !isDeleted;

  const handleSoftDelete = async () => {
    if (!canDelete) {
      return;
    }

    const result = await softDelete(postId, {
      reason: reason.trim(),
    });

    if (softDeleteManagedPost.fulfilled.match(result)) {
      setReason('');
      await onDeleted?.();
    }
  };

  return (
    <section className="mt-5 rounded-lg border border-red-100 bg-red-50/50 p-4">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-red-700">
          <Trash2 size={18} />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-stone-950">Soft delete post</h2>
          <p className="mt-1 text-sm leading-6 text-stone-600">
            Dùng thao tác này khi report hợp lệ và cần ẩn post khỏi hệ thống.
          </p>
        </div>
      </div>

      {isDeleted ? (
        <div className="mt-4 rounded-lg border border-red-100 bg-white p-3 text-sm leading-6 text-stone-600">
          <p className="font-semibold text-red-700">Post đã bị xóa mềm từ {formatDateTime(deletedAtUtc)}.</p>
          <p className="mt-1">Lý do: {deletedReason || 'Chưa có lý do xóa.'}</p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <FormTextarea
            disabled={isDeleting}
            helperText="Lý do này sẽ được gửi trong body soft delete post."
            label="Lý do xóa post"
            onChange={(event) => setReason(event.target.value)}
            placeholder="Vi phạm nội dung, report hợp lệ..."
            value={reason}
          />
          <Button
            className="h-10 px-3"
            disabled={!canDelete}
            isLoading={isDeleting}
            leftIcon={<Trash2 size={15} />}
            loadingLabel="Đang xóa"
            onClick={() => void handleSoftDelete()}
            variant="danger"
          >
            Soft delete post
          </Button>
        </div>
      )}
    </section>
  );
}
