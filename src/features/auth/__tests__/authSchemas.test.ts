import { describe, expect, it } from 'vitest';
import { es, type TranslationKey } from '../../../core/i18n/es';
import { buildLoginSchema, buildRegisterSchema } from '../schemas/authSchemas';

const t = (key: TranslationKey) => es[key];

describe('auth Zod schemas', () => {
  it('enforces strong password rules and matching confirmation on registration', () => {
    const schema = buildRegisterSchema(t);

    const weak = schema.safeParse({
      email: 'dev@enfoco.do',
      password: 'weak',
      confirmPassword: 'weak',
    });
    expect(weak.success).toBe(false);

    const mismatch = schema.safeParse({
      email: 'dev@enfoco.do',
      password: 'StrongPassword1',
      confirmPassword: 'OtherPassword1',
    });
    expect(mismatch.success).toBe(false);

    const valid = schema.safeParse({
      email: 'dev@enfoco.do',
      password: 'StrongPassword1',
      confirmPassword: 'StrongPassword1',
    });
    expect(valid.success).toBe(true);
  });

  it('rejects malformed email addresses on login', () => {
    const schema = buildLoginSchema(t);
    expect(schema.safeParse({ email: 'not-an-email', password: 'secret' }).success).toBe(false);
    expect(schema.safeParse({ email: 'user@enfoco.do', password: 'secret' }).success).toBe(true);
  });
});

