import { signOut } from 'firebase/auth';
import { env } from '../config/env';
import { getFirebaseAuth } from '../firebase/firebase';

export interface ApiEnvelope<T> {
  succeeded: boolean;
  message?: string | null;
  errors?: string[] | null;
  data?: T;
}

export class ApiRequestError extends Error {
  readonly status: number;
  readonly errors: string[];

  constructor(message: string, status: number, errors: string[] = []) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
    this.errors = errors;
  }
}

export function isTrustedApiUrl(url: string): boolean {
  if (url.startsWith('/api/')) {
    return true;
  }
  try {
    const target = new URL(url);
    const configured = new URL(env.apiBaseUrl);
    return target.origin === configured.origin && target.pathname.startsWith(configured.pathname);
  } catch {
    return false;
  }
}

async function resolveBearerToken(url: string): Promise<string | null> {
  if (!isTrustedApiUrl(url)) {
    return null;
  }
  const user = getFirebaseAuth().currentUser;
  if (!user) {
    return null;
  }
  return user.getIdToken();
}

export async function apiRequest<T>(
  path: string,
  options: Omit<RequestInit, 'body'> & { body?: unknown } = {},
): Promise<T> {
  const url = path.startsWith('http')
    ? path
    : `${env.apiBaseUrl}${path.startsWith('/') ? path : `/${path}`}`;

  const headers = new Headers(options.headers);
  if (options.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const token = await resolveBearerToken(url);
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  if (response.status === 401) {
    try {
      await signOut(getFirebaseAuth());
    } catch {
      // Ignore sign-out cleanup failures during 401 recovery
    }
    if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
      window.location.assign('/login');
    }
    throw new ApiRequestError('Session expired. Please sign in again.', 401);
  }

  const rawText = await response.text();
  const parsed = rawText ? (JSON.parse(rawText) as ApiEnvelope<T> | T) : undefined;

  if (!response.ok) {
    const envelope = parsed as ApiEnvelope<T> | undefined;
    const msg =
      envelope?.errors?.[0] ??
      envelope?.message ??
      `Request failed with status ${response.status}`;
    throw new ApiRequestError(msg, response.status, envelope?.errors ?? []);
  }

  if (parsed && typeof parsed === 'object' && 'succeeded' in parsed && 'data' in parsed) {
    return (parsed as ApiEnvelope<T>).data as T;
  }

  return parsed as T;
}

export const apiClient = {
  get: <T>(path: string) => apiRequest<T>(path, { method: 'GET' }),
  post: <T>(path: string, body?: unknown) => apiRequest<T>(path, { method: 'POST', body }),
  patch: <T>(path: string, body?: unknown) => apiRequest<T>(path, { method: 'PATCH', body }),
  delete: <T>(path: string) => apiRequest<T>(path, { method: 'DELETE' }),
};

