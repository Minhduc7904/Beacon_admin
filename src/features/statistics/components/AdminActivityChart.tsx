import type { AdminActivityStatistics } from '@/features/statistics/types';
import { formatDateTime, formatDateTimeRangeInVietnam } from '@/shared/helpers/dateTime';

type AdminActivityChartProps = {
  data: AdminActivityStatistics | null;
};

export function AdminActivityChart({ data }: AdminActivityChartProps) {
  if (!data || !data.items.length) {
    return (
      <div className="grid h-64 place-items-center rounded-lg border border-dashed border-stone-300 bg-stone-50 text-center text-sm text-stone-500">
        <div>
          <p>Chưa có log hoạt động admin trong khoảng thời gian này.</p>
          <p className="mt-1 text-xs">Thời gian hiển thị theo giờ Việt Nam (UTC+7).</p>
        </div>
      </div>
    );
  }

  const sortedItems = [...data.items].sort((left, right) => right.actionCount - left.actionCount);
  const maxValue = Math.max(...sortedItems.map((item) => item.actionCount), 1);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <SummaryTile label="Admin hoạt động" value={data.activeAdminCount} />
        <SummaryTile label="Tổng action" value={data.totalActionCount} />
      </div>

      <div className="space-y-3">
        {sortedItems.map((item) => (
          <div className="rounded-lg border border-stone-200 bg-stone-50/70 p-3" key={item.adminId}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-stone-950">{item.adminUsername}</p>
                <p className="mt-1 text-xs text-stone-500">
                  Hoạt động cuối: {formatDateTime(item.lastActivityAtUtc)}
                </p>
              </div>
              <span className="font-mono text-sm font-semibold tabular-nums text-stone-950">
                {item.actionCount.toLocaleString('vi-VN')}
              </span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-sm bg-white">
              <div
                className="h-full rounded-sm bg-emerald-600 transition-[width] duration-500"
                style={{ width: `${(item.actionCount / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs leading-5 text-stone-500">
        Khoảng thời gian: {formatDateTimeRangeInVietnam(data.fromUtc, data.toUtc)} theo giờ Việt Nam.
      </p>
    </div>
  );
}

type SummaryTileProps = {
  label: string;
  value: number;
};

function SummaryTile({ label, value }: SummaryTileProps) {
  return (
    <div className="rounded-lg border border-stone-200 bg-white px-3 py-2">
      <p className="text-xs font-medium text-stone-500">{label}</p>
      <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-stone-950">
        {value.toLocaleString('vi-VN')}
      </p>
    </div>
  );
}
