import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiClient, ApiRequestError } from '../../../core/api/apiClient';
import type { Employee } from '../../../core/types/erp';
import { useConfirm } from '../../../core/confirm/useConfirm';
import { useI18n } from '../../../core/i18n/useI18n';
import type { EmployeeFormValues } from '../schemas/employeeSchema';

export function useEmployees() {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [editing, setEditing] = useState<Employee | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.get<Employee[]>('/employees');
      setEmployees(data);
    } catch (err) {
      setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void loadEmployees();
  }, [loadEmployees]);

  const filteredEmployees = useMemo(() => {
    const q = search.trim().toLowerCase();
    return employees.filter((e) => {
      if (deptFilter !== 'all' && e.department !== deptFilter) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q)
      );
    });
  }, [employees, search, deptFilter]);

  const activePayroll = useMemo(
    () => employees.filter((e) => e.status === 'active').reduce((sum, e) => sum + e.salary, 0),
    [employees],
  );

  const saveEmployee = useCallback(
    async (values: EmployeeFormValues) => {
      setError(null);
      try {
        if (editing) {
          const updated = await apiClient.patch<Employee>(`/employees/${editing.id}`, values);
          setEmployees((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
        } else {
          const created = await apiClient.post<Employee>('/employees', values);
          setEmployees((prev) => [created, ...prev]);
        }
        setFormOpen(false);
        setEditing(null);
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [editing, t],
  );

  const deleteEmployee = useCallback(
    async (employee: Employee) => {
      const ok = await confirm({
        title: t('common.deleteConfirmTitle'),
        message: `${employee.name} — ${t('common.deleteConfirmMessage')}`,
        confirmLabel: t('common.delete'),
      });
      if (!ok) return;
      try {
        await apiClient.delete(`/employees/${employee.id}`);
        setEmployees((prev) => prev.filter((e) => e.id !== employee.id));
      } catch (err) {
        setError(err instanceof ApiRequestError ? err.message : t('common.unexpectedError'));
      }
    },
    [confirm, t],
  );

  return {
    employees: filteredEmployees,
    totalCount: employees.length,
    activePayroll,
    loading,
    error,
    clearError: () => setError(null),
    search,
    setSearch,
    deptFilter,
    setDeptFilter,
    editing,
    formOpen,
    openCreate: () => {
      setEditing(null);
      setFormOpen(true);
    },
    openEdit: (employee: Employee) => {
      setEditing(employee);
      setFormOpen(true);
    },
    closeForm: () => {
      setFormOpen(false);
      setEditing(null);
    },
    saveEmployee,
    deleteEmployee,
  };
}

