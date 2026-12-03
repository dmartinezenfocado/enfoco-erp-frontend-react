import type { Lead, LeadStatus } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { LeadCard } from './LeadCard';

const STAGE_ACCENTS: Record<LeadStatus, string> = {
  nuevo: '#64748b',
  calificado: '#2563eb',
  propuesta: '#d97706',
  ganado: '#059669',
};

interface KanbanColumnProps {
  stage: LeadStatus;
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
}

export function KanbanColumn({ stage, leads, onSelectLead }: KanbanColumnProps) {
  const { t, formatCurrency } = useI18n();
  const stageTotal = leads.reduce((sum, l) => sum + l.value, 0);

  return (
    <section className="kanban-column" aria-label={t(`crm.stage.${stage}`)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2px 4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              background: STAGE_ACCENTS[stage],
            }}
            aria-hidden="true"
          />
          <h2 style={{ fontSize: 14, fontWeight: 700 }}>{t(`crm.stage.${stage}`)}</h2>
          <span className="badge badge-neutral">{leads.length}</span>
        </div>
        <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
          {formatCurrency(stageTotal)}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} onSelect={onSelectLead} />
        ))}
      </div>
    </section>
  );
}

