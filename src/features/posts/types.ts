import type { PaginationQuery } from '@/services/apiTypes';

export type ManagedPostMedia = {
  id: string;
  url: string;
  type: 'image' | 'video' | string;
  thumbnailUrl: string | null;
  durationSeconds: number | null;
  width: number | null;
  height: number | null;
};

export type ManagedPost = {
  id: string;
  ownerUserId: string;
  mediaId: string;
  media: ManagedPostMedia;
  caption: string | null;
  visibility: 'friends' | 'private' | string;
  status: 'active' | 'hidden' | string;
  dailySafetyRecordId: string | null;
  latitude: number | null;
  longitude: number | null;
  deletedAtUtc: string | null;
  deletedReason: string | null;
  createdAtUtc: string;
  updatedAtUtc: string | null;
};

export type ListManagedPostsQuery = PaginationQuery & {
  isDeleted?: boolean;
};

export type UpdateManagedPostRequest = {
  caption?: string | null;
  visibility?: string;
  status?: string;
  latitude?: number | null;
  longitude?: number | null;
};

export type SoftDeleteManagedPostRequest = {
  reason: string | null;
};
