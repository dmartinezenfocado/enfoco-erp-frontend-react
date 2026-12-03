import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiClient, ApiRequestError } from '../../../core/api/apiClient';
import type { Lead, LeadStatus } from '../../../core/types/erp';
import { useConfirm } from '../../../core/confirm/useConfirm';
import { useI18n } from '../../../core/i18n/useI18n';
import type { LeadFormValues } from '../schemas/leadSchema';

export const LEAD_STAGES: LeadStatus[] = ['nuevo', 'calificado', 'propuesta', 'ganado'];

export function useCrm() {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.get<Lead[]>('/crm');
      setLeads(data);
    } catch (err) {
      setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void loadLeads();
  }, [loadLeads]);

  const filteredByStage = useMemo(() => {
    const q = search.trim().toLowerCase();
    const grouped: Record<LeadStatus, Lead[]> = {
      nuevo: [],
      calificado: [],
      propuesta: [],
      ganado: [],
    };
    for (const lead of leads) {
      if (q && !lead.title.toLowerCase().includes(q) && !lead.company.toLowerCase().includes(q)) {
        continue;
      }
      grouped[lead.status]?.push(lead);
    }
    return grouped;
  }, [leads, search]);

  const createLead = useCallback(async (values: LeadFormValues) => {
    const tags = values.tagsInput
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    const created = await apiClient.post<Lead>('/crm', {
      title: values.title,
      company: values.company,
      value: values.value,
      status: values.status,
      tags,
      email: values.email,
      phone: values.phone,
    });
    setLeads((prev) => [created, ...prev]);
    setCreateOpen(false);
  }, []);

  const moveStage = useCallback(async (lead: Lead, status: LeadStatus) => {
    if (lead.status === status) return;
    try {
      const updated = await apiClient.patch<Lead>(`/crm/${lead.id}`, { status });
      setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
      setSelectedLead((curr) => (curr?.id === updated.id ? updated : curr));
    } catch (err) {
      setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
    }
  }, [t]);

  const addNote = useCallback(async (leadId: string, text: string) => {
    const updated = await apiClient.post<Lead>(`/crm/${leadId}/notes`, { text });
    setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
    setSelectedLead(updated);
  }, []);

  const removeNote = useCallback(async (leadId: string, noteId: string) => {
    const updated = await apiClient.delete<Lead>(`/crm/${leadId}/notes/${noteId}`);
    setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
    setSelectedLead(updated);
  }, []);

  const deleteLead = useCallback(
    async (lead: Lead) => {
      const ok = await confirm({
        title: t('common.deleteConfirmTitle'),
        message: `${lead.title} — ${t('common.deleteConfirmMessage')}`,
        confirmLabel: t('common.delete'),
      });
      if (!ok) return;
      try {
        await apiClient.delete(`/crm/${lead.id}`);
        setLeads((prev) => prev.filter((l) => l.id !== lead.id));
        setSelectedLead(null);
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [confirm, t],
  );

  return {
    filteredByStage,
    loading,
    error,
    clearError: () => setError(null),
    search,
    setSearch,
    createOpen,
    openCreate: () => setCreateOpen(true),
    closeCreate: () => setCreateOpen(false),
    selectedLead,
    selectLead: setSelectedLead,
    closeDetail: () => setSelectedLead(null),
    createLead,
    moveStage,
    addNote,
    removeNote,
    deleteLead,
  };
}

