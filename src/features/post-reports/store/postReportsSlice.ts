import { createSlice } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { createNotifyThunk } from '@/features/notify-toast/helpers/createNotifyThunk';
import { postReportsService } from '@/features/post-reports/services/postReportsService';
import type {
  CreatePostReportRequest,
  ListPostReportsQuery,
  PostReport,
  UpdatePostReportRequest,
} from '@/features/post-reports/types';
import type { ApiErrorPayload, PaginatedList, PaginationMeta } from '@/services/apiTypes';
import { toPaginationMeta } from '@/services/pagination';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type PostReportsState = {
  detailStatus: RequestStatus;
  error: ApiErrorPayload | null;
  items: PostReport[];
  listStatus: RequestStatus;
  mutationStatus: RequestStatus;
  pagination: PaginationMeta;
  selectedReport: PostReport | null;
};

const initialPagination: PaginationMeta = {
  totalCount: 0,
  page: 1,
  pageSize: 20,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

const initialState: PostReportsState = {
  detailStatus: 'idle',
  error: null,
  items: [],
  listStatus: 'idle',
  mutationStatus: 'idle',
  pagination: initialPagination,
  selectedReport: null,
};

export const fetchPostReports = createNotifyThunk<PaginatedList<PostReport>, ListPostReportsQuery>(
  'postReports/fetchPostReports',
  (query) => postReportsService.list(query),
  {
    showSuccessNotify: false,
  },
);

export const fetchPostReportById = createNotifyThunk<PostReport, string>(
  'postReports/fetchPostReportById',
  (id) => postReportsService.getById(id),
  {
    showSuccessNotify: false,
  },
);

export const createPostReport = createNotifyThunk<PostReport, CreatePostReportRequest>(
  'postReports/createPostReport',
  (payload) => postReportsService.create(payload),
  {
    successMessage: 'Tạo report post thành công.',
  },
);

export const updatePostReport = createNotifyThunk<PostReport, { id: string; values: UpdatePostReportRequest }>(
  'postReports/updatePostReport',
  ({ id, values }) => postReportsService.update(id, values),
  {
    successMessage: 'Cập nhật report post thành công.',
  },
);

export const deletePostReport = createNotifyThunk<string, string>(
  'postReports/deletePostReport',
  async (id) => {
    await postReportsService.delete(id);
    return id;
  },
  {
    successMessage: 'Xóa report post thành công.',
  },
);

const postReportsSlice = createSlice({
  name: 'postReports',
  initialState,
  reducers: {
    clearSelectedPostReport: (state) => {
      state.detailStatus = 'idle';
      state.error = null;
      state.selectedReport = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPostReports.pending, (state) => {
        state.error = null;
        state.listStatus = 'loading';
      })
      .addCase(fetchPostReports.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.pagination = toPaginationMeta(action.payload);
        state.listStatus = 'succeeded';
      })
      .addCase(fetchPostReports.rejected, (state, action) => {
        state.error = action.payload ?? getUnknownErrorPayload();
        state.listStatus = 'failed';
      })
      .addCase(fetchPostReportById.pending, (state) => {
        state.detailStatus = 'loading';
        state.error = null;
        state.selectedReport = null;
      })
      .addCase(fetchPostReportById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedReport = action.payload;
      })
      .addCase(fetchPostReportById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.error = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(createPostReport.pending, setMutationLoading)
      .addCase(createPostReport.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.mutationStatus = 'succeeded';
        state.selectedReport = action.payload;
      })
      .addCase(createPostReport.rejected, setMutationFailed)
      .addCase(updatePostReport.pending, setMutationLoading)
      .addCase(updatePostReport.fulfilled, (state, action) => {
        state.items = state.items.map((item) => (item.id === action.payload.id ? action.payload : item));
        state.mutationStatus = 'succeeded';
        state.selectedReport = action.payload;
      })
      .addCase(updatePostReport.rejected, setMutationFailed)
      .addCase(deletePostReport.pending, setMutationLoading)
      .addCase(deletePostReport.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
        state.pagination.totalCount = Math.max(0, state.pagination.totalCount - 1);
        if (state.selectedReport?.id === action.payload) {
          state.selectedReport = null;
        }
        state.mutationStatus = 'succeeded';
      })
      .addCase(deletePostReport.rejected, setMutationFailed);
  },
});

const setMutationLoading = (state: PostReportsState) => {
  state.error = null;
  state.mutationStatus = 'loading';
};

const setMutationFailed = (state: PostReportsState, action: { payload?: ApiErrorPayload }) => {
  state.error = action.payload ?? getUnknownErrorPayload();
  state.mutationStatus = 'failed';
};

const getUnknownErrorPayload = (): ApiErrorPayload => ({
  code: ERROR_CODES.UNKNOWN_ERROR,
  message: getErrorMessageByCode(ERROR_CODES.UNKNOWN_ERROR),
});

export const { clearSelectedPostReport } = postReportsSlice.actions;
export default postReportsSlice.reducer;
