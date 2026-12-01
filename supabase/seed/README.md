# Development seed

`npm run db:fresh` resets only the guarded development project `uhbavkztyvtqfngsgmji`, applies migrations without SQL seed files, then runs `npm run seed`. The seed uses `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and `SEED_TEST_PASSWORD` from `.env.dev`. Keep the key and password in the environment file; never print or commit their values.

All lesson, question, career and goal titles or text written by this script begin with `TEST ONLY`. These synthetic records are allowed only in the approved development project. Never run this script against another project. The test learners use the fixed sample email addresses from Section 8.7 and have confirmed accounts so the suite does not send email.

The script creates the three sample learners, two Grade 10 topics with ten questions and one published lesson each, five test careers, Naledi's sample consent and progress history, and Sipho's pending consent request. The rows are written in an order that satisfies the lesson-first trigger rules.
