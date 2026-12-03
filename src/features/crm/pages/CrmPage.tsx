import { Plus } from 'lucide-react';
import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchFilterBar } from '../../../shared/components/SearchFilterBar';
import { Spinner } from '../../../shared/components/Spinner';
import { KanbanColumn } from '../components/KanbanColumn';
import { LeadDetailModal } from '../components/LeadDetailModal';
import { LeadFormModal } from '../components/LeadFormModal';
import { LEAD_STAGES, useCrm } from '../hooks/useCrm';

export function CrmPage() {
  const { t } = useI18n();
  const state = useCrm();

  return (
    <>
      <PageHeader
        title={t('crm.title')}
        subtitle={t('crm.subtitle')}
        actions={
          <button type="button" className="btn btn-primary" onClick={state.openCreate}>
            <Plus size={16} /> {t('crm.newLead')}
          </button>
        }
      />

      {state.error && <AlertBanner message={state.error} onDismiss={state.clearError} />}

      <SearchFilterBar query={state.search} onQueryChange={state.setSearch} />

      {state.loading ? (
        <Spinner label={t('common.loading')} />
      ) : (
        <div className="kanban-board">
          {LEAD_STAGES.map((stage) => (
            <KanbanColumn
              key={stage}
              stage={stage}
              leads={state.filteredByStage[stage]}
              onSelectLead={state.selectLead}
            />
          ))}
        </div>
      )}

      <LeadFormModal
        open={state.createOpen}
        onClose={state.closeCreate}
        onSubmit={state.createLead}
      />

      <LeadDetailModal
        lead={state.selectedLead}
        onClose={state.closeDetail}
        onMoveStage={state.moveStage}
        onAddNote={state.addNote}
        onRemoveNote={state.removeNote}
        onDelete={state.deleteLead}
      />
    </>
  );
}

