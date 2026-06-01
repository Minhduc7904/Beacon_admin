type ColumnChartItem = {
  color: string;
  label: string;
  value: number;
};

type ColumnChartProps = {
  items: ColumnChartItem[];
};

export function ColumnChart({ items }: ColumnChartProps) {
  const maxValue = Math.max(...items.map((item) => item.value), 1);

  return (
    <div className="flex h-56 items-end gap-3 border-b border-stone-200 pt-4">
      {items.map((item) => (
        <div className="flex min-w-0 flex-1 flex-col items-center" key={item.label}>
          <span className="mb-2 font-mono text-xs font-semibold tabular-nums text-stone-700">
            {item.value.toLocaleString('vi-VN')}
          </span>
          <div
            className="w-full rounded-t-md transition-[height] duration-500"
            style={{
              backgroundColor: item.color,
              height: `${Math.max((item.value / maxValue) * 150, 8)}px`,
            }}
          />
          <span className="mt-2 w-full truncate text-center text-xs font-medium text-stone-500">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
