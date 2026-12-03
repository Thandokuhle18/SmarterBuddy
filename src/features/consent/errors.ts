export function consentRequestErrorMessage(cause: unknown) {
  const message = cause instanceof Error ? cause.message : '';
  if (message.includes('rate_limit_guardian')) {
    return 'This guardian email has received too many requests today. Try again tomorrow.';
  }
  if (message.includes('rate_limit_consent')) {
    return 'You can send 3 consent emails per day. Try again tomorrow.';
  }
  return 'Something went wrong. Try again.';
}
