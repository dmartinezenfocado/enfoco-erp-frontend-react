import { describe, expect, it } from 'vitest';
import { mapFirebaseAuthError } from '../firebaseError';

describe('mapFirebaseAuthError (anti-enumeration)', () => {
  it('collapses user-not-found, wrong-password, and invalid-credential into the same generic key', () => {
    expect(mapFirebaseAuthError({ code: 'auth/user-not-found' })).toBe('auth.error.invalidCredentials');
    expect(mapFirebaseAuthError({ code: 'auth/wrong-password' })).toBe('auth.error.invalidCredentials');
    expect(mapFirebaseAuthError({ code: 'auth/invalid-credential' })).toBe('auth.error.invalidCredentials');
  });

  it('maps rate limit and unknown errors safely', () => {
    expect(mapFirebaseAuthError({ code: 'auth/too-many-requests' })).toBe('auth.error.tooManyRequests');
    expect(mapFirebaseAuthError(new Error('network'))).toBe('auth.error.generic');
  });
});

