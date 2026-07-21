import { supabase } from '@/config/supabase';
import { API } from '@/config/constants';
import { ApiError, AppError } from './errorHandler';
import { logger } from './logger';
import type { ApiResponse } from '@/types/api';
import { type AuthAction } from '@/features/auth/types/access';
import { assertCurrentUserCanPerform } from './authorizationGuard';

interface RequestConfig {
  headers?: Record<string, string>;
  timeout?: number;
  retries?: number;
  requiredAction?: AuthAction;
}

const apiLogger = logger.withContext('ApiClient');

async function getAuthHeaders(): Promise<Record<string, string>> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (session?.access_token) {
    headers['Authorization'] = `Bearer ${session.access_token}`;
  }

  return headers;
}

async function request<T>(
  method: string,
  url: string,
  body?: unknown,
  config?: RequestConfig,
): Promise<ApiResponse<T>> {
  if (config?.requiredAction) {
    await assertCurrentUserCanPerform(config.requiredAction);
  }

  const timeout = config?.timeout ?? API.TIMEOUT;
  const retries = config?.retries ?? API.MAX_RETRIES;
  const authHeaders = await getAuthHeaders();
  const headers = { ...authHeaders, ...config?.headers };

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      const response = await fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorBody = (await response.json().catch(() => null)) as Record<
          string,
          unknown
        > | null;
        throw new ApiError(
          (errorBody?.message as string) ?? `Request failed with status ${response.status}`,
          response.status,
          errorBody,
        );
      }

      const data = (await response.json()) as ApiResponse<T>;
      return data;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      if (error instanceof AppError && error.statusCode < 500 && error.statusCode !== 429) {
        throw error;
      }

      if (attempt < retries) {
        const delay = API.RETRY_DELAY * Math.pow(2, attempt);
        apiLogger.warn(`Retrying request (attempt ${attempt + 1}/${retries})`, { url, delay });
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError ?? new AppError('Request failed', 'UNKNOWN_ERROR', 500);
}

export const apiClient = {
  get: <T>(url: string, config?: RequestConfig) => request<T>('GET', url, undefined, config),

  post: <T>(url: string, body?: unknown, config?: RequestConfig) =>
    request<T>('POST', url, body, {
      ...config,
      requiredAction: config?.requiredAction ?? 'DOMAIN_API_WRITE',
    }),

  patch: <T>(url: string, body?: unknown, config?: RequestConfig) =>
    request<T>('PATCH', url, body, {
      ...config,
      requiredAction: config?.requiredAction ?? 'DOMAIN_API_WRITE',
    }),

  delete: <T>(url: string, config?: RequestConfig) =>
    request<T>('DELETE', url, undefined, {
      ...config,
      requiredAction: config?.requiredAction ?? 'DOMAIN_API_DELETE',
    }),
};
