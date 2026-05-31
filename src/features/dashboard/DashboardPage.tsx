import { Activity, CalendarClock, UsersRound, WalletCards } from 'lucide-react';
import { env } from '@/config/env';
import { StatCard } from '@/shared/components/StatCard';

const recentActivities = [
  { id: 1, label: 'Tài khoản mới được duyệt', time: '09:20' },
  { id: 2, label: 'Cập nhật cấu hình hệ thống', time: '10:05' },
  { id: 3, label: 'Đồng bộ dữ liệu từ backend', time: '11:30' },
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-medium text-emerald-700">Tổng quan</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-normal text-zinc-950">Dashboard</h1>
        </div>
        <div className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-600">
          API: <span className="font-medium text-zinc-950">{env.apiBaseUrl}</span>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard helper="+12% so với tuần trước" icon={<UsersRound size={20} />} label="Người dùng" value="1,248" />
        <StatCard helper="38 yêu cầu đang chờ" icon={<Activity size={20} />} label="Hoạt động" value="326" />
        <StatCard helper="Đã xử lý hôm nay" icon={<WalletCards size={20} />} label="Giao dịch" value="892" />
        <StatCard helper="Lịch xử lý kế tiếp" icon={<CalendarClock size={20} />} label="Tác vụ" value="14" />
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold tracking-normal text-zinc-950">Hoạt động gần đây</h2>
            <button className="rounded-md border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50">
              Xem tất cả
            </button>
          </div>
          <div className="mt-4 divide-y divide-zinc-100">
            {recentActivities.map((activity) => (
              <div className="flex items-center justify-between gap-4 py-4" key={activity.id}>
                <div>
                  <p className="text-sm font-medium text-zinc-900">{activity.label}</p>
                  <p className="mt-1 text-xs text-zinc-500">Sinh từ dữ liệu mẫu, thay bằng API thật khi có endpoint.</p>
                </div>
                <span className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-600">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold tracking-normal text-zinc-950">Trạng thái tích hợp</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-zinc-500">Redux store</dt>
              <dd className="font-medium text-emerald-700">Ready</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-zinc-500">Router</dt>
              <dd className="font-medium text-emerald-700">Ready</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-zinc-500">Axios client</dt>
              <dd className="font-medium text-emerald-700">Ready</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
