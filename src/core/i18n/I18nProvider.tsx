import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { es, type Locale, type TranslationKey } from './es';
import { en } from './en';
import { I18nContext } from './i18nContext';

const STORAGE_KEY = 'enfoco_react_locale';

const DICTIONARIES: Record<Locale, Record<TranslationKey, string>> = { es, en };

function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'es';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'es' || stored === 'en') return stored;
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const t = useCallback(
    (key: TranslationKey): string => DICTIONARIES[locale][key] ?? key,
    [locale],
  );

  const formatCurrency = useCallback(
    (amount: number, currency = 'DOP'): string => {
      const tag = locale === 'es' ? 'es-DO' : 'en-US';
      return new Intl.NumberFormat(tag, {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
      }).format(amount);
    },
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, t, formatCurrency }),
    [locale, setLocale, t, formatCurrency],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

