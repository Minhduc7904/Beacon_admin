import { Edit3, MessageSquareText, Trash2, X } from 'lucide-react';
import { APP_ROUTES } from '@/config/routes';
import { PostDeleteReasonInput } from '@/features/posts/components/PostDeleteReasonInput';
import { PostMediaPreview } from '@/features/posts/components/PostMediaPreview';
import { PostStatusBadge } from '@/features/posts/components/PostStatusBadge';
import type { ManagedPost } from '@/features/posts/types';
import { Button } from '@/shared/components/Button';
import { LinkButton } from '@/shared/components/LinkButton';
import { StatusBadge } from '@/shared/components/StatusBadge';
import { formatDateTime } from '@/shared/helpers/dateTime';

type PostTableProps = {
  deleteCandidateId: string | null;
  deleteReason: string;
  isDeleting: boolean;
  isLoading: boolean;
  onCancelDelete: () => void;
  onConfirmDelete: (id: string) => void;
  onDeleteReasonChange: (value: string) => void;
  onRequestDelete: (id: string) => void;
  posts: ManagedPost[];
};

export function PostTable({
  deleteCandidateId,
  deleteReason,
  isDeleting,
  isLoading,
  onCancelDelete,
  onConfirmDelete,
  onDeleteReasonChange,
  onRequestDelete,
  posts,
}: PostTableProps) {
  if (isLoading) {
    return <PostTableSkeleton />;
  }

  if (!posts.length) {
    return (
      <div className="grid min-h-72 place-items-center p-8 text-center">
        <div>
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-stone-100 text-stone-500">
            <MessageSquareText size={22} />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-stone-950">Chưa có post phù hợp</h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-stone-500">
            Đổi bộ lọc hoặc từ khóa để xem post khác.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-stone-200 text-left text-sm">
        <thead className="bg-stone-50 text-xs uppercase tracking-[0.08em] text-stone-500">
          <tr>
            <th className="px-4 py-3 font-semibold">Post</th>
            <th className="px-4 py-3 font-semibold">Trạng thái</th>
            <th className="px-4 py-3 font-semibold">Vị trí</th>
            <th className="px-4 py-3 font-semibold">Thời gian</th>
            <th className="px-4 py-3 text-right font-semibold">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {posts.map((post) => {
            const isConfirmingDelete = deleteCandidateId === post.id;
            const isDeleted = Boolean(post.deletedAtUtc);

            return (
              <tr className="transition hover:bg-stone-50/70" key={post.id}>
                <td className="px-4 py-4">
                  <div className="flex min-w-[320px] gap-3">
                    <PostMediaPreview media={post.media} />
                    <div className="min-w-0">
                      <p className="line-clamp-2 max-w-md text-sm font-semibold text-stone-950">
                        {post.caption ?? 'Post không có caption'}
                      </p>
                      <p className="mt-1 font-mono text-xs text-stone-500">Owner: {post.ownerUserId}</p>
                      <p className="mt-1 font-mono text-xs text-stone-500">Post: {post.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-2">
                    <PostStatusBadge deletedAtUtc={post.deletedAtUtc} status={post.status} />
                    <StatusBadge>{post.visibility}</StatusBadge>
                  </div>
                </td>
                <td className="px-4 py-4 font-mono text-xs leading-5 text-stone-500">
                  <p>{post.latitude ?? 'n/a'}</p>
                  <p>{post.longitude ?? 'n/a'}</p>
                </td>
                <td className="px-4 py-4 text-xs leading-5 text-stone-500">
                  <p>Created: {formatDateTime(post.createdAtUtc)}</p>
                  <p>Updated: {formatDateTime(post.updatedAtUtc)}</p>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap justify-end gap-2">
                    <LinkButton
                      className="h-9 px-3"
                      leftIcon={<Edit3 size={15} />}
                      to={APP_ROUTES.postEdit(post.id)}
                      variant="secondary"
                    >
                      Sửa
                    </LinkButton>
                    {isConfirmingDelete ? (
                      <>
                        <PostDeleteReasonInput
                          disabled={isDeleting}
                          onChange={onDeleteReasonChange}
                          value={deleteReason}
                        />
                        <Button
                          className="h-9 px-3"
                          isLoading={isDeleting}
                          loadingLabel="Đang xóa"
                          onClick={() => onConfirmDelete(post.id)}
                          variant="danger"
                        >
                          Xác nhận
                        </Button>
                        <Button
                          className="h-9 px-3"
                          leftIcon={<X size={15} />}
                          onClick={onCancelDelete}
                          variant="secondary"
                        >
                          Hủy
                        </Button>
                      </>
                    ) : (
                      <Button
                        className="h-9 px-3"
                        disabled={isDeleted}
                        leftIcon={<Trash2 size={15} />}
                        onClick={() => onRequestDelete(post.id)}
                        variant="secondary"
                      >
                        Xóa
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function PostTableSkeleton() {
  return (
    <div className="divide-y divide-stone-100">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="grid gap-4 p-4 lg:grid-cols-[1fr_180px_160px_240px]" key={index}>
          <div className="h-16 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-16 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-16 animate-pulse rounded-lg bg-stone-100" />
          <div className="h-16 animate-pulse rounded-lg bg-stone-100" />
        </div>
      ))}
    </div>
  );
}
