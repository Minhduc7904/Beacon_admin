import { createSlice } from '@reduxjs/toolkit';
import { ERROR_CODES, getErrorMessageByCode } from '@/config/errorCodes';
import { createNotifyThunk } from '@/features/notify-toast/helpers/createNotifyThunk';
import { statisticsService } from '@/features/statistics/services/statisticsService';
import type {
  AdminActivityStatistics,
  AdminActivityStatisticsQuery,
  AdminStatistics,
  PostStatistics,
  RecentPostStatistics,
  ReportStatistics,
  UserStatistics,
} from '@/features/statistics/types';
import type { ApiErrorPayload } from '@/services/apiTypes';

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type StatisticResource<T> = {
  data: T | null;
  error: ApiErrorPayload | null;
  status: RequestStatus;
};

type StatisticsState = {
  adminActivity: StatisticResource<AdminActivityStatistics>;
  admins: StatisticResource<AdminStatistics>;
  posts: StatisticResource<PostStatistics>;
  recentPosts: StatisticResource<RecentPostStatistics>;
  reports: StatisticResource<ReportStatistics>;
  users: StatisticResource<UserStatistics>;
};

const createResource = <T,>(): StatisticResource<T> => ({
  data: null,
  error: null,
  status: 'idle',
});

const initialState: StatisticsState = {
  adminActivity: createResource<AdminActivityStatistics>(),
  admins: createResource<AdminStatistics>(),
  posts: createResource<PostStatistics>(),
  recentPosts: createResource<RecentPostStatistics>(),
  reports: createResource<ReportStatistics>(),
  users: createResource<UserStatistics>(),
};

export const fetchUserStatistics = createNotifyThunk<UserStatistics, void>(
  'statistics/fetchUserStatistics',
  () => statisticsService.getUsers(),
  {
    showSuccessNotify: false,
  },
);

export const fetchAdminStatistics = createNotifyThunk<AdminStatistics, void>(
  'statistics/fetchAdminStatistics',
  () => statisticsService.getAdmins(),
  {
    showSuccessNotify: false,
  },
);

export const fetchAdminActivityStatistics = createNotifyThunk<
  AdminActivityStatistics,
  AdminActivityStatisticsQuery | undefined
>(
  'statistics/fetchAdminActivityStatistics',
  (query) => statisticsService.getAdminActivity(query),
  {
    showSuccessNotify: false,
  },
);

export const fetchPostStatistics = createNotifyThunk<PostStatistics, void>(
  'statistics/fetchPostStatistics',
  () => statisticsService.getPosts(),
  {
    showSuccessNotify: false,
  },
);

export const fetchRecentPostStatistics = createNotifyThunk<RecentPostStatistics, void>(
  'statistics/fetchRecentPostStatistics',
  () => statisticsService.getRecentPosts(),
  {
    showSuccessNotify: false,
  },
);

export const fetchReportStatistics = createNotifyThunk<ReportStatistics, void>(
  'statistics/fetchReportStatistics',
  () => statisticsService.getReports(),
  {
    showSuccessNotify: false,
  },
);

const statisticsSlice = createSlice({
  name: 'statistics',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserStatistics.pending, (state) => {
        setResourceLoading(state.users);
      })
      .addCase(fetchUserStatistics.fulfilled, (state, action) => {
        setResourceSucceeded(state.users, action.payload);
      })
      .addCase(fetchUserStatistics.rejected, (state, action) => {
        setResourceFailed(state.users, action.payload);
      })
      .addCase(fetchAdminStatistics.pending, (state) => {
        setResourceLoading(state.admins);
      })
      .addCase(fetchAdminStatistics.fulfilled, (state, action) => {
        setResourceSucceeded(state.admins, action.payload);
      })
      .addCase(fetchAdminStatistics.rejected, (state, action) => {
        setResourceFailed(state.admins, action.payload);
      })
      .addCase(fetchAdminActivityStatistics.pending, (state) => {
        setResourceLoading(state.adminActivity);
      })
      .addCase(fetchAdminActivityStatistics.fulfilled, (state, action) => {
        setResourceSucceeded(state.adminActivity, action.payload);
      })
      .addCase(fetchAdminActivityStatistics.rejected, (state, action) => {
        setResourceFailed(state.adminActivity, action.payload);
      })
      .addCase(fetchPostStatistics.pending, (state) => {
        setResourceLoading(state.posts);
      })
      .addCase(fetchPostStatistics.fulfilled, (state, action) => {
        setResourceSucceeded(state.posts, action.payload);
      })
      .addCase(fetchPostStatistics.rejected, (state, action) => {
        setResourceFailed(state.posts, action.payload);
      })
      .addCase(fetchRecentPostStatistics.pending, (state) => {
        setResourceLoading(state.recentPosts);
      })
      .addCase(fetchRecentPostStatistics.fulfilled, (state, action) => {
        setResourceSucceeded(state.recentPosts, action.payload);
      })
      .addCase(fetchRecentPostStatistics.rejected, (state, action) => {
        setResourceFailed(state.recentPosts, action.payload);
      })
      .addCase(fetchReportStatistics.pending, (state) => {
        setResourceLoading(state.reports);
      })
      .addCase(fetchReportStatistics.fulfilled, (state, action) => {
        setResourceSucceeded(state.reports, action.payload);
      })
      .addCase(fetchReportStatistics.rejected, (state, action) => {
        setResourceFailed(state.reports, action.payload);
      });
  },
});

const setResourceLoading = <T,>(resource: StatisticResource<T>) => {
  resource.error = null;
  resource.status = 'loading';
};

const setResourceSucceeded = <T,>(resource: StatisticResource<T>, data: T) => {
  resource.data = data;
  resource.error = null;
  resource.status = 'succeeded';
};

const setResourceFailed = <T,>(resource: StatisticResource<T>, error?: ApiErrorPayload) => {
  resource.error = error ?? getUnknownErrorPayload();
  resource.status = 'failed';
};

const getUnknownErrorPayload = (): ApiErrorPayload => ({
  code: ERROR_CODES.UNKNOWN_ERROR,
  message: getErrorMessageByCode(ERROR_CODES.UNKNOWN_ERROR),
});

export default statisticsSlice.reducer;
