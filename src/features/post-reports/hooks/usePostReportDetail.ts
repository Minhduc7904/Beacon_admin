import { useCallback, useEffect } from 'react';
import { clearSelectedPostReport, fetchPostReportById } from '@/features/post-reports/store/postReportsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function usePostReportDetail(id: string | undefined) {
  const dispatch = useAppDispatch();
  const { detailStatus, error, selectedReport } = useAppSelector((state) => state.postReports);

  const refresh = useCallback(() => {
    if (id) {
      return dispatch(fetchPostReportById(id));
    }

    return undefined;
  }, [dispatch, id]);

  useEffect(() => {
    void refresh();

    return () => {
      dispatch(clearSelectedPostReport());
    };
  }, [dispatch, refresh]);

  return {
    error,
    isLoading: detailStatus === 'loading',
    refresh,
    selectedReport,
    status: detailStatus,
  };
}
