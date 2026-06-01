import { useCallback } from 'react';
import { deletePostReport } from '@/features/post-reports/store/postReportsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useDeletePostReport() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.postReports.mutationStatus);

  const remove = useCallback((id: string) => dispatch(deletePostReport(id)), [dispatch]);

  return {
    isDeleting: mutationStatus === 'loading',
    remove,
  };
}
