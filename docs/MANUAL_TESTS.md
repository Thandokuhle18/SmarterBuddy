# Phase 1 manual checks

Run these checks on a real phone with Chrome on the same Wi-Fi as the development computer.

- [ ] At 360 × 800, compare S1 beside `docs/designs/S1.png`: layout, wording, forest-green identity, bronze accents, spacing, button size and Privacy Notice link.
- [ ] Open M5 from S1 and compare its layout and spacing beside `docs/designs/M5.png`. Confirm all nine sections, exact wording and Supabase Europe storage text.
- [ ] Confirm `.env` is not shown by `git status --short`.
- [ ] Confirm the pre-commit hook rejects a staged fake key without committing it.

# Phase 3 manual checks

- [ ] sign-up end-to-end with real email: sign up from the hosted development app, verify the email in the owner's real inbox, and log in.
- [ ] Reset a password from the email link and log in with the new password.
- [ ] Try five wrong passwords and confirm the lock message appears.
- [ ] Delete a test account and confirm in the Supabase Dashboard for project `uhbavkztyvtqfngsgmji` that all related records are gone.
- [ ] Compare S2, S3, S4, M1 and M2 beside their design files.

# Phase 4 manual checks

- [ ] Use an address you control to sign up as a learner aged 13 to 17; confirm the guardian email has the exact subject and body, opens S5, and the link works once.
- [ ] Compare S5 and M3 beside `docs/designs/S5.png` and `docs/designs/M3.png`; compare Pending, Declined and Expired S6 consent states beside `docs/designs/S6.png`.
- [ ] Confirm a pending learner cannot open lessons, quizzes, progress or careers, and that approved consent returns the learner to the normal dashboard.

# Phase 5 manual checks

- [ ] On a real phone, open a lesson and try to finish immediately. The "Mark as complete" button stays disabled until the lesson is read to the end, a practice answer is submitted, and the server study countdown finishes.
- [ ] In the browser Network tab, confirm the practice answer is absent from lesson responses and appears only after submitting a non-empty answer with "Show answer".
- [ ] Compare S6 and S9 on a phone beside `docs/designs/S6.png` and `docs/designs/S9.png`, including loading, error, empty, offline, study-again and completed states.
