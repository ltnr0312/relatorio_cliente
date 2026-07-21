interface EnvironmentConfig {
  supabase: {
    url: string;
    anonKey: string;
  };
  app: {
    env: 'development' | 'production' | 'test';
    name: string;
    version: string;
    isDevelopment: boolean;
    isProduction: boolean;
  };
}

function getEnvironmentVariable(key: string, fallback?: string): string {
  const value = import.meta.env[key] as string | undefined;
  if (!value && fallback === undefined) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value ?? fallback ?? '';
}

export const environment: EnvironmentConfig = {
  supabase: {
    url: getEnvironmentVariable('VITE_SUPABASE_URL', ''),
    anonKey: getEnvironmentVariable('VITE_SUPABASE_ANON_KEY', ''),
  },
  app: {
    env: getEnvironmentVariable('VITE_APP_ENV', 'development') as EnvironmentConfig['app']['env'],
    name: getEnvironmentVariable('VITE_APP_NAME', 'Meta Analytics'),
    version: getEnvironmentVariable('VITE_APP_VERSION', '0.0.1'),
    get isDevelopment() {
      return this.env === 'development';
    },
    get isProduction() {
      return this.env === 'production';
    },
  },
};
