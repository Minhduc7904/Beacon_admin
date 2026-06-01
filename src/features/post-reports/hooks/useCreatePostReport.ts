import { useCallback } from 'react';
import { createPostReport } from '@/features/post-reports/store/postReportsSlice';
import type { CreatePostReportRequest } from '@/features/post-reports/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useCreatePostReport() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.postReports.mutationStatus);

  const create = useCallback((values: CreatePostReportRequest) => dispatch(createPostReport(values)), [dispatch]);

  return {
    create,
    isCreating: mutationStatus === 'loading',
  };
}
