import { useCallback } from 'react';
import { softDeleteManagedPost } from '@/features/posts/store/postsSlice';
import type { SoftDeleteManagedPostRequest } from '@/features/posts/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useSoftDeleteManagedPost() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.posts.mutationStatus);

  const softDelete = useCallback(
    (id: string, values: SoftDeleteManagedPostRequest) => dispatch(softDeleteManagedPost({ id, values })),
    [dispatch],
  );

  return {
    isDeleting: mutationStatus === 'loading',
    softDelete,
  };
}
