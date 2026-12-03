import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Product, PurchasingOrder } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { LineItemsEditor } from '../../../shared/components/LineItemsEditor';
import { Modal } from '../../../shared/components/Modal';
import {
  buildPurchasingOrderSchema,
  type PurchasingOrderFormValues,
} from '../schemas/purchasingSchema';

interface PurchasingFormModalProps {
  open: boolean;
  editing: PurchasingOrder | null;
  products: Product[];
  onClose: () => void;
  onSubmit: (values: PurchasingOrderFormValues) => Promise<void>;
}

const todayIso = () => new Date().toISOString().slice(0, 10);

export function PurchasingFormModal({
  open,
  editing,
  products,
  onClose,
  onSubmit,
}: PurchasingFormModalProps) {
  const { t } = useI18n();
  const schema = useMemo(() => buildPurchasingOrderSchema(t), [t]);
  const { register, control, watch, setValue, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<PurchasingOrderFormValues>({
      resolver: zodResolver(schema),
      defaultValues: {
        supplier: '',
        date: todayIso(),
        purchaser: '',
        items: [{ productId: '', name: '', qty: 1, price: 0 }],
      },
    });

  useEffect(() => {
    if (!open) return;
    reset(
      editing
        ? {
            supplier: editing.supplier,
            date: editing.date,
            purchaser: editing.purchaser,
            items: editing.items.map((i) => ({
              productId: i.productId,
              name: i.name,
              qty: i.qty,
              price: i.price,
            })),
          }
        : {
            supplier: '',
            date: todayIso(),
            purchaser: '',
            items: [{ productId: '', name: '', qty: 1, price: 0 }],
          },
    );
  }, [open, editing, reset]);

  return (
    <Modal
      open={open}
      size="lg"
      title={editing ? t('purchasing.editOrder') : t('purchasing.newOrder')}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>{t('common.cancel')}</button>
          <button type="submit" form="purchasing-form" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? t('common.saving') : t('common.save')}
          </button>
        </>
      }
    >
      <form id="purchasing-form" onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 16 }} noValidate>
        <div className="form-grid">
          <div className="form-field form-field-full">
            <label className="form-label" htmlFor="po-supplier">{t('purchasing.supplier')}</label>
            <input id="po-supplier" className="input" {...register('supplier')} />
            {errors.supplier && <span className="field-error">{errors.supplier.message}</span>}
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="po-date">{t('common.date')}</label>
            <input id="po-date" type="date" className="input mono" {...register('date')} />
            {errors.date && <span className="field-error">{errors.date.message}</span>}
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="po-buyer">{t('purchasing.purchaser')}</label>
            <input id="po-buyer" className="input" {...register('purchaser')} />
          </div>
        </div>

        <LineItemsEditor
          control={control}
          register={register}
          watch={watch}
          setValue={setValue}
          errors={errors}
          products={products}
          priceMode="cost"
        />
      </form>
    </Modal>
  );
}

