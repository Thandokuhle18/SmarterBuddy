export function getCorsHeaders(origin: string | null, appBaseUrl: string) {
  if (!origin || !appBaseUrl) return null;
  try {
    if (new URL(origin).origin !== new URL(appBaseUrl).origin) return null;
  } catch {
    return null;
  }
  return {
    'Access-Control-Allow-Origin': new URL(appBaseUrl).origin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}
