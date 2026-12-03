import { z } from 'zod';
import type { TranslationKey } from '../../../core/i18n/es';
import { buildLineItemSchema } from '../../../shared/schemas/lineItemSchema';

export function buildPurchasingOrderSchema(t: (key: TranslationKey) => string) {
  return z.object({
    supplier: z.string().trim().min(1, t('validation.required')).max(150),
    date: z.string().trim().min(1, t('validation.required')),
    purchaser: z.string().trim().max(150),
    items: z.array(buildLineItemSchema(t)).min(1, t('validation.minOneItem')),
  });
}

export type PurchasingOrderFormValues = z.infer<ReturnType<typeof buildPurchasingOrderSchema>>;
