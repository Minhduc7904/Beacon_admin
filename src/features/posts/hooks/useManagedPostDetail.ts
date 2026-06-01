import { useEffect } from 'react';
import { clearSelectedPost, fetchManagedPostById } from '@/features/posts/store/postsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useManagedPostDetail(id: string | undefined) {
  const dispatch = useAppDispatch();
  const { detailStatus, error, selectedPost } = useAppSelector((state) => state.posts);

  useEffect(() => {
    if (id) {
      void dispatch(fetchManagedPostById(id));
    }

    return () => {
      dispatch(clearSelectedPost());
    };
  }, [dispatch, id]);

  return {
    error,
    isLoading: detailStatus === 'loading',
    selectedPost,
    status: detailStatus,
  };
}
