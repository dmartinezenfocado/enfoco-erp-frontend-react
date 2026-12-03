import { Eye, PackageCheck, Pencil, Trash2, XCircle } from 'lucide-react';
import type { PurchaseStatus, PurchasingOrder } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { StatusBadge, type BadgeTone } from '../../../shared/components/StatusBadge';

const STATUS_TONE: Record<PurchaseStatus, BadgeTone> = {
  draft: 'neutral',
  ordered: 'info',
  received: 'success',
  cancel: 'danger',
};

interface PurchasingTableProps {
  orders: PurchasingOrder[];
  onView: (order: PurchasingOrder) => void;
  onEdit: (order: PurchasingOrder) => void;
  onReceive: (order: PurchasingOrder) => void;
  onCancel: (order: PurchasingOrder) => void;
  onDelete: (order: PurchasingOrder) => void;
}

export function PurchasingTable({
  orders,
  onView,
  onEdit,
  onReceive,
  onCancel,
  onDelete,
}: PurchasingTableProps) {
  const { t, formatCurrency } = useI18n();

  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t('common.reference')}</th>
              <th>{t('purchasing.supplier')}</th>
              <th>{t('common.date')}</th>
              <th>{t('common.total')}</th>
              <th>{t('common.status')}</th>
              <th style={{ textAlign: 'right' }}>{t('common.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const canModify = order.status === 'draft' || order.status === 'ordered';
              return (
                <tr key={order.id}>
                  <td className="mono" style={{ fontWeight: 700 }}>{order.reference}</td>
                  <td>{order.supplier}</td>
                  <td className="mono">{order.date}</td>
                  <td className="mono" style={{ fontWeight: 600 }}>{formatCurrency(order.total)}</td>
                  <td>
                    <StatusBadge
                      label={t(`purchasing.status.${order.status}`)}
                      tone={STATUS_TONE[order.status]}
                    />
                  </td>
                  <td>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
                      <button type="button" className="btn btn-ghost btn-icon" onClick={() => onView(order)} aria-label={t('common.viewDetails')}>
                        <Eye size={15} />
                      </button>
                      {canModify && (
                        <>
                          <button type="button" className="btn btn-ghost btn-icon" onClick={() => onEdit(order)} aria-label={t('common.edit')}>
                            <Pencil size={15} />
                          </button>
                          <button type="button" className="btn btn-primary btn-sm" onClick={() => onReceive(order)}>
                            <PackageCheck size={14} /> {t('purchasing.receiveOrder')}
                          </button>
                          <button type="button" className="btn btn-ghost btn-icon" onClick={() => onDelete(order)} aria-label={t('common.delete')}>
                            <Trash2 size={15} color="var(--danger-text)" />
                          </button>
                        </>
                      )}
                      {order.status !== 'cancel' && (
                        <button type="button" className="btn btn-ghost btn-icon" onClick={() => onCancel(order)} aria-label={t('purchasing.cancelOrder')}>
                          <XCircle size={15} color="var(--danger-text)" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

