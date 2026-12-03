import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiClient, ApiRequestError } from '../../../core/api/apiClient';
import type { Client, Invoice, Product } from '../../../core/types/erp';
import { useConfirm } from '../../../core/confirm/useConfirm';
import { useI18n } from '../../../core/i18n/useI18n';
import type { ClientFormValues } from '../../clients/schemas/clientSchema';
import type { InvoiceFormValues } from '../schemas/invoicingSchema';

export function useInvoicing() {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [createOpen, setCreateOpen] = useState(false);
  const [paying, setPaying] = useState<Invoice | null>(null);
  const [viewing, setViewing] = useState<Invoice | null>(null);
  const [quickClientOpen, setQuickClientOpen] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [invData, clientsData, prodData] = await Promise.all([
        apiClient.get<Invoice[]>('/invoicing'),
        apiClient.get<Client[]>('/clients'),
        apiClient.get<Product[]>('/inventory'),
      ]);
      setInvoices(invData);
      setClients(clientsData);
      setProducts(prodData);
    } catch (err) {
      setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const filteredInvoices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return invoices.filter((inv) => {
      if (statusFilter !== 'all' && inv.status !== statusFilter) return false;
      if (!q) return true;
      return inv.reference.toLowerCase().includes(q) || inv.client.toLowerCase().includes(q);
    });
  }, [invoices, search, statusFilter]);

  const summary = useMemo(() => {
    const active = invoices.filter((i) => i.status !== 'cancel');
    return {
      totalInvoiced: active.reduce((s, i) => s + i.total, 0),
      totalPaid: active.reduce((s, i) => s + i.amountPaid, 0),
      totalPending: active.reduce((s, i) => s + i.amountDue, 0),
    };
  }, [invoices]);

  const createInvoice = useCallback(
    async (values: InvoiceFormValues) => {
      setError(null);
      try {
        const created = await apiClient.post<Invoice>('/invoicing', values);
        setInvoices((prev) => [created, ...prev]);
        setCreateOpen(false);
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [t],
  );

  const payInvoice = useCallback(
    async (invoice: Invoice, amount: number) => {
      setError(null);
      try {
        const updated = await apiClient.post<Invoice>(`/invoicing/${invoice.id}/pay`, { amount });
        setInvoices((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
        setPaying(null);
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [t],
  );

  const cancelInvoice = useCallback(
    async (invoice: Invoice) => {
      const ok = await confirm({
        title: t('invoicing.cancelInvoice'),
        message: `${invoice.reference} — ${t('common.deleteConfirmMessage')}`,
        confirmLabel: t('invoicing.cancelInvoice'),
      });
      if (!ok) return;
      try {
        const updated = await apiClient.post<Invoice>(`/invoicing/${invoice.id}/cancel`);
        setInvoices((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [confirm, t],
  );

  const deleteInvoice = useCallback(
    async (invoice: Invoice) => {
      const ok = await confirm({
        title: t('common.deleteConfirmTitle'),
        message: `${invoice.reference} — ${t('common.deleteConfirmMessage')}`,
        confirmLabel: t('common.delete'),
      });
      if (!ok) return;
      try {
        await apiClient.delete(`/invoicing/${invoice.id}`);
        setInvoices((prev) => prev.filter((i) => i.id !== invoice.id));
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [confirm, t],
  );

  const createQuickClient = useCallback(async (values: ClientFormValues) => {
    const created = await apiClient.post<Client>('/clients', values);
    setClients((prev) => [created, ...prev]);
    setQuickClientOpen(false);
  }, []);

  return {
    invoices: filteredInvoices,
    summary,
    clients,
    products,
    loading,
    error,
    clearError: () => setError(null),
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    createOpen,
    openCreate: () => setCreateOpen(true),
    closeCreate: () => setCreateOpen(false),
    paying,
    openPay: setPaying,
    closePay: () => setPaying(null),
    viewing,
    openDetail: setViewing,
    closeDetail: () => setViewing(null),
    quickClientOpen,
    openQuickClient: () => setQuickClientOpen(true),
    closeQuickClient: () => setQuickClientOpen(false),
    createQuickClient,
    createInvoice,
    payInvoice,
    cancelInvoice,
    deleteInvoice,
  };
}

