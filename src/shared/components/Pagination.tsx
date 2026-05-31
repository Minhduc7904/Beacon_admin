import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Dropdown } from '@/shared/components/Dropdown';

type PaginationProps = {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  isLoading?: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  page: number;
  pageSize: number;
  pageSizeOptions?: number[];
  totalCount: number;
  totalPages: number;
};

export function Pagination({
  hasNextPage,
  hasPreviousPage,
  isLoading = false,
  onPageChange,
  onPageSizeChange,
  page,
  pageSize,
  pageSizeOptions = [10, 20, 50],
  totalCount,
  totalPages,
}: PaginationProps) {
  const safeTotalPages = Math.max(totalPages, 1);
  const safePage = Math.min(Math.max(page, 1), safeTotalPages);
  const startItem = totalCount === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endItem = Math.min(safePage * pageSize, totalCount);
  const pageNumbers = getVisiblePages(safePage, safeTotalPages);

  return (
    <div className="flex flex-col gap-4 border-t border-stone-200 px-4 py-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="text-sm text-stone-500">
        Hiển thị{' '}
        <span className="font-semibold tabular-nums text-stone-950">
          {startItem}-{endItem}
        </span>{' '}
        trong <span className="font-semibold tabular-nums text-stone-950">{totalCount}</span> bản ghi
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        {onPageSizeChange ? (
          <Dropdown
            className="w-full sm:w-32"
            disabled={isLoading}
            items={pageSizeOptions.map((option) => ({
              id: String(option),
              label: String(option),
            }))}
            label="Số dòng"
            onSelect={(id) => onPageSizeChange(Number(id))}
            selectedId={String(pageSize)}
          />
        ) : null}

        <div className="flex items-center gap-1">
          <PaginationButton
            disabled={isLoading || !hasPreviousPage}
            label="Trang trước"
            onClick={() => onPageChange(safePage - 1)}
          >
            <ChevronLeft size={16} />
          </PaginationButton>

          {pageNumbers.map((pageNumber) => (
            <PaginationButton
              disabled={isLoading}
              isActive={pageNumber === safePage}
              key={pageNumber}
              label={`Trang ${pageNumber}`}
              onClick={() => onPageChange(pageNumber)}
            >
              {pageNumber}
            </PaginationButton>
          ))}

          <PaginationButton
            disabled={isLoading || !hasNextPage}
            label="Trang sau"
            onClick={() => onPageChange(safePage + 1)}
          >
            <ChevronRight size={16} />
          </PaginationButton>
        </div>
      </div>
    </div>
  );
}

type PaginationButtonProps = {
  children: ReactNode;
  disabled?: boolean;
  isActive?: boolean;
  label: string;
  onClick: () => void;
};

function PaginationButton({ children, disabled = false, isActive = false, label, onClick }: PaginationButtonProps) {
  return (
    <button
      aria-label={label}
      aria-current={isActive ? 'page' : undefined}
      className={[
        'grid h-10 min-w-10 place-items-center rounded-lg px-3 text-sm font-semibold transition duration-200',
        'cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-stone-200',
        'disabled:cursor-not-allowed disabled:opacity-45',
        isActive ? 'bg-stone-950 text-white' : 'border border-stone-200 bg-white text-stone-600 hover:bg-stone-50',
      ].join(' ')}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

const getVisiblePages = (page: number, totalPages: number) => {
  const windowSize = 5;
  const start = Math.max(1, Math.min(page - 2, totalPages - windowSize + 1));
  const end = Math.min(totalPages, start + windowSize - 1);

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
};
