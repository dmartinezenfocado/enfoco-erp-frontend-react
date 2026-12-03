import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Client, Product } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { LineItemsEditor } from '../../../shared/components/LineItemsEditor';
import { Modal } from '../../../shared/components/Modal';
import { getClientDisplayName } from '../../clients/schemas/clientSchema';
import { buildInvoiceSchema, type InvoiceFormValues } from '../schemas/invoicingSchema';

interface InvoiceFormModalProps {
  open: boolean;
  clients: Client[];
  products: Product[];
  onClose: () => void;
  onQuickCreateClient: () => void;
  onSubmit: (values: InvoiceFormValues) => Promise<void>;
}

const isoOffsetDays = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

export function InvoiceFormModal({
  open,
  clients,
  products,
  onClose,
  onQuickCreateClient,
  onSubmit,
}: InvoiceFormModalProps) {
  const { t } = useI18n();
  const schema = useMemo(() => buildInvoiceSchema(t), [t]);
  const { register, control, watch, setValue, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<InvoiceFormValues>({
      resolver: zodResolver(schema),
      defaultValues: {
        client: '',
        date: isoOffsetDays(0),
        dueDate: isoOffsetDays(30),
        items: [{ productId: '', name: '', qty: 1, price: 0 }],
      },
    });

  useEffect(() => {
    if (!open) return;
    reset({
      client: '',
      date: isoOffsetDays(0),
      dueDate: isoOffsetDays(30),
      items: [{ productId: '', name: '', qty: 1, price: 0 }],
    });
  }, [open, reset]);

  return (
    <Modal
      open={open}
      size="lg"
      title={t('invoicing.newInvoice')}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>{t('common.cancel')}</button>
          <button type="submit" form="invoice-form" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? t('common.saving') : t('common.create')}
          </button>
        </>
      }
    >
      <form id="invoice-form" onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }} noValidate>
        <div className="form-grid">
          <div className="form-field form-field-full">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label" htmlFor="inv-client">{t('common.client')}</label>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onQuickCreateClient}>
                {t('common.quickCreateClient')}
              </button>
            </div>
            <input id="inv-client" list="inv-clients-list" className="input" {...register('client')} />
            <datalist id="inv-clients-list">
              {clients.map((c) => <option key={c.id} value={getClientDisplayName(c)} />)}
            </datalist>
            {errors.client && <span className="field-error">{errors.client.message}</span>}
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="inv-date">{t('common.date')}</label>
            <input id="inv-date" type="date" className="input mono" {...register('date')} />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="inv-due">{t('invoicing.dueDate')}</label>
            <input id="inv-due" type="date" className="input mono" {...register('dueDate')} />
          </div>
        </div>

        <LineItemsEditor
          control={control}
          register={register}
          watch={watch}
          setValue={setValue}
          errors={errors}
          products={products}
          priceMode="price"
        />
      </form>
    </Modal>
  );
}

