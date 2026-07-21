import { describe, expect, it, vi, beforeEach } from 'vitest';
import { AppError } from '@/services/errorHandler';

const { authMock } = vi.hoisted(() => ({
  authMock: {
    signInWithPassword: vi.fn(),
    signOut: vi.fn(),
    getUser: vi.fn(),
    getSession: vi.fn(),
    resetPasswordForEmail: vi.fn(),
    updateUser: vi.fn(),
  },
}));

vi.mock('@/config/supabase', () => ({
  supabase: {
    auth: authMock,
  },
}));

import { authService } from './authService';

describe('authService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    authMock.getUser.mockResolvedValue({
      data: {
        user: {
          app_metadata: {},
          user_metadata: { role: 'viewer' },
        },
      },
      error: null,
    });
  });

  it('throws AppError when sign in fails', async () => {
    authMock.signInWithPassword.mockResolvedValueOnce({
      error: { message: 'Invalid credentials' },
    });

    await expect(
      authService.signInWithPassword('test@example.com', '123456'),
    ).rejects.toBeInstanceOf(AppError);
  });

  it('throws AppError when sign out fails', async () => {
    authMock.signOut.mockResolvedValueOnce({
      error: { message: 'Network error' },
    });

    await expect(authService.signOut()).rejects.toBeInstanceOf(AppError);
  });

  it('throws AppError when sign out permission is denied', async () => {
    authMock.getUser.mockResolvedValueOnce({
      data: { user: null },
      error: null,
    });

    await expect(authService.signOut()).rejects.toBeInstanceOf(AppError);
  });

  it('throws AppError when getSession fails', async () => {
    authMock.getSession.mockResolvedValueOnce({
      data: { session: null },
      error: { message: 'Session error' },
    });

    await expect(authService.getSession()).rejects.toBeInstanceOf(AppError);
  });

  it('returns session when getSession succeeds', async () => {
    const session = { access_token: 'token' };
    authMock.getSession.mockResolvedValueOnce({
      data: { session },
      error: null,
    });

    await expect(authService.getSession()).resolves.toEqual(session);
  });

  it('throws AppError when password reset request fails', async () => {
    authMock.resetPasswordForEmail.mockResolvedValueOnce({
      error: { message: 'Reset failed' },
    });

    await expect(authService.requestPasswordReset('test@example.com')).rejects.toBeInstanceOf(
      AppError,
    );
  });

  it('throws AppError when password update fails', async () => {
    authMock.updateUser.mockResolvedValueOnce({
      error: { message: 'Update failed' },
    });

    await expect(authService.updatePassword('newPassword123')).rejects.toBeInstanceOf(AppError);
  });

  it('throws AppError when password update permission is denied', async () => {
    authMock.getUser.mockResolvedValueOnce({
      data: { user: null },
      error: null,
    });

    await expect(authService.updatePassword('newPassword123')).rejects.toBeInstanceOf(AppError);
  });
});
