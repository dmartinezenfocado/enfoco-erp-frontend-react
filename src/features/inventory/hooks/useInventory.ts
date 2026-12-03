import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiClient, ApiRequestError } from '../../../core/api/apiClient';
import type { Product } from '../../../core/types/erp';
import { useConfirm } from '../../../core/confirm/useConfirm';
import { useI18n } from '../../../core/i18n/useI18n';
import type { ProductFormValues } from '../schemas/inventorySchema';

export function useInventory() {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [editing, setEditing] = useState<Product | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [adjusting, setAdjusting] = useState<Product | null>(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.get<Product[]>('/inventory');
      setProducts(data);
    } catch (err) {
      setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter === 'low_stock' && p.stock > p.minStock) return false;
      if (categoryFilter !== 'all' && categoryFilter !== 'low_stock' && p.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
    });
  }, [products, search, categoryFilter]);

  const summary = useMemo(() => {
    const lowStock = products.filter((p) => p.stock <= p.minStock).length;
    const valuation = products.reduce((sum, p) => sum + p.stock * p.cost, 0);
    return { total: products.length, lowStock, valuation };
  }, [products]);

  const saveProduct = useCallback(
    async (values: ProductFormValues) => {
      setError(null);
      try {
        if (editing) {
          const updated = await apiClient.patch<Product>(`/inventory/${editing.id}`, values);
          setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
        } else {
          const created = await apiClient.post<Product>('/inventory', values);
          setProducts((prev) => [created, ...prev]);
        }
        setFormOpen(false);
        setEditing(null);
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [editing, t],
  );

  const adjustStock = useCallback(
    async (product: Product, delta: number) => {
      setError(null);
      try {
        const updated = await apiClient.post<Product>(`/inventory/${product.id}/adjust-stock`, { delta });
        setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
        setAdjusting(null);
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [t],
  );

  const deleteProduct = useCallback(
    async (product: Product) => {
      const ok = await confirm({
        title: t('common.deleteConfirmTitle'),
        message: `${product.name} (${product.sku}) — ${t('common.deleteConfirmMessage')}`,
        confirmLabel: t('common.delete'),
      });
      if (!ok) return;
      try {
        await apiClient.delete(`/inventory/${product.id}`);
        setProducts((prev) => prev.filter((p) => p.id !== product.id));
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [confirm, t],
  );

  return {
    products: filteredProducts,
    summary,
    loading,
    error,
    clearError: () => setError(null),
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    editing,
    formOpen,
    openCreate: () => {
      setEditing(null);
      setFormOpen(true);
    },
    openEdit: (product: Product) => {
      setEditing(product);
      setFormOpen(true);
    },
    closeForm: () => {
      setFormOpen(false);
      setEditing(null);
    },
    adjusting,
    openAdjust: setAdjusting,
    closeAdjust: () => setAdjusting(null),
    saveProduct,
    adjustStock,
    deleteProduct,
  };
}

