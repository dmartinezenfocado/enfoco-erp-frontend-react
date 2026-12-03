import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../core/auth/useAuth';
import { useI18n } from '../../../core/i18n/useI18n';
import { mapFirebaseAuthError } from '../../../core/auth/firebaseError';
import {
  buildLoginSchema,
  buildRegisterSchema,
  buildResetPasswordSchema,
  type LoginFormValues,
  type RegisterFormValues,
  type ResetPasswordFormValues,
} from '../schemas/authSchemas';

export function useLoginForm() {
  const { login } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const schema = useMemo(() => buildLoginSchema(t), [t]);
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setServerError(null);
    try {
      await login(values.email, values.password);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setServerError(t(mapFirebaseAuthError(error)));
    }
  });

  return { form, onSubmit, serverError, clearError: () => setServerError(null) };
}

export function useRegisterForm() {
  const { register: registerUser } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const schema = useMemo(() => buildRegisterSchema(t), [t]);
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setServerError(null);
    try {
      await registerUser(values.email, values.password);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setServerError(t(mapFirebaseAuthError(error)));
    }
  });

  return { form, onSubmit, serverError, clearError: () => setServerError(null) };
}

export function useResetPasswordForm() {
  const { sendPasswordReset } = useAuth();
  const { t } = useI18n();
  const [sent, setSent] = useState(false);

  const schema = useMemo(() => buildResetPasswordSchema(t), [t]);
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await sendPasswordReset(values.email);
    } catch {
      // Anti-enumeration: always display generic confirmation regardless of account existence
    } finally {
      setSent(true);
    }
  });

  return { form, onSubmit, sent };
}

