import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PrivacyNotice } from '../../src/components/modals/PrivacyNotice';

it('T-M5-1 shows all nine exact privacy sections and the Europe storage region', () => {
  render(<PrivacyNotice open onClose={() => undefined} />);
  expect(screen.getByRole('dialog', { name: 'Privacy Notice' })).toBeVisible();
  for (const heading of [
    'What we collect',
    'Why we collect it',
    'Who can see it',
    'Where it is stored',
    'How long we keep it',
    'Children',
    'How to delete your data',
    'No ads, no selling',
    'Contact',
  ]) {
    expect(screen.getByRole('heading', { name: new RegExp(heading) })).toBeVisible();
  }
  const exactText = [
    "Your email address, display name, grade, age group, your guardian's name and email if you are under 18, your guardian's consent record, your quiz results, your lesson progress and study times, your goals and the times you sign in. We also keep a short security record of failed sign-in attempts, with your email in scrambled form, for 24 hours.",
    'To run your account, show your progress and ask your guardian for consent.',
    'You, and the administrator only for support or deletion requests.',
    'Supabase, Europe. Emails pass through our email service outside Europe.',
    'Until you delete your account, or 12 months after your last log-in. If our hosting service keeps short-term backups, they are deleted automatically when they expire.',
    'Learners aged 13 to 17 need guardian consent.',
    'Open the account menu and choose “Delete account”. A guardian can ask the administrator through the contact address below.',
    'We never sell or share your data.',
    'privacy@smarterbuddy.example',
  ];
  for (const text of exactText) expect(screen.getByText(text)).toBeVisible();
  expect(screen.getByRole('button', { name: 'Close' })).toBeVisible();
});
