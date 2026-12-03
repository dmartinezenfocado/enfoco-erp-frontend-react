import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Invoice } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { Modal } from '../../../shared/components/Modal';
import { buildPaymentSchema, type PaymentFormValues } from '../schemas/invoicingSchema';

interface PaymentModalProps {
  invoice: Invoice | null;
  onClose: () => void;
  onSubmit: (invoice: Invoice, amount: number) => Promise<void>;
}

export function PaymentModal({ invoice, onClose, onSubmit }: PaymentModalProps) {
  const { t, formatCurrency } = useI18n();
  const schema = useMemo(() => buildPaymentSchema(t), [t]);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<PaymentFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { amount: 0 },
  });

  useEffect(() => {
    if (invoice) reset({ amount: invoice.amountDue });
  }, [invoice, reset]);

  if (!invoice) return null;

  return (
    <Modal
      open
      size="sm"
      title={`${t('invoicing.registerPayment')} — ${invoice.reference}`}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>{t('common.cancel')}</button>
          <button type="submit" form="payment-form" className="btn btn-primary" disabled={isSubmitting}>
            {t('common.confirm')}
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
        <span>{invoice.client}</span>
        <span className="mono" style={{ fontWeight: 700, color: 'var(--warning-text)' }}>
          {t('invoicing.amountDue')}: {formatCurrency(invoice.amountDue)}
        </span>
      </div>

      <form
        id="payment-form"
        onSubmit={handleSubmit((values) => onSubmit(invoice, values.amount))}
        noValidate
      >
        <div className="form-field">
          <label className="form-label" htmlFor="pay-amount">{t('invoicing.paymentAmount')}</label>
          <input id="pay-amount" type="number" step="0.01" className="input mono" {...register('amount')} />
          {errors.amount && <span className="field-error">{errors.amount.message}</span>}
        </div>
      </form>
    </Modal>
  );
}

