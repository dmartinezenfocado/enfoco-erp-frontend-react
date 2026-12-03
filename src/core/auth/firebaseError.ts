import type { FirebaseError } from 'firebase/app';
import type { TranslationKey } from '../i18n/es';

/**
 * Maps Firebase Auth error codes to safe, non-enumerating translation keys.
 * Login failures intentionally collapse user-not-found and wrong-password
 * into a single generic invalid-credentials message.
 */
export function mapFirebaseAuthError(error: unknown): TranslationKey {
  const code = (error as Partial<FirebaseError> | null)?.code;
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-email':
      return 'auth.error.invalidCredentials';
    case 'auth/email-already-in-use':
      return 'auth.error.emailInUse';
    case 'auth/too-many-requests':
      return 'auth.error.tooManyRequests';
    case 'auth/weak-password':
      return 'auth.error.weakPassword';
    default:
      return 'auth.error.generic';
  }
}

