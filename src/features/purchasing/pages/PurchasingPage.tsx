import { Plus } from 'lucide-react';
import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchFilterBar } from '../../../shared/components/SearchFilterBar';
import { Spinner } from '../../../shared/components/Spinner';
import { PurchasingDetailModal } from '../components/PurchasingDetailModal';
import { PurchasingFormModal } from '../components/PurchasingFormModal';
import { PurchasingTable } from '../components/PurchasingTable';
import { usePurchasing } from '../hooks/usePurchasing';

export function PurchasingPage() {
  const { t } = useI18n();
  const state = usePurchasing();

  return (
    <>
      <PageHeader
        title={t('purchasing.title')}
        subtitle={t('purchasing.subtitle')}
        actions={
          <button type="button" className="btn btn-primary" onClick={state.openCreate}>
            <Plus size={16} /> {t('purchasing.newOrder')}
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
          { value: 'draft', label: t('purchasing.status.draft') },
          { value: 'ordered', label: t('purchasing.status.ordered') },
          { value: 'received', label: t('purchasing.status.received') },
          { value: 'cancel', label: t('purchasing.status.cancel') },
        ]}
      />

      {state.loading ? (
        <Spinner label={t('common.loading')} />
      ) : state.orders.length === 0 ? (
        <EmptyState title={t('common.noResults')} />
      ) : (
        <PurchasingTable
          orders={state.orders}
          onView={state.openDetail}
          onEdit={state.openEdit}
          onReceive={(o) => void state.receiveOrder(o)}
          onCancel={(o) => void state.cancelOrder(o)}
          onDelete={(o) => void state.deleteOrder(o)}
        />
      )}

      <PurchasingFormModal
        open={state.formOpen}
        editing={state.editing}
        products={state.products}
        onClose={state.closeForm}
        onSubmit={state.saveOrder}
      />

      <PurchasingDetailModal order={state.viewing} onClose={state.closeDetail} />
    </>
  );
}

