import { supabase } from '@/config/supabase';
import { logger } from './logger';
import { AppError } from './errorHandler';
import { runGuardedAction } from './authorizationGuard';

const storageLogger = logger.withContext('StorageService');

interface UploadResult {
  path: string;
  fullPath: string;
}

export const storageService = {
  async upload(bucket: string, path: string, file: File): Promise<UploadResult> {
    return runGuardedAction('DOMAIN_STORAGE_UPLOAD', async () => {
      const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
        upsert: false,
      });

      if (error) {
        storageLogger.error('Upload failed', { bucket, path, error: error.message });
        throw new AppError(error.message, 'SERVER_ERROR', 500);
      }

      return {
        path: data.path,
        fullPath: data.fullPath,
      };
    });
  },

  getPublicUrl(bucket: string, path: string): string {
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  },

  async remove(bucket: string, paths: string[]): Promise<void> {
    await runGuardedAction('DOMAIN_STORAGE_REMOVE', async () => {
      const { error } = await supabase.storage.from(bucket).remove(paths);

      if (error) {
        storageLogger.error('Remove failed', { bucket, paths, error: error.message });
        throw new AppError(error.message, 'SERVER_ERROR', 500);
      }
    });
  },
};
