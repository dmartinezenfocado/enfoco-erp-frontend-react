import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { es } from '../es';
import { en } from '../en';
import { I18nProvider } from '../I18nProvider';
import { useI18n } from '../useI18n';
import { LanguageSwitcher } from '../../../shared/components/LanguageSwitcher';

function Probe() {
  const { t } = useI18n();
  return (
    <div>
      <LanguageSwitcher />
      <p data-testid="greeting">{t('dashboard.title')}</p>
    </div>
  );
}

describe('i18n provider and dictionaries', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('keeps ES and EN dictionaries in 100% key parity with non-empty values', () => {
    const esKeys = Object.keys(es).sort();
    const enKeys = Object.keys(en).sort();
    expect(enKeys).toEqual(esKeys);
    for (const key of esKeys) {
      expect(es[key as keyof typeof es].trim().length).toBeGreaterThan(0);
      expect(en[key as keyof typeof en].trim().length).toBeGreaterThan(0);
    }
  });

  it('switches language dynamically and synchronizes <html lang> and localStorage', async () => {
    const user = userEvent.setup();
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByTestId('greeting')).toHaveTextContent('Executive Dashboard');
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('enfoco_react_locale')).toBe('en');

    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(screen.getByTestId('greeting')).toHaveTextContent('Panel General');
    expect(document.documentElement.lang).toBe('es');
  });
});

