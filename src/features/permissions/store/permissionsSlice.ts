import { createSlice } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { createNotifyThunk } from '@/features/notify-toast/helpers/createNotifyThunk';
import { permissionsService } from '@/features/permissions/services/permissionsService';
import type { ListPermissionsQuery, Permission, PermissionFormValues } from '@/features/permissions/types';
import type { ApiErrorPayload, PaginatedList, PaginationMeta } from '@/services/apiTypes';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type PermissionsState = {
  items: Permission[];
  pagination: PaginationMeta;
  groups: string[];
  selectedPermission: Permission | null;
  listStatus: RequestStatus;
  groupsStatus: RequestStatus;
  detailStatus: RequestStatus;
  mutationStatus: RequestStatus;
  error: ApiErrorPayload | null;
};

const initialPagination: PaginationMeta = {
  totalCount: 0,
  page: 1,
  pageSize: 20,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

const initialState: PermissionsState = {
  items: [],
  pagination: initialPagination,
  groups: [],
  selectedPermission: null,
  listStatus: 'idle',
  groupsStatus: 'idle',
  detailStatus: 'idle',
  mutationStatus: 'idle',
  error: null,
};

export const fetchPermissions = createNotifyThunk<PaginatedList<Permission>, ListPermissionsQuery>(
  'permissions/fetchPermissions',
  (query) => permissionsService.list(query),
  {
    showSuccessNotify: false,
  },
);

export const fetchPermissionGroups = createNotifyThunk<string[], void>(
  'permissions/fetchPermissionGroups',
  () => permissionsService.listGroups(),
  {
    showSuccessNotify: false,
  },
);

export const fetchPermissionById = createNotifyThunk<Permission, string>(
  'permissions/fetchPermissionById',
  (id) => permissionsService.getById(id),
  {
    showSuccessNotify: false,
  },
);

export const createPermission = createNotifyThunk<Permission, PermissionFormValues>(
  'permissions/createPermission',
  (payload) => permissionsService.create(payload),
  {
    successMessage: 'Tạo quyền thành công.',
  },
);

export const updatePermission = createNotifyThunk<Permission, { id: string; values: PermissionFormValues }>(
  'permissions/updatePermission',
  ({ id, values }) => permissionsService.update(id, values),
  {
    successMessage: 'Cập nhật quyền thành công.',
  },
);

export const deletePermission = createNotifyThunk<string, string>(
  'permissions/deletePermission',
  async (id) => {
    await permissionsService.delete(id);
    return id;
  },
  {
    successMessage: 'Xóa quyền thành công.',
  },
);

const permissionsSlice = createSlice({
  name: 'permissions',
  initialState,
  reducers: {
    clearSelectedPermission: (state) => {
      state.selectedPermission = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPermissions.pending, (state) => {
        state.listStatus = 'loading';
        state.error = null;
      })
      .addCase(fetchPermissions.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.items = Array.isArray(action.payload.items) ? action.payload.items : [];
        state.pagination = toPaginationMeta(action.payload);
      })
      .addCase(fetchPermissions.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.error = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(fetchPermissionGroups.pending, (state) => {
        state.groupsStatus = 'loading';
      })
      .addCase(fetchPermissionGroups.fulfilled, (state, action) => {
        state.groupsStatus = 'succeeded';
        state.groups = action.payload;
      })
      .addCase(fetchPermissionGroups.rejected, (state, action) => {
        state.groupsStatus = 'failed';
        state.error = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(fetchPermissionById.pending, (state) => {
        state.detailStatus = 'loading';
        state.selectedPermission = null;
        state.error = null;
      })
      .addCase(fetchPermissionById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedPermission = action.payload;
      })
      .addCase(fetchPermissionById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.error = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(createPermission.pending, setMutationLoading)
      .addCase(createPermission.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.items.unshift(action.payload);
        state.selectedPermission = action.payload;
      })
      .addCase(createPermission.rejected, setMutationFailed)
      .addCase(updatePermission.pending, setMutationLoading)
      .addCase(updatePermission.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.selectedPermission = action.payload;
        state.items = state.items.map((item) => (item.id === action.payload.id ? action.payload : item));
      })
      .addCase(updatePermission.rejected, setMutationFailed)
      .addCase(deletePermission.pending, setMutationLoading)
      .addCase(deletePermission.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.items = state.items.filter((item) => item.id !== action.payload);
        state.pagination.totalCount = Math.max(0, state.pagination.totalCount - 1);
        if (state.selectedPermission?.id === action.payload) {
          state.selectedPermission = null;
        }
      })
      .addCase(deletePermission.rejected, setMutationFailed);
  },
});

const setMutationLoading = (state: PermissionsState) => {
  state.mutationStatus = 'loading';
  state.error = null;
};

const setMutationFailed = (state: PermissionsState, action: { payload?: ApiErrorPayload }) => {
  state.mutationStatus = 'failed';
  state.error = action.payload ?? getUnknownErrorPayload();
};

const toPaginationMeta = <T>(payload: PaginatedList<T>): PaginationMeta => ({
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

export const { clearSelectedPermission } = permissionsSlice.actions;
export default permissionsSlice.reducer;
