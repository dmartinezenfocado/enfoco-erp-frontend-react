import { z } from 'zod';
import type { TranslationKey } from '../../../core/i18n/es';

const STRONG_PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

export function buildLoginSchema(t: (key: TranslationKey) => string) {
  return z.object({
    email: z.string().trim().min(1, t('validation.required')).email(t('validation.email')),
    password: z.string().min(1, t('validation.required')),
  });
}

export function buildRegisterSchema(t: (key: TranslationKey) => string) {
  return z
    .object({
      email: z.string().trim().min(1, t('validation.required')).email(t('validation.email')),
      password: z
        .string()
        .min(8, t('validation.passwordMin'))
        .regex(STRONG_PASSWORD_REGEX, t('validation.passwordStrength')),
      confirmPassword: z.string().min(1, t('validation.required')),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('validation.passwordMismatch'),
      path: ['confirmPassword'],
    });
}

export function buildResetPasswordSchema(t: (key: TranslationKey) => string) {
  return z.object({
    email: z.string().trim().min(1, t('validation.required')).email(t('validation.email')),
  });
}

export type LoginFormValues = z.infer<ReturnType<typeof buildLoginSchema>>;
export type RegisterFormValues = z.infer<ReturnType<typeof buildRegisterSchema>>;
export type ResetPasswordFormValues = z.infer<ReturnType<typeof buildResetPasswordSchema>>;

