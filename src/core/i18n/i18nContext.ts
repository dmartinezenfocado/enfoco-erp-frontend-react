import { createContext } from 'react';
import type { Locale, TranslationKey } from './es';

export interface I18nContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (key: TranslationKey) => string;
  formatCurrency: (amount: number, currency?: string) => string;
}

export const I18nContext = createContext<I18nContextValue | null>(null);

