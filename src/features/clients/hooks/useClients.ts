import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiClient, ApiRequestError } from '../../../core/api/apiClient';
import type { Client } from '../../../core/types/erp';
import { useConfirm } from '../../../core/confirm/useConfirm';
import { useI18n } from '../../../core/i18n/useI18n';
import { getClientDisplayName, type ClientFormValues } from '../schemas/clientSchema';

export function useClients() {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [editing, setEditing] = useState<Client | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const loadClients = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.get<Client[]>('/clients');
      setClients(data);
    } catch (err) {
      setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void loadClients();
  }, [loadClients]);

  const filteredClients = useMemo(() => {
    const q = search.trim().toLowerCase();
    return clients.filter((c) => {
      if (typeFilter !== 'all' && c.clientType !== typeFilter) return false;
      if (!q) return true;
      return (
        getClientDisplayName(c).toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        (c.rnc ?? '').toLowerCase().includes(q) ||
        (c.documentId ?? '').toLowerCase().includes(q)
      );
    });
  }, [clients, search, typeFilter]);

  const openCreate = useCallback(() => {
    setEditing(null);
    setModalOpen(true);
  }, []);

  const openEdit = useCallback((client: Client) => {
    setEditing(client);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditing(null);
  }, []);

  const saveClient = useCallback(
    async (values: ClientFormValues) => {
      setError(null);
      if (editing) {
        const updated = await apiClient.patch<Client>(`/clients/${editing.id}`, values);
        setClients((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      } else {
        const created = await apiClient.post<Client>('/clients', values);
        setClients((prev) => [created, ...prev]);
      }
      closeModal();
    },
    [editing, closeModal],
  );

  const deleteClient = useCallback(
    async (client: Client) => {
      const ok = await confirm({
        title: t('common.deleteConfirmTitle'),
        message: `${getClientDisplayName(client)} — ${t('common.deleteConfirmMessage')}`,
        confirmLabel: t('common.delete'),
      });
      if (!ok) return;
      try {
        await apiClient.delete(`/clients/${client.id}`);
        setClients((prev) => prev.filter((c) => c.id !== client.id));
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [confirm, t],
  );

  return {
    clients: filteredClients,
    loading,
    error,
    clearError: () => setError(null),
    search,
    setSearch,
    typeFilter,
    setTypeFilter,
    editing,
    modalOpen,
    openCreate,
    openEdit,
    closeModal,
    saveClient,
    deleteClient,
  };
}

