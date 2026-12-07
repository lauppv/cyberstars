import { describe, it, expect } from 'vitest';
import { assignableRoles } from './auth.js';

describe('assignableRoles', () => {
  it('lets the founder give any role but founder', () => {
    expect(assignableRoles('FOUNDER', 'USER')).toEqual(['USER', 'MODERATOR', 'ADMIN']);
    expect(assignableRoles('FOUNDER', 'ADMIN')).toEqual(['USER', 'MODERATOR', 'ADMIN']);
  });

  it('keeps a plain admin to User and Moderator, away from admins', () => {
    expect(assignableRoles('ADMIN', 'USER')).toEqual(['USER', 'MODERATOR']);
    expect(assignableRoles('ADMIN', 'MODERATOR')).toEqual(['USER', 'MODERATOR']);
    expect(assignableRoles('ADMIN', 'ADMIN')).toEqual([]);
  });

  it('lets nobody change the founder', () => {
    expect(assignableRoles('FOUNDER', 'FOUNDER')).toEqual([]);
    expect(assignableRoles('ADMIN', 'FOUNDER')).toEqual([]);
  });

  it('gives a moderator, a student or a guest nothing to choose', () => {
    expect(assignableRoles('MODERATOR', 'USER')).toEqual([]);
    expect(assignableRoles('USER', 'USER')).toEqual([]);
    expect(assignableRoles(undefined, 'USER')).toEqual([]);
  });
});
