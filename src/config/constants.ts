export const CACHE_TIME = {
  DASHBOARD: 5 * 60 * 1000,
  CAMPAIGNS: 15 * 60 * 1000,
  SETTINGS: 30 * 60 * 1000,
  ORGANIZATIONS: 60 * 60 * 1000,
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 25,
  MAX_LIMIT: 100,
} as const;

export const API = {
  TIMEOUT: 30_000,
  MAX_RETRIES: 3,
  RETRY_DELAY: 1_000,
} as const;

export const APP = {
  NAME: 'Meta Analytics',
  VERSION: '0.0.1',
  MAX_CONTENT_WIDTH: 1600,
} as const;
