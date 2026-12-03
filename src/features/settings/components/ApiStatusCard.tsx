import { Server } from 'lucide-react';
import type { BackendStatus } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { StatusBadge } from '../../../shared/components/StatusBadge';

interface ApiStatusCardProps {
  status: BackendStatus | null;
}

export function ApiStatusCard({ status }: ApiStatusCardProps) {
  const { t } = useI18n();
  const online = status?.status === 'ok';

  return (
    <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Server size={18} color="var(--brand-600)" aria-hidden="true" />
          <h2 style={{ fontSize: 16, fontWeight: 700 }}>{t('settings.apiStatusTitle')}</h2>
        </div>
        <StatusBadge
          label={t(online ? 'settings.apiOnline' : 'settings.apiOffline')}
          tone={online ? 'success' : 'danger'}
        />
      </div>

      {status && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, fontSize: 13 }}>
          <div>
            <div style={{ color: 'var(--ink-muted)', fontSize: 12 }}>{t('settings.serviceName')}</div>
            <div className="mono" style={{ fontWeight: 600 }}>{status.service}</div>
          </div>
          <div>
            <div style={{ color: 'var(--ink-muted)', fontSize: 12 }}>{t('settings.apiVersion')}</div>
            <div className="mono" style={{ fontWeight: 600 }}>v{status.version}</div>
          </div>
        </div>
      )}
    </section>
  );
}

