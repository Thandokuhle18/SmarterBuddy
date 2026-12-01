# Phase 1 manual checks

Run these checks on a real phone with Chrome on the same Wi-Fi as the development computer.

- [ ] At 360 × 800, compare S1 beside `docs/designs/S1.png`: layout, wording, forest-green identity, bronze accents, spacing, button size and Privacy Notice link.
- [ ] Open M5 from S1 and compare its layout and spacing beside `docs/designs/M5.png`. Confirm all nine sections, exact wording and Supabase Europe storage text.
- [ ] Confirm `.env` is not shown by `git status --short`.
- [ ] Confirm the pre-commit hook rejects a staged fake key without committing it.
