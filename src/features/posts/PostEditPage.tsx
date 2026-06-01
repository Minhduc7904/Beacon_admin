import { ArrowLeft, MessageSquareText } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { PostEditForm } from '@/features/posts/components/PostEditForm';
import { PostMediaPreview } from '@/features/posts/components/PostMediaPreview';
import { PostStatusBadge } from '@/features/posts/components/PostStatusBadge';
import { useManagedPostDetail } from '@/features/posts/hooks/useManagedPostDetail';
import { useUpdateManagedPost } from '@/features/posts/hooks/useUpdateManagedPost';
import { updateManagedPost } from '@/features/posts/store/postsSlice';
import type { UpdateManagedPostRequest } from '@/features/posts/types';
import { LinkButton } from '@/shared/components/LinkButton';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { formatDateTime } from '@/shared/helpers/dateTime';

export function PostEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isLoading, selectedPost } = useManagedPostDetail(id);
  const { isUpdating, update } = useUpdateManagedPost();

  const handleSubmit = async (values: UpdateManagedPostRequest) => {
    if (!id) {
      return;
    }

    const result = await update(id, values);

    if (updateManagedPost.fulfilled.match(result)) {
      navigate(APP_ROUTES.posts);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <LinkButton className="h-10 px-3" leftIcon={<ArrowLeft size={16} />} to={APP_ROUTES.posts} variant="secondary">
          Quay lại
        </LinkButton>
        <p className="mt-6 text-sm font-medium text-stone-500">Nội dung</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Chỉnh sửa post</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
          Điều chỉnh caption, trạng thái hiển thị và thông tin vị trí của post.
        </p>
      </div>

      {isLoading ? (
        <div className="grid min-h-80 place-items-center rounded-lg border border-stone-200 bg-white p-8">
          <div className="text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
              <MessageSquareText size={22} />
            </div>
            <p className="mt-4 text-sm text-stone-500">Đang tải post...</p>
          </div>
        </div>
      ) : selectedPost ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(320px,520px)_minmax(0,1fr)]">
          <aside className="rounded-lg border border-stone-200 bg-white p-5">
            <PostMediaPreview media={selectedPost.media} variant="detail" />
            <div className="mt-5 min-w-0">
              <p className="text-sm font-semibold leading-6 text-stone-950">
                  {selectedPost.caption ?? 'Post không có caption'}
                </p>
              <div className="mt-3 flex flex-wrap gap-2">
                  <PostStatusBadge deletedAtUtc={selectedPost.deletedAtUtc} status={selectedPost.status} />
                  <StatusBadge>{selectedPost.visibility}</StatusBadge>
              </div>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <InfoRow label="Owner" value={selectedPost.ownerUserId} />
              <InfoRow label="Created" value={formatDateTime(selectedPost.createdAtUtc)} />
              <InfoRow label="Updated" value={formatDateTime(selectedPost.updatedAtUtc)} />
              <InfoRow label="Deleted" value={formatDateTime(selectedPost.deletedAtUtc)} />
            </dl>
          </aside>

          <PostEditForm
            isSubmitting={isUpdating}
            onCancel={() => navigate(APP_ROUTES.posts)}
            onSubmit={handleSubmit}
            post={selectedPost}
          />
        </div>
      ) : (
        <div className="rounded-lg border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
          Không tìm thấy post cần chỉnh sửa.
        </div>
      )}
    </div>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
};

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-400">{label}</dt>
      <dd className="mt-1 break-words font-mono text-xs text-stone-700">{value}</dd>
    </div>
  );
}
