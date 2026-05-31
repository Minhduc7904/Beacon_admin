import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ApiCodeBlock } from '@/features/super-admin/components/ApiCodeBlock';
import type { UpsertPermissionsResponse } from '@/features/super-admin/types';
import type { ApiErrorPayload } from '@/services/apiTypes';

type ApiResponsePanelProps = {
  error: ApiErrorPayload | null;
  isLoading: boolean;
  result: UpsertPermissionsResponse | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
};

export function ApiResponsePanel({ error, isLoading, result, status }: ApiResponsePanelProps) {
  if (isLoading) {
    return (
      <div className="rounded-lg border border-stone-200 bg-stone-50 p-4">
        <div className="h-4 w-40 animate-pulse rounded bg-stone-200" />
        <div className="mt-4 h-28 animate-pulse rounded-lg bg-stone-200/80" />
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-red-900">
          <AlertTriangle size={17} />
          Request failed
        </div>
        <p className="mt-2 text-sm leading-6 text-red-800">{error?.message ?? 'Không thể gọi API.'}</p>
        <ApiCodeBlock maxHeightClassName="max-h-48">{JSON.stringify(error, null, 2)}</ApiCodeBlock>
      </div>
    );
  }

  if (status === 'succeeded' && result) {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
          <CheckCircle2 size={17} />
          Response 200
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <Metric label="Total" value={result.total} />
          <Metric label="Created" value={result.created} />
          <Metric label="Updated" value={result.updated} />
          <Metric label="Unchanged" value={result.unchanged} />
        </div>
        <div className="mt-4">
          <ApiCodeBlock>{JSON.stringify(result, null, 2)}</ApiCodeBlock>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-dashed border-stone-300 bg-stone-50 p-4 text-sm leading-6 text-stone-500">
      Chưa có response. Nhấn Execute để gọi API và xem kết quả trả về.
    </div>
  );
}

type MetricProps = {
  label: string;
  value: number;
};

function Metric({ label, value }: MetricProps) {
  return (
    <div className="rounded-lg border border-emerald-200 bg-white px-3 py-2">
      <p className="text-xs font-medium text-emerald-700">{label}</p>
      <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-stone-950">{value}</p>
    </div>
  );
}
