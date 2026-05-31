import type { Permission } from '@/features/permissions/types';
import type { PaginationQuery } from '@/services/apiTypes';

export type Role = {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  createdAtUtc: string;
  permissions: Permission[];
};

export type RoleFormValues = {
  name: string;
  description: string | null;
  isActive: boolean;
};

export type CreateRoleRequest = Pick<RoleFormValues, 'name' | 'description'> & {
  permissionIds: string[];
};
export type UpdateRoleRequest = RoleFormValues;

export type ListRolesQuery = PaginationQuery;

export type TogglePermissionForRoleRequest = {
  permissionId: string;
};

export type AssignRoleToAdminRequest = {
  adminId: string;
};

export type AssignRoleToAdminResponse = {
  adminId: string;
  username: string;
  roleId: string;
  roleName: string;
  assignedAtUtc: string;
};
