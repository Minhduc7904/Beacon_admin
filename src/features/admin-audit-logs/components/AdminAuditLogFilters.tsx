import { RotateCcw, Search } from 'lucide-react';
import { Button } from '@/shared/components/Button';

export type AdminAuditLogFilterValues = {
  adminId: string;
  entityId: string;
  entityName: string;
  fromLocal: string;
  toLocal: string;
};

type AdminAuditLogFiltersProps = {
  isLoading: boolean;
  onChange: (key: keyof AdminAuditLogFilterValues, value: string) => void;
  onReset: () => void;
  totalCount: number;
  values: AdminAuditLogFilterValues;
};

export function AdminAuditLogFilters({
  isLoading,
  onChange,
  onReset,
  totalCount,
  values,
}: AdminAuditLogFiltersProps) {
  return (
    <div className="border-b border-stone-200 p-4">
      <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
        <div className="grid flex-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          <FilterInput
            label="Admin ID"
            onChange={(value) => onChange('adminId', value)}
            placeholder="guid admin"
            value={values.adminId}
          />
          <FilterInput
            label="Entity"
            onChange={(value) => onChange('entityName', value)}
            placeholder="User, Role, Post..."
            value={values.entityName}
          />
          <FilterInput
            label="Entity ID"
            onChange={(value) => onChange('entityId', value)}
            placeholder="guid entity"
            value={values.entityId}
          />
          <FilterInput
            label="Từ giờ VN"
            onChange={(value) => onChange('fromLocal', value)}
            type="datetime-local"
            value={values.fromLocal}
          />
          <FilterInput
            label="Đến giờ VN"
            onChange={(value) => onChange('toLocal', value)}
            type="datetime-local"
            value={values.toLocal}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-600">
            <Search size={16} />
            <span>
              <strong className="font-mono text-stone-950">{totalCount.toLocaleString('vi-VN')}</strong> logs
            </span>
          </div>
          <Button
            className="h-10 px-3"
            disabled={isLoading}
            leftIcon={<RotateCcw size={15} />}
            onClick={onReset}
            variant="secondary"
          >
            Xóa lọc
          </Button>
        </div>
      </div>
    </div>
  );
}

type FilterInputProps = {
  label: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  value: string;
};

function FilterInput({ label, onChange, placeholder, type = 'text', value }: FilterInputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-stone-800">{label}</span>
      <input
        className="h-11 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-stone-950 outline-none transition focus:border-stone-900 focus:bg-stone-50/60 focus:ring-4 focus:ring-stone-200/70"
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        type={type}
        value={value}
      />
    </label>
  );
}
