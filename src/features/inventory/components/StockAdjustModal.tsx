import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Product } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { Modal } from '../../../shared/components/Modal';
import { buildStockAdjustSchema, type StockAdjustFormValues } from '../schemas/inventorySchema';

interface StockAdjustModalProps {
  product: Product | null;
  onClose: () => void;
  onSubmit: (product: Product, delta: number) => Promise<void>;
}

export function StockAdjustModal({ product, onClose, onSubmit }: StockAdjustModalProps) {
  const { t } = useI18n();
  const schema = useMemo(() => buildStockAdjustSchema(t), [t]);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<StockAdjustFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { delta: 1 },
  });

  useEffect(() => {
    if (product) reset({ delta: 1 });
  }, [product, reset]);

  if (!product) return null;

  return (
    <Modal
      open
      size="sm"
      title={`${t('inventory.adjustStock')} — ${product.sku}`}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>{t('common.cancel')}</button>
          <button type="submit" form="stock-adjust-form" className="btn btn-primary" disabled={isSubmitting}>
            {t('common.confirm')}
          </button>
        </>
      }
    >
      <p style={{ color: 'var(--ink-secondary)', fontSize: 13.5 }}>
        <strong>{product.name}</strong> · {t('inventory.stock')}: <span className="mono">{product.stock}</span>
      </p>

      <form
        id="stock-adjust-form"
        onSubmit={handleSubmit((values) => onSubmit(product, values.delta))}
        noValidate
      >
        <div className="form-field">
          <label className="form-label" htmlFor="stock-delta">{t('inventory.delta')}</label>
          <input id="stock-delta" type="number" className="input mono" {...register('delta')} />
          {errors.delta && <span className="field-error">{errors.delta.message}</span>}
        </div>
      </form>
    </Modal>
  );
}

