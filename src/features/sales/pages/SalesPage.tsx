import { Plus } from 'lucide-react';
import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchFilterBar } from '../../../shared/components/SearchFilterBar';
import { Spinner } from '../../../shared/components/Spinner';
import { ClientFormModal } from '../../clients/components/ClientFormModal';
import { SalesDetailModal } from '../components/SalesDetailModal';
import { SalesFormModal } from '../components/SalesFormModal';
import { SalesTable } from '../components/SalesTable';
import { useSales } from '../hooks/useSales';

export function SalesPage() {
  const { t } = useI18n();
  const state = useSales();

  return (
    <>
      <PageHeader
        title={t('sales.title')}
        subtitle={t('sales.subtitle')}
        actions={
          <button type="button" className="btn btn-primary" onClick={state.openCreate}>
            <Plus size={16} /> {t('sales.newOrder')}
          </button>
        }
      />

      {state.error && <AlertBanner message={state.error} onDismiss={state.clearError} />}

      <SearchFilterBar
        query={state.search}
        onQueryChange={state.setSearch}
        activeFilter={state.statusFilter}
        onFilterChange={state.setStatusFilter}
        filters={[
          { value: 'all', label: t('common.all') },
          { value: 'draft', label: t('sales.status.draft') },
          { value: 'sale', label: t('sales.status.sale') },
          { value: 'cancel', label: t('sales.status.cancel') },
        ]}
      />

      {state.loading ? (
        <Spinner label={t('common.loading')} />
      ) : state.orders.length === 0 ? (
        <EmptyState title={t('common.noResults')} />
      ) : (
        <SalesTable
          orders={state.orders}
          onView={state.openDetail}
          onEdit={state.openEdit}
          onConfirm={(o) => void state.confirmOrder(o)}
          onCancel={(o) => void state.cancelOrder(o)}
          onCreateInvoice={(o) => void state.createInvoiceFromOrder(o)}
          onDelete={(o) => void state.deleteOrder(o)}
        />
      )}

      <SalesFormModal
        open={state.formOpen}
        editing={state.editing}
        clients={state.clients}
        products={state.products}
        onClose={state.closeForm}
        onQuickCreateClient={state.openQuickClient}
        onSubmit={state.saveOrder}
      />

      <SalesDetailModal order={state.viewing} onClose={state.closeDetail} />

      <ClientFormModal
        open={state.quickClientOpen}
        editing={null}
        onClose={state.closeQuickClient}
        onSubmit={state.createQuickClient}
      />
    </>
  );
}

