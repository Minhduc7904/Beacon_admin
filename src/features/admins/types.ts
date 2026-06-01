import type { PaginationQuery } from '@/services/apiTypes';

export type AdminRole = {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
};

export type AdminAccount = {
  id: string;
  username: string;
  fullName: string;
  isActive: boolean;
  lastLoginAtUtc: string | null;
  createdAtUtc: string;
  roles: AdminRole[];
};

export type AdminFormValues = {
  username: string;
  fullName: string;
  password: string | null;
  isActive: boolean;
  roleIds: string[];
};

export type CreateAdminRequest = AdminFormValues & {
  password: string;
};

export type UpdateAdminRequest = AdminFormValues;

export type ListAdminsQuery = PaginationQuery;
