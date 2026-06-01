export const VIETNAM_TIME_ZONE = 'Asia/Ho_Chi_Minh';

export const formatDateTime = (value: string | null | undefined) => {
  if (!value) {
    return 'Chưa có';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Không hợp lệ';
  }

  return new Intl.DateTimeFormat('vi-VN', {
    dateStyle: 'medium',
    timeZone: VIETNAM_TIME_ZONE,
    timeStyle: 'short',
  }).format(date);
};

export const formatDateInVietnam = (value: string | null | undefined) => {
  if (!value) {
    return 'Chưa có';
  }

  const normalizedValue = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value;
  const date = new Date(normalizedValue);

  if (Number.isNaN(date.getTime())) {
    return 'Không hợp lệ';
  }

  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    timeZone: VIETNAM_TIME_ZONE,
  }).format(date);
};

export const formatDateTimeRangeInVietnam = (fromUtc: string | null | undefined, toUtc: string | null | undefined) =>
  `${formatDateTime(fromUtc)} - ${formatDateTime(toUtc)}`;
