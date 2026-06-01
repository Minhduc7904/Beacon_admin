import type { ReactNode } from 'react';
import { Activity, Database, HardDrive, RefreshCw, Server } from 'lucide-react';
import { useBackendHealthCheck } from '@/features/health-checks/hooks/useBackendHealthCheck';
import { useDatabaseHealthCheck } from '@/features/health-checks/hooks/useDatabaseHealthCheck';
import { useMinioHealthCheck } from '@/features/health-checks/hooks/useMinioHealthCheck';
import { useServerHealthCheck } from '@/features/health-checks/hooks/useServerHealthCheck';
import type { HealthCheckEntry, HealthCheckResponse, HealthCheckStatus } from '@/features/health-checks/types';
import { Button } from '@/shared/components/Button';

export function DashboardHealthCheckSection() {
  const serverHealth = useServerHealthCheck();
  const backendHealth = useBackendHealthCheck();
  const databaseHealth = useDatabaseHealthCheck();
  const minioHealth = useMinioHealthCheck();
  const isRefreshing =
    serverHealth.isLoading || backendHealth.isLoading || databaseHealth.isLoading || minioHealth.isLoading;

  const refreshAll = () => {
    void serverHealth.refresh();
    void backendHealth.refresh();
    void databaseHealth.refresh();
    void minioHealth.refresh();
  };

  return (
    <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.04)]">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <p className="text-sm font-medium text-stone-500">Health check</p>
          <h2 className="mt-2 text-xl font-semibold text-stone-950">Trạng thái server</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-500">
            Theo dõi trạng thái tổng hợp, backend process, database và MinIO từ các health check endpoint.
          </p>
        </div>
        <Button
          className="h-10 px-3"
          disabled={isRefreshing}
          isLoading={isRefreshing}
          leftIcon={<RefreshCw size={15} />}
          loadingLabel="Đang kiểm tra"
          onClick={refreshAll}
          variant="secondary"
        >
          Kiểm tra lại
        </Button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <HealthCheckCard
          data={serverHealth.data}
          endpoint="/v1/health"
          errorMessage={serverHealth.error?.message}
          icon={<Server size={18} />}
          isLoading={serverHealth.isLoading}
          label="Server"
        />
        <HealthCheckCard
          data={backendHealth.data}
          endpoint="/v1/health/live"
          errorMessage={backendHealth.error?.message}
          icon={<Activity size={18} />}
          isLoading={backendHealth.isLoading}
          label="BE"
          preferredCheckName="backend"
        />
        <HealthCheckCard
          data={databaseHealth.data}
          endpoint="/v1/health/db"
          errorMessage={databaseHealth.error?.message}
          icon={<Database size={18} />}
          isLoading={databaseHealth.isLoading}
          label="Database"
          preferredCheckName="sqlserver"
        />
        <HealthCheckCard
          data={minioHealth.data}
          endpoint="/v1/health/minio"
          errorMessage={minioHealth.error?.message}
          icon={<HardDrive size={18} />}
          isLoading={minioHealth.isLoading}
          label="MinIO"
          preferredCheckName="minio"
        />
      </div>
    </section>
  );
}

type HealthCheckCardProps = {
  data: HealthCheckResponse | null;
  endpoint: string;
  errorMessage?: string;
  icon: ReactNode;
  isLoading: boolean;
  label: string;
  preferredCheckName?: string;
};

function HealthCheckCard({
  data,
  endpoint,
  errorMessage,
  icon,
  isLoading,
  label,
  preferredCheckName,
}: HealthCheckCardProps) {
  const check = resolvePrimaryCheck(data, preferredCheckName);
  const status = check?.status ?? data?.data.status ?? (errorMessage ? 'Unhealthy' : 'Unknown');
  const styles = getStatusStyles(status);
  const description = errorMessage || check?.error || check?.description || data?.message || 'Chưa có dữ liệu health check.';
  const code = check?.code ?? data?.code;
  const duration = check?.duration ?? data?.data.totalDuration;

  return (
    <article className={`rounded-lg border p-4 ${styles.card}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium opacity-75">{label}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${styles.dot}`} />
            <p className="truncate text-lg font-semibold">{isLoading && !data ? 'Checking' : status}</p>
          </div>
        </div>
        <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${styles.icon}`}>{icon}</div>
      </div>

      <p className="mt-4 line-clamp-2 min-h-10 text-sm leading-5 opacity-80">{description}</p>

      <div className="mt-4 space-y-2 border-t border-current/10 pt-3 text-xs leading-5 opacity-75">
        <p className="break-all font-mono">{endpoint}</p>
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          <span>Duration: {duration ?? 'n/a'}</span>
          {code ? <span>Code: {code}</span> : null}
        </div>
      </div>
    </article>
  );
}

const resolvePrimaryCheck = (data: HealthCheckResponse | null, preferredCheckName?: string): HealthCheckEntry | null => {
  if (!data?.data.checks.length) {
    return null;
  }

  if (preferredCheckName) {
    return data.data.checks.find((check) => check.name === preferredCheckName) ?? data.data.checks[0];
  }

  return data.data.checks.find((check) => check.status !== 'Healthy') ?? data.data.checks[0];
};

const getStatusStyles = (status: HealthCheckStatus | 'Unknown') => {
  if (status === 'Healthy') {
    return {
      card: 'border-emerald-200 bg-emerald-50 text-emerald-950',
      dot: 'bg-emerald-600',
      icon: 'bg-white text-emerald-700',
    };
  }

  if (status === 'Degraded') {
    return {
      card: 'border-amber-200 bg-amber-50 text-amber-950',
      dot: 'bg-amber-600',
      icon: 'bg-white text-amber-700',
    };
  }

  if (status === 'Unhealthy') {
    return {
      card: 'border-red-200 bg-red-50 text-red-950',
      dot: 'bg-red-600',
      icon: 'bg-white text-red-700',
    };
  }

  return {
    card: 'border-stone-200 bg-stone-50 text-stone-950',
    dot: 'bg-stone-400',
    icon: 'bg-white text-stone-600',
  };
};
