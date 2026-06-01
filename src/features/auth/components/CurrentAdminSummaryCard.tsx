import { useState } from 'react';
import type { ReactNode } from 'react';
import { BadgeCheck, Clock3, Edit3, KeyRound, RefreshCw, ShieldCheck, UserRound } from 'lucide-react';
import { CurrentAdminEditForm } from '@/features/auth/components/CurrentAdminEditForm';
import { useCurrentAdminMe } from '@/features/auth/hooks/useCurrentAdminMe';
import { Button } from '@/shared/components/Button';
import { formatDateTime } from '@/shared/helpers/dateTime';

export function CurrentAdminSummaryCard() {
  const [isEditing, setIsEditing] = useState(false);
  const { currentAdminError, currentAdminStatus, fetchMe, isCurrentAdminLoading, user } = useCurrentAdminMe();

  if (isCurrentAdminLoading && !user) {
    return <CurrentAdminSummarySkeleton />;
  }

  return (
    <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <p className="text-sm font-medium text-stone-500">Phiên admin hiện tại</p>
          <h2 className="mt-2 text-xl font-semibold text-stone-950">{user?.fullName ?? 'Beacon Admin'}</h2>
          <p className="mt-1 text-sm text-stone-500">{user?.username ?? 'admin'}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className="h-10 px-3"
            disabled={isCurrentAdminLoading || !user}
            leftIcon={<Edit3 size={15} />}
            onClick={() => setIsEditing((current) => !current)}
            variant="secondary"
          >
            {isEditing ? 'Đóng sửa' : 'Sửa'}
          </Button>
          <Button
            className="h-10 px-3"
            disabled={isCurrentAdminLoading}
            isLoading={isCurrentAdminLoading}
            leftIcon={<RefreshCw size={15} />}
            loadingLabel="Đang tải"
            onClick={() => void fetchMe()}
            variant="secondary"
          >
            Làm mới
          </Button>
        </div>
      </div>

      {currentAdminError ? (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
          {currentAdminError.message}
        </div>
      ) : null}

      {isEditing && user ? (
        <div className="mt-5">
          <CurrentAdminEditForm onCancel={() => setIsEditing(false)} onSaved={() => setIsEditing(false)} user={user} />
        </div>
      ) : null}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <AdminInfoTile icon={<UserRound size={17} />} label="Admin ID" value={user?.adminId ?? 'Chưa tải'} />
        <AdminInfoTile
          icon={<BadgeCheck size={17} />}
          label="Trạng thái"
          value={user?.isActive === false ? 'Vô hiệu hóa' : 'Đang hoạt động'}
        />
        <AdminInfoTile
          icon={<Clock3 size={17} />}
          label="Đăng nhập gần nhất"
          value={formatDateTime(user?.lastLoginAtUtc)}
        />
        <AdminInfoTile icon={<KeyRound size={17} />} label="Permission" value={`${user?.permissions.length ?? 0} quyền`} />
      </div>

      <div className="mt-5 border-t border-stone-200 pt-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-stone-950">
          <ShieldCheck size={17} />
          Roles
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {user?.roles.length ? (
            user.roles.map((role) => (
              <span className="rounded-md bg-stone-100 px-2 py-1 text-xs font-medium text-stone-600" key={role}>
                {role}
              </span>
            ))
          ) : (
            <span className="text-sm text-stone-500">
              {currentAdminStatus === 'succeeded' ? 'Admin chưa có role.' : 'Đang chờ dữ liệu từ /me.'}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

type AdminInfoTileProps = {
  icon: ReactNode;
  label: string;
  value: string;
};

function AdminInfoTile({ icon, label, value }: AdminInfoTileProps) {
  return (
    <div className="rounded-lg border border-stone-200 bg-stone-50/70 p-3">
      <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
        {icon}
        {label}
      </div>
      <p className="mt-2 truncate font-mono text-sm font-semibold text-stone-950">{value}</p>
    </div>
  );
}

function CurrentAdminSummarySkeleton() {
  return (
    <section className="rounded-lg border border-stone-200 bg-white p-5">
      <div className="h-4 w-40 animate-pulse rounded bg-stone-100" />
      <div className="mt-3 h-7 w-56 animate-pulse rounded bg-stone-100" />
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div className="h-20 animate-pulse rounded-lg bg-stone-100" key={index} />
        ))}
      </div>
    </section>
  );
}
