import { CheckCircle2, Clock, DollarSign, Plus } from 'lucide-react';
import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { EmptyState } from '../../../shared/components/EmptyState';
import { KpiCard } from '../../../shared/components/KpiCard';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchFilterBar } from '../../../shared/components/SearchFilterBar';
import { Spinner } from '../../../shared/components/Spinner';
import { ClientFormModal } from '../../clients/components/ClientFormModal';
import { InvoiceDetailModal } from '../components/InvoiceDetailModal';
import { InvoiceFormModal } from '../components/InvoiceFormModal';
import { InvoicesTable } from '../components/InvoicesTable';
import { PaymentModal } from '../components/PaymentModal';
import { useInvoicing } from '../hooks/useInvoicing';

export function InvoicingPage() {
  const { t, formatCurrency } = useI18n();
  const state = useInvoicing();

  return (
    <>
      <PageHeader
        title={t('invoicing.title')}
        subtitle={t('invoicing.subtitle')}
        actions={
          <button type="button" className="btn btn-primary" onClick={state.openCreate}>
            <Plus size={16} /> {t('invoicing.newInvoice')}
          </button>
        }
      />

      {state.error && <AlertBanner message={state.error} onDismiss={state.clearError} />}

      <div className="kpi-grid">
        <KpiCard label={t('dashboard.kpi.invoiced')} value={formatCurrency(state.summary.totalInvoiced)} icon={<DollarSign size={20} />} accent="info" />
        <KpiCard label={t('invoicing.amountPaid')} value={formatCurrency(state.summary.totalPaid)} icon={<CheckCircle2 size={20} />} accent="brand" />
        <KpiCard label={t('invoicing.amountDue')} value={formatCurrency(state.summary.totalPending)} icon={<Clock size={20} />} accent="warning" />
      </div>

      <SearchFilterBar
        query={state.search}
        onQueryChange={state.setSearch}
        activeFilter={state.statusFilter}
        onFilterChange={state.setStatusFilter}
        filters={[
          { value: 'all', label: t('common.all') },
          { value: 'open', label: t('invoicing.status.open') },
          { value: 'paid', label: t('invoicing.status.paid') },
          { value: 'cancel', label: t('invoicing.status.cancel') },
        ]}
      />

      {state.loading ? (
        <Spinner label={t('common.loading')} />
      ) : state.invoices.length === 0 ? (
        <EmptyState title={t('common.noResults')} />
      ) : (
        <InvoicesTable
          invoices={state.invoices}
          onView={state.openDetail}
          onPay={state.openPay}
          onCancel={(inv) => void state.cancelInvoice(inv)}
          onDelete={(inv) => void state.deleteInvoice(inv)}
        />
      )}

      <InvoiceFormModal
        open={state.createOpen}
        clients={state.clients}
        products={state.products}
        onClose={state.closeCreate}
        onQuickCreateClient={state.openQuickClient}
        onSubmit={state.createInvoice}
      />

      <PaymentModal invoice={state.paying} onClose={state.closePay} onSubmit={state.payInvoice} />
      <InvoiceDetailModal invoice={state.viewing} onClose={state.closeDetail} />

      <ClientFormModal
        open={state.quickClientOpen}
        editing={null}
        onClose={state.closeQuickClient}
        onSubmit={state.createQuickClient}
      />
    </>
  );
}

