import { supabase } from '../../lib/supabase';

export type ConsentDecision = 'Approved' | 'Declined';

async function invokeConsent(name: string, body: Record<string, string>) {
  const { data, error } = await supabase.functions.invoke(name, { body });
  if (error) {
    const response = (error as Error & { context?: unknown }).context;
    if (response instanceof Response) {
      const payload = await response
        .clone()
        .json()
        .catch(() => null);
      if (typeof payload?.message === 'string') throw new Error(payload.message);
    }
    throw error;
  }
  return data;
}

export async function getConsentRequest(token: string): Promise<{ displayName: string }> {
  const data = await invokeConsent('get-consent-request', { token });
  if (typeof data?.displayName !== 'string') throw new Error('invalid_consent_link');
  return { displayName: data.displayName };
}

export async function recordConsent(token: string, decision: ConsentDecision) {
  return invokeConsent('record-consent', { token, decision });
}

export async function sendConsentRequest(guardianName: string, guardianEmail: string) {
  return invokeConsent('send-consent', { guardianName, guardianEmail });
}
