import { DollarSign, Plus, Users } from 'lucide-react';
import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { EmptyState } from '../../../shared/components/EmptyState';
import { KpiCard } from '../../../shared/components/KpiCard';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchFilterBar } from '../../../shared/components/SearchFilterBar';
import { Spinner } from '../../../shared/components/Spinner';
import { EmployeeCard } from '../components/EmployeeCard';
import { EmployeeFormModal } from '../components/EmployeeFormModal';
import { useEmployees } from '../hooks/useEmployees';
import { EMPLOYEE_DEPARTMENTS } from '../schemas/employeeSchema';

export function EmployeesPage() {
  const { t, formatCurrency } = useI18n();
  const state = useEmployees();

  return (
    <>
      <PageHeader
        title={t('employees.title')}
        subtitle={t('employees.subtitle')}
        actions={
          <button type="button" className="btn btn-primary" onClick={state.openCreate}>
            <Plus size={16} /> {t('employees.newEmployee')}
          </button>
        }
      />

      {state.error && <AlertBanner message={state.error} onDismiss={state.clearError} />}

      <div className="kpi-grid">
        <KpiCard label={t('employees.title')} value={state.totalCount} icon={<Users size={20} />} accent="info" />
        <KpiCard label={t('employees.totalPayroll')} value={formatCurrency(state.activePayroll)} icon={<DollarSign size={20} />} accent="brand" />
      </div>

      <SearchFilterBar
        query={state.search}
        onQueryChange={state.setSearch}
        activeFilter={state.deptFilter}
        onFilterChange={state.setDeptFilter}
        filters={[
          { value: 'all', label: t('common.all') },
          ...EMPLOYEE_DEPARTMENTS.map((d) => ({ value: d, label: d })),
        ]}
      />

      {state.loading ? (
        <Spinner label={t('common.loading')} />
      ) : state.employees.length === 0 ? (
        <EmptyState title={t('common.noResults')} />
      ) : (
        <div className="cards-grid">
          {state.employees.map((emp) => (
            <EmployeeCard
              key={emp.id}
              employee={emp}
              onEdit={state.openEdit}
              onDelete={(e) => void state.deleteEmployee(e)}
            />
          ))}
        </div>
      )}

      <EmployeeFormModal
        open={state.formOpen}
        editing={state.editing}
        onClose={state.closeForm}
        onSubmit={state.saveEmployee}
      />
    </>
  );
}

