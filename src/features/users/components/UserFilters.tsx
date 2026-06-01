import { Search } from 'lucide-react';

type UserFiltersProps = {
  onSearchChange: (value: string) => void;
  searchInput: string;
  totalCount: number;
};

export function UserFilters({ onSearchChange, searchInput, totalCount }: UserFiltersProps) {
  return (
    <div className="grid gap-4 border-b border-stone-200 p-4 lg:grid-cols-[minmax(260px,420px)_1fr] lg:items-end">
      <div className="relative">
        <label className="mb-2 block text-sm font-medium text-stone-800" htmlFor="user-search">
          Tìm kiếm
        </label>
        <Search className="absolute left-3 top-[42px] text-stone-400" size={18} />
        <input
          className="h-11 w-full rounded-lg border border-stone-200 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-stone-900 focus:ring-4 focus:ring-stone-200/70"
          id="user-search"
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Tìm theo tên, username, email hoặc số điện thoại"
          type="search"
          value={searchInput}
        />
      </div>

      <p className="text-sm text-stone-500 lg:justify-self-end">
        <span className="font-semibold tabular-nums text-stone-950">{totalCount}</span> user
      </p>
    </div>
  );
}
