import { AlertTriangle, Briefcase, DollarSign, FileText, ShoppingCart } from 'lucide-react';
import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { KpiCard } from '../../../shared/components/KpiCard';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Spinner } from '../../../shared/components/Spinner';
import { PipelineCard } from '../components/PipelineCard';
import { QuickActionsCard } from '../components/QuickActionsCard';
import { RecentSalesCard } from '../components/RecentSalesCard';
import { useDashboard } from '../hooks/useDashboard';

export function DashboardPage() {
  const { t, formatCurrency } = useI18n();
  const { metrics, loading, error, reload } = useDashboard();

  return (
    <>
      <PageHeader title={t('dashboard.title')} subtitle={t('dashboard.subtitle')} />

      {error && (
        <AlertBanner
          message={error}
          onDismiss={() => void reload()}
        />
      )}

      {loading || !metrics ? (
        <Spinner label={t('common.loading')} />
      ) : (
        <>
          <div className="kpi-grid">
            <KpiCard
              label={t('dashboard.kpi.leads')}
              value={metrics.crm.totalLeads}
              icon={<Briefcase size={20} />}
              accent="info"
            />
            <KpiCard
              label={t('dashboard.kpi.sales')}
              value={metrics.sales.totalSales}
              icon={<ShoppingCart size={20} />}
              accent="brand"
            />
            <KpiCard
              label={t('dashboard.kpi.invoiced')}
              value={formatCurrency(metrics.invoicing.totalInvoiced)}
              icon={<DollarSign size={20} />}
              accent="brand"
            />
            <KpiCard
              label={t('dashboard.kpi.pending')}
              value={formatCurrency(metrics.invoicing.pendingCollect)}
              icon={<FileText size={20} />}
              accent="warning"
            />
            <KpiCard
              label={t('dashboard.kpi.lowStock')}
              value={metrics.inventory.lowStockCount}
              icon={<AlertTriangle size={20} />}
              accent={metrics.inventory.lowStockCount > 0 ? 'danger' : 'brand'}
            />
          </div>

          <QuickActionsCard />

          <div className="two-col-grid">
            <PipelineCard pipeline={metrics.crm.pipeline} totalLeads={metrics.crm.totalLeads} />
            <RecentSalesCard sales={metrics.sales.recentSales} />
          </div>
        </>
      )}
    </>
  );
}

