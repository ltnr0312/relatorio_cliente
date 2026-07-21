import { describe, expect, it } from 'vitest';
import { AppError } from '@/services/errorHandler';
import {
  assertCanPerformAction,
  canAccessRoute,
  canPerformAction,
  getUserOrganizationRole,
} from './access';

describe('auth access helpers', () => {
  it('defaults to VIEWER when role metadata is missing', () => {
    const role = getUserOrganizationRole(null);
    expect(role).toBe('VIEWER');
  });

  it('maps role from user metadata when available', () => {
    const role = getUserOrganizationRole({
      app_metadata: {},
      user_metadata: { role: 'admin' },
    } as never);

    expect(role).toBe('ADMIN');
  });

  it('allows dashboard for viewer role', () => {
    const allowed = canAccessRoute('/dashboard', {
      app_metadata: {},
      user_metadata: { role: 'viewer' },
    } as never);

    expect(allowed).toBe(true);
  });

  it('blocks clients for viewer role', () => {
    const allowed = canAccessRoute('/clients', {
      app_metadata: {},
      user_metadata: { role: 'viewer' },
    } as never);

    expect(allowed).toBe(false);
  });

  it('allows reports for analyst role', () => {
    const allowed = canAccessRoute('/reports', {
      app_metadata: {},
      user_metadata: { role: 'analyst' },
    } as never);

    expect(allowed).toBe(true);
  });

  it('blocks settings for non-admin roles', () => {
    const allowed = canAccessRoute('/settings', {
      app_metadata: {},
      user_metadata: { role: 'viewer' },
    } as never);

    expect(allowed).toBe(false);
  });

  it('allows settings for admin role', () => {
    const allowed = canAccessRoute('/settings', {
      app_metadata: {},
      user_metadata: { role: 'admin' },
    } as never);

    expect(allowed).toBe(true);
  });

  it('applies policy to nested paths', () => {
    const allowed = canAccessRoute('/settings/profile', {
      app_metadata: {},
      user_metadata: { role: 'manager' },
    } as never);

    expect(allowed).toBe(false);
  });

  it('allows action-level access for authorized role', () => {
    const allowed = canPerformAction('ROUTE_REPORTS_VIEW', {
      app_metadata: {},
      user_metadata: { role: 'analyst' },
    } as never);

    expect(allowed).toBe(true);
  });

  it('blocks action-level access for anonymous user', () => {
    const allowed = canPerformAction('AUTH_SIGN_OUT', null);
    expect(allowed).toBe(false);
  });

  it('throws AppError for forbidden action assertion', () => {
    expect(() =>
      assertCanPerformAction('ROUTE_SETTINGS_VIEW', {
        app_metadata: {},
        user_metadata: { role: 'viewer' },
      } as never),
    ).toThrowError(AppError);
  });

  it('allows domain api write for analyst role', () => {
    const allowed = canPerformAction('DOMAIN_API_WRITE', {
      app_metadata: {},
      user_metadata: { role: 'analyst' },
    } as never);

    expect(allowed).toBe(true);
  });

  it('blocks domain api delete for analyst role', () => {
    const allowed = canPerformAction('DOMAIN_API_DELETE', {
      app_metadata: {},
      user_metadata: { role: 'analyst' },
    } as never);

    expect(allowed).toBe(false);
  });

  it('allows storage remove for owner role', () => {
    const allowed = canPerformAction('DOMAIN_STORAGE_REMOVE', {
      app_metadata: {},
      user_metadata: { role: 'owner' },
    } as never);

    expect(allowed).toBe(true);
  });
});
