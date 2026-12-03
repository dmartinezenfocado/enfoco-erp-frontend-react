import type { Invoice } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { Modal } from '../../../shared/components/Modal';

interface InvoiceDetailModalProps {
  invoice: Invoice | null;
  onClose: () => void;
}

export function InvoiceDetailModal({ invoice, onClose }: InvoiceDetailModalProps) {
  const { t, formatCurrency } = useI18n();
  if (!invoice) return null;

  return (
    <Modal
      open
      title={`${invoice.reference} — ${invoice.client}`}
      onClose={onClose}
      footer={
        <button type="button" className="btn btn-secondary" onClick={onClose}>{t('common.close')}</button>
      }
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontSize: 13.5 }}>
        <div><strong>{t('common.date')}:</strong> <span className="mono">{invoice.date}</span></div>
        <div><strong>{t('invoicing.dueDate')}:</strong> <span className="mono">{invoice.dueDate}</span></div>
        <div><strong>{t('invoicing.amountPaid')}:</strong> <span className="mono">{formatCurrency(invoice.amountPaid)}</span></div>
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
            {invoice.items.map((item, idx) => (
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

      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }} className="mono">
        <span>{t('invoicing.amountDue')}: {formatCurrency(invoice.amountDue)}</span>
        <span>{t('common.total')}: {formatCurrency(invoice.total)}</span>
      </div>
    </Modal>
  );
}

