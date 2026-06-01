import { DashboardRecentAuditLogsCard } from '@/features/admin-audit-logs/components/DashboardRecentAuditLogsCard';
import { CurrentAdminSummaryCard } from '@/features/auth/components/CurrentAdminSummaryCard';
import { DashboardStatisticsSection } from '@/features/statistics/components/DashboardStatisticsSection';

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <DashboardStatisticsSection />
      <DashboardRecentAuditLogsCard />
      <CurrentAdminSummaryCard />
    </div>
  );
}
