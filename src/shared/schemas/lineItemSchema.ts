import { z } from 'zod';
import type { TranslationKey } from '../../core/i18n/es';

export function buildLineItemSchema(t: (key: TranslationKey) => string) {
  return z.object({
    productId: z.string(),
    name: z.string().trim().min(1, t('validation.required')).max(150),
    qty: z.coerce.number().int().min(1, t('validation.positive')),
    price: z.coerce.number().min(0, t('validation.minPositive')),
  });
}

export interface LineItemFieldValues {
  items: Array<{
    productId: string;
    name: string;
    qty: number;
    price: number;
  }>;
}
