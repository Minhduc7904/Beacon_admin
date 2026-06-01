import { createSlice } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { adminAuditLogsService } from '@/features/admin-audit-logs/services/adminAuditLogsService';
import type { AdminAuditLog, ListAdminAuditLogsQuery } from '@/features/admin-audit-logs/types';
import { createNotifyThunk } from '@/features/notify-toast/helpers/createNotifyThunk';
import type { ApiErrorPayload, PaginatedList, PaginationMeta } from '@/services/apiTypes';
import { toPaginationMeta } from '@/services/pagination';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type AdminAuditLogListState = {
  error: ApiErrorPayload | null;
  items: AdminAuditLog[];
  pagination: PaginationMeta;
  status: RequestStatus;
};

type AdminAuditLogDetailState = {
  error: ApiErrorPayload | null;
  selectedLog: AdminAuditLog | null;
  status: RequestStatus;
};

type AdminAuditLogsState = {
  dashboardLogs: AdminAuditLogListState;
  detail: AdminAuditLogDetailState;
  pageLogs: AdminAuditLogListState;
};

const createInitialPagination = (pageSize = 20): PaginationMeta => ({
  totalCount: 0,
  page: 1,
  pageSize,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
});

const createListState = (pageSize = 20): AdminAuditLogListState => ({
  error: null,
  items: [],
  pagination: createInitialPagination(pageSize),
  status: 'idle',
});

const initialState: AdminAuditLogsState = {
  dashboardLogs: createListState(10),
  detail: {
    error: null,
    selectedLog: null,
    status: 'idle',
  },
  pageLogs: createListState(20),
};

export const fetchAdminAuditLogs = createNotifyThunk<PaginatedList<AdminAuditLog>, ListAdminAuditLogsQuery>(
  'adminAuditLogs/fetchAdminAuditLogs',
  (query) => adminAuditLogsService.list(query),
  {
    showSuccessNotify: false,
  },
);

export const fetchDashboardAdminAuditLogs = createNotifyThunk<PaginatedList<AdminAuditLog>, void>(
  'adminAuditLogs/fetchDashboardAdminAuditLogs',
  () => adminAuditLogsService.list({ page: 1, pageSize: 10 }),
  {
    showSuccessNotify: false,
  },
);

export const fetchAdminAuditLogById = createNotifyThunk<AdminAuditLog, string>(
  'adminAuditLogs/fetchAdminAuditLogById',
  (id) => adminAuditLogsService.getById(id),
  {
    showSuccessNotify: false,
  },
);

const adminAuditLogsSlice = createSlice({
  name: 'adminAuditLogs',
  initialState,
  reducers: {
    clearSelectedAdminAuditLog: (state) => {
      state.detail.error = null;
      state.detail.selectedLog = null;
      state.detail.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminAuditLogs.pending, (state) => {
        setListLoading(state.pageLogs);
      })
      .addCase(fetchAdminAuditLogs.fulfilled, (state, action) => {
        setListSucceeded(state.pageLogs, action.payload);
      })
      .addCase(fetchAdminAuditLogs.rejected, (state, action) => {
        setListFailed(state.pageLogs, action.payload);
      })
      .addCase(fetchDashboardAdminAuditLogs.pending, (state) => {
        setListLoading(state.dashboardLogs);
      })
      .addCase(fetchDashboardAdminAuditLogs.fulfilled, (state, action) => {
        setListSucceeded(state.dashboardLogs, action.payload);
      })
      .addCase(fetchDashboardAdminAuditLogs.rejected, (state, action) => {
        setListFailed(state.dashboardLogs, action.payload);
      })
      .addCase(fetchAdminAuditLogById.pending, (state) => {
        state.detail.error = null;
        state.detail.selectedLog = null;
        state.detail.status = 'loading';
      })
      .addCase(fetchAdminAuditLogById.fulfilled, (state, action) => {
        state.detail.error = null;
        state.detail.selectedLog = action.payload;
        state.detail.status = 'succeeded';
      })
      .addCase(fetchAdminAuditLogById.rejected, (state, action) => {
        state.detail.error = action.payload ?? getUnknownErrorPayload();
        state.detail.status = 'failed';
      });
  },
});

const setListLoading = (state: AdminAuditLogListState) => {
  state.error = null;
  state.status = 'loading';
};

const setListSucceeded = (state: AdminAuditLogListState, payload: PaginatedList<AdminAuditLog>) => {
  state.error = null;
  state.items = payload.items;
  state.pagination = toPaginationMeta(payload);
  state.status = 'succeeded';
};

const setListFailed = (state: AdminAuditLogListState, error?: ApiErrorPayload) => {
  state.error = error ?? getUnknownErrorPayload();
  state.status = 'failed';
};

const getUnknownErrorPayload = (): ApiErrorPayload => ({
  code: ERROR_CODES.UNKNOWN_ERROR,
  message: getErrorMessageByCode(ERROR_CODES.UNKNOWN_ERROR),
});

export const { clearSelectedAdminAuditLog } = adminAuditLogsSlice.actions;
export default adminAuditLogsSlice.reducer;
