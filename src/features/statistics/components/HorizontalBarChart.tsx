type HorizontalBarItem = {
  color: string;
  label: string;
  value: number;
};

type HorizontalBarChartProps = {
  items: HorizontalBarItem[];
};

export function HorizontalBarChart({ items }: HorizontalBarChartProps) {
  const maxValue = Math.max(...items.map((item) => item.value), 1);

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.label}>
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-medium text-stone-700">{item.label}</span>
            <span className="font-mono font-semibold tabular-nums text-stone-950">
              {item.value.toLocaleString('vi-VN')}
            </span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-sm bg-stone-100">
            <div
              className="h-full rounded-sm transition-[width] duration-500"
              style={{ backgroundColor: item.color, width: `${(item.value / maxValue) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
