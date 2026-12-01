create extension if not exists pgcrypto with schema extensions;

create table public.learners (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 40),
  grade integer not null check (grade between 8 and 12),
  age_group text not null check (age_group in ('13 to 17', '18 or older')),
  consent_status text not null check (consent_status in ('Not needed', 'Pending', 'Approved', 'Declined', 'Expired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((age_group = '18 or older') = (consent_status = 'Not needed'))
);

create table public.consent_requests (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.learners(id) on delete cascade,
  guardian_name text not null check (char_length(guardian_name) between 1 and 60),
  guardian_email text not null check (guardian_email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
  token_hash text not null unique check (char_length(token_hash) = 64),
  expires_at timestamptz not null default (now() + interval '7 days'),
  used_at timestamptz,
  decision text check (decision in ('Approved', 'Declined')),
  created_at timestamptz not null default now(),
  check ((used_at is null) = (decision is null))
);

create table public.topics (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (subject in ('Mathematics', 'Life Sciences')),
  title text not null check (char_length(title) <= 80),
  grade integer not null check (grade between 8 and 12),
  description text not null check (char_length(description) <= 300),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  unique (subject, grade, title)
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references public.topics(id) on delete cascade,
  question_text text not null check (char_length(question_text) <= 300),
  option_1 text not null check (char_length(option_1) <= 150),
  option_2 text not null check (char_length(option_2) <= 150),
  option_3 text not null check (char_length(option_3) <= 150),
  option_4 text not null check (char_length(option_4) <= 150),
  correct_option integer not null check (correct_option between 1 and 4)
);

create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null unique,
  learner_id uuid not null references public.learners(id) on delete cascade,
  topic_id uuid not null references public.topics(id) on delete restrict,
  score integer not null check (score between 0 and 100 and score % 10 = 0),
  correct_count integer not null check (correct_count between 0 and 10),
  created_at timestamptz not null default now(),
  check (score = correct_count * 10)
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null unique references public.topics(id) on delete restrict,
  title text not null check (char_length(title) <= 100),
  content text not null check (char_length(content) <= 5000),
  example text not null check (char_length(example) <= 1000),
  practice_question text not null check (char_length(practice_question) <= 300),
  practice_answer text not null check (char_length(practice_answer) <= 300),
  min_study_seconds integer not null default 120 check (min_study_seconds between 30 and 1800),
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.lesson_sessions (
  learner_id uuid not null references public.learners(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete restrict,
  started_at timestamptz not null default now(),
  practice_submitted_at timestamptz,
  primary key (learner_id, lesson_id)
);

create table public.lesson_completions (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.learners(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete restrict,
  completed_at timestamptz not null default now(),
  unique (learner_id, lesson_id)
);

create table public.careers (
  id uuid primary key default gen_random_uuid(),
  title text not null unique check (char_length(title) <= 80),
  field text not null check (char_length(field) <= 40),
  description text not null check (char_length(description) <= 500),
  responsibilities text not null check (char_length(responsibilities) <= 800),
  relevant_subjects text not null check (char_length(relevant_subjects) <= 200),
  qualifications text not null check (char_length(qualifications) <= 800),
  alternative_routes text check (char_length(alternative_routes) <= 500),
  source_url text not null check (char_length(source_url) <= 300 and source_url ~* '^https?://'),
  last_verified_at date not null,
  published boolean not null default false
);

create table public.goals (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.learners(id) on delete cascade,
  topic_id uuid not null references public.topics(id) on delete restrict,
  career_id uuid references public.careers(id) on delete set null,
  title text not null check (char_length(title) between 1 and 100),
  target_score integer not null check (target_score between 10 and 100 and target_score % 10 = 0),
  target_date date not null,
  status text not null default 'Active' check (status in ('Active', 'Completed', 'Cancelled')),
  created_at timestamptz not null default now()
);

create table public.login_attempts (
  id uuid primary key default gen_random_uuid(),
  email_hash text not null check (char_length(email_hash) = 64),
  attempted_at timestamptz not null default now()
);

create index consent_requests_learner_created_idx on public.consent_requests (learner_id, created_at desc);
create index consent_requests_guardian_created_idx on public.consent_requests (lower(guardian_email), created_at);
create index quiz_attempts_learner_topic_created_idx on public.quiz_attempts (learner_id, topic_id, created_at desc);
create index quiz_attempts_learner_created_idx on public.quiz_attempts (learner_id, created_at);
create index goals_learner_status_idx on public.goals (learner_id, status);
create index topics_grade_published_idx on public.topics (grade, published);
create index questions_topic_idx on public.questions (topic_id);
create index careers_published_title_idx on public.careers (published, title);
create index login_attempts_hash_attempted_idx on public.login_attempts (email_hash, attempted_at);
