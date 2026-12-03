import { z } from 'zod';
import type { TranslationKey } from '../../../core/i18n/es';

export const PRODUCT_CATEGORIES = [
  'Hardware',
  'Licencias',
  'Servicios',
  'Consumibles',
  'Otros',
] as const;

export function buildProductSchema(t: (key: TranslationKey) => string) {
  return z.object({
    name: z.string().trim().min(1, t('validation.required')).max(150),
    sku: z.string().trim().min(1, t('validation.required')).max(64),
    category: z.enum(PRODUCT_CATEGORIES),
    price: z.coerce.number().min(0, t('validation.minPositive')),
    cost: z.coerce.number().min(0, t('validation.minPositive')),
    stock: z.coerce.number().int().min(0, t('validation.minPositive')),
    minStock: z.coerce.number().int().min(0, t('validation.minPositive')),
    description: z.string().trim().max(500),
  });
}

export function buildStockAdjustSchema(t: (key: TranslationKey) => string) {
  return z.object({
    delta: z.coerce
      .number()
      .int()
      .refine((v) => v !== 0, { message: t('validation.required') }),
  });
}

export type ProductFormValues = z.infer<ReturnType<typeof buildProductSchema>>;
export type StockAdjustFormValues = z.infer<ReturnType<typeof buildStockAdjustSchema>>;
