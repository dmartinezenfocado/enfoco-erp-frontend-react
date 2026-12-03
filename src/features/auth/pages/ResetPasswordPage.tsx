import { Link } from 'react-router-dom';
import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { AuthLayout } from '../components/AuthLayout';
import { useResetPasswordForm } from '../hooks/useAuthForms';

export function ResetPasswordPage() {
  const { t } = useI18n();
  const { form, onSubmit, sent } = useResetPasswordForm();
  const { register, formState: { errors, isSubmitting } } = form;

  return (
    <AuthLayout title={t('auth.resetTitle')} subtitle={t('auth.resetSubtitle')}>
      {sent ? (
        <AlertBanner tone="success" message={t('auth.resetSent')} />
      ) : (
        <form onSubmit={onSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-field">
            <label className="form-label" htmlFor="reset-email">{t('common.email')}</label>
            <input
              id="reset-email"
              type="email"
              autoComplete="email"
              className={`input ${errors.email ? 'input-error' : ''}`}
              {...register('email')}
            />
            {errors.email && <span className="field-error">{errors.email.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? t('common.loading') : t('auth.sendResetLink')}
          </button>
        </form>
      )}

      <p style={{ fontSize: 13, textAlign: 'center' }}>
        <Link to="/login">{t('auth.backToLogin')}</Link>
      </p>
    </AuthLayout>
  );
}

