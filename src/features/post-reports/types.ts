import type { ManagedPost } from '@/features/posts/types';
import type { PaginationQuery } from '@/services/apiTypes';

export type PostReportStatus = 'pending' | 'reviewed' | 'resolved' | 'rejected' | string;

export type PostReport = {
  id: string;
  postId: string;
  post: ManagedPost;
  reporterUserId: string;
  reason: string;
  description: string | null;
  status: PostReportStatus;
  reviewedByAdminId: string | null;
  reviewedAtUtc: string | null;
  resolutionNote: string | null;
  createdAtUtc: string;
  updatedAtUtc: string | null;
};

export type ListPostReportsQuery = PaginationQuery & {
  status?: string;
};

export type CreatePostReportRequest = {
  postId: string;
  reporterUserId: string;
  reason: string;
  description: string | null;
  status: PostReportStatus;
};

export type UpdatePostReportRequest = {
  reason?: string | null;
  description?: string | null;
  status?: PostReportStatus;
  resolutionNote?: string | null;
};
