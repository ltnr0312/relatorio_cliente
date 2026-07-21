import { supabase } from '@/config/supabase';
import {
  assertCanPerformAction,
  getUserOrganizationRole,
  type AuthAction,
} from '@/features/auth/types/access';
import type { User } from '@supabase/supabase-js';
import { AppError } from './errorHandler';
import { logger } from './logger';

const guardLogger = logger.withContext('AuthorizationGuard');

type DeniedReason = 'INSUFFICIENT_ROLE' | 'ANONYMOUS_USER';

interface AuthorizationTraceContext {
  correlationId?: string;
}

interface DeniedActionEvent {
  event: 'AUTHORIZATION_ACTION_DENIED';
  action: AuthAction;
  reason: DeniedReason;
  actorRole: string;
  hasAuthenticatedUser: boolean;
  source: 'authorization_guard';
  correlationId?: string;
}

export interface DeniedActionMetricsSnapshot {
  totalDenied: number;
  byAction: Partial<Record<AuthAction, number>>;
  byReason: Record<DeniedReason, number>;
  byActionReason: Record<string, number>;
}

const deniedActionMetrics: DeniedActionMetricsSnapshot = {
  totalDenied: 0,
  byAction: {},
  byReason: {
    INSUFFICIENT_ROLE: 0,
    ANONYMOUS_USER: 0,
  },
  byActionReason: {},
};

function getDeniedReason(user: User | null): DeniedReason {
  return user ? 'INSUFFICIENT_ROLE' : 'ANONYMOUS_USER';
}

function incrementDeniedMetrics(action: AuthAction, reason: DeniedReason): void {
  deniedActionMetrics.totalDenied += 1;
  deniedActionMetrics.byAction[action] = (deniedActionMetrics.byAction[action] ?? 0) + 1;
  deniedActionMetrics.byReason[reason] += 1;

  const actionReasonKey = `${action}:${reason}`;
  deniedActionMetrics.byActionReason[actionReasonKey] =
    (deniedActionMetrics.byActionReason[actionReasonKey] ?? 0) + 1;
}

function buildDeniedActionEvent(
  action: AuthAction,
  user: User | null,
  context?: AuthorizationTraceContext,
): DeniedActionEvent {
  const reason = getDeniedReason(user);

  return {
    event: 'AUTHORIZATION_ACTION_DENIED',
    action,
    reason,
    actorRole: getUserOrganizationRole(user),
    hasAuthenticatedUser: Boolean(user),
    source: 'authorization_guard',
    correlationId: context?.correlationId,
  };
}

export function getDeniedActionMetricsSnapshot(): DeniedActionMetricsSnapshot {
  return {
    totalDenied: deniedActionMetrics.totalDenied,
    byAction: { ...deniedActionMetrics.byAction },
    byReason: { ...deniedActionMetrics.byReason },
    byActionReason: { ...deniedActionMetrics.byActionReason },
  };
}

export function resetDeniedActionMetrics(): void {
  deniedActionMetrics.totalDenied = 0;
  deniedActionMetrics.byAction = {};
  deniedActionMetrics.byReason.INSUFFICIENT_ROLE = 0;
  deniedActionMetrics.byReason.ANONYMOUS_USER = 0;
  deniedActionMetrics.byActionReason = {};
}

export async function assertCurrentUserCanPerform(
  action: AuthAction,
  context?: AuthorizationTraceContext,
): Promise<void> {
  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError) {
    guardLogger.error('User fetch failed during authorization check', {
      action,
      error: userError.message,
    });
    throw new AppError(userError.message, 'AUTH_ERROR', 401);
  }

  try {
    assertCanPerformAction(action, userData.user);
  } catch (error) {
    if (error instanceof AppError && error.code === 'FORBIDDEN_ERROR') {
      const deniedReason = getDeniedReason(userData.user);
      incrementDeniedMetrics(action, deniedReason);
      guardLogger.warn(
        'Authorization action denied',
        buildDeniedActionEvent(action, userData.user, context),
      );
    }
    throw error;
  }
}

export async function runGuardedAction<T>(
  action: AuthAction,
  operation: () => Promise<T>,
  context?: AuthorizationTraceContext,
): Promise<T> {
  await assertCurrentUserCanPerform(action, context);
  return operation();
}
