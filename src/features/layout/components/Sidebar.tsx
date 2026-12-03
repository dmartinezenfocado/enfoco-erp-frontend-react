import { NavLink } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  FileText,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Users,
} from 'lucide-react';
import { useI18n } from '../../../core/i18n/useI18n';
import type { TranslationKey } from '../../../core/i18n/es';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

interface NavItem {
  to: string;
  labelKey: TranslationKey;
  icon: typeof LayoutDashboard;
}

const OPERATION_ITEMS: NavItem[] = [
  { to: '/dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { to: '/crm', labelKey: 'nav.crm', icon: Briefcase },
  { to: '/clients', labelKey: 'nav.clients', icon: Building2 },
  { to: '/sales', labelKey: 'nav.sales', icon: ShoppingCart },
  { to: '/purchasing', labelKey: 'nav.purchasing', icon: ShoppingBag },
  { to: '/inventory', labelKey: 'nav.inventory', icon: Package },
  { to: '/invoicing', labelKey: 'nav.invoicing', icon: FileText },
];

const MANAGEMENT_ITEMS: NavItem[] = [
  { to: '/employees', labelKey: 'nav.employees', icon: Users },
  { to: '/settings', labelKey: 'nav.settings', icon: Settings },
];

export function Sidebar({ open, onClose }: SidebarProps) {
  const { t } = useI18n();

  const renderLink = ({ to, labelKey, icon: Icon }: NavItem) => (
    <NavLink
      key={to}
      to={to}
      onClick={onClose}
      className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
    >
      <Icon size={17} aria-hidden="true" />
      <span>{t(labelKey)}</span>
    </NavLink>
  );

  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <div className="sidebar-brand-mark" aria-hidden="true">E</div>
          <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em' }}>Enfoco ERP</div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">{t('nav.main')}</div>
          {OPERATION_ITEMS.map(renderLink)}

          <div className="sidebar-section-label">{t('nav.management')}</div>
          {MANAGEMENT_ITEMS.map(renderLink)}
        </nav>

        <div className="sidebar-footer">Enfoco Suite · v2.0</div>
      </aside>
    </>
  );
}

