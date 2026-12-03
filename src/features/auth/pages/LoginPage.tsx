import { Link } from 'react-router-dom';
import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { AuthLayout } from '../components/AuthLayout';
import { useLoginForm } from '../hooks/useAuthForms';

export function LoginPage() {
  const { t } = useI18n();
  const { form, onSubmit, serverError, clearError } = useLoginForm();
  const { register, formState: { errors, isSubmitting } } = form;

  return (
    <AuthLayout title={t('auth.loginTitle')} subtitle={t('auth.loginSubtitle')}>
      {serverError && <AlertBanner message={serverError} onDismiss={clearError} />}

      <form onSubmit={onSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="form-field">
          <label className="form-label" htmlFor="login-email">{t('common.email')}</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            className={`input ${errors.email ? 'input-error' : ''}`}
            {...register('email')}
          />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>

        <div className="form-field">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label className="form-label" htmlFor="login-password">{t('auth.password')}</label>
            <Link to="/reset-password" style={{ fontSize: 12.5 }}>{t('auth.forgotPassword')}</Link>
          </div>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            className={`input ${errors.password ? 'input-error' : ''}`}
            {...register('password')}
          />
          {errors.password && <span className="field-error">{errors.password.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? t('common.loading') : t('auth.signIn')}
        </button>
      </form>

      <p style={{ fontSize: 13, color: 'var(--ink-secondary)', textAlign: 'center' }}>
        {t('auth.noAccount')} <Link to="/register">{t('auth.signUp')}</Link>
      </p>
    </AuthLayout>
  );
}

