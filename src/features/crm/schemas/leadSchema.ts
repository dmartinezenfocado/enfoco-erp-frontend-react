import { z } from 'zod';
import type { TranslationKey } from '../../../core/i18n/es';

export function buildLeadSchema(t: (key: TranslationKey) => string) {
  return z.object({
    title: z.string().trim().min(1, t('validation.required')).max(150),
    company: z.string().trim().max(150),
    value: z.coerce.number().min(0, t('validation.minPositive')),
    status: z.enum(['nuevo', 'calificado', 'propuesta', 'ganado']),
    tagsInput: z.string().trim(),
    email: z
      .string()
      .trim()
      .max(150)
      .refine((v) => v === '' || z.string().email().safeParse(v).success, {
        message: t('validation.email'),
      }),
    phone: z.string().trim().max(50),
  });
}

export function buildLeadNoteSchema(t: (key: TranslationKey) => string) {
  return z.object({
    text: z.string().trim().min(1, t('validation.required')).max(1000),
  });
}

export type LeadFormValues = z.infer<ReturnType<typeof buildLeadSchema>>;
export type LeadNoteFormValues = z.infer<ReturnType<typeof buildLeadNoteSchema>>;
