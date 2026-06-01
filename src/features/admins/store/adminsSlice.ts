import { createSlice } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { adminsService } from '@/features/admins/services/adminsService';
import type { AdminAccount, CreateAdminRequest, ListAdminsQuery, UpdateAdminRequest } from '@/features/admins/types';
import { createNotifyThunk } from '@/features/notify-toast/helpers/createNotifyThunk';
import type { ApiErrorPayload, PaginatedList, PaginationMeta } from '@/services/apiTypes';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type AdminsState = {
  error: ApiErrorPayload | null;
  items: AdminAccount[];
  pagination: PaginationMeta;
  selectedAdmin: AdminAccount | null;
  detailStatus: RequestStatus;
  listStatus: RequestStatus;
  mutationStatus: RequestStatus;
};

const initialPagination: PaginationMeta = {
  totalCount: 0,
  page: 1,
  pageSize: 20,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

const initialState: AdminsState = {
  error: null,
  items: [],
  pagination: initialPagination,
  selectedAdmin: null,
  detailStatus: 'idle',
  listStatus: 'idle',
  mutationStatus: 'idle',
};

export const fetchAdmins = createNotifyThunk<PaginatedList<AdminAccount>, ListAdminsQuery>(
  'admins/fetchAdmins',
  (query) => adminsService.list(query),
  {
    showSuccessNotify: false,
  },
);

export const fetchAdminById = createNotifyThunk<AdminAccount, string>(
  'admins/fetchAdminById',
  (id) => adminsService.getById(id),
  {
    showSuccessNotify: false,
  },
);

export const createAdmin = createNotifyThunk<AdminAccount, CreateAdminRequest>(
  'admins/createAdmin',
  (payload) => adminsService.create(payload),
  {
    successMessage: 'Tạo admin thành công.',
  },
);

export const updateAdmin = createNotifyThunk<AdminAccount, { id: string; values: UpdateAdminRequest }>(
  'admins/updateAdmin',
  ({ id, values }) => adminsService.update(id, values),
  {
    successMessage: 'Cập nhật admin thành công.',
  },
);

export const deleteAdmin = createNotifyThunk<string, string>(
  'admins/deleteAdmin',
  async (id) => {
    await adminsService.delete(id);
    return id;
  },
  {
    successMessage: 'Vô hiệu hóa admin thành công.',
  },
);

const adminsSlice = createSlice({
  name: 'admins',
  initialState,
  reducers: {
    clearSelectedAdmin: (state) => {
      state.error = null;
      state.selectedAdmin = null;
      state.detailStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdmins.pending, (state) => {
        state.error = null;
        state.listStatus = 'loading';
      })
      .addCase(fetchAdmins.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload.items) ? action.payload.items : [];
        state.pagination = toPaginationMeta(action.payload);
        state.listStatus = 'succeeded';
      })
      .addCase(fetchAdmins.rejected, (state, action) => {
        state.error = action.payload ?? getUnknownErrorPayload();
        state.listStatus = 'failed';
      })
      .addCase(fetchAdminById.pending, (state) => {
        state.error = null;
        state.detailStatus = 'loading';
        state.selectedAdmin = null;
      })
      .addCase(fetchAdminById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedAdmin = action.payload;
      })
      .addCase(fetchAdminById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.error = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(createAdmin.pending, setMutationLoading)
      .addCase(createAdmin.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.mutationStatus = 'succeeded';
        state.selectedAdmin = action.payload;
      })
      .addCase(createAdmin.rejected, setMutationFailed)
      .addCase(updateAdmin.pending, setMutationLoading)
      .addCase(updateAdmin.fulfilled, (state, action) => {
        state.items = state.items.map((item) => (item.id === action.payload.id ? action.payload : item));
        state.mutationStatus = 'succeeded';
        state.selectedAdmin = action.payload;
      })
      .addCase(updateAdmin.rejected, setMutationFailed)
      .addCase(deleteAdmin.pending, setMutationLoading)
      .addCase(deleteAdmin.fulfilled, (state, action) => {
        state.items = state.items.map((item) => (item.id === action.payload ? { ...item, isActive: false } : item));
        if (state.selectedAdmin?.id === action.payload) {
          state.selectedAdmin = { ...state.selectedAdmin, isActive: false };
        }
        state.mutationStatus = 'succeeded';
      })
      .addCase(deleteAdmin.rejected, setMutationFailed);
  },
});

const setMutationLoading = (state: AdminsState) => {
  state.error = null;
  state.mutationStatus = 'loading';
};

const setMutationFailed = (state: AdminsState, action: { payload?: ApiErrorPayload }) => {
  state.error = action.payload ?? getUnknownErrorPayload();
  state.mutationStatus = 'failed';
};

const toPaginationMeta = <T,>(payload: PaginatedList<T>): PaginationMeta => ({
  totalCount: payload.totalCount,
  page: payload.page,
  pageSize: payload.pageSize,
  totalPages: payload.totalPages,
  hasNextPage: payload.hasNextPage,
  hasPreviousPage: payload.hasPreviousPage,
});

const getUnknownErrorPayload = (): ApiErrorPayload => ({
  code: ERROR_CODES.UNKNOWN_ERROR,
  message: getErrorMessageByCode(ERROR_CODES.UNKNOWN_ERROR),
});

export const { clearSelectedAdmin } = adminsSlice.actions;
export default adminsSlice.reducer;
