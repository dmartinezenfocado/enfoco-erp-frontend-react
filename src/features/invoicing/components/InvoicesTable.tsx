import { CreditCard, Eye, Trash2, XCircle } from 'lucide-react';
import type { Invoice, InvoiceStatus } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { StatusBadge, type BadgeTone } from '../../../shared/components/StatusBadge';

const STATUS_TONE: Record<InvoiceStatus, BadgeTone> = {
  draft: 'neutral',
  open: 'warning',
  paid: 'success',
  overdue: 'danger',
  cancel: 'danger',
};

interface InvoicesTableProps {
  invoices: Invoice[];
  onView: (invoice: Invoice) => void;
  onPay: (invoice: Invoice) => void;
  onCancel: (invoice: Invoice) => void;
  onDelete: (invoice: Invoice) => void;
}

export function InvoicesTable({ invoices, onView, onPay, onCancel, onDelete }: InvoicesTableProps) {
  const { t, formatCurrency } = useI18n();

  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t('common.reference')}</th>
              <th>{t('common.client')}</th>
              <th>{t('invoicing.dueDate')}</th>
              <th>{t('common.total')}</th>
              <th>{t('invoicing.amountDue')}</th>
              <th>{t('common.status')}</th>
              <th style={{ textAlign: 'right' }}>{t('common.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => {
              const canPay = inv.status === 'open' || inv.status === 'overdue' || inv.status === 'draft';
              const canDelete = inv.status === 'draft' || inv.status === 'cancel';
              return (
                <tr key={inv.id}>
                  <td className="mono" style={{ fontWeight: 700 }}>{inv.reference}</td>
                  <td>{inv.client}</td>
                  <td className="mono">{inv.dueDate}</td>
                  <td className="mono">{formatCurrency(inv.total)}</td>
                  <td className="mono" style={{ fontWeight: 600, color: inv.amountDue > 0 ? 'var(--warning-text)' : 'var(--success-text)' }}>
                    {formatCurrency(inv.amountDue)}
                  </td>
                  <td>
                    <StatusBadge label={t(`invoicing.status.${inv.status}`)} tone={STATUS_TONE[inv.status]} />
                  </td>
                  <td>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
                      <button type="button" className="btn btn-ghost btn-icon" onClick={() => onView(inv)} aria-label={t('common.viewDetails')}>
                        <Eye size={15} />
                      </button>
                      {canPay && (
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => onPay(inv)}>
                          <CreditCard size={14} /> {t('invoicing.registerPayment')}
                        </button>
                      )}
                      {inv.status !== 'cancel' && (
                        <button type="button" className="btn btn-ghost btn-icon" onClick={() => onCancel(inv)} aria-label={t('invoicing.cancelInvoice')}>
                          <XCircle size={15} color="var(--danger-text)" />
                        </button>
                      )}
                      {canDelete && (
                        <button type="button" className="btn btn-ghost btn-icon" onClick={() => onDelete(inv)} aria-label={t('common.delete')}>
                          <Trash2 size={15} color="var(--danger-text)" />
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

