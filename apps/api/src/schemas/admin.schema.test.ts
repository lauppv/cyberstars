import { describe, it, expect } from 'vitest';
import { updateUserRoleSchema } from './admin.schema.js';

describe('updateUserRoleSchema', () => {
  it('rejects an unknown role', () => {
    expect(updateUserRoleSchema.safeParse({ role: 'SUPERADMIN' }).success).toBe(false);
  });

  it('never assigns the founder', () => {
    expect(updateUserRoleSchema.safeParse({ role: 'FOUNDER' }).success).toBe(false);
  });

  it('accepts a known role', () => {
    expect(updateUserRoleSchema.parse({ role: 'MODERATOR' })).toEqual({ role: 'MODERATOR' });
  });
});
