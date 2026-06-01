import { useCallback } from 'react';
import { updateManagedPost } from '@/features/posts/store/postsSlice';
import type { UpdateManagedPostRequest } from '@/features/posts/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useUpdateManagedPost() {
  const dispatch = useAppDispatch();
  const mutationStatus = useAppSelector((state) => state.posts.mutationStatus);

  const update = useCallback(
    (id: string, values: UpdateManagedPostRequest) => dispatch(updateManagedPost({ id, values })),
    [dispatch],
  );

  return {
    isUpdating: mutationStatus === 'loading',
    update,
  };
}
