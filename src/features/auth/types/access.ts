import type { User } from '@supabase/supabase-js';
import type { OrganizationRole } from '@/types';
import { AppError } from '@/services/errorHandler';

const roleOrder: OrganizationRole[] = ['CLIENT', 'VIEWER', 'ANALYST', 'MANAGER', 'ADMIN', 'OWNER'];

export type AuthAction =
  | 'ROUTE_DASHBOARD_VIEW'
  | 'ROUTE_CLIENTS_VIEW'
  | 'ROUTE_REPORTS_VIEW'
  | 'ROUTE_SETTINGS_VIEW'
  | 'AUTH_SIGN_OUT'
  | 'AUTH_UPDATE_PASSWORD'
  | 'DOMAIN_API_WRITE'
  | 'DOMAIN_API_DELETE'
  | 'DOMAIN_STORAGE_UPLOAD'
  | 'DOMAIN_STORAGE_REMOVE';

interface ActionPolicy {
  roles: OrganizationRole[];
}

const actionPolicies: Record<AuthAction, ActionPolicy> = {
  ROUTE_DASHBOARD_VIEW: { roles: ['VIEWER', 'ANALYST', 'MANAGER', 'ADMIN', 'OWNER'] },
  ROUTE_CLIENTS_VIEW: { roles: ['ANALYST', 'MANAGER', 'ADMIN', 'OWNER'] },
  ROUTE_REPORTS_VIEW: { roles: ['ANALYST', 'MANAGER', 'ADMIN', 'OWNER'] },
  ROUTE_SETTINGS_VIEW: { roles: ['ADMIN', 'OWNER'] },
  AUTH_SIGN_OUT: { roles: ['VIEWER', 'ANALYST', 'MANAGER', 'ADMIN', 'OWNER'] },
  AUTH_UPDATE_PASSWORD: { roles: ['VIEWER', 'ANALYST', 'MANAGER', 'ADMIN', 'OWNER'] },
  DOMAIN_API_WRITE: { roles: ['ANALYST', 'MANAGER', 'ADMIN', 'OWNER'] },
  DOMAIN_API_DELETE: { roles: ['MANAGER', 'ADMIN', 'OWNER'] },
  DOMAIN_STORAGE_UPLOAD: { roles: ['MANAGER', 'ADMIN', 'OWNER'] },
  DOMAIN_STORAGE_REMOVE: { roles: ['MANAGER', 'ADMIN', 'OWNER'] },
};

const routePolicies: Array<{ prefix: string; action: AuthAction }> = [
  { prefix: '/dashboard', action: 'ROUTE_DASHBOARD_VIEW' },
  { prefix: '/clients', action: 'ROUTE_CLIENTS_VIEW' },
  { prefix: '/reports', action: 'ROUTE_REPORTS_VIEW' },
  { prefix: '/settings', action: 'ROUTE_SETTINGS_VIEW' },
];

function isOrganizationRole(value: string): value is OrganizationRole {
  return roleOrder.includes(value as OrganizationRole);
}

export function getUserOrganizationRole(user: User | null): OrganizationRole {
  const appRole = String(user?.app_metadata?.role ?? '').toUpperCase();
  const userRole = String(user?.user_metadata?.role ?? '').toUpperCase();
  const roleCandidate = appRole || userRole;

  if (isOrganizationRole(roleCandidate)) {
    return roleCandidate;
  }

  return 'VIEWER';
}

export function canAccessRoute(pathname: string, user: User | null): boolean {
  const matchingPolicy = routePolicies
    .filter((policy) => pathname === policy.prefix || pathname.startsWith(`${policy.prefix}/`))
    .sort((a, b) => b.prefix.length - a.prefix.length)[0];
  const requiredAction = matchingPolicy?.action;

  if (!requiredAction) {
    return true;
  }

  return canPerformAction(requiredAction, user);
}

export function canPerformAction(action: AuthAction, user: User | null): boolean {
  const requiredRoles = actionPolicies[action]?.roles;

  if (!requiredRoles) {
    return false;
  }

  if (!user) {
    return false;
  }

  const currentRole = getUserOrganizationRole(user);
  const currentLevel = roleOrder.indexOf(currentRole);

  return requiredRoles.some((role) => currentLevel >= roleOrder.indexOf(role));
}

export function assertCanPerformAction(action: AuthAction, user: User | null): void {
  if (!canPerformAction(action, user)) {
    throw new AppError('Insufficient permissions for this action.', 'FORBIDDEN_ERROR', 403, {
      action,
    });
  }
}
