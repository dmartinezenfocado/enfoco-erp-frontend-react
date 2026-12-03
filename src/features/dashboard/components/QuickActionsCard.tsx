import { Link } from 'react-router-dom';
import { Briefcase, FileText, Package, ShoppingCart } from 'lucide-react';
import { useI18n } from '../../../core/i18n/useI18n';

export function QuickActionsCard() {
  const { t } = useI18n();
  const actions = [
    { to: '/crm', label: t('crm.newLead'), icon: Briefcase },
    { to: '/sales', label: t('sales.newOrder'), icon: ShoppingCart },
    { to: '/inventory', label: t('inventory.newProduct'), icon: Package },
    { to: '/invoicing', label: t('invoicing.newInvoice'), icon: FileText },
  ];

  return (
    <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h2 style={{ fontSize: 16, fontWeight: 700 }}>{t('dashboard.quickActions')}</h2>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {actions.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to} className="btn btn-secondary btn-sm">
            <Icon size={15} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

