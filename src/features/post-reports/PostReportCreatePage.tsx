import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APP_ROUTES } from '@/config/routes';
import { PostReportForm } from '@/features/post-reports/components/PostReportForm';
import { useCreatePostReport } from '@/features/post-reports/hooks/useCreatePostReport';
import { createPostReport } from '@/features/post-reports/store/postReportsSlice';
import type { CreatePostReportRequest } from '@/features/post-reports/types';
import { LinkButton } from '@/shared/components/LinkButton';

export function PostReportCreatePage() {
  const navigate = useNavigate();
  const { create, isCreating } = useCreatePostReport();

  const handleCreate = async (values: CreatePostReportRequest) => {
    const result = await create(values);

    if (createPostReport.fulfilled.match(result)) {
      navigate(APP_ROUTES.postReports);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <LinkButton
          className="h-10 px-3"
          leftIcon={<ArrowLeft size={16} />}
          to={APP_ROUTES.postReports}
          variant="secondary"
        >
          Quay lại
        </LinkButton>
        <p className="mt-6 text-sm font-medium text-stone-500">Kiểm duyệt</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950">Tạo report post</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-500">
          Tạo report thủ công cho một post cần kiểm tra.
        </p>
      </div>

      <PostReportForm
        isSubmitting={isCreating}
        mode="create"
        onCancel={() => navigate(APP_ROUTES.postReports)}
        onCreate={handleCreate}
      />
    </div>
  );
}
