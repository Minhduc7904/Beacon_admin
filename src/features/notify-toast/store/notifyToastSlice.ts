import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/store/store';

export type NotifyType = 'success' | 'error' | 'info' | 'warning';

export type NotifyToastItem = {
  id: string;
  type: NotifyType;
  message: string;
  title?: string;
  code?: string | null;
  durationMs: number;
  createdAt: number;
};

type CreateNotifyPayload = {
  message: string;
  title?: string;
  code?: string | null;
  durationMs?: number;
};

type NotifyToastState = {
  errorNotify: NotifyToastItem[];
  successNotify: NotifyToastItem[];
  infoNotify: NotifyToastItem[];
  warningNotify: NotifyToastItem[];
};

const DEFAULT_DURATION_MS = 4500;

const initialState: NotifyToastState = {
  errorNotify: [],
  successNotify: [],
  infoNotify: [],
  warningNotify: [],
};

const notifyToastSlice = createSlice({
  name: 'notifyToast',
  initialState,
  reducers: {
    showErrorNotify: {
      reducer: (state, action: PayloadAction<NotifyToastItem>) => {
        state.errorNotify.push(action.payload);
      },
      prepare: (payload: CreateNotifyPayload) => ({
        payload: createNotifyToast('error', payload),
      }),
    },
    showSuccessNotify: {
      reducer: (state, action: PayloadAction<NotifyToastItem>) => {
        state.successNotify.push(action.payload);
      },
      prepare: (payload: CreateNotifyPayload) => ({
        payload: createNotifyToast('success', payload),
      }),
    },
    showInfoNotify: {
      reducer: (state, action: PayloadAction<NotifyToastItem>) => {
        state.infoNotify.push(action.payload);
      },
      prepare: (payload: CreateNotifyPayload) => ({
        payload: createNotifyToast('info', payload),
      }),
    },
    showWarningNotify: {
      reducer: (state, action: PayloadAction<NotifyToastItem>) => {
        state.warningNotify.push(action.payload);
      },
      prepare: (payload: CreateNotifyPayload) => ({
        payload: createNotifyToast('warning', payload),
      }),
    },
    dismissNotify: (state, action: PayloadAction<string>) => {
      state.errorNotify = state.errorNotify.filter((notify) => notify.id !== action.payload);
      state.successNotify = state.successNotify.filter((notify) => notify.id !== action.payload);
      state.infoNotify = state.infoNotify.filter((notify) => notify.id !== action.payload);
      state.warningNotify = state.warningNotify.filter((notify) => notify.id !== action.payload);
    },
    clearNotify: (state) => {
      state.errorNotify = [];
      state.successNotify = [];
      state.infoNotify = [];
      state.warningNotify = [];
    },
  },
});

const createNotifyToast = (type: NotifyType, payload: CreateNotifyPayload): NotifyToastItem => ({
  id: `${type}-${Date.now()}-${crypto.randomUUID()}`,
  type,
  message: payload.message,
  title: payload.title,
  code: payload.code,
  durationMs: payload.durationMs ?? DEFAULT_DURATION_MS,
  createdAt: Date.now(),
});

export const selectNotifyToasts = (state: RootState) =>
  [
    ...state.notifyToast.errorNotify,
    ...state.notifyToast.successNotify,
    ...state.notifyToast.infoNotify,
    ...state.notifyToast.warningNotify,
  ].sort((first, second) => first.createdAt - second.createdAt);

export const { clearNotify, dismissNotify, showErrorNotify, showInfoNotify, showSuccessNotify, showWarningNotify } =
  notifyToastSlice.actions;
export default notifyToastSlice.reducer;
