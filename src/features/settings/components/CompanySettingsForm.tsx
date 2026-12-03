import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { CompanySettings } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { CURRENCIES, settingsSchema, type SettingsFormValues } from '../schemas/settingsSchema';

interface CompanySettingsFormProps {
  settings: CompanySettings | null;
  onSubmit: (values: SettingsFormValues) => Promise<void>;
}

export function CompanySettingsForm({ settings, onSubmit }: CompanySettingsFormProps) {
  const { t } = useI18n();
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: { companyName: '', rnc: '', address: '', phone: '', currency: 'DOP' },
  });

  useEffect(() => {
    if (!settings) return;
    reset({
      companyName: settings.companyName,
      rnc: settings.rnc,
      address: settings.address,
      phone: settings.phone,
      currency: settings.currency,
    });
  }, [settings, reset]);

  return (
    <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h2 style={{ fontSize: 16, fontWeight: 700 }}>{t('settings.companyTitle')}</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="form-grid" noValidate>
        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="set-company">{t('clients.companyName')}</label>
          <input id="set-company" className="input" {...register('companyName')} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="set-rnc">{t('clients.rnc')}</label>
          <input id="set-rnc" className="input mono" {...register('rnc')} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="set-currency">{t('settings.currency')}</label>
          <select id="set-currency" className="select" {...register('currency')}>
            {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="set-phone">{t('common.phone')}</label>
          <input id="set-phone" className="input" {...register('phone')} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="set-address">{t('common.address')}</label>
          <input id="set-address" className="input" {...register('address')} />
        </div>
        <div className="form-field form-field-full" style={{ alignItems: 'flex-end' }}>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? t('common.saving') : t('common.save')}
          </button>
        </div>
      </form>
    </section>
  );
}

