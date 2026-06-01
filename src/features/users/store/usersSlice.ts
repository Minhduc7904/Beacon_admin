import { createSlice } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { createNotifyThunk } from '@/features/notify-toast/helpers/createNotifyThunk';
import { usersService } from '@/features/users/services/usersService';
import type { CreateUserRequest, ListUsersQuery, UpdateUserRequest, User } from '@/features/users/types';
import type { ApiErrorPayload, PaginatedList, PaginationMeta } from '@/services/apiTypes';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type UsersState = {
  error: ApiErrorPayload | null;
  items: User[];
  pagination: PaginationMeta;
  selectedUser: User | null;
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

const initialState: UsersState = {
  error: null,
  items: [],
  pagination: initialPagination,
  selectedUser: null,
  detailStatus: 'idle',
  listStatus: 'idle',
  mutationStatus: 'idle',
};

export const fetchUsers = createNotifyThunk<PaginatedList<User>, ListUsersQuery>(
  'users/fetchUsers',
  (query) => usersService.list(query),
  {
    showSuccessNotify: false,
  },
);

export const fetchUserById = createNotifyThunk<User, string>('users/fetchUserById', (id) => usersService.getById(id), {
  showSuccessNotify: false,
});

export const createUser = createNotifyThunk<User, CreateUserRequest>('users/createUser', (payload) => usersService.create(payload), {
  successMessage: 'Tạo user thành công.',
});

export const updateUser = createNotifyThunk<User, { id: string; values: UpdateUserRequest }>(
  'users/updateUser',
  ({ id, values }) => usersService.update(id, values),
  {
    successMessage: 'Cập nhật user thành công.',
  },
);

export const deleteUser = createNotifyThunk<string, string>(
  'users/deleteUser',
  async (id) => {
    await usersService.delete(id);
    return id;
  },
  {
    successMessage: 'Vô hiệu hóa user thành công.',
  },
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearSelectedUser: (state) => {
      state.selectedUser = null;
      state.error = null;
      state.detailStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.error = null;
        state.listStatus = 'loading';
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload.items) ? action.payload.items : [];
        state.pagination = toPaginationMeta(action.payload);
        state.listStatus = 'succeeded';
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.error = action.payload ?? getUnknownErrorPayload();
        state.listStatus = 'failed';
      })
      .addCase(fetchUserById.pending, (state) => {
        state.error = null;
        state.detailStatus = 'loading';
        state.selectedUser = null;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedUser = action.payload;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.error = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(createUser.pending, setMutationLoading)
      .addCase(createUser.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.mutationStatus = 'succeeded';
        state.selectedUser = action.payload;
      })
      .addCase(createUser.rejected, setMutationFailed)
      .addCase(updateUser.pending, setMutationLoading)
      .addCase(updateUser.fulfilled, (state, action) => {
        state.items = state.items.map((item) => (item.id === action.payload.id ? action.payload : item));
        state.mutationStatus = 'succeeded';
        state.selectedUser = action.payload;
      })
      .addCase(updateUser.rejected, setMutationFailed)
      .addCase(deleteUser.pending, setMutationLoading)
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.items = state.items.map((item) => (item.id === action.payload ? { ...item, isActive: false } : item));
        if (state.selectedUser?.id === action.payload) {
          state.selectedUser = { ...state.selectedUser, isActive: false };
        }
        state.mutationStatus = 'succeeded';
      })
      .addCase(deleteUser.rejected, setMutationFailed);
  },
});

const setMutationLoading = (state: UsersState) => {
  state.error = null;
  state.mutationStatus = 'loading';
};

const setMutationFailed = (state: UsersState, action: { payload?: ApiErrorPayload }) => {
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

export const { clearSelectedUser } = usersSlice.actions;
export default usersSlice.reducer;
