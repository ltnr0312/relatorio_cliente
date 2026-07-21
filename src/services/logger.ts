import { environment } from '@/config/environment';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: string;
  data?: unknown;
}

class Logger {
  private context?: string;

  constructor(context?: string) {
    this.context = context;
  }

  withContext(context: string): Logger {
    return new Logger(context);
  }

  debug(message: string, data?: unknown): void {
    this.log('debug', message, data);
  }

  info(message: string, data?: unknown): void {
    this.log('info', message, data);
  }

  warn(message: string, data?: unknown): void {
    this.log('warn', message, data);
  }

  error(message: string, data?: unknown): void {
    this.log('error', message, data);
  }

  private log(level: LogLevel, message: string, data?: unknown): void {
    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date().toISOString(),
      context: this.context,
      data,
    };

    if (environment.app.isDevelopment) {
      this.logToDev(entry);
    }

    // In production, only log warnings and errors
    if (environment.app.isProduction && (level === 'warn' || level === 'error')) {
      this.logToProduction(entry);
    }
  }

  private logToDev(entry: LogEntry): void {
    const prefix = entry.context ? `[${entry.context}]` : '';
    const method = entry.level === 'debug' ? 'info' : entry.level;

    if (entry.data !== undefined) {
      // eslint-disable-next-line no-console
      console[method](`${prefix} ${entry.message}`, entry.data);
    } else {
      // eslint-disable-next-line no-console
      console[method](`${prefix} ${entry.message}`);
    }
  }

  private logToProduction(_entry: LogEntry): void {
    // Future: send to monitoring service (Sentry, etc.)
  }
}

export const logger = new Logger();
