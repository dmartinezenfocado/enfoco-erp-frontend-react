import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Product } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { Modal } from '../../../shared/components/Modal';
import { buildProductSchema, PRODUCT_CATEGORIES, type ProductFormValues } from '../schemas/inventorySchema';

interface ProductFormModalProps {
  open: boolean;
  editing: Product | null;
  onClose: () => void;
  onSubmit: (values: ProductFormValues) => Promise<void>;
}

const EMPTY: ProductFormValues = {
  name: '',
  sku: '',
  category: 'Hardware',
  price: 0,
  cost: 0,
  stock: 0,
  minStock: 5,
  description: '',
};

export function ProductFormModal({ open, editing, onClose, onSubmit }: ProductFormModalProps) {
  const { t } = useI18n();
  const schema = useMemo(() => buildProductSchema(t), [t]);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProductFormValues>({
    resolver: zodResolver(schema),
    defaultValues: EMPTY,
  });

  useEffect(() => {
    if (!open) return;
    reset(
      editing
        ? {
            name: editing.name,
            sku: editing.sku,
            category: editing.category,
            price: editing.price,
            cost: editing.cost,
            stock: editing.stock,
            minStock: editing.minStock,
            description: editing.description,
          }
        : EMPTY,
    );
  }, [open, editing, reset]);

  return (
    <Modal
      open={open}
      title={editing ? t('inventory.editProduct') : t('inventory.newProduct')}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>{t('common.cancel')}</button>
          <button type="submit" form="product-form" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? t('common.saving') : t('common.save')}
          </button>
        </>
      }
    >
      <form id="product-form" onSubmit={handleSubmit(onSubmit)} className="form-grid" noValidate>
        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="prod-name">{t('inventory.name')}</label>
          <input id="prod-name" className="input" {...register('name')} />
          {errors.name && <span className="field-error">{errors.name.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="prod-sku">{t('inventory.sku')}</label>
          <input id="prod-sku" className="input mono" {...register('sku')} />
          {errors.sku && <span className="field-error">{errors.sku.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="prod-cat">{t('inventory.category')}</label>
          <select id="prod-cat" className="select" {...register('category')}>
            {PRODUCT_CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="prod-price">{t('inventory.price')}</label>
          <input id="prod-price" type="number" step="0.01" className="input mono" {...register('price')} />
          {errors.price && <span className="field-error">{errors.price.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="prod-cost">{t('inventory.cost')}</label>
          <input id="prod-cost" type="number" step="0.01" className="input mono" {...register('cost')} />
          {errors.cost && <span className="field-error">{errors.cost.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="prod-stock">{t('inventory.stock')}</label>
          <input id="prod-stock" type="number" className="input mono" {...register('stock')} />
          {errors.stock && <span className="field-error">{errors.stock.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="prod-min">{t('inventory.minStock')}</label>
          <input id="prod-min" type="number" className="input mono" {...register('minStock')} />
          {errors.minStock && <span className="field-error">{errors.minStock.message}</span>}
        </div>
        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="prod-desc">{t('inventory.description')}</label>
          <textarea id="prod-desc" rows={2} className="textarea" {...register('description')} />
        </div>
      </form>
    </Modal>
  );
}

