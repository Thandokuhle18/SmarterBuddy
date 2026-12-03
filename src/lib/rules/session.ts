const MAX_SESSION_AGE_MS = 7 * 24 * 60 * 60 * 1000;
export function isSessionExpired(issuedAt: string | number | Date, now = Date.now()) {
  const timestamp =
    issuedAt instanceof Date
      ? issuedAt.getTime()
      : typeof issuedAt === 'number'
        ? issuedAt
        : Date.parse(issuedAt);
  return !Number.isFinite(timestamp) || now - timestamp > MAX_SESSION_AGE_MS;
}
