export const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  ADMIN_INACTIVE: 'ADMIN_INACTIVE',
  UNAUTHORIZED: 'UNAUTHORIZED',
  ADMIN_TOKEN_INVALID: 'ADMIN_TOKEN_INVALID',
  FORBIDDEN: 'FORBIDDEN',
  ADMIN_NOT_FOUND: 'ADMIN_NOT_FOUND',
  ROLE_NOT_FOUND: 'ROLE_NOT_FOUND',
  ROLE_ALREADY_EXISTS: 'ROLE_ALREADY_EXISTS',
  ROLE_IN_USE: 'ROLE_IN_USE',
  ROLE_INACTIVE: 'ROLE_INACTIVE',
  ROLE_PERMISSION_ALREADY_EXISTS: 'ROLE_PERMISSION_ALREADY_EXISTS',
  ADMIN_ROLE_ALREADY_EXISTS: 'ADMIN_ROLE_ALREADY_EXISTS',
  PERMISSION_NOT_FOUND: 'PERMISSION_NOT_FOUND',
  PERMISSION_ALREADY_EXISTS: 'PERMISSION_ALREADY_EXISTS',
  PERMISSION_IN_USE: 'PERMISSION_IN_USE',
  NETWORK_ERROR: 'NETWORK_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

export const ERROR_CODE_MESSAGES: Record<ErrorCode, string> = {
  [ERROR_CODES.VALIDATION_ERROR]: 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại thông tin.',
  [ERROR_CODES.INVALID_CREDENTIALS]: 'Tên đăng nhập hoặc mật khẩu không đúng.',
  [ERROR_CODES.ADMIN_INACTIVE]: 'Tài khoản admin đã bị vô hiệu hóa.',
  [ERROR_CODES.UNAUTHORIZED]: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.',
  [ERROR_CODES.ADMIN_TOKEN_INVALID]: 'Refresh token không hợp lệ, đã hết hạn hoặc đã bị thu hồi.',
  [ERROR_CODES.FORBIDDEN]: 'Bạn không có quyền truy cập chức năng này.',
  [ERROR_CODES.ADMIN_NOT_FOUND]: 'Không tìm thấy tài khoản admin trong hệ thống.',
  [ERROR_CODES.ROLE_NOT_FOUND]: 'Không tìm thấy role trong hệ thống.',
  [ERROR_CODES.ROLE_ALREADY_EXISTS]: 'Tên role đã tồn tại.',
  [ERROR_CODES.ROLE_IN_USE]: 'Role đang được gắn với admin nên không thể xóa.',
  [ERROR_CODES.ROLE_INACTIVE]: 'Role đã bị vô hiệu hóa.',
  [ERROR_CODES.ROLE_PERMISSION_ALREADY_EXISTS]: 'Role đã có quyền này.',
  [ERROR_CODES.ADMIN_ROLE_ALREADY_EXISTS]: 'Admin đã có role này.',
  [ERROR_CODES.PERMISSION_NOT_FOUND]: 'Không tìm thấy quyền trong hệ thống.',
  [ERROR_CODES.PERMISSION_ALREADY_EXISTS]: 'Tên quyền đã tồn tại.',
  [ERROR_CODES.PERMISSION_IN_USE]: 'Quyền đang được gắn với role nên không thể xóa.',
  [ERROR_CODES.NETWORK_ERROR]: 'Không thể kết nối đến máy chủ. Vui lòng thử lại sau.',
  [ERROR_CODES.UNKNOWN_ERROR]: 'Đã xảy ra lỗi không xác định. Vui lòng thử lại sau.',
};

export const getErrorMessageByCode = (code?: string | null, fallback?: string) => {
  if (code && code in ERROR_CODE_MESSAGES) {
    return ERROR_CODE_MESSAGES[code as ErrorCode];
  }

  return fallback || ERROR_CODE_MESSAGES.UNKNOWN_ERROR;
};
