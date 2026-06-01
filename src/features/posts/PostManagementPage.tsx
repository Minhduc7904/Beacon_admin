import { useState } from 'react';
import { PostFilters } from '@/features/posts/components/PostFilters';
import { PostManagementHeader } from '@/features/posts/components/PostManagementHeader';
import { PostTable } from '@/features/posts/components/PostTable';
import { useManagedPosts } from '@/features/posts/hooks/useManagedPosts';
import { useSoftDeleteManagedPost } from '@/features/posts/hooks/useSoftDeleteManagedPost';
import { softDeleteManagedPost } from '@/features/posts/store/postsSlice';
import { Pagination } from '@/shared/components/Pagination';
import { useDebounce } from '@/shared/hooks/useDebounce';

const DEFAULT_PAGE_SIZE = 20;

export function PostManagementPage() {
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);
  const [deleteReason, setDeleteReason] = useState('');
  const [deleteFilter, setDeleteFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput.trim());
  const isDeleted = deleteFilter === '' ? undefined : deleteFilter === 'true';
  const { isLoading, items, pagination, refresh } = useManagedPosts({
    isDeleted,
    page,
    pageSize,
    search: debouncedSearch || undefined,
  });
  const { isDeleting, softDelete } = useSoftDeleteManagedPost();

  const handleRequestDelete = (id: string) => {
    setDeleteCandidateId(id);
    setDeleteReason('');
  };

  const handleCancelDelete = () => {
    setDeleteCandidateId(null);
    setDeleteReason('');
  };

  const handleDelete = async (id: string) => {
    const result = await softDelete(id, {
      reason: deleteReason.trim() || null,
    });

    if (softDeleteManagedPost.fulfilled.match(result)) {
      handleCancelDelete();
      void refresh();
    }
  };

  return (
    <div className="space-y-6">
      <PostManagementHeader isLoading={isLoading} onRefresh={() => void refresh()} />

      <section className="rounded-lg border border-stone-200 bg-white">
        <PostFilters
          deleteFilter={deleteFilter}
          onDeleteFilterChange={(value) => {
            setDeleteFilter(value);
            setPage(1);
          }}
          onSearchChange={(value) => {
            setSearchInput(value);
            setPage(1);
          }}
          searchInput={searchInput}
          totalCount={pagination.totalCount}
        />

        <PostTable
          deleteCandidateId={deleteCandidateId}
          deleteReason={deleteReason}
          isDeleting={isDeleting}
          isLoading={isLoading}
          onCancelDelete={handleCancelDelete}
          onConfirmDelete={(id) => void handleDelete(id)}
          onDeleteReasonChange={setDeleteReason}
          onRequestDelete={handleRequestDelete}
          posts={items}
        />

        <Pagination
          hasNextPage={pagination.hasNextPage}
          hasPreviousPage={pagination.hasPreviousPage}
          isLoading={isLoading}
          onPageChange={setPage}
          onPageSizeChange={(value) => {
            setPageSize(value);
            setPage(1);
          }}
          page={pagination.page}
          pageSize={pagination.pageSize}
          totalCount={pagination.totalCount}
          totalPages={pagination.totalPages}
        />
      </section>
    </div>
  );
}
