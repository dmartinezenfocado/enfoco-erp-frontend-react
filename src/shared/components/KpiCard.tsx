import type { ReactNode } from 'react';

export type KpiAccent = 'brand' | 'info' | 'warning' | 'danger';

interface KpiCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  accent?: KpiAccent;
  hint?: string;
}

export function KpiCard({ label, value, icon, accent = 'brand', hint }: KpiCardProps) {
  return (
    <article className="card kpi-card">
      <div className="kpi-card-header">
        <span className="kpi-card-label">{label}</span>
        <div className={`kpi-card-icon kpi-card-icon-${accent}`} aria-hidden="true">
          {icon}
        </div>
      </div>

      <div className="kpi-card-body">
        <span className="mono kpi-card-value" title={String(value)}>
          {value}
        </span>
        {hint && <span className="kpi-card-hint">{hint}</span>}
      </div>
    </article>
  );
}
