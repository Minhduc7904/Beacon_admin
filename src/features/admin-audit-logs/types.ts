import type { PaginationQuery } from '@/services/apiTypes';

export type AdminAuditLog = {
  id: string;
  adminId: string | null;
  adminUsername: string | null;
  httpMethod: string;
  path: string;
  queryString: string | null;
  controller: string;
  action: string;
  entityName: string | null;
  entityId: string | null;
  requestJson: string | null;
  oldDataJson: string | null;
  newDataJson: string | null;
  responseJson: string | null;
  statusCode: number | null;
  isSuccess: boolean;
  canRollback: boolean;
  ipAddress: string | null;
  userAgent: string | null;
  createdAtUtc: string;
};

export type ListAdminAuditLogsQuery = Omit<PaginationQuery, 'search'> & {
  adminId?: string;
  entityName?: string;
  entityId?: string;
  fromUtc?: string;
  toUtc?: string;
};
