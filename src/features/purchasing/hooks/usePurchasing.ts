import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiClient, ApiRequestError } from '../../../core/api/apiClient';
import type { Product, PurchasingOrder } from '../../../core/types/erp';
import { useConfirm } from '../../../core/confirm/useConfirm';
import { useI18n } from '../../../core/i18n/useI18n';
import type { PurchasingOrderFormValues } from '../schemas/purchasingSchema';

export function usePurchasing() {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [orders, setOrders] = useState<PurchasingOrder[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<PurchasingOrder | null>(null);
  const [viewing, setViewing] = useState<PurchasingOrder | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [ordersData, productsData] = await Promise.all([
        apiClient.get<PurchasingOrder[]>('/purchasing'),
        apiClient.get<Product[]>('/inventory'),
      ]);
      setOrders(ordersData);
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
      return o.reference.toLowerCase().includes(q) || o.supplier.toLowerCase().includes(q);
    });
  }, [orders, search, statusFilter]);

  const saveOrder = useCallback(
    async (values: PurchasingOrderFormValues) => {
      setError(null);
      try {
        if (editing) {
          const updated = await apiClient.patch<PurchasingOrder>(`/purchasing/${editing.id}`, values);
          setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
        } else {
          const created = await apiClient.post<PurchasingOrder>('/purchasing', values);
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

  const receiveOrder = useCallback(
    async (order: PurchasingOrder) => {
      const ok = await confirm({
        title: t('purchasing.receiveOrder'),
        message: `${order.reference} — ${t('purchasing.receivePrompt')}`,
        confirmLabel: t('purchasing.receiveOrder'),
        tone: 'primary',
      });
      if (!ok) return;
      try {
        const updated = await apiClient.post<PurchasingOrder>(`/purchasing/${order.id}/receive`);
        setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [confirm, t],
  );

  const cancelOrder = useCallback(
    async (order: PurchasingOrder) => {
      const ok = await confirm({
        title: t('purchasing.cancelOrder'),
        message: `${order.reference} — ${t('common.deleteConfirmMessage')}`,
        confirmLabel: t('purchasing.cancelOrder'),
      });
      if (!ok) return;
      try {
        const updated = await apiClient.post<PurchasingOrder>(`/purchasing/${order.id}/cancel`);
        setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [confirm, t],
  );

  const deleteOrder = useCallback(
    async (order: PurchasingOrder) => {
      const ok = await confirm({
        title: t('common.deleteConfirmTitle'),
        message: `${order.reference} — ${t('common.deleteConfirmMessage')}`,
        confirmLabel: t('common.delete'),
      });
      if (!ok) return;
      try {
        await apiClient.delete(`/purchasing/${order.id}`);
        setOrders((prev) => prev.filter((o) => o.id !== order.id));
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [confirm, t],
  );

  return {
    orders: filteredOrders,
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
    openEdit: (order: PurchasingOrder) => {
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
    saveOrder,
    receiveOrder,
    cancelOrder,
    deleteOrder,
  };
}

