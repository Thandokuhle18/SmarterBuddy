export type SignUpBody = {
  name?: unknown;
  email?: unknown;
  password?: unknown;
  grade?: unknown;
  ageGroup?: unknown;
  guardianName?: unknown;
  guardianEmail?: unknown;
  privacyAccepted?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validateSignUp(body: SignUpBody):
  | { ok: true }
  | {
      ok: false;
      reason: 'name' | 'email' | 'password' | 'grade' | 'age' | 'guardian' | 'privacy';
    } {
  if (typeof body.name !== 'string' || body.name.trim().length < 1 || body.name.trim().length > 40)
    return { ok: false, reason: 'name' };
  if (typeof body.email !== 'string' || !emailPattern.test(body.email.trim()))
    return { ok: false, reason: 'email' };
  if (typeof body.password !== 'string' || body.password.length < 8 || !/\d/.test(body.password))
    return { ok: false, reason: 'password' };
  if (
    typeof body.grade !== 'number' ||
    !Number.isInteger(body.grade) ||
    body.grade < 8 ||
    body.grade > 12
  )
    return { ok: false, reason: 'grade' };
  if (body.ageGroup === 'Under 13') return { ok: false, reason: 'age' };
  if (body.ageGroup !== '13 to 17' && body.ageGroup !== '18 or older')
    return { ok: false, reason: 'age' };
  if (body.privacyAccepted !== true) return { ok: false, reason: 'privacy' };
  if (body.ageGroup === '13 to 17') {
    if (
      typeof body.guardianName !== 'string' ||
      body.guardianName.trim().length < 1 ||
      body.guardianName.trim().length > 60 ||
      typeof body.guardianEmail !== 'string' ||
      !emailPattern.test(body.guardianEmail.trim()) ||
      body.guardianEmail.trim().toLowerCase() === body.email.trim().toLowerCase()
    )
      return { ok: false, reason: 'guardian' };
  }
  return { ok: true };
}

export function isLoginLocked(attemptedAt: string[], now = Date.now()) {
  const cutoff = now - 15 * 60 * 1000;
  return (
    attemptedAt.filter((date) => Date.parse(date) > cutoff && Date.parse(date) <= now).length >= 5
  );
}

export async function sha256(value: string) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}
export async function hashEmail(email: string) {
  return sha256(email.trim().toLowerCase());
}
