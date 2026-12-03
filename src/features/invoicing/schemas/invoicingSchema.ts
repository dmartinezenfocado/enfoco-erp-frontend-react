import { z } from 'zod';
import type { TranslationKey } from '../../../core/i18n/es';
import { buildLineItemSchema } from '../../../shared/schemas/lineItemSchema';

export function buildInvoiceSchema(t: (key: TranslationKey) => string) {
  return z.object({
    client: z.string().trim().min(1, t('validation.required')).max(150),
    date: z.string().trim().min(1, t('validation.required')),
    dueDate: z.string().trim().min(1, t('validation.required')),
    items: z.array(buildLineItemSchema(t)).min(1, t('validation.minOneItem')),
  });
}

export function buildPaymentSchema(t: (key: TranslationKey) => string) {
  return z.object({
    amount: z.coerce.number().gt(0, t('validation.positive')),
  });
}

export type InvoiceFormValues = z.infer<ReturnType<typeof buildInvoiceSchema>>;
export type PaymentFormValues = z.infer<ReturnType<typeof buildPaymentSchema>>;

