import { z } from 'zod';

export const CURRENCIES = ['DOP', 'USD', 'EUR'] as const;

export const settingsSchema = z.object({
  companyName: z.string().trim().max(150),
  rnc: z.string().trim().max(50),
  address: z.string().trim().max(250),
  phone: z.string().trim().max(50),
  currency: z.enum(CURRENCIES),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;
