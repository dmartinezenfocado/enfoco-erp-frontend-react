import { ArrowUpDown, Pencil, Trash2 } from 'lucide-react';
import type { Product } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { StatusBadge } from '../../../shared/components/StatusBadge';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onAdjust: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductCard({ product, onEdit, onAdjust, onDelete }: ProductCardProps) {
  const { t, formatCurrency } = useI18n();
  const isLowStock = product.stock <= product.minStock;

  return (
    <article className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 700 }}>{product.name}</h3>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 3 }}>
            <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{product.sku}</span>
            <span className="badge badge-neutral">{product.category}</span>
          </div>
        </div>
        <StatusBadge
          label={t(isLowStock ? 'inventory.lowStock' : 'inventory.inStock')}
          tone={isLowStock ? 'danger' : 'success'}
        />
      </div>

      {product.description && (
        <p style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>{product.description}</p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, padding: '10px 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div>
          <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{t('inventory.price')}</div>
          <div className="mono" style={{ fontWeight: 700 }}>{formatCurrency(product.price)}</div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{t('inventory.cost')}</div>
          <div className="mono" style={{ color: 'var(--ink-secondary)' }}>{formatCurrency(product.cost)}</div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{t('inventory.stock')}</div>
          <div className="mono" style={{ fontWeight: 700, color: isLowStock ? 'var(--danger-text)' : 'var(--ink-primary)' }}>
            {product.stock} <span style={{ fontWeight: 400, color: 'var(--ink-muted)' }}>/ {product.minStock}</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, marginTop: 'auto' }}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => onAdjust(product)}>
          <ArrowUpDown size={13} /> {t('inventory.adjustStock')}
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => onEdit(product)} aria-label={t('common.edit')}>
          <Pencil size={13} />
        </button>
        <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(product)} aria-label={t('common.delete')}>
          <Trash2 size={13} />
        </button>
      </div>
    </article>
  );
}

