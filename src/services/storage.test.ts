import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppError } from './errorHandler';

const uploadMock = vi.fn();
const removeMock = vi.fn();
const getPublicUrlMock = vi.fn();

const { authMock, fromMock } = vi.hoisted(() => ({
  authMock: {
    getUser: vi.fn(),
  },
  fromMock: vi.fn(),
}));

vi.mock('@/config/supabase', () => ({
  supabase: {
    auth: authMock,
    storage: {
      from: fromMock,
    },
  },
}));

import { storageService } from './storage';

describe('storageService guarded actions', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    authMock.getUser.mockResolvedValue({
      data: {
        user: {
          app_metadata: {},
          user_metadata: { role: 'manager' },
        },
      },
      error: null,
    });

    fromMock.mockReturnValue({
      upload: uploadMock,
      remove: removeMock,
      getPublicUrl: getPublicUrlMock,
    });
  });

  it('blocks upload for unauthorized role', async () => {
    authMock.getUser.mockResolvedValueOnce({
      data: {
        user: {
          app_metadata: {},
          user_metadata: { role: 'viewer' },
        },
      },
      error: null,
    });

    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });

    await expect(storageService.upload('files', 'hello.txt', file)).rejects.toBeInstanceOf(
      AppError,
    );

    expect(uploadMock).not.toHaveBeenCalled();
  });

  it('allows upload for manager role', async () => {
    uploadMock.mockResolvedValueOnce({
      data: { path: 'hello.txt', fullPath: 'files/hello.txt' },
      error: null,
    });

    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });

    await expect(storageService.upload('files', 'hello.txt', file)).resolves.toEqual({
      path: 'hello.txt',
      fullPath: 'files/hello.txt',
    });
  });

  it('blocks remove for unauthorized role', async () => {
    authMock.getUser.mockResolvedValueOnce({
      data: {
        user: {
          app_metadata: {},
          user_metadata: { role: 'analyst' },
        },
      },
      error: null,
    });

    await expect(storageService.remove('files', ['hello.txt'])).rejects.toBeInstanceOf(AppError);

    expect(removeMock).not.toHaveBeenCalled();
  });
});
