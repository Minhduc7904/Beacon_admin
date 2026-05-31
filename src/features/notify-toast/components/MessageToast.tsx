import type { ReactNode } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react';
import { dismissNotify, selectNotifyToasts } from '@/features/notify-toast/store/notifyToastSlice';
import type { NotifyToastItem, NotifyType } from '@/features/notify-toast/store/notifyToastSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

type MessageToastProps = {
  children: ReactNode;
};

const toastStyles: Record<NotifyType, string> = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-950',
  error: 'border-red-200 bg-red-50 text-red-950',
  info: 'border-sky-200 bg-sky-50 text-sky-950',
  warning: 'border-amber-200 bg-amber-50 text-amber-950',
};

const iconStyles: Record<NotifyType, string> = {
  success: 'text-emerald-600',
  error: 'text-red-600',
  info: 'text-sky-600',
  warning: 'text-amber-600',
};

const progressStyles: Record<NotifyType, string> = {
  success: 'bg-emerald-600',
  error: 'bg-red-600',
  info: 'bg-sky-600',
  warning: 'bg-amber-600',
};

const defaultTitles: Record<NotifyType, string> = {
  success: 'Thành công',
  error: 'Lỗi',
  info: 'Thông tin',
  warning: 'Cảnh báo',
};

const toastIcons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
  warning: TriangleAlert,
};

export function MessageToast({ children }: MessageToastProps) {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector(selectNotifyToasts);

  return (
    <>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
        {notifications.map((notify) => (
          <ToastItem key={notify.id} notify={notify} onDismiss={() => dispatch(dismissNotify(notify.id))} />
        ))}
      </div>
    </>
  );
}

type ToastItemProps = {
  notify: NotifyToastItem;
  onDismiss: () => void;
};

function ToastItem({ notify, onDismiss }: ToastItemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = toastIcons[notify.type];
  const dismissTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const hasDismissedRef = useRef(false);
  const onDismissRef = useRef(onDismiss);

  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  const startDismiss = useCallback(() => {
    if (hasDismissedRef.current) {
      return;
    }

    hasDismissedRef.current = true;
    setIsVisible(false);
    window.setTimeout(() => onDismissRef.current(), 240);
  }, []);

  useEffect(() => {
    const enterFrame = window.requestAnimationFrame(() => setIsVisible(true));
    const exitDelay = Math.max(notify.durationMs - 240, 0);

    exitTimerRef.current = window.setTimeout(() => setIsVisible(false), exitDelay);
    dismissTimerRef.current = window.setTimeout(() => onDismissRef.current(), notify.durationMs);

    return () => {
      window.cancelAnimationFrame(enterFrame);

      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
      }

      if (dismissTimerRef.current) {
        window.clearTimeout(dismissTimerRef.current);
      }
    };
  }, [notify.durationMs]);

  return (
    <article
      className={[
        'pointer-events-auto overflow-hidden rounded-lg border p-4 shadow-[0_22px_60px_rgba(28,25,23,0.10)]',
        'transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform',
        isVisible ? 'translate-x-0 scale-100 opacity-100' : 'translate-x-4 scale-[0.98] opacity-0',
        toastStyles[notify.type],
      ].join(' ')}
    >
      <div className="flex items-start gap-3">
        <Icon className={`mt-0.5 shrink-0 ${iconStyles[notify.type]}`} size={20} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{notify.title ?? defaultTitles[notify.type]}</p>
          <p className="mt-1 text-sm leading-5 opacity-85">{notify.message}</p>
          {notify.code ? <p className="mt-2 text-xs font-medium opacity-60">{notify.code}</p> : null}
        </div>
        <button
          aria-label="Đóng thông báo"
          className="shrink-0 cursor-pointer rounded-md p-1 opacity-60 transition hover:bg-black/5 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/10"
          onClick={startDismiss}
          type="button"
        >
          <X size={16} />
        </button>
      </div>
      <div className="mt-3 h-0.5 overflow-hidden rounded-full bg-black/5">
        <div
          className={`h-full origin-left animate-[toast-progress_linear_forwards] rounded-full ${progressStyles[notify.type]}`}
          style={{ animationDuration: `${notify.durationMs}ms` }}
        />
      </div>
    </article>
  );
}
