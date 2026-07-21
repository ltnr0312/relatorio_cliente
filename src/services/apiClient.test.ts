import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppError } from './errorHandler';

const { authMock } = vi.hoisted(() => ({
  authMock: {
    getSession: vi.fn(),
    getUser: vi.fn(),
  },
}));

vi.mock('@/config/supabase', () => ({
  supabase: {
    auth: authMock,
  },
}));

import { apiClient } from './apiClient';

describe('apiClient guarded actions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    authMock.getSession.mockResolvedValue({
      data: { session: { access_token: 'token' } },
    });

    authMock.getUser.mockResolvedValue({
      data: {
        user: {
          app_metadata: {},
          user_metadata: { role: 'admin' },
        },
      },
      error: null,
    });

    vi.stubGlobal('fetch', vi.fn());
  });

  it('allows get requests without action guard', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { id: '1' } }),
    } as Response);

    const response = await apiClient.get<{ id: string }>('/resource', { retries: 0 });

    expect(response.data).toEqual({ id: '1' });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('blocks post requests when user is not authorized', async () => {
    authMock.getUser.mockResolvedValueOnce({
      data: {
        user: {
          app_metadata: {},
          user_metadata: { role: 'viewer' },
        },
      },
      error: null,
    });

    await expect(apiClient.post('/resource', { name: 'x' }, { retries: 0 })).rejects.toBeInstanceOf(
      AppError,
    );

    expect(fetch).not.toHaveBeenCalled();
  });

  it('allows delete for manager role', async () => {
    authMock.getUser.mockResolvedValueOnce({
      data: {
        user: {
          app_metadata: {},
          user_metadata: { role: 'manager' },
        },
      },
      error: null,
    });

    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: null }),
    } as Response);

    await expect(apiClient.delete('/resource/1', { retries: 0 })).resolves.toEqual({ data: null });
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
