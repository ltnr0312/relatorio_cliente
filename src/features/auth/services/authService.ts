import { supabase } from '@/config/supabase';
import { AppError } from '@/services/errorHandler';
import { logger } from '@/services/logger';
import { assertCanPerformAction } from '@/features/auth/types/access';

const authLogger = logger.withContext('AuthService');

export const authService = {
  async signInWithPassword(email: string, password: string): Promise<void> {
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      authLogger.warn('Sign in failed', { email, error: error.message });
      throw new AppError(error.message, 'AUTH_ERROR', 401);
    }
  },

  async signOut(): Promise<void> {
    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError) {
      authLogger.error('User fetch for sign out failed', { error: userError.message });
      throw new AppError(userError.message, 'AUTH_ERROR', 401);
    }

    assertCanPerformAction('AUTH_SIGN_OUT', userData.user);

    const { error } = await supabase.auth.signOut();

    if (error) {
      authLogger.error('Sign out failed', { error: error.message });
      throw new AppError(error.message, 'AUTH_ERROR', 401);
    }
  },

  async getSession() {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      authLogger.error('Session fetch failed', { error: error.message });
      throw new AppError(error.message, 'AUTH_ERROR', 401);
    }

    return data.session;
  },

  async requestPasswordReset(email: string): Promise<void> {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      authLogger.warn('Password reset request failed', { email, error: error.message });
      throw new AppError(error.message, 'AUTH_ERROR', 400);
    }
  },

  async updatePassword(password: string): Promise<void> {
    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError) {
      authLogger.error('User fetch for password update failed', { error: userError.message });
      throw new AppError(userError.message, 'AUTH_ERROR', 401);
    }

    assertCanPerformAction('AUTH_UPDATE_PASSWORD', userData.user);

    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      authLogger.error('Password update failed', { error: error.message });
      throw new AppError(error.message, 'AUTH_ERROR', 400);
    }
  },
};
