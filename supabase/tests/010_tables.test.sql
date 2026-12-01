begin;
select plan(12);
with expected(name, data_type, nullable, has_default) as (values
    ('id', 'uuid', false, false),
    ('display_name', 'text', false, false),
    ('grade', 'integer', false, false),
    ('age_group', 'text', false, false),
    ('consent_status', 'text', false, false),
    ('created_at', 'timestamp with time zone', false, true),
    ('updated_at', 'timestamp with time zone', false, true)
  )
select ok(
  (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'learners') = 7
  and not exists (
    select 1 from expected e left join information_schema.columns c
      on c.table_schema = 'public' and c.table_name = 'learners' and c.column_name = e.name
    where c.column_name is null or c.data_type <> e.data_type
      or (c.is_nullable = 'YES') is distinct from e.nullable
      or (c.column_default is not null) is distinct from e.has_default
  ),
  'T-DB-1 learners columns match names, types, null rules and default presence'
);
with expected(name, data_type, nullable, has_default) as (values
    ('id', 'uuid', false, true),
    ('learner_id', 'uuid', false, false),
    ('guardian_name', 'text', false, false),
    ('guardian_email', 'text', false, false),
    ('token_hash', 'text', false, false),
    ('expires_at', 'timestamp with time zone', false, true),
    ('used_at', 'timestamp with time zone', true, false),
    ('decision', 'text', true, false),
    ('created_at', 'timestamp with time zone', false, true)
  )
select ok(
  (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'consent_requests') = 9
  and not exists (
    select 1 from expected e left join information_schema.columns c
      on c.table_schema = 'public' and c.table_name = 'consent_requests' and c.column_name = e.name
    where c.column_name is null or c.data_type <> e.data_type
      or (c.is_nullable = 'YES') is distinct from e.nullable
      or (c.column_default is not null) is distinct from e.has_default
  ),
  'T-DB-1 consent_requests columns match names, types, null rules and default presence'
);
with expected(name, data_type, nullable, has_default) as (values
    ('id', 'uuid', false, true),
    ('subject', 'text', false, false),
    ('title', 'text', false, false),
    ('grade', 'integer', false, false),
    ('description', 'text', false, false),
    ('published', 'boolean', false, true),
    ('created_at', 'timestamp with time zone', false, true)
  )
select ok(
  (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'topics') = 7
  and not exists (
    select 1 from expected e left join information_schema.columns c
      on c.table_schema = 'public' and c.table_name = 'topics' and c.column_name = e.name
    where c.column_name is null or c.data_type <> e.data_type
      or (c.is_nullable = 'YES') is distinct from e.nullable
      or (c.column_default is not null) is distinct from e.has_default
  ),
  'T-DB-1 topics columns match names, types, null rules and default presence'
);
with expected(name, data_type, nullable, has_default) as (values
    ('id', 'uuid', false, true),
    ('topic_id', 'uuid', false, false),
    ('question_text', 'text', false, false),
    ('option_1', 'text', false, false),
    ('option_2', 'text', false, false),
    ('option_3', 'text', false, false),
    ('option_4', 'text', false, false),
    ('correct_option', 'integer', false, false)
  )
select ok(
  (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'questions') = 8
  and not exists (
    select 1 from expected e left join information_schema.columns c
      on c.table_schema = 'public' and c.table_name = 'questions' and c.column_name = e.name
    where c.column_name is null or c.data_type <> e.data_type
      or (c.is_nullable = 'YES') is distinct from e.nullable
      or (c.column_default is not null) is distinct from e.has_default
  ),
  'T-DB-1 questions columns match names, types, null rules and default presence'
);
with expected(name, data_type, nullable, has_default) as (values
    ('id', 'uuid', false, true),
    ('submission_id', 'uuid', false, false),
    ('learner_id', 'uuid', false, false),
    ('topic_id', 'uuid', false, false),
    ('score', 'integer', false, false),
    ('correct_count', 'integer', false, false),
    ('created_at', 'timestamp with time zone', false, true)
  )
select ok(
  (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'quiz_attempts') = 7
  and not exists (
    select 1 from expected e left join information_schema.columns c
      on c.table_schema = 'public' and c.table_name = 'quiz_attempts' and c.column_name = e.name
    where c.column_name is null or c.data_type <> e.data_type
      or (c.is_nullable = 'YES') is distinct from e.nullable
      or (c.column_default is not null) is distinct from e.has_default
  ),
  'T-DB-1 quiz_attempts columns match names, types, null rules and default presence'
);
with expected(name, data_type, nullable, has_default) as (values
    ('id', 'uuid', false, true),
    ('topic_id', 'uuid', false, false),
    ('title', 'text', false, false),
    ('content', 'text', false, false),
    ('example', 'text', false, false),
    ('practice_question', 'text', false, false),
    ('practice_answer', 'text', false, false),
    ('min_study_seconds', 'integer', false, true),
    ('published', 'boolean', false, true),
    ('updated_at', 'timestamp with time zone', false, true)
  )
select ok(
  (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'lessons') = 10
  and not exists (
    select 1 from expected e left join information_schema.columns c
      on c.table_schema = 'public' and c.table_name = 'lessons' and c.column_name = e.name
    where c.column_name is null or c.data_type <> e.data_type
      or (c.is_nullable = 'YES') is distinct from e.nullable
      or (c.column_default is not null) is distinct from e.has_default
  ),
  'T-DB-1 lessons columns match names, types, null rules and default presence'
);
with expected(name, data_type, nullable, has_default) as (values
    ('learner_id', 'uuid', false, false),
    ('lesson_id', 'uuid', false, false),
    ('started_at', 'timestamp with time zone', false, true),
    ('practice_submitted_at', 'timestamp with time zone', true, false)
  )
select ok(
  (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'lesson_sessions') = 4
  and not exists (
    select 1 from expected e left join information_schema.columns c
      on c.table_schema = 'public' and c.table_name = 'lesson_sessions' and c.column_name = e.name
    where c.column_name is null or c.data_type <> e.data_type
      or (c.is_nullable = 'YES') is distinct from e.nullable
      or (c.column_default is not null) is distinct from e.has_default
  ),
  'T-DB-1 lesson_sessions columns match names, types, null rules and default presence'
);
with expected(name, data_type, nullable, has_default) as (values
    ('id', 'uuid', false, true),
    ('learner_id', 'uuid', false, false),
    ('lesson_id', 'uuid', false, false),
    ('completed_at', 'timestamp with time zone', false, true)
  )
select ok(
  (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'lesson_completions') = 4
  and not exists (
    select 1 from expected e left join information_schema.columns c
      on c.table_schema = 'public' and c.table_name = 'lesson_completions' and c.column_name = e.name
    where c.column_name is null or c.data_type <> e.data_type
      or (c.is_nullable = 'YES') is distinct from e.nullable
      or (c.column_default is not null) is distinct from e.has_default
  ),
  'T-DB-1 lesson_completions columns match names, types, null rules and default presence'
);
with expected(name, data_type, nullable, has_default) as (values
    ('id', 'uuid', false, true),
    ('learner_id', 'uuid', false, false),
    ('topic_id', 'uuid', false, false),
    ('career_id', 'uuid', true, false),
    ('title', 'text', false, false),
    ('target_score', 'integer', false, false),
    ('target_date', 'date', false, false),
    ('status', 'text', false, true),
    ('created_at', 'timestamp with time zone', false, true)
  )
select ok(
  (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'goals') = 9
  and not exists (
    select 1 from expected e left join information_schema.columns c
      on c.table_schema = 'public' and c.table_name = 'goals' and c.column_name = e.name
    where c.column_name is null or c.data_type <> e.data_type
      or (c.is_nullable = 'YES') is distinct from e.nullable
      or (c.column_default is not null) is distinct from e.has_default
  ),
  'T-DB-1 goals columns match names, types, null rules and default presence'
);
with expected(name, data_type, nullable, has_default) as (values
    ('id', 'uuid', false, true),
    ('title', 'text', false, false),
    ('field', 'text', false, false),
    ('description', 'text', false, false),
    ('responsibilities', 'text', false, false),
    ('relevant_subjects', 'text', false, false),
    ('qualifications', 'text', false, false),
    ('alternative_routes', 'text', true, false),
    ('source_url', 'text', false, false),
    ('last_verified_at', 'date', false, false),
    ('published', 'boolean', false, true)
  )
select ok(
  (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'careers') = 11
  and not exists (
    select 1 from expected e left join information_schema.columns c
      on c.table_schema = 'public' and c.table_name = 'careers' and c.column_name = e.name
    where c.column_name is null or c.data_type <> e.data_type
      or (c.is_nullable = 'YES') is distinct from e.nullable
      or (c.column_default is not null) is distinct from e.has_default
  ),
  'T-DB-1 careers columns match names, types, null rules and default presence'
);
with expected(name, data_type, nullable, has_default) as (values
    ('id', 'uuid', false, true),
    ('email_hash', 'text', false, false),
    ('attempted_at', 'timestamp with time zone', false, true)
  )
select ok(
  (select count(*) from information_schema.columns where table_schema = 'public' and table_name = 'login_attempts') = 3
  and not exists (
    select 1 from expected e left join information_schema.columns c
      on c.table_schema = 'public' and c.table_name = 'login_attempts' and c.column_name = e.name
    where c.column_name is null or c.data_type <> e.data_type
      or (c.is_nullable = 'YES') is distinct from e.nullable
      or (c.column_default is not null) is distinct from e.has_default
  ),
  'T-DB-1 login_attempts columns match names, types, null rules and default presence'
);
with expected(table_name, column_name, expression) as (values
  ('learners','created_at','now'),('learners','updated_at','now'),
  ('consent_requests','id','gen_random_uuid'),('consent_requests','expires_at','7 days'),('consent_requests','created_at','now'),
  ('topics','id','gen_random_uuid'),('topics','published','false'),('topics','created_at','now'),
  ('questions','id','gen_random_uuid'),('quiz_attempts','id','gen_random_uuid'),('quiz_attempts','created_at','now'),
  ('lessons','id','gen_random_uuid'),('lessons','min_study_seconds','120'),('lessons','published','false'),('lessons','updated_at','now'),
  ('lesson_sessions','started_at','now'),('lesson_completions','id','gen_random_uuid'),('lesson_completions','completed_at','now'),
  ('goals','id','gen_random_uuid'),('goals','status','Active'),('goals','created_at','now'),
  ('careers','id','gen_random_uuid'),('careers','published','false'),
  ('login_attempts','id','gen_random_uuid'),('login_attempts','attempted_at','now')
)
select ok(not exists (
  select 1 from expected e left join information_schema.columns c
    on c.table_schema='public' and c.table_name=e.table_name and c.column_name=e.column_name
  where c.column_name is null or c.column_default is null or c.column_default not ilike '%'||e.expression||'%'
), 'T-DB-1 default expressions match the planned schema');
select * from finish();
rollback;
