import type { RecentPostStatisticsItem } from '@/features/statistics/types';
import { formatDateInVietnam } from '@/shared/helpers/dateTime';

type RecentPostsTrendChartProps = {
  items: RecentPostStatisticsItem[];
};

export function RecentPostsTrendChart({ items }: RecentPostsTrendChartProps) {
  const maxValue = Math.max(...items.map((item) => item.totalPosts), 1);

  if (!items.length) {
    return (
      <div className="grid h-64 place-items-center rounded-lg border border-dashed border-stone-300 bg-stone-50 text-sm text-stone-500">
        Chưa có dữ liệu post gần đây.
      </div>
    );
  }

  return (
    <div>
      <div className="flex h-64 items-end gap-2 border-b border-stone-200 pt-4">
        {items.map((item) => {
          const height = Math.max((item.totalPosts / maxValue) * 190, item.totalPosts > 0 ? 14 : 6);

          return (
            <div className="flex min-w-0 flex-1 flex-col items-center" key={item.date}>
              <span className="mb-2 font-mono text-xs font-semibold tabular-nums text-stone-800">
                {item.totalPosts.toLocaleString('vi-VN')}
              </span>
              <div className="flex h-[196px] w-full items-end rounded-md bg-stone-100/70 px-1">
                <div
                  className="w-full rounded-t-md bg-stone-950 transition-[height] duration-500"
                  style={{ height }}
                />
              </div>
              <span className="mt-2 w-full truncate text-center text-[11px] font-medium text-stone-500">
                {formatDateInVietnam(item.date)}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs leading-5 text-stone-500">
        Ngày được API trả theo UTC, nhãn hiển thị theo giờ Việt Nam (UTC+7).
      </p>
    </div>
  );
}
