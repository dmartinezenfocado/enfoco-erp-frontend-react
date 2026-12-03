import { Building2, MessageSquare } from 'lucide-react';
import type { Lead } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';

interface LeadCardProps {
  lead: Lead;
  onSelect: (lead: Lead) => void;
}

export function LeadCard({ lead, onSelect }: LeadCardProps) {
  const { formatCurrency } = useI18n();

  return (
    <button
      type="button"
      onClick={() => onSelect(lead)}
      className="card card-interactive"
      style={{
        textAlign: 'left',
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        cursor: 'pointer',
        width: '100%',
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink-primary)' }}>{lead.title}</div>

      {lead.company && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
          <Building2 size={13} aria-hidden="true" />
          <span>{lead.company}</span>
        </div>
      )}

      {lead.tags.length > 0 && (
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {lead.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="badge badge-neutral">{tag}</span>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
        <span className="mono" style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--brand-700)' }}>
          {formatCurrency(lead.value)}
        </span>
        {lead.notes.length > 0 && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--ink-muted)' }}>
            <MessageSquare size={12} aria-hidden="true" /> {lead.notes.length}
          </span>
        )}
      </div>
    </button>
  );
}

