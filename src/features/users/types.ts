import type { PaginationQuery } from '@/services/apiTypes';

export type User = {
  id: string;
  username: string;
  email: string;
  familyName: string;
  givenName: string;
  phoneNumber: string | null;
  timeZone: string;
  isActive: boolean;
  isEmailVerified: boolean;
  avatarMediaObjectId: string | null;
  lastLoginAtUtc: string | null;
  lastActiveAtUtc: string | null;
  createdAtUtc: string;
};

export type UserFormValues = {
  username: string;
  email: string;
  password: string | null;
  familyName: string;
  givenName: string;
  phoneNumber: string | null;
  timeZone: string;
  isActive: boolean;
  isEmailVerified: boolean;
};

export type CreateUserRequest = UserFormValues & {
  password: string;
};

export type UpdateUserRequest = UserFormValues;

export type ListUsersQuery = PaginationQuery;
