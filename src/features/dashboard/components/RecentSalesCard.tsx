import { Link } from 'react-router-dom';
import type { DashboardMetrics, SalesStatus } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { StatusBadge, type BadgeTone } from '../../../shared/components/StatusBadge';

const STATUS_TONE: Record<SalesStatus, BadgeTone> = {
  draft: 'neutral',
  sale: 'success',
  cancel: 'danger',
};

interface RecentSalesCardProps {
  sales: DashboardMetrics['sales']['recentSales'];
}

export function RecentSalesCard({ sales }: RecentSalesCardProps) {
  const { t, formatCurrency } = useI18n();

  return (
    <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: 16, fontWeight: 700 }}>{t('dashboard.recentSalesTitle')}</h2>
        <Link to="/sales" style={{ fontSize: 13, fontWeight: 600 }}>{t('nav.sales')} →</Link>
      </div>

      {sales.length === 0 ? (
        <p style={{ color: 'var(--ink-muted)', padding: '12px 0' }}>{t('common.noResults')}</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>{t('common.reference')}</th>
                <th>{t('common.client')}</th>
                <th>{t('common.total')}</th>
                <th>{t('common.status')}</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((sale) => (
                <tr key={sale.id}>
                  <td className="mono" style={{ fontWeight: 600 }}>{sale.reference}</td>
                  <td>{sale.client}</td>
                  <td className="mono">{formatCurrency(sale.total)}</td>
                  <td>
                    <StatusBadge
                      label={t(`sales.status.${sale.status}`)}
                      tone={STATUS_TONE[sale.status]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

