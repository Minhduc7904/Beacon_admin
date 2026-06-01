type DonutSegment = {
  color: string;
  label: string;
  value: number;
};

type DonutChartProps = {
  centerLabel: string;
  centerValue: number;
  segments: DonutSegment[];
};

const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function DonutChart({ centerLabel, centerValue, segments }: DonutChartProps) {
  const total = Math.max(
    segments.reduce((sum, segment) => sum + segment.value, 0),
    1,
  );
  let offset = 0;

  return (
    <div className="grid gap-5 sm:grid-cols-[160px_1fr] sm:items-center">
      <svg aria-label={centerLabel} className="h-40 w-40" viewBox="0 0 120 120">
        <circle cx="60" cy="60" fill="none" r={RADIUS} stroke="#f5f5f4" strokeWidth="14" />
        {segments.map((segment) => {
          const dash = (segment.value / total) * CIRCUMFERENCE;
          const dashOffset = -offset;
          offset += dash;

          return (
            <circle
              cx="60"
              cy="60"
              fill="none"
              key={segment.label}
              r={RADIUS}
              stroke={segment.color}
              strokeDasharray={`${dash} ${CIRCUMFERENCE - dash}`}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              strokeWidth="14"
              transform="rotate(-90 60 60)"
            />
          );
        })}
        <text className="fill-stone-950 font-mono text-[18px] font-semibold" textAnchor="middle" x="60" y="57">
          {centerValue.toLocaleString('vi-VN')}
        </text>
        <text className="fill-stone-500 text-[9px]" textAnchor="middle" x="60" y="72">
          {centerLabel}
        </text>
      </svg>

      <div className="space-y-3">
        {segments.map((segment) => (
          <div className="flex items-center justify-between gap-3 text-sm" key={segment.label}>
            <span className="flex min-w-0 items-center gap-2 text-stone-600">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: segment.color }} />
              <span className="truncate">{segment.label}</span>
            </span>
            <span className="font-mono font-semibold tabular-nums text-stone-950">
              {segment.value.toLocaleString('vi-VN')}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
