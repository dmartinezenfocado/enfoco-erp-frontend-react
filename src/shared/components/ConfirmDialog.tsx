import { Modal } from './Modal';
import type { ConfirmOptions } from '../../core/confirm/confirmContext';
import { useI18n } from '../../core/i18n/useI18n';

interface ConfirmDialogProps {
  options: ConfirmOptions;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ options, onConfirm, onCancel }: ConfirmDialogProps) {
  const { t } = useI18n();
  const isDanger = options.tone !== 'primary';

  return (
    <Modal
      open
      size="sm"
      title={options.title}
      onClose={onCancel}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            {options.cancelLabel ?? t('common.cancel')}
          </button>
          <button
            type="button"
            className={`btn ${isDanger ? 'btn-danger-solid' : 'btn-primary'}`}
            onClick={onConfirm}
          >
            {options.confirmLabel ?? t('common.confirm')}
          </button>
        </>
      }
    >
      <p style={{ color: 'var(--ink-secondary)', fontSize: 14 }}>{options.message}</p>
    </Modal>
  );
}

