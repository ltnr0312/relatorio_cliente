import { describe, expect, it } from 'vitest';
import { resetPasswordSchema } from './resetPasswordSchema';

describe('resetPasswordSchema', () => {
  it('accepts matching valid passwords', () => {
    const result = resetPasswordSchema.safeParse({
      password: 'password123',
      confirmPassword: 'password123',
    });

    expect(result.success).toBe(true);
  });

  it('rejects mismatched passwords', () => {
    const result = resetPasswordSchema.safeParse({
      password: 'password123',
      confirmPassword: 'password321',
    });

    expect(result.success).toBe(false);
  });
});
