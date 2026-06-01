import { useState } from 'react';
import { UserFilters } from '@/features/users/components/UserFilters';
import { UserManagementHeader } from '@/features/users/components/UserManagementHeader';
import { UserTable } from '@/features/users/components/UserTable';
import { useDeleteUser } from '@/features/users/hooks/useDeleteUser';
import { useUsers } from '@/features/users/hooks/useUsers';
import { deleteUser } from '@/features/users/store/usersSlice';
import { Pagination } from '@/shared/components/Pagination';
import { useDebounce } from '@/shared/hooks/useDebounce';

const DEFAULT_PAGE_SIZE = 20;

export function UsersPage() {
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput.trim());
  const { isLoading, items, pagination, refresh } = useUsers({
    page,
    pageSize,
    search: debouncedSearch || undefined,
  });
  const { disable, isDisabling } = useDeleteUser();

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    setPage(1);
  };

  const handleDelete = async (id: string) => {
    const result = await disable(id);

    if (deleteUser.fulfilled.match(result)) {
      setDeleteCandidateId(null);
      void refresh();
    }
  };

  return (
    <div className="space-y-6">
      <UserManagementHeader isLoading={isLoading} onRefresh={() => void refresh()} />

      <section className="rounded-lg border border-stone-200 bg-white">
        <UserFilters onSearchChange={handleSearchChange} searchInput={searchInput} totalCount={pagination.totalCount} />

        <UserTable
          deleteCandidateId={deleteCandidateId}
          isDeleting={isDisabling}
          isLoading={isLoading}
          onCancelDelete={() => setDeleteCandidateId(null)}
          onConfirmDelete={(id) => void handleDelete(id)}
          onRequestDelete={setDeleteCandidateId}
          users={items}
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
