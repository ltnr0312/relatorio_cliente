import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppError } from './errorHandler';

const { warnMock, errorMock, authMock } = vi.hoisted(() => ({
  warnMock: vi.fn(),
  errorMock: vi.fn(),
  authMock: {
    getUser: vi.fn(),
  },
}));

vi.mock('@/config/supabase', () => ({
  supabase: {
    auth: authMock,
  },
}));

vi.mock('./logger', () => ({
  logger: {
    withContext: () => ({
      warn: warnMock,
      error: errorMock,
    }),
  },
}));

import {
  assertCurrentUserCanPerform,
  getDeniedActionMetricsSnapshot,
  resetDeniedActionMetrics,
} from './authorizationGuard';

describe('authorizationGuard denied-action telemetry', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetDeniedActionMetrics();
  });

  it('emits redacted denied-action event and throws AppError', async () => {
    authMock.getUser.mockResolvedValueOnce({
      data: {
        user: {
          id: 'secret-user-id',
          email: 'secret@example.com',
          app_metadata: {},
          user_metadata: { role: 'viewer' },
        },
      },
      error: null,
    });

    await expect(
      assertCurrentUserCanPerform('DOMAIN_API_DELETE', { correlationId: 'trace-123' }),
    ).rejects.toBeInstanceOf(AppError);

    expect(warnMock).toHaveBeenCalledTimes(1);

    const [message, event] = warnMock.mock.calls[0] as [string, Record<string, unknown>];

    expect(message).toBe('Authorization action denied');
    expect(event).toMatchObject({
      event: 'AUTHORIZATION_ACTION_DENIED',
      action: 'DOMAIN_API_DELETE',
      reason: 'INSUFFICIENT_ROLE',
      actorRole: 'VIEWER',
      hasAuthenticatedUser: true,
      source: 'authorization_guard',
      correlationId: 'trace-123',
    });

    expect(event).not.toHaveProperty('email');
    expect(event).not.toHaveProperty('id');
    expect(event).not.toHaveProperty('user_metadata');

    const metrics = getDeniedActionMetricsSnapshot();
    expect(metrics.totalDenied).toBe(1);
    expect(metrics.byAction.DOMAIN_API_DELETE).toBe(1);
    expect(metrics.byReason.INSUFFICIENT_ROLE).toBe(1);
    expect(metrics.byActionReason['DOMAIN_API_DELETE:INSUFFICIENT_ROLE']).toBe(1);
  });

  it('emits anonymous denied-action event once', async () => {
    authMock.getUser.mockResolvedValueOnce({
      data: { user: null },
      error: null,
    });

    await expect(assertCurrentUserCanPerform('DOMAIN_STORAGE_UPLOAD')).rejects.toBeInstanceOf(
      AppError,
    );

    expect(warnMock).toHaveBeenCalledTimes(1);

    const [, event] = warnMock.mock.calls[0] as [string, Record<string, unknown>];
    expect(event).toMatchObject({
      event: 'AUTHORIZATION_ACTION_DENIED',
      action: 'DOMAIN_STORAGE_UPLOAD',
      reason: 'ANONYMOUS_USER',
      actorRole: 'VIEWER',
      hasAuthenticatedUser: false,
      source: 'authorization_guard',
    });

    const metrics = getDeniedActionMetricsSnapshot();
    expect(metrics.totalDenied).toBe(1);
    expect(metrics.byAction.DOMAIN_STORAGE_UPLOAD).toBe(1);
    expect(metrics.byReason.ANONYMOUS_USER).toBe(1);
    expect(metrics.byActionReason['DOMAIN_STORAGE_UPLOAD:ANONYMOUS_USER']).toBe(1);
  });

  it('resets denied metrics snapshot', async () => {
    authMock.getUser.mockResolvedValueOnce({
      data: { user: null },
      error: null,
    });

    await expect(assertCurrentUserCanPerform('DOMAIN_STORAGE_UPLOAD')).rejects.toBeInstanceOf(
      AppError,
    );

    expect(getDeniedActionMetricsSnapshot().totalDenied).toBe(1);

    resetDeniedActionMetrics();

    const resetMetrics = getDeniedActionMetricsSnapshot();
    expect(resetMetrics.totalDenied).toBe(0);
    expect(resetMetrics.byAction).toEqual({});
    expect(resetMetrics.byReason.INSUFFICIENT_ROLE).toBe(0);
    expect(resetMetrics.byReason.ANONYMOUS_USER).toBe(0);
    expect(resetMetrics.byActionReason).toEqual({});
  });
});
