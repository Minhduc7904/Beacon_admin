import { createSlice } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { createNotifyThunk } from '@/features/notify-toast/helpers/createNotifyThunk';
import { postsService } from '@/features/posts/services/postsService';
import type {
  ListManagedPostsQuery,
  ManagedPost,
  SoftDeleteManagedPostRequest,
  UpdateManagedPostRequest,
} from '@/features/posts/types';
import type { ApiErrorPayload, PaginatedList, PaginationMeta } from '@/services/apiTypes';
import { toPaginationMeta } from '@/services/pagination';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type PostsState = {
  detailStatus: RequestStatus;
  error: ApiErrorPayload | null;
  items: ManagedPost[];
  listStatus: RequestStatus;
  mutationStatus: RequestStatus;
  pagination: PaginationMeta;
  selectedPost: ManagedPost | null;
};

const initialPagination: PaginationMeta = {
  totalCount: 0,
  page: 1,
  pageSize: 20,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

const initialState: PostsState = {
  detailStatus: 'idle',
  error: null,
  items: [],
  listStatus: 'idle',
  mutationStatus: 'idle',
  pagination: initialPagination,
  selectedPost: null,
};

export const fetchManagedPosts = createNotifyThunk<PaginatedList<ManagedPost>, ListManagedPostsQuery>(
  'posts/fetchManagedPosts',
  (query) => postsService.list(query),
  {
    showSuccessNotify: false,
  },
);

export const fetchManagedPostById = createNotifyThunk<ManagedPost, string>(
  'posts/fetchManagedPostById',
  (id) => postsService.getById(id),
  {
    showSuccessNotify: false,
  },
);

export const updateManagedPost = createNotifyThunk<ManagedPost, { id: string; values: UpdateManagedPostRequest }>(
  'posts/updateManagedPost',
  ({ id, values }) => postsService.update(id, values),
  {
    successMessage: 'Cập nhật post thành công.',
  },
);

export const softDeleteManagedPost = createNotifyThunk<string, { id: string; values: SoftDeleteManagedPostRequest }>(
  'posts/softDeleteManagedPost',
  async ({ id, values }) => {
    await postsService.softDelete(id, values);
    return id;
  },
  {
    successMessage: 'Xóa post thành công.',
  },
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearSelectedPost: (state) => {
      state.detailStatus = 'idle';
      state.error = null;
      state.selectedPost = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchManagedPosts.pending, (state) => {
        state.error = null;
        state.listStatus = 'loading';
      })
      .addCase(fetchManagedPosts.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.pagination = toPaginationMeta(action.payload);
        state.listStatus = 'succeeded';
      })
      .addCase(fetchManagedPosts.rejected, (state, action) => {
        state.error = action.payload ?? getUnknownErrorPayload();
        state.listStatus = 'failed';
      })
      .addCase(fetchManagedPostById.pending, (state) => {
        state.detailStatus = 'loading';
        state.error = null;
        state.selectedPost = null;
      })
      .addCase(fetchManagedPostById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedPost = action.payload;
      })
      .addCase(fetchManagedPostById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.error = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(updateManagedPost.pending, setMutationLoading)
      .addCase(updateManagedPost.fulfilled, (state, action) => {
        state.items = state.items.map((item) => (item.id === action.payload.id ? action.payload : item));
        state.mutationStatus = 'succeeded';
        state.selectedPost = action.payload;
      })
      .addCase(updateManagedPost.rejected, setMutationFailed)
      .addCase(softDeleteManagedPost.pending, setMutationLoading)
      .addCase(softDeleteManagedPost.fulfilled, (state, action) => {
        const deletedAtUtc = new Date().toISOString();
        state.items = state.items.map((item) =>
          item.id === action.payload ? { ...item, deletedAtUtc, status: 'hidden' } : item,
        );
        if (state.selectedPost?.id === action.payload) {
          state.selectedPost = { ...state.selectedPost, deletedAtUtc, status: 'hidden' };
        }
        state.mutationStatus = 'succeeded';
      })
      .addCase(softDeleteManagedPost.rejected, setMutationFailed);
  },
});

const setMutationLoading = (state: PostsState) => {
  state.error = null;
  state.mutationStatus = 'loading';
};

const setMutationFailed = (state: PostsState, action: { payload?: ApiErrorPayload }) => {
  state.error = action.payload ?? getUnknownErrorPayload();
  state.mutationStatus = 'failed';
};

const getUnknownErrorPayload = (): ApiErrorPayload => ({
  code: ERROR_CODES.UNKNOWN_ERROR,
  message: getErrorMessageByCode(ERROR_CODES.UNKNOWN_ERROR),
});

export const { clearSelectedPost } = postsSlice.actions;
export default postsSlice.reducer;
