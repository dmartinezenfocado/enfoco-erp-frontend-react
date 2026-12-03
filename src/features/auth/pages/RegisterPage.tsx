import { Link } from 'react-router-dom';
import { useI18n } from '../../../core/i18n/useI18n';
import { AlertBanner } from '../../../shared/components/AlertBanner';
import { AuthLayout } from '../components/AuthLayout';
import { useRegisterForm } from '../hooks/useAuthForms';

export function RegisterPage() {
  const { t } = useI18n();
  const { form, onSubmit, serverError, clearError } = useRegisterForm();
  const { register, formState: { errors, isSubmitting } } = form;

  return (
    <AuthLayout title={t('auth.registerTitle')} subtitle={t('auth.registerSubtitle')}>
      {serverError && <AlertBanner message={serverError} onDismiss={clearError} />}

      <form onSubmit={onSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="form-field">
          <label className="form-label" htmlFor="reg-email">{t('common.email')}</label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            className={`input ${errors.email ? 'input-error' : ''}`}
            {...register('email')}
          />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="reg-password">{t('auth.password')}</label>
          <input
            id="reg-password"
            type="password"
            autoComplete="new-password"
            className={`input ${errors.password ? 'input-error' : ''}`}
            {...register('password')}
          />
          {errors.password && <span className="field-error">{errors.password.message}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="reg-confirm">{t('auth.confirmPassword')}</label>
          <input
            id="reg-confirm"
            type="password"
            autoComplete="new-password"
            className={`input ${errors.confirmPassword ? 'input-error' : ''}`}
            {...register('confirmPassword')}
          />
          {errors.confirmPassword && <span className="field-error">{errors.confirmPassword.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? t('common.loading') : t('auth.signUp')}
        </button>
      </form>

      <p style={{ fontSize: 13, color: 'var(--ink-secondary)', textAlign: 'center' }}>
        {t('auth.hasAccount')} <Link to="/login">{t('auth.signIn')}</Link>
      </p>
    </AuthLayout>
  );
}

