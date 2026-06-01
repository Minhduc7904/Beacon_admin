import { Plus, RefreshCw, UserCog } from 'lucide-react';
import { APP_ROUTES } from '@/config/routes';
import { Button } from '@/shared/components/Button';
import { LinkButton } from '@/shared/components/LinkButton';

type AdminManagementHeaderProps = {
  isLoading: boolean;
  onRefresh: () => void;
};

export function AdminManagementHeader({ isLoading, onRefresh }: AdminManagementHeaderProps) {
  return (
    <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.04)]">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-stone-500">
            <UserCog size={17} />
            Tài khoản nội bộ
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Quản lý admin</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
            Quản lý tài khoản admin, trạng thái hoạt động và role được gắn cho từng người vận hành.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button disabled={isLoading} leftIcon={<RefreshCw size={17} />} onClick={onRefresh} variant="secondary">
            Tải lại
          </Button>
          <LinkButton leftIcon={<Plus size={18} />} to={APP_ROUTES.adminsCreate}>
            Tạo admin
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
