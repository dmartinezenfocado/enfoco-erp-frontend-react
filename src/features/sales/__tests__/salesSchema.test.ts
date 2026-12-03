import { describe, expect, it } from 'vitest';
import { es, type TranslationKey } from '../../../core/i18n/es';
import { buildSalesOrderSchema } from '../schemas/salesSchema';

const t = (key: TranslationKey) => es[key];

describe('sales order Zod schema', () => {
  it('requires at least one valid line item with positive quantity', () => {
    const schema = buildSalesOrderSchema(t);

    const emptyItems = schema.safeParse({
      client: 'Acme',
      date: '2026-05-01',
      salesperson: 'Luis',
      items: [],
    });
    expect(emptyItems.success).toBe(false);

    const zeroQty = schema.safeParse({
      client: 'Acme',
      date: '2026-05-01',
      salesperson: 'Luis',
      items: [{ productId: 'p1', name: 'Monitor', qty: 0, price: 250 }],
    });
    expect(zeroQty.success).toBe(false);

    const valid = schema.safeParse({
      client: 'Acme',
      date: '2026-05-01',
      salesperson: 'Luis',
      items: [{ productId: 'p1', name: 'Monitor', qty: 2, price: 250 }],
    });
    expect(valid.success).toBe(true);
  });
});

