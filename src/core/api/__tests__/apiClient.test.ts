import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiClient, isTrustedApiUrl } from '../apiClient';

const mockGetIdToken = vi.fn<() => Promise<string>>();
const mockSignOut = vi.fn<() => Promise<void>>();

vi.mock('firebase/auth', () => ({
  signOut: () => mockSignOut(),
}));

vi.mock('../../firebase/firebase', () => ({
  getFirebaseAuth: () => ({
    currentUser: {
      getIdToken: () => mockGetIdToken(),
    },
  }),
}));

describe('apiClient security and envelope handling', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    mockGetIdToken.mockReset();
    mockSignOut.mockReset();
  });

  it('scopes JWT token attachment strictly to the configured API origin', () => {
    expect(isTrustedApiUrl('http://localhost:5000/api/v1/clients')).toBe(true);
    expect(isTrustedApiUrl('/api/v1/clients')).toBe(true);
    expect(isTrustedApiUrl('https://evil.example.com/api/v1/clients')).toBe(false);
    expect(isTrustedApiUrl('http://localhost:5000/other/path')).toBe(false);
  });

  it('attaches Bearer token for trusted API calls and unwraps .NET Response<T>.data', async () => {
    mockGetIdToken.mockResolvedValue('firebase-jwt-token');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ succeeded: true, data: [{ id: '1', name: 'Acme' }] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const result = await apiClient.get<Array<{ id: string; name: string }>>('/clients');

    expect(result).toEqual([{ id: '1', name: 'Acme' }]);
    const [, init] = fetchSpy.mock.calls[0];
    const headers = init?.headers as Headers;
    expect(headers.get('Authorization')).toBe('Bearer firebase-jwt-token');
  });

  it('does NOT leak Bearer token to untrusted third-party URLs', async () => {
    mockGetIdToken.mockResolvedValue('secret-token');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );

    await apiClient.get('https://external-service.example.org/data');

    const [, init] = fetchSpy.mock.calls[0];
    const headers = init?.headers as Headers;
    expect(headers.get('Authorization')).toBeNull();
  });

  it('signs out the user on 401 Unauthorized responses', async () => {
    window.history.pushState({}, '', '/login');
    mockGetIdToken.mockResolvedValue('expired-token');
    mockSignOut.mockResolvedValue(undefined);
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ succeeded: false, message: 'Unauthorized' }), { status: 401 }),
    );

    await expect(apiClient.get('/clients')).rejects.toThrow('Session expired');
    expect(mockSignOut).toHaveBeenCalledTimes(1);
  });
});
