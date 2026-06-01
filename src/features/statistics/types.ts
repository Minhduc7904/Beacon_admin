export type UserStatistics = {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  onlineUsers: number;
};

export type AdminStatistics = {
  totalAdmins: number;
  activeAdmins: number;
  inactiveAdmins: number;
};

export type PostStatistics = {
  totalPosts: number;
  deletedPosts: number;
  notDeletedPosts: number;
  activePosts: number;
  hiddenPosts: number;
};

export type ReportStatistics = {
  totalReports: number;
  pendingReports: number;
  reviewedReports: number;
  resolvedReports: number;
  rejectedReports: number;
};

export type RecentPostStatisticsItem = {
  date: string;
  totalPosts: number;
};

export type RecentPostStatistics = {
  items: RecentPostStatisticsItem[];
};

export type AdminActivityStatisticsQuery = {
  fromUtc?: string;
  toUtc?: string;
};

export type AdminActivityStatisticsItem = {
  adminId: string;
  adminUsername: string;
  actionCount: number;
  lastActivityAtUtc: string | null;
};

export type AdminActivityStatistics = {
  fromUtc: string;
  toUtc: string;
  activeAdminCount: number;
  totalActionCount: number;
  items: AdminActivityStatisticsItem[];
};
