import { useCallback, useEffect, useState } from 'react';
import { apiClient, ApiRequestError } from '../../../core/api/apiClient';
import type { BackendStatus, CompanySettings } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import type { SettingsFormValues } from '../schemas/settingsSchema';

export function useSettings() {
  const { t } = useI18n();
  const [settings, setSettings] = useState<CompanySettings | null>(null);
  const [status, setStatus] = useState<BackendStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savedBanner, setSavedBanner] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [settingsRes, statusRes] = await Promise.allSettled([
        apiClient.get<CompanySettings>('/settings'),
        apiClient.get<BackendStatus>('/status'),
      ]);
      if (settingsRes.status === 'fulfilled') setSettings(settingsRes.value);
      if (statusRes.status === 'fulfilled') setStatus(statusRes.value);
    } catch (err) {
      setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void load();
  }, [load]);

  const saveSettings = useCallback(
    async (values: SettingsFormValues) => {
      setError(null);
      setSavedBanner(false);
      try {
        const updated = await apiClient.patch<CompanySettings>('/settings', values);
        setSettings(updated);
        setSavedBanner(true);
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [t],
  );

  return {
    settings,
    status,
    loading,
    error,
    savedBanner,
    clearError: () => setError(null),
    clearSaved: () => setSavedBanner(false),
    saveSettings,
  };
}

