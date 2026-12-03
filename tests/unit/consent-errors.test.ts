import { expect, it } from 'vitest';
import { consentRequestErrorMessage } from '../../src/features/consent/errors';

it('maps the guardian email daily limit to N16', () => {
  expect(consentRequestErrorMessage(new Error('rate_limit_guardian'))).toBe(
    'This guardian email has received too many requests today. Try again tomorrow.',
  );
});

it('maps the learner daily limit and unknown errors to the specified messages', () => {
  expect(consentRequestErrorMessage(new Error('rate_limit_consent'))).toBe(
    'You can send 3 consent emails per day. Try again tomorrow.',
  );
  expect(consentRequestErrorMessage(new Error('failed'))).toBe('Something went wrong. Try again.');
});
