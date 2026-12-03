import { describe, expect, it } from 'vitest';
import { hashEmail, isLoginLocked, validateSignUp } from '../../supabase/functions/_shared/auth';

describe('server auth rules', () => {
  it('rejects underage sign-up, invalid grades and guardian self-email', () => {
    expect(
      validateSignUp({
        name: 'N',
        email: 'n@example.com',
        password: 'password1',
        grade: 9,
        ageGroup: 'Under 13',
      }),
    ).toEqual({ ok: false, reason: 'age' });
    expect(
      validateSignUp({
        name: 'N',
        email: 'n@example.com',
        password: 'password1',
        grade: 7,
        ageGroup: '18 or older',
        privacyAccepted: true,
      }),
    ).toEqual({ ok: false, reason: 'grade' });
    expect(
      validateSignUp({
        name: 'N',
        email: 'n@example.com',
        password: 'password1',
        grade: 9,
        ageGroup: '13 to 17',
        guardianName: 'Guardian',
        guardianEmail: ' N@example.com ',
        privacyAccepted: true,
      }),
    ).toEqual({ ok: false, reason: 'guardian' });
  });
  it('accepts valid adult and guardian registrations', () => {
    expect(
      validateSignUp({
        name: 'N',
        email: 'n@example.com',
        password: 'password1',
        grade: 9,
        ageGroup: '18 or older',
        privacyAccepted: true,
      }).ok,
    ).toBe(true);
    expect(
      validateSignUp({
        name: 'N',
        email: 'n@example.com',
        password: 'password1',
        grade: 9,
        ageGroup: '13 to 17',
        guardianName: 'Guardian',
        guardianEmail: 'g@example.com',
        privacyAccepted: true,
      }).ok,
    ).toBe(true);
  });
  it('locks after five recent failures for fifteen minutes and then unlocks', () => {
    const now = Date.parse('2026-12-03T10:15:00Z');
    expect(isLoginLocked(Array(5).fill('2026-12-03T10:01:00Z'), now)).toBe(true);
    expect(isLoginLocked(Array(5).fill('2026-12-03T10:00:00Z'), now)).toBe(false);
    expect(isLoginLocked(Array(4).fill('2026-12-03T10:14:00Z'), now)).toBe(false);
  });
  it('stores only a deterministic lowercase email hash', async () => {
    expect(await hashEmail('  N@example.com ')).toBe(await hashEmail('n@EXAMPLE.com'));
    expect(await hashEmail('n@example.com')).toHaveLength(64);
    expect(await hashEmail('n@example.com')).not.toContain('n@example.com');
  });
});

it.each([
  [
    {
      name: ' '.repeat(1),
      email: 'n@example.com',
      password: 'password1',
      grade: 9,
      ageGroup: '18 or older',
      privacyAccepted: true,
    },
    'name',
  ],
  [
    {
      name: 'N',
      email: 'bad',
      password: 'password1',
      grade: 9,
      ageGroup: '18 or older',
      privacyAccepted: true,
    },
    'email',
  ],
  [
    {
      name: 'N',
      email: 'n@example.com',
      password: 'password',
      grade: 9,
      ageGroup: '18 or older',
      privacyAccepted: true,
    },
    'password',
  ],
  [
    {
      name: 'N',
      email: 'n@example.com',
      password: 'password1',
      grade: 9.5,
      ageGroup: '18 or older',
      privacyAccepted: true,
    },
    'grade',
  ],
  [
    {
      name: 'N',
      email: 'n@example.com',
      password: 'password1',
      grade: 9,
      ageGroup: 'unknown',
      privacyAccepted: true,
    },
    'age',
  ],
  [
    {
      name: 'N',
      email: 'n@example.com',
      password: 'password1',
      grade: 9,
      ageGroup: '18 or older',
      privacyAccepted: false,
    },
    'privacy',
  ],
  [
    {
      name: 'N',
      email: 'n@example.com',
      password: 'password1',
      grade: 9,
      ageGroup: '13 to 17',
      guardianName: '',
      guardianEmail: 'g@example.com',
      privacyAccepted: true,
    },
    'guardian',
  ],
] as const)('reports the specific invalid sign-up field', (body, reason) => {
  expect(validateSignUp(body)).toEqual({ ok: false, reason });
});
