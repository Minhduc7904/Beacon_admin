import type { Permission } from '@/features/permissions/types';

export type UpsertPermissionsResponse = {
  total: number;
  created: number;
  updated: number;
  unchanged: number;
  permissions: Permission[];
};
