import { z } from 'zod';
import type { TranslationKey } from '../../../core/i18n/es';

export const EMPLOYEE_DEPARTMENTS = [
  'Ventas',
  'Tecnología',
  'Finanzas',
  'Operaciones',
  'RRHH',
  'Marketing',
] as const;

export const EMPLOYEE_STATUSES = ['active', 'vacation', 'inactive'] as const;

export function buildEmployeeSchema(t: (key: TranslationKey) => string) {
  return z.object({
    name: z.string().trim().min(1, t('validation.required')).max(150),
    role: z.string().trim().min(1, t('validation.required')).max(120),
    department: z.enum(EMPLOYEE_DEPARTMENTS),
    email: z.string().trim().min(1, t('validation.required')).email(t('validation.email')).max(150),
    phone: z.string().trim().max(50),
    salary: z.coerce.number().min(0, t('validation.minPositive')),
    status: z.enum(EMPLOYEE_STATUSES),
  });
}

export type EmployeeFormValues = z.infer<ReturnType<typeof buildEmployeeSchema>>;
