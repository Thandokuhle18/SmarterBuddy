export function isRecentlyVerified(lastVerifiedAt: string, now = new Date()): boolean {
  const verified = new Date(`${lastVerifiedAt}T00:00:00Z`);
  if (!Number.isFinite(verified.getTime())) return false;
  const boundary = new Date(now);
  boundary.setUTCMonth(boundary.getUTCMonth() - 12);
  return (
    verified >=
    new Date(Date.UTC(boundary.getUTCFullYear(), boundary.getUTCMonth(), boundary.getUTCDate()))
  );
}
