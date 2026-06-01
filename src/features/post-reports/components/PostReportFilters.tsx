import { Search } from 'lucide-react';
import { Dropdown } from '@/shared/components/Dropdown';

type PostReportFiltersProps = {
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  searchInput: string;
  selectedStatus: string;
  totalCount: number;
};

export function PostReportFilters({
  onSearchChange,
  onStatusChange,
  searchInput,
  selectedStatus,
  totalCount,
}: PostReportFiltersProps) {
  return (
    <div className="grid gap-4 border-b border-stone-200 p-4 lg:grid-cols-[minmax(260px,420px)_220px_1fr] lg:items-end">
      <div className="relative">
        <label className="mb-2 block text-sm font-medium text-stone-800" htmlFor="report-search">
          Tìm kiếm
        </label>
        <Search className="absolute left-3 top-[42px] text-stone-400" size={18} />
        <input
          className="h-11 w-full rounded-lg border border-stone-200 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-stone-900 focus:ring-4 focus:ring-stone-200/70"
          id="report-search"
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Tìm theo reason hoặc mô tả"
          type="search"
          value={searchInput}
        />
      </div>

      <Dropdown
        items={[
          { id: '', label: 'Tất cả' },
          { id: 'pending', label: 'pending' },
          { id: 'reviewed', label: 'reviewed' },
          { id: 'resolved', label: 'resolved' },
          { id: 'rejected', label: 'rejected' },
        ]}
        label="Status"
        onSelect={onStatusChange}
        selectedId={selectedStatus}
      />

      <p className="text-sm text-stone-500 lg:justify-self-end">
        <span className="font-semibold tabular-nums text-stone-950">{totalCount}</span> report
      </p>
    </div>
  );
}
