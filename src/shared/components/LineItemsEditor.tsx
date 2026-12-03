import { Plus, Trash2 } from 'lucide-react';
import {
  useFieldArray,
  type ArrayPath,
  type Control,
  type FieldErrors,
  type FieldPath,
  type UseFormRegister,
  type UseFormSetValue,
  type UseFormWatch,
} from 'react-hook-form';
import type { Product } from '../../core/types/erp';
import type { LineItemFieldValues } from '../schemas/lineItemSchema';
import { useI18n } from '../../core/i18n/useI18n';

interface LineItemsEditorProps<TForm extends LineItemFieldValues> {
  control: Control<TForm>;
  register: UseFormRegister<TForm>;
  watch: UseFormWatch<TForm>;
  setValue: UseFormSetValue<TForm>;
  errors: FieldErrors<TForm>;
  products: Product[];
  priceMode?: 'price' | 'cost';
}

export function LineItemsEditor<TForm extends LineItemFieldValues>({
  control,
  register,
  watch,
  setValue,
  errors,
  products,
  priceMode = 'price',
}: LineItemsEditorProps<TForm>) {
  const { t, formatCurrency } = useI18n();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items' as ArrayPath<TForm>,
  });

  const watchedItems = (watch('items' as FieldPath<TForm>) as LineItemFieldValues['items']) ?? [];
  const total = watchedItems.reduce((sum, item) => sum + (Number(item?.qty) || 0) * (Number(item?.price) || 0), 0);

  const handleProductPick = (index: number, productId: string) => {
    const product = products.find((p) => p.id === productId);
    setValue(`items.${index}.productId` as FieldPath<TForm>, productId as never);
    if (product) {
      setValue(`items.${index}.name` as FieldPath<TForm>, product.name as never, { shouldValidate: true });
      const unitVal = priceMode === 'cost' ? product.cost : product.price;
      setValue(`items.${index}.price` as FieldPath<TForm>, unitVal as never, { shouldValidate: true });
    }
  };

  const itemsError = errors.items as { message?: string } | undefined;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="form-label">{t('lineItems.title')}</span>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => append({ productId: '', name: '', qty: 1, price: 0 } as never)}
        >
          <Plus size={14} /> {t('lineItems.addLine')}
        </button>
      </div>

      {itemsError?.message && <span className="field-error">{itemsError.message}</span>}

      <div className="table-wrap" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>{t('lineItems.product')}</th>
              <th>{t('lineItems.description')}</th>
              <th style={{ width: 90 }}>{t('lineItems.qty')}</th>
              <th style={{ width: 120 }}>{t('lineItems.unitPrice')}</th>
              <th style={{ width: 110 }}>{t('lineItems.subtotal')}</th>
              <th style={{ width: 44 }} />
            </tr>
          </thead>
          <tbody>
            {fields.map((field, index) => {
              const current = watchedItems[index];
              const subtotal = (Number(current?.qty) || 0) * (Number(current?.price) || 0);
              return (
                <tr key={field.id}>
                  <td>
                    <select
                      className="select"
                      value={current?.productId ?? ''}
                      onChange={(e) => handleProductPick(index, e.target.value)}
                    >
                      <option value="">{t('lineItems.customProduct')}</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.sku})
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input
                      className="input"
                      {...register(`items.${index}.name` as FieldPath<TForm>)}
                      placeholder={t('lineItems.description')}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min={1}
                      className="input mono"
                      {...register(`items.${index}.qty` as FieldPath<TForm>)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      className="input mono"
                      {...register(`items.${index}.price` as FieldPath<TForm>)}
                    />
                  </td>
                  <td className="mono" style={{ fontWeight: 600 }}>
                    {formatCurrency(subtotal)}
                  </td>
                  <td>
                    {fields.length > 1 && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        onClick={() => remove(index)}
                        aria-label={t('common.delete')}
                      >
                        <Trash2 size={15} color="var(--danger-text)" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, alignItems: 'center' }}>
        <span style={{ color: 'var(--ink-secondary)', fontWeight: 600 }}>{t('common.total')}:</span>
        <span className="mono" style={{ fontSize: 18, fontWeight: 700, color: 'var(--brand-700)' }}>
          {formatCurrency(total)}
        </span>
      </div>
    </div>
  );
}

