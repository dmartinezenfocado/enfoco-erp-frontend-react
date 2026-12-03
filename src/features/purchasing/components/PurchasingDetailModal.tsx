import type { PurchasingOrder } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { Modal } from '../../../shared/components/Modal';

interface PurchasingDetailModalProps {
  order: PurchasingOrder | null;
  onClose: () => void;
}

export function PurchasingDetailModal({ order, onClose }: PurchasingDetailModalProps) {
  const { t, formatCurrency } = useI18n();
  if (!order) return null;

  return (
    <Modal
      open
      title={`${order.reference} — ${order.supplier}`}
      onClose={onClose}
      footer={
        <button type="button" className="btn btn-secondary" onClick={onClose}>{t('common.close')}</button>
      }
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontSize: 13.5 }}>
        <div><strong>{t('common.date')}:</strong> <span className="mono">{order.date}</span></div>
        <div><strong>{t('purchasing.purchaser')}:</strong> {order.purchaser || '—'}</div>
        <div><strong>{t('common.status')}:</strong> {t(`purchasing.status.${order.status}`)}</div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t('lineItems.description')}</th>
              <th>{t('lineItems.qty')}</th>
              <th>{t('lineItems.unitPrice')}</th>
              <th>{t('lineItems.subtotal')}</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, idx) => (
              <tr key={`${item.productId}-${idx}`}>
                <td>{item.name}</td>
                <td className="mono">{item.qty}</td>
                <td className="mono">{formatCurrency(item.price)}</td>
                <td className="mono" style={{ fontWeight: 600 }}>{formatCurrency(item.subtotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: 17, fontWeight: 700 }} className="mono">
        {t('common.total')}: {formatCurrency(order.total)}
      </div>
    </Modal>
  );
}

