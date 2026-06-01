import { useCallback } from 'react';
import { updatePostReport } from '@/features/post-reports/store/postReportsSlice';
import type { UpdatePostReportRequest } from '@/features/post-reports/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useUpdatePostReport() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.postReports.mutationStatus);

  const update = useCallback(
    (id: string, values: UpdatePostReportRequest) => dispatch(updatePostReport({ id, values })),
    [dispatch],
  );

  return {
    isUpdating: mutationStatus === 'loading',
    update,
  };
}
