import type { PaginationQuery } from '@/services/apiTypes';

export type Permission = {
  id: string;
  name: string;
  description: string | null;
  group: string | null;
};

export type PermissionFormValues = {
  name: string;
  description: string | null;
  group: string | null;
};

export type CreatePermissionRequest = PermissionFormValues;
export type UpdatePermissionRequest = PermissionFormValues;

export type ListPermissionsQuery = PaginationQuery & {
  group?: string;
};
