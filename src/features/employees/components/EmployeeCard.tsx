import { Mail, Pencil, Phone, Trash2 } from 'lucide-react';
import type { Employee, EmployeeStatus } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { StatusBadge, type BadgeTone } from '../../../shared/components/StatusBadge';

const STATUS_TONE: Record<EmployeeStatus, BadgeTone> = {
  active: 'success',
  vacation: 'warning',
  inactive: 'neutral',
};

interface EmployeeCardProps {
  employee: Employee;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

export function EmployeeCard({ employee, onEdit, onDelete }: EmployeeCardProps) {
  const { t, formatCurrency } = useI18n();
  const initials = employee.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  return (
    <article className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'var(--bg-sidebar)',
              color: '#ffffff',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 700,
              fontSize: 13,
              flexShrink: 0,
            }}
          >
            {initials || 'E'}
          </div>
          <div>
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>{employee.name}</h3>
            <span style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
              {employee.role} · {employee.department}
            </span>
          </div>
        </div>
        <StatusBadge label={t(`employees.status.${employee.status}`)} tone={STATUS_TONE[employee.status]} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--ink-secondary)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Mail size={14} aria-hidden="true" /> <span>{employee.email}</span>
        </div>
        {employee.phone && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Phone size={14} aria-hidden="true" /> <span>{employee.phone}</span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--border-color)' }}>
        <span className="mono" style={{ fontWeight: 700, color: 'var(--brand-700)' }}>
          {formatCurrency(employee.salary)}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onEdit(employee)}>
            <Pencil size={13} /> {t('common.edit')}
          </button>
          <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(employee)} aria-label={t('common.delete')}>
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </article>
  );
}

