import { X } from 'lucide-react';
import { Button } from '@/shared/components/Button';

type ConfirmInlineActionsProps = {
  cancelLabel?: string;
  confirmLabel?: string;
  isLoading?: boolean;
  loadingLabel?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmInlineActions({
  cancelLabel = 'Hủy',
  confirmLabel = 'Xác nhận',
  isLoading = false,
  loadingLabel = 'Đang xử lý',
  onCancel,
  onConfirm,
}: ConfirmInlineActionsProps) {
  return (
    <>
      <Button className="h-9 px-3" isLoading={isLoading} loadingLabel={loadingLabel} onClick={onConfirm} variant="danger">
        {confirmLabel}
      </Button>
      <Button className="h-9 px-3" leftIcon={<X size={15} />} onClick={onCancel} variant="secondary">
        {cancelLabel}
      </Button>
    </>
  );
}
