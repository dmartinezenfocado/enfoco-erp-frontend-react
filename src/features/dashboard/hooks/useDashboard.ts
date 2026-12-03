import { useCallback, useEffect, useState } from 'react';
import { apiClient, ApiRequestError } from '../../../core/api/apiClient';
import type { DashboardMetrics } from '../../../core/types/erp';

export function useDashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.get<DashboardMetrics>('/dashboard');
      setMetrics(data);
    } catch (err) {
      setError(err instanceof ApiRequestError ? err.message : 'Failed to load dashboard metrics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { metrics, loading, error, reload };
}

