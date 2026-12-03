import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Client, Product, SalesOrder } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { LineItemsEditor } from '../../../shared/components/LineItemsEditor';
import { Modal } from '../../../shared/components/Modal';
import { getClientDisplayName } from '../../clients/schemas/clientSchema';
import { buildSalesOrderSchema, type SalesOrderFormValues } from '../schemas/salesSchema';

interface SalesFormModalProps {
  open: boolean;
  editing: SalesOrder | null;
  clients: Client[];
  products: Product[];
  onClose: () => void;
  onQuickCreateClient: () => void;
  onSubmit: (values: SalesOrderFormValues) => Promise<void>;
}

const todayIso = () => new Date().toISOString().slice(0, 10);

export function SalesFormModal({
  open,
  editing,
  clients,
  products,
  onClose,
  onQuickCreateClient,
  onSubmit,
}: SalesFormModalProps) {
  const { t } = useI18n();
  const schema = useMemo(() => buildSalesOrderSchema(t), [t]);
  const { register, control, watch, setValue, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<SalesOrderFormValues>({
      resolver: zodResolver(schema),
      defaultValues: {
        client: '',
        date: todayIso(),
        salesperson: '',
        items: [{ productId: '', name: '', qty: 1, price: 0 }],
      },
    });

  useEffect(() => {
    if (!open) return;
    reset(
      editing
        ? {
            client: editing.client,
            date: editing.date,
            salesperson: editing.salesperson,
            items: editing.items.map((i) => ({
              productId: i.productId,
              name: i.name,
              qty: i.qty,
              price: i.price,
            })),
          }
        : {
            client: '',
            date: todayIso(),
            salesperson: '',
            items: [{ productId: '', name: '', qty: 1, price: 0 }],
          },
    );
  }, [open, editing, reset]);

  return (
    <Modal
      open={open}
      size="lg"
      title={editing ? t('sales.editOrder') : t('sales.newOrder')}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>{t('common.cancel')}</button>
          <button type="submit" form="sales-order-form" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? t('common.saving') : t('common.save')}
          </button>
        </>
      }
    >
      <form id="sales-order-form" onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }} noValidate>
        <div className="form-grid">
          <div className="form-field form-field-full">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label" htmlFor="sales-client">{t('common.client')}</label>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onQuickCreateClient}>
                {t('common.quickCreateClient')}
              </button>
            </div>
            <input id="sales-client" list="sales-clients-list" className="input" {...register('client')} />
            <datalist id="sales-clients-list">
              {clients.map((c) => <option key={c.id} value={getClientDisplayName(c)} />)}
            </datalist>
            {errors.client && <span className="field-error">{errors.client.message}</span>}
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="sales-date">{t('common.date')}</label>
            <input id="sales-date" type="date" className="input mono" {...register('date')} />
            {errors.date && <span className="field-error">{errors.date.message}</span>}
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="sales-person">{t('sales.salesperson')}</label>
            <input id="sales-person" className="input" {...register('salesperson')} />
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

