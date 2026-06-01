import { MessageSquareText, RefreshCw } from 'lucide-react';
import { Button } from '@/shared/components/Button';

type PostManagementHeaderProps = {
  isLoading: boolean;
  onRefresh: () => void;
};

export function PostManagementHeader({ isLoading, onRefresh }: PostManagementHeaderProps) {
  return (
    <section className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_18px_70px_rgba(28,25,23,0.04)]">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-stone-500">
            <MessageSquareText size={17} />
            Nội dung
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Quản lý post</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
            Xem post, lọc nội dung đã xóa, cập nhật trạng thái hiển thị và soft delete khi cần xử lý vi phạm.
          </p>
        </div>
        <Button disabled={isLoading} leftIcon={<RefreshCw size={17} />} onClick={onRefresh} variant="secondary">
          Tải lại
        </Button>
      </div>
    </section>
  );
}
