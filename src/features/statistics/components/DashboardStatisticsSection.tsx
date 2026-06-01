import { Activity, Flag, MessageSquareText, RefreshCw, ShieldCheck, UsersRound } from 'lucide-react';
import { useAdminActivityStatistics } from '@/features/statistics/hooks/useAdminActivityStatistics';
import { useAdminStatistics } from '@/features/statistics/hooks/useAdminStatistics';
import { usePostStatistics } from '@/features/statistics/hooks/usePostStatistics';
import { useRecentPostStatistics } from '@/features/statistics/hooks/useRecentPostStatistics';
import { useReportStatistics } from '@/features/statistics/hooks/useReportStatistics';
import { useUserStatistics } from '@/features/statistics/hooks/useUserStatistics';
import { AdminActivityChart } from '@/features/statistics/components/AdminActivityChart';
import { ColumnChart } from '@/features/statistics/components/ColumnChart';
import { DashboardMetricCard } from '@/features/statistics/components/DashboardMetricCard';
import { DonutChart } from '@/features/statistics/components/DonutChart';
import { HorizontalBarChart } from '@/features/statistics/components/HorizontalBarChart';
import { RecentPostsTrendChart } from '@/features/statistics/components/RecentPostsTrendChart';
import { StatisticCard } from '@/features/statistics/components/StatisticCard';
import { StatisticSkeleton } from '@/features/statistics/components/StatisticSkeleton';
import { Button } from '@/shared/components/Button';

export function DashboardStatisticsSection() {
  const userStats = useUserStatistics();
  const adminStats = useAdminStatistics();
  const adminActivityStats = useAdminActivityStatistics();
  const postStats = usePostStatistics();
  const recentPostStats = useRecentPostStatistics();
  const reportStats = useReportStatistics();
  const isRefreshing =
    userStats.isLoading ||
    adminStats.isLoading ||
    adminActivityStats.isLoading ||
    postStats.isLoading ||
    recentPostStats.isLoading ||
    reportStats.isLoading;

  const refreshAll = () => {
    void userStats.refresh();
    void adminStats.refresh();
    void adminActivityStats.refresh();
    void postStats.refresh();
    void recentPostStats.refresh();
    void reportStats.refresh();
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col justify-between gap-4 rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.04)] md:flex-row md:items-end">
        <div>
          <p className="text-sm font-medium text-stone-500">Tổng quan vận hành</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Dashboard</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
            Số liệu lấy trực tiếp từ API statistics, hiển thị thời gian theo giờ Việt Nam (UTC+7).
          </p>
        </div>
        <Button
          disabled={isRefreshing}
          isLoading={isRefreshing}
          leftIcon={<RefreshCw size={17} />}
          loadingLabel="Đang tải"
          onClick={refreshAll}
          variant="secondary"
        >
          Làm mới thống kê
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <DashboardMetricCard
          helper={`${userStats.data?.onlineUsers ?? 0} user đang online`}
          icon={<UsersRound size={20} />}
          label="Users"
          value={userStats.data?.totalUsers ?? 0}
        />
        <DashboardMetricCard
          helper={`${adminStats.data?.activeAdmins ?? 0} admin đang hoạt động`}
          icon={<ShieldCheck size={20} />}
          label="Admins"
          value={adminStats.data?.totalAdmins ?? 0}
        />
        <DashboardMetricCard
          helper={`${postStats.data?.hiddenPosts ?? 0} post đang hidden`}
          icon={<MessageSquareText size={20} />}
          label="Posts"
          value={postStats.data?.totalPosts ?? 0}
        />
        <DashboardMetricCard
          helper={`${reportStats.data?.pendingReports ?? 0} report đang chờ review`}
          icon={<Flag size={20} />}
          label="Reports"
          value={reportStats.data?.totalReports ?? 0}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)]">
        <StatisticCard
          description="Số post được tạo trong 10 ngày gần nhất, nhãn ngày đã đổi sang giờ Việt Nam."
          title="Post mới theo ngày"
        >
          {recentPostStats.isLoading && !recentPostStats.data ? (
            <StatisticSkeleton />
          ) : (
            <RecentPostsTrendChart items={recentPostStats.data?.items ?? []} />
          )}
        </StatisticCard>

        <StatisticCard
          description="Xếp hạng admin theo số action log trong khoảng thời gian backend trả về."
          title="Hoạt động admin"
        >
          {adminActivityStats.isLoading && !adminActivityStats.data ? (
            <StatisticSkeleton />
          ) : (
            <AdminActivityChart data={adminActivityStats.data} />
          )}
        </StatisticCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <StatisticCard description="Tỷ trọng active, inactive và online user." title="User health">
          {userStats.isLoading && !userStats.data ? (
            <StatisticSkeleton />
          ) : (
            <DonutChart
              centerLabel="users"
              centerValue={userStats.data?.totalUsers ?? 0}
              segments={[
                { color: '#10b981', label: 'Active', value: userStats.data?.activeUsers ?? 0 },
                { color: '#f43f5e', label: 'Inactive', value: userStats.data?.inactiveUsers ?? 0 },
                { color: '#0ea5e9', label: 'Online', value: userStats.data?.onlineUsers ?? 0 },
              ]}
            />
          )}
        </StatisticCard>

        <StatisticCard description="Tỷ trọng admin active và inactive." title="Admin access">
          {adminStats.isLoading && !adminStats.data ? (
            <StatisticSkeleton />
          ) : (
            <DonutChart
              centerLabel="admins"
              centerValue={adminStats.data?.totalAdmins ?? 0}
              segments={[
                { color: '#111827', label: 'Active', value: adminStats.data?.activeAdmins ?? 0 },
                { color: '#f97316', label: 'Inactive', value: adminStats.data?.inactiveAdmins ?? 0 },
              ]}
            />
          )}
        </StatisticCard>

        <StatisticCard description="So sánh post còn tồn tại, đã xóa, active và hidden." title="Post lifecycle">
          {postStats.isLoading && !postStats.data ? (
            <StatisticSkeleton />
          ) : (
            <HorizontalBarChart
              items={[
                { color: '#10b981', label: 'Not deleted', value: postStats.data?.notDeletedPosts ?? 0 },
                { color: '#ef4444', label: 'Deleted', value: postStats.data?.deletedPosts ?? 0 },
                { color: '#111827', label: 'Active', value: postStats.data?.activePosts ?? 0 },
                { color: '#f59e0b', label: 'Hidden', value: postStats.data?.hiddenPosts ?? 0 },
              ]}
            />
          )}
        </StatisticCard>

        <StatisticCard description="Khối lượng report theo từng trạng thái review." title="Report pipeline">
          {reportStats.isLoading && !reportStats.data ? (
            <StatisticSkeleton />
          ) : (
            <ColumnChart
              items={[
                { color: '#f59e0b', label: 'Pending', value: reportStats.data?.pendingReports ?? 0 },
                { color: '#64748b', label: 'Reviewed', value: reportStats.data?.reviewedReports ?? 0 },
                { color: '#10b981', label: 'Resolved', value: reportStats.data?.resolvedReports ?? 0 },
                { color: '#ef4444', label: 'Rejected', value: reportStats.data?.rejectedReports ?? 0 },
              ]}
            />
          )}
        </StatisticCard>
      </div>

      {(userStats.error ||
        adminStats.error ||
        adminActivityStats.error ||
        postStats.error ||
        recentPostStats.error ||
        reportStats.error) && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700">
          <div className="flex items-center gap-2 font-semibold">
            <Activity size={17} />
            Một hoặc nhiều statistics API chưa tải được.
          </div>
          <p className="mt-2">
            {userStats.error?.message ||
              adminStats.error?.message ||
              adminActivityStats.error?.message ||
              postStats.error?.message ||
              recentPostStats.error?.message ||
              reportStats.error?.message}
          </p>
        </div>
      )}
    </section>
  );
}
