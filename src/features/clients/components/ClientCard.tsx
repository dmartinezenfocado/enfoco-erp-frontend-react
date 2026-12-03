import { Building2, Mail, MapPin, Pencil, Phone, Trash2, User } from 'lucide-react';
import type { Client } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { getClientDisplayName } from '../schemas/clientSchema';

interface ClientCardProps {
  client: Client;
  onEdit: (client: Client) => void;
  onDelete: (client: Client) => void;
}

export function ClientCard({ client, onEdit, onDelete }: ClientCardProps) {
  const { t } = useI18n();
  const isCompany = client.clientType === 'company';

  return (
    <article className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 'var(--radius-md)',
              background: isCompany ? 'var(--info-bg)' : 'var(--brand-50)',
              color: isCompany ? 'var(--info-text)' : 'var(--brand-600)',
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            {isCompany ? <Building2 size={18} /> : <User size={18} />}
          </div>
          <div>
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>{getClientDisplayName(client)}</h3>
            <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
              {isCompany ? client.rnc || '—' : client.documentId || '—'}
            </span>
          </div>
        </div>
        <StatusBadge
          label={t(isCompany ? 'clients.type.company' : 'clients.type.individual')}
          tone={isCompany ? 'info' : 'success'}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--ink-secondary)' }}>
        {isCompany && client.contactPerson && (
          <div><strong>{t('clients.contactPerson')}:</strong> {client.contactPerson}</div>
        )}
        {client.email && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Mail size={14} aria-hidden="true" /> <span>{client.email}</span>
          </div>
        )}
        {client.phone && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Phone size={14} aria-hidden="true" /> <span>{client.phone}</span>
          </div>
        )}
        {client.address && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <MapPin size={14} aria-hidden="true" /> <span>{client.address}</span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 'auto', paddingTop: 8, borderTop: '1px solid var(--border-color)' }}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => onEdit(client)}>
          <Pencil size={13} /> {t('common.edit')}
        </button>
        <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(client)}>
          <Trash2 size={13} /> {t('common.delete')}
        </button>
      </div>
    </article>
  );
}

