import { LogOut, Menu } from 'lucide-react';
import { useAuth } from '../../../core/auth/useAuth';
import { useI18n } from '../../../core/i18n/useI18n';
import { LanguageSwitcher } from '../../../shared/components/LanguageSwitcher';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export function Header({ onToggleSidebar }: HeaderProps) {
  const { user, logout } = useAuth();
  const { t } = useI18n();

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="btn btn-ghost btn-icon mobile-only"
          onClick={onToggleSidebar}
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>
      </div>

      <div className="topbar-right">
        <LanguageSwitcher />
        {user?.email && (
          <span
            style={{
              fontSize: 13,
              color: 'var(--ink-secondary)',
              fontWeight: 500,
              maxWidth: 220,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {user.email}
          </span>
        )}
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => void logout()}>
          <LogOut size={14} aria-hidden="true" />
          <span>{t('nav.signOut')}</span>
        </button>
      </div>
    </header>
  );
}

