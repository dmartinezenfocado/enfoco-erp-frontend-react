import { z } from 'zod';
import type { TranslationKey } from '../../../core/i18n/es';

export function buildClientSchema(t: (key: TranslationKey) => string) {
  return z
    .object({
      clientType: z.enum(['company', 'individual']),
      companyName: z.string().trim().max(150),
      rnc: z.string().trim().max(50),
      contactPerson: z.string().trim().max(150),
      name: z.string().trim().max(150),
      documentId: z.string().trim().max(50),
      email: z
        .string()
        .trim()
        .max(150)
        .refine((v) => v === '' || z.string().email().safeParse(v).success, {
          message: t('validation.email'),
        }),
      phone: z.string().trim().max(50),
      address: z.string().trim().max(250),
    })
    .superRefine((data, ctx) => {
      if (data.clientType === 'company' && data.companyName.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: t('validation.required'),
          path: ['companyName'],
        });
      }
      if (data.clientType === 'individual' && data.name.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: t('validation.required'),
          path: ['name'],
        });
      }
    });
}

export type ClientFormValues = z.infer<ReturnType<typeof buildClientSchema>>;

export function getClientDisplayName(client: {
  clientType: string;
  companyName?: string | null;
  name?: string | null;
}): string {
  return (
    (client.clientType === 'company' ? client.companyName : client.name) ||
    client.companyName ||
    client.name ||
    '—'
  );
}
