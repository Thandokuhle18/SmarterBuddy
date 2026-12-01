export const messages = {
  welcomeHeading: 'Learn smarter. Grow further.',
  welcomeSupporting: 'Find what you need to practise, build your skills and explore your future.',
  createAccount: 'Create account',
  logIn: 'Log in',
  privacyNotice: 'Privacy Notice',
  close: 'Close',
  genericError: 'Something went wrong. Try again.',
  tryAgain: 'Try again',
  offline: 'You are offline. Check your connection and try again.',
  deletedToast: 'Your account has been deleted.',
  privacy: [
    {
      heading: 'What we collect',
      body: "Your email address, display name, grade, age group, your guardian's name and email if you are under 18, your guardian's consent record, your quiz results, your lesson progress and study times, your goals and the times you sign in. We also keep a short security record of failed sign-in attempts, with your email in scrambled form, for 24 hours.",
    },
    {
      heading: 'Why we collect it',
      body: 'To run your account, show your progress and ask your guardian for consent.',
    },
    {
      heading: 'Who can see it',
      body: 'You, and the administrator only for support or deletion requests.',
    },
    {
      heading: 'Where it is stored',
      body: 'Supabase, Europe. Emails pass through our email service outside Europe.',
    },
    {
      heading: 'How long we keep it',
      body: 'Until you delete your account, or 12 months after your last log-in. If our hosting service keeps short-term backups, they are deleted automatically when they expire.',
    },
    { heading: 'Children', body: 'Learners aged 13 to 17 need guardian consent.' },
    {
      heading: 'How to delete your data',
      body: 'Open the account menu and choose “Delete account”. A guardian can ask the administrator through the contact address below.',
    },
    { heading: 'No ads, no selling', body: 'We never sell or share your data.' },
    { heading: 'Contact', body: 'privacy@smarterbuddy.example' },
  ],
} as const;
