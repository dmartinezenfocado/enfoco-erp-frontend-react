import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiClient, ApiRequestError } from '../../../core/api/apiClient';
import type { Client, Product, SalesOrder } from '../../../core/types/erp';
import { useConfirm } from '../../../core/confirm/useConfirm';
import { useI18n } from '../../../core/i18n/useI18n';
import type { ClientFormValues } from '../../clients/schemas/clientSchema';
import type { SalesOrderFormValues } from '../schemas/salesSchema';

export function useSales() {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [orders, setOrders] = useState<SalesOrder[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<SalesOrder | null>(null);
  const [viewing, setViewing] = useState<SalesOrder | null>(null);
  const [quickClientOpen, setQuickClientOpen] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [salesData, clientsData, productsData] = await Promise.all([
        apiClient.get<SalesOrder[]>('/sales'),
        apiClient.get<Client[]>('/clients'),
        apiClient.get<Product[]>('/inventory'),
      ]);
      setOrders(salesData);
      setClients(clientsData);
      setProducts(productsData);
    } catch (err) {
      setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      if (!q) return true;
      return o.reference.toLowerCase().includes(q) || o.client.toLowerCase().includes(q);
    });
  }, [orders, search, statusFilter]);

  const saveOrder = useCallback(
    async (values: SalesOrderFormValues) => {
      setError(null);
      try {
        if (editing) {
          const updated = await apiClient.patch<SalesOrder>(`/sales/${editing.id}`, values);
          setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
        } else {
          const created = await apiClient.post<SalesOrder>('/sales', values);
          setOrders((prev) => [created, ...prev]);
        }
        setFormOpen(false);
        setEditing(null);
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [editing, t],
  );

  const confirmOrder = useCallback(
    async (order: SalesOrder) => {
      const ok = await confirm({
        title: t('sales.confirmOrder'),
        message: `${order.reference} — ${t('sales.confirmPrompt')}`,
        confirmLabel: t('sales.confirmOrder'),
        tone: 'primary',
      });
      if (!ok) return;
      try {
        const updated = await apiClient.post<SalesOrder>(`/sales/${order.id}/confirm`);
        setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
        setViewing((curr) => (curr?.id === updated.id ? updated : curr));
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [confirm, t],
  );

  const cancelOrder = useCallback(
    async (order: SalesOrder) => {
      const ok = await confirm({
        title: t('sales.cancelOrder'),
        message: `${order.reference} — ${t('sales.cancelPrompt')}`,
        confirmLabel: t('sales.cancelOrder'),
      });
      if (!ok) return;
      try {
        const updated = await apiClient.post<SalesOrder>(`/sales/${order.id}/cancel`);
        setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
        setViewing((curr) => (curr?.id === updated.id ? updated : curr));
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [confirm, t],
  );

  const createInvoiceFromOrder = useCallback(
    async (order: SalesOrder) => {
      try {
        await apiClient.post(`/invoicing/from-sales-order/${order.id}`);
        setOrders((prev) =>
          prev.map((o) => (o.id === order.id ? { ...o, invoicedStatus: 'invoiced' } : o)),
        );
        setViewing((curr) => (curr?.id === order.id ? { ...curr, invoicedStatus: 'invoiced' } : curr));
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [t],
  );

  const deleteOrder = useCallback(
    async (order: SalesOrder) => {
      const ok = await confirm({
        title: t('common.deleteConfirmTitle'),
        message: `${order.reference} — ${t('common.deleteConfirmMessage')}`,
        confirmLabel: t('common.delete'),
      });
      if (!ok) return;
      try {
        await apiClient.delete(`/sales/${order.id}`);
        setOrders((prev) => prev.filter((o) => o.id !== order.id));
        setViewing(null);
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
    orders: filteredOrders,
    clients,
    products,
    loading,
    error,
    clearError: () => setError(null),
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    formOpen,
    editing,
    openCreate: () => {
      setEditing(null);
      setFormOpen(true);
    },
    openEdit: (order: SalesOrder) => {
      setEditing(order);
      setFormOpen(true);
    },
    closeForm: () => {
      setFormOpen(false);
      setEditing(null);
    },
    viewing,
    openDetail: setViewing,
    closeDetail: () => setViewing(null),
    quickClientOpen,
    openQuickClient: () => setQuickClientOpen(true),
    closeQuickClient: () => setQuickClientOpen(false),
    createQuickClient,
    saveOrder,
    confirmOrder,
    cancelOrder,
    createInvoiceFromOrder,
    deleteOrder,
  };
}

