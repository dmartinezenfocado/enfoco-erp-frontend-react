import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Employee } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { Modal } from '../../../shared/components/Modal';
import {
  buildEmployeeSchema,
  EMPLOYEE_DEPARTMENTS,
  EMPLOYEE_STATUSES,
  type EmployeeFormValues,
} from '../schemas/employeeSchema';

interface EmployeeFormModalProps {
  open: boolean;
  editing: Employee | null;
  onClose: () => void;
  onSubmit: (values: EmployeeFormValues) => Promise<void>;
}

const EMPTY: EmployeeFormValues = {
  name: '',
  role: '',
  department: 'Ventas',
  email: '',
  phone: '',
  salary: 0,
  status: 'active',
};

export function EmployeeFormModal({ open, editing, onClose, onSubmit }: EmployeeFormModalProps) {
  const { t } = useI18n();
  const schema = useMemo(() => buildEmployeeSchema(t), [t]);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<EmployeeFormValues>({
    resolver: zodResolver(schema),
    defaultValues: EMPTY,
  });

  useEffect(() => {
    if (!open) return;
    reset(
      editing
        ? {
            name: editing.name,
            role: editing.role,
            department: editing.department,
            email: editing.email,
            phone: editing.phone,
            salary: editing.salary,
            status: editing.status,
          }
        : EMPTY,
    );
  }, [open, editing, reset]);

  return (
    <Modal
      open={open}
      title={editing ? t('employees.editEmployee') : t('employees.newEmployee')}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>{t('common.cancel')}</button>
          <button type="submit" form="employee-form" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? t('common.saving') : t('common.save')}
          </button>
        </>
      }
    >
      <form id="employee-form" onSubmit={handleSubmit(onSubmit)} className="form-grid" noValidate>
        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="emp-name">{t('employees.name')}</label>
          <input id="emp-name" className="input" {...register('name')} />
          {errors.name && <span className="field-error">{errors.name.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="emp-role">{t('employees.role')}</label>
          <input id="emp-role" className="input" {...register('role')} />
          {errors.role && <span className="field-error">{errors.role.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="emp-dept">{t('employees.department')}</label>
          <select id="emp-dept" className="select" {...register('department')}>
            {EMPLOYEE_DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="emp-email">{t('common.email')}</label>
          <input id="emp-email" type="email" className="input" {...register('email')} />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="emp-phone">{t('common.phone')}</label>
          <input id="emp-phone" className="input" {...register('phone')} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="emp-salary">{t('employees.salary')}</label>
          <input id="emp-salary" type="number" step="0.01" className="input mono" {...register('salary')} />
          {errors.salary && <span className="field-error">{errors.salary.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="emp-status">{t('common.status')}</label>
          <select id="emp-status" className="select" {...register('status')}>
            {EMPLOYEE_STATUSES.map((s) => <option key={s} value={s}>{t(`employees.status.${s}`)}</option>)}
          </select>
        </div>
      </form>
    </Modal>
  );
}

