import { useState } from 'react';
import { AdminFilters } from '@/features/admins/components/AdminFilters';
import { AdminManagementHeader } from '@/features/admins/components/AdminManagementHeader';
import { AdminTable } from '@/features/admins/components/AdminTable';
import { useAdmins } from '@/features/admins/hooks/useAdmins';
import { useDeleteAdmin } from '@/features/admins/hooks/useDeleteAdmin';
import { deleteAdmin } from '@/features/admins/store/adminsSlice';
import { Pagination } from '@/shared/components/Pagination';
import { useDebounce } from '@/shared/hooks/useDebounce';

const DEFAULT_PAGE_SIZE = 20;

export function AdminManagementPage() {
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput.trim());
  const { isLoading, items, pagination, refresh } = useAdmins({
    page,
    pageSize,
    search: debouncedSearch || undefined,
  });
  const { disable, isDisabling } = useDeleteAdmin();

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    setPage(1);
  };

  const handleDelete = async (id: string) => {
    const result = await disable(id);

    if (deleteAdmin.fulfilled.match(result)) {
      setDeleteCandidateId(null);
      void refresh();
    }
  };

  return (
    <div className="space-y-6">
      <AdminManagementHeader isLoading={isLoading} onRefresh={() => void refresh()} />

      <section className="rounded-lg border border-stone-200 bg-white">
        <AdminFilters
          onSearchChange={handleSearchChange}
          searchInput={searchInput}
          totalCount={pagination.totalCount}
        />

        <AdminTable
          admins={items}
          deleteCandidateId={deleteCandidateId}
          isDeleting={isDisabling}
          isLoading={isLoading}
          onCancelDelete={() => setDeleteCandidateId(null)}
          onConfirmDelete={(id) => void handleDelete(id)}
          onRequestDelete={setDeleteCandidateId}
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
