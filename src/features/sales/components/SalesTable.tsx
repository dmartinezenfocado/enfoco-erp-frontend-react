import { CheckCircle2, Eye, FileText, Pencil, Trash2, XCircle } from 'lucide-react';
import type { InvoicedStatus, SalesOrder, SalesStatus } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { StatusBadge, type BadgeTone } from '../../../shared/components/StatusBadge';

const STATUS_TONE: Record<SalesStatus, BadgeTone> = {
  draft: 'neutral',
  sale: 'success',
  cancel: 'danger',
};

const INVOICED_TONE: Record<InvoicedStatus, BadgeTone> = {
  nothing: 'neutral',
  to_invoice: 'warning',
  invoiced: 'info',
};

interface SalesTableProps {
  orders: SalesOrder[];
  onView: (order: SalesOrder) => void;
  onEdit: (order: SalesOrder) => void;
  onConfirm: (order: SalesOrder) => void;
  onCancel: (order: SalesOrder) => void;
  onCreateInvoice: (order: SalesOrder) => void;
  onDelete: (order: SalesOrder) => void;
}

export function SalesTable({
  orders,
  onView,
  onEdit,
  onConfirm,
  onCancel,
  onCreateInvoice,
  onDelete,
}: SalesTableProps) {
  const { t, formatCurrency } = useI18n();

  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t('common.reference')}</th>
              <th>{t('common.client')}</th>
              <th>{t('common.date')}</th>
              <th>{t('common.total')}</th>
              <th>{t('common.status')}</th>
              <th>{t('nav.invoicing')}</th>
              <th style={{ textAlign: 'right' }}>{t('common.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="mono" style={{ fontWeight: 700 }}>{order.reference}</td>
                <td>{order.client}</td>
                <td className="mono">{order.date}</td>
                <td className="mono" style={{ fontWeight: 600 }}>{formatCurrency(order.total)}</td>
                <td>
                  <StatusBadge label={t(`sales.status.${order.status}`)} tone={STATUS_TONE[order.status]} />
                </td>
                <td>
                  <StatusBadge
                    label={t(`sales.invoiced.${order.invoicedStatus}`)}
                    tone={INVOICED_TONE[order.invoicedStatus]}
                  />
                </td>
                <td>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
                    <button type="button" className="btn btn-ghost btn-icon" onClick={() => onView(order)} aria-label={t('common.viewDetails')}>
                      <Eye size={15} />
                    </button>
                    {order.status === 'draft' && (
                      <>
                        <button type="button" className="btn btn-ghost btn-icon" onClick={() => onEdit(order)} aria-label={t('common.edit')}>
                          <Pencil size={15} />
                        </button>
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => onConfirm(order)}>
                          <CheckCircle2 size={14} /> {t('sales.confirmOrder')}
                        </button>
                        <button type="button" className="btn btn-ghost btn-icon" onClick={() => onDelete(order)} aria-label={t('common.delete')}>
                          <Trash2 size={15} color="var(--danger-text)" />
                        </button>
                      </>
                    )}
                    {order.status === 'sale' && order.invoicedStatus !== 'invoiced' && (
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => onCreateInvoice(order)}>
                        <FileText size={14} /> {t('sales.createInvoice')}
                      </button>
                    )}
                    {order.status !== 'cancel' && (
                      <button type="button" className="btn btn-ghost btn-icon" onClick={() => onCancel(order)} aria-label={t('sales.cancelOrder')}>
                        <XCircle size={15} color="var(--danger-text)" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

