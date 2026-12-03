import { Plus } from 'lucide-react';
import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchFilterBar } from '../../../shared/components/SearchFilterBar';
import { Spinner } from '../../../shared/components/Spinner';
import { ClientCard } from '../components/ClientCard';
import { ClientFormModal } from '../components/ClientFormModal';
import { useClients } from '../hooks/useClients';

export function ClientsPage() {
  const { t } = useI18n();
  const state = useClients();

  return (
    <>
      <PageHeader
        title={t('clients.title')}
        subtitle={t('clients.subtitle')}
        actions={
          <button type="button" className="btn btn-primary" onClick={state.openCreate}>
            <Plus size={16} /> {t('clients.newClient')}
          </button>
        }
      />

      {state.error && <AlertBanner message={state.error} onDismiss={state.clearError} />}

      <SearchFilterBar
        query={state.search}
        onQueryChange={state.setSearch}
        activeFilter={state.typeFilter}
        onFilterChange={state.setTypeFilter}
        filters={[
          { value: 'all', label: t('common.all') },
          { value: 'company', label: t('clients.type.company') },
          { value: 'individual', label: t('clients.type.individual') },
        ]}
      />

      {state.loading ? (
        <Spinner label={t('common.loading')} />
      ) : state.clients.length === 0 ? (
        <EmptyState title={t('common.noResults')} />
      ) : (
        <div className="cards-grid">
          {state.clients.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              onEdit={state.openEdit}
              onDelete={(c) => void state.deleteClient(c)}
            />
          ))}
        </div>
      )}

      <ClientFormModal
        open={state.modalOpen}
        editing={state.editing}
        onClose={state.closeModal}
        onSubmit={state.saveClient}
      />
    </>
  );
}

