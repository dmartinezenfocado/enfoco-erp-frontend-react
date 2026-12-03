import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Spinner } from '../../../shared/components/Spinner';
import { ApiStatusCard } from '../components/ApiStatusCard';
import { CompanySettingsForm } from '../components/CompanySettingsForm';
import { useSettings } from '../hooks/useSettings';

export function SettingsPage() {
  const { t } = useI18n();
  const state = useSettings();

  return (
    <>
      <PageHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />

      {state.error && <AlertBanner message={state.error} onDismiss={state.clearError} />}
      {state.savedBanner && <AlertBanner tone="success" message={t('settings.saved')} onDismiss={state.clearSaved} />}

      {state.loading ? (
        <Spinner label={t('common.loading')} />
      ) : (
        <div className="two-col-grid">
          <CompanySettingsForm settings={state.settings} onSubmit={state.saveSettings} />
          <ApiStatusCard status={state.status} />
        </div>
      )}
    </>
  );
}

