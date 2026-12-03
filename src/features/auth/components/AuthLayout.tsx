import type { ReactNode } from 'react';
import { useI18n } from '../../../core/i18n/useI18n';
import { LanguageSwitcher } from '../../../shared/components/LanguageSwitcher';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  const { t } = useI18n();

  return (
    <div className="auth-layout">
      <section className="auth-showcase" aria-hidden="true">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="sidebar-brand-mark">E</div>
          <span style={{ fontWeight: 700, fontSize: 18 }}>Enfoco ERP</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 460 }}>
          <h1 style={{ color: '#ffffff', fontSize: 34, lineHeight: 1.15 }}>
            {t('auth.showcaseTitle')}
          </h1>
          <p style={{ color: 'var(--ink-on-dark-muted)', fontSize: 15, lineHeight: 1.6 }}>
            {t('auth.showcaseSubtitle')}
          </p>
        </div>

        <div style={{ color: 'var(--ink-on-dark-muted)', fontSize: 13 }}>
          © {new Date().getFullYear()} {t('auth.copyright')}
        </div>
      </section>

      <main className="auth-panel">
        <div style={{ position: 'absolute', top: 20, right: 24 }}>
          <LanguageSwitcher />
        </div>

        <div className="auth-card">
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700 }}>{title}</h2>
            <p style={{ color: 'var(--ink-secondary)', marginTop: 4 }}>{subtitle}</p>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}

