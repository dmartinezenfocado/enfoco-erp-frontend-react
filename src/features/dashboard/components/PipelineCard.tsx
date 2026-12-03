import type { DashboardMetrics } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';

interface PipelineCardProps {
  pipeline: DashboardMetrics['crm']['pipeline'];
  totalLeads: number;
}

export function PipelineCard({ pipeline, totalLeads }: PipelineCardProps) {
  const { t } = useI18n();
  const stages = [
    { key: 'nuevo', label: t('crm.stage.nuevo'), count: pipeline.nuevo, color: '#64748b' },
    { key: 'calificado', label: t('crm.stage.calificado'), count: pipeline.calificado, color: '#2563eb' },
    { key: 'propuesta', label: t('crm.stage.propuesta'), count: pipeline.propuesta, color: '#d97706' },
    { key: 'ganado', label: t('crm.stage.ganado'), count: pipeline.ganado, color: '#059669' },
  ];

  return (
    <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h2 style={{ fontSize: 16, fontWeight: 700 }}>{t('dashboard.pipelineTitle')}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {stages.map((stage) => {
          const pct = totalLeads > 0 ? Math.round((stage.count / totalLeads) * 100) : 0;
          return (
            <div key={stage.key} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span style={{ fontWeight: 500 }}>{stage.label}</span>
                <span className="mono" style={{ color: 'var(--ink-secondary)' }}>
                  {stage.count} ({pct}%)
                </span>
              </div>
              <div style={{ height: 8, background: 'var(--bg-subtle)', borderRadius: 99, overflow: 'hidden' }}>
                <div style={{ width: `${pct}%`, height: '100%', background: stage.color, borderRadius: 99 }} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

