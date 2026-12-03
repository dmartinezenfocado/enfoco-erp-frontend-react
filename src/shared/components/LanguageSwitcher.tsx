import { useI18n } from '../../core/i18n/useI18n';

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="lang-switch" role="group" aria-label="Language selector">
      <button
        type="button"
        lang="es"
        className={`lang-btn ${locale === 'es' ? 'active' : ''}`}
        aria-pressed={locale === 'es'}
        onClick={() => setLocale('es')}
      >
        ES
      </button>
      <button
        type="button"
        lang="en"
        className={`lang-btn ${locale === 'en' ? 'active' : ''}`}
        aria-pressed={locale === 'en'}
        onClick={() => setLocale('en')}
      >
        EN
      </button>
    </div>
  );
}

