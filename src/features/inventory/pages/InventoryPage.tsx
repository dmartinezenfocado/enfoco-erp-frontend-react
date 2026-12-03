import { AlertTriangle, DollarSign, Package, Plus } from 'lucide-react';
import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { EmptyState } from '../../../shared/components/EmptyState';
import { KpiCard } from '../../../shared/components/KpiCard';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchFilterBar } from '../../../shared/components/SearchFilterBar';
import { Spinner } from '../../../shared/components/Spinner';
import { ProductCard } from '../components/ProductCard';
import { ProductFormModal } from '../components/ProductFormModal';
import { StockAdjustModal } from '../components/StockAdjustModal';
import { useInventory } from '../hooks/useInventory';
import { PRODUCT_CATEGORIES } from '../schemas/inventorySchema';

export function InventoryPage() {
  const { t, formatCurrency } = useI18n();
  const state = useInventory();

  return (
    <>
      <PageHeader
        title={t('inventory.title')}
        subtitle={t('inventory.subtitle')}
        actions={
          <button type="button" className="btn btn-primary" onClick={state.openCreate}>
            <Plus size={16} /> {t('inventory.newProduct')}
          </button>
        }
      />

      {state.error && <AlertBanner message={state.error} onDismiss={state.clearError} />}

      <div className="kpi-grid">
        <KpiCard label={t('inventory.title')} value={state.summary.total} icon={<Package size={20} />} accent="info" />
        <KpiCard
          label={t('inventory.lowStock')}
          value={state.summary.lowStock}
          icon={<AlertTriangle size={20} />}
          accent={state.summary.lowStock > 0 ? 'danger' : 'brand'}
        />
        <KpiCard
          label={t('inventory.totalValuation')}
          value={formatCurrency(state.summary.valuation)}
          icon={<DollarSign size={20} />}
          accent="brand"
        />
      </div>

      <SearchFilterBar
        query={state.search}
        onQueryChange={state.setSearch}
        activeFilter={state.categoryFilter}
        onFilterChange={state.setCategoryFilter}
        filters={[
          { value: 'all', label: t('common.all') },
          { value: 'low_stock', label: t('inventory.lowStockOnly') },
          ...PRODUCT_CATEGORIES.map((c) => ({ value: c, label: c })),
        ]}
      />

      {state.loading ? (
        <Spinner label={t('common.loading')} />
      ) : state.products.length === 0 ? (
        <EmptyState title={t('common.noResults')} />
      ) : (
        <div className="cards-grid">
          {state.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={state.openEdit}
              onAdjust={state.openAdjust}
              onDelete={(p) => void state.deleteProduct(p)}
            />
          ))}
        </div>
      )}

      <ProductFormModal
        open={state.formOpen}
        editing={state.editing}
        onClose={state.closeForm}
        onSubmit={state.saveProduct}
      />

      <StockAdjustModal
        product={state.adjusting}
        onClose={state.closeAdjust}
        onSubmit={state.adjustStock}
      />
    </>
  );
}

