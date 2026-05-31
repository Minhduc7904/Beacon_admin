import { createSlice } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { createNotifyThunk } from '@/features/notify-toast/helpers/createNotifyThunk';
import { rolesService } from '@/features/roles/services/rolesService';
import type {
  AssignRoleToAdminResponse,
  CreateRoleRequest,
  ListRolesQuery,
  Role,
  RoleFormValues,
} from '@/features/roles/types';
import type { ApiErrorPayload, PaginatedList, PaginationMeta } from '@/services/apiTypes';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type RolesState = {
  items: Role[];
  pagination: PaginationMeta;
  selectedRole: Role | null;
  assignedAdmin: AssignRoleToAdminResponse | null;
  listStatus: RequestStatus;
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

const initialState: RolesState = {
  items: [],
  pagination: initialPagination,
  selectedRole: null,
  assignedAdmin: null,
  listStatus: 'idle',
  detailStatus: 'idle',
  mutationStatus: 'idle',
  error: null,
};

export const fetchRoles = createNotifyThunk<PaginatedList<Role>, ListRolesQuery>(
  'roles/fetchRoles',
  (query) => rolesService.list(query),
  {
    showSuccessNotify: false,
  },
);

export const fetchRoleById = createNotifyThunk<Role, string>(
  'roles/fetchRoleById',
  (id) => rolesService.getById(id),
  {
    showSuccessNotify: false,
  },
);

export const createRole = createNotifyThunk<Role, CreateRoleRequest>(
  'roles/createRole',
  (payload) => rolesService.create(payload),
  {
    successMessage: 'Tạo role thành công.',
  },
);

export const updateRole = createNotifyThunk<Role, { id: string; values: RoleFormValues }>(
  'roles/updateRole',
  ({ id, values }) => rolesService.update(id, values),
  {
    successMessage: 'Cập nhật role thành công.',
  },
);

export const deleteRole = createNotifyThunk<string, string>(
  'roles/deleteRole',
  async (id) => {
    await rolesService.delete(id);
    return id;
  },
  {
    successMessage: 'Xóa role thành công.',
  },
);

export const togglePermissionForRole = createNotifyThunk<
  Role,
  { isAssigned: boolean; permissionId: string; roleId: string }
>(
  'roles/togglePermissionForRole',
  ({ roleId, permissionId }) => rolesService.togglePermission(roleId, { permissionId }),
  {
    successMessage: (_role, arg) =>
      arg.isAssigned ? 'Gỡ quyền khỏi role thành công.' : 'Gắn quyền vào role thành công.',
  },
);

export const assignRoleToAdmin = createNotifyThunk<AssignRoleToAdminResponse, { roleId: string; adminId: string }>(
  'roles/assignRoleToAdmin',
  ({ roleId, adminId }) => rolesService.assignAdmin(roleId, { adminId }),
  {
    successMessage: 'Gắn role cho admin thành công.',
  },
);

const rolesSlice = createSlice({
  name: 'roles',
  initialState,
  reducers: {
    clearSelectedRole: (state) => {
      state.selectedRole = null;
      state.assignedAdmin = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRoles.pending, (state) => {
        state.listStatus = 'loading';
        state.error = null;
      })
      .addCase(fetchRoles.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.items = Array.isArray(action.payload.items) ? action.payload.items : [];
        state.pagination = toPaginationMeta(action.payload);
      })
      .addCase(fetchRoles.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.error = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(fetchRoleById.pending, (state) => {
        state.detailStatus = 'loading';
        state.selectedRole = null;
        state.error = null;
      })
      .addCase(fetchRoleById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedRole = action.payload;
      })
      .addCase(fetchRoleById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.error = action.payload ?? getUnknownErrorPayload();
      })
      .addCase(createRole.pending, setMutationLoading)
      .addCase(createRole.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.items.unshift(action.payload);
        state.selectedRole = action.payload;
      })
      .addCase(createRole.rejected, setMutationFailed)
      .addCase(updateRole.pending, setMutationLoading)
      .addCase(updateRole.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.selectedRole = action.payload;
        state.items = state.items.map((item) => (item.id === action.payload.id ? action.payload : item));
      })
      .addCase(updateRole.rejected, setMutationFailed)
      .addCase(deleteRole.pending, setMutationLoading)
      .addCase(deleteRole.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.items = state.items.filter((item) => item.id !== action.payload);
        state.pagination.totalCount = Math.max(0, state.pagination.totalCount - 1);
        if (state.selectedRole?.id === action.payload) {
          state.selectedRole = null;
        }
      })
      .addCase(deleteRole.rejected, setMutationFailed)
      .addCase(togglePermissionForRole.pending, setMutationLoading)
      .addCase(togglePermissionForRole.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.selectedRole = action.payload;
        state.items = state.items.map((item) => (item.id === action.payload.id ? action.payload : item));
      })
      .addCase(togglePermissionForRole.rejected, setMutationFailed)
      .addCase(assignRoleToAdmin.pending, setMutationLoading)
      .addCase(assignRoleToAdmin.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.assignedAdmin = action.payload;
      })
      .addCase(assignRoleToAdmin.rejected, setMutationFailed);
  },
});

const setMutationLoading = (state: RolesState) => {
  state.mutationStatus = 'loading';
  state.error = null;
};

const setMutationFailed = (state: RolesState, action: { payload?: ApiErrorPayload }) => {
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

export const { clearSelectedRole } = rolesSlice.actions;
export default rolesSlice.reducer;
