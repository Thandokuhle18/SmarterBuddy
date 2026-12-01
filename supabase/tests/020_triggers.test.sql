begin;
select plan(11);

select set_config('test.naledi_id', (select id::text from auth.users where email = 'naledi.k@example.com'), true);
select ok((select count(*) = 3 from public.learners)
  and (select count(*) = 3 from public.quiz_attempts where learner_id = current_setting('test.naledi_id')::uuid)
  and (select count(*) = 2 from public.lesson_completions where learner_id = current_setting('test.naledi_id')::uuid)
  and (select count(*) = 1 from public.goals where learner_id = current_setting('test.naledi_id')::uuid)
  and (select count(*) = 1 from public.consent_requests where learner_id = current_setting('test.naledi_id')::uuid)
  and exists (select 1 from public.consent_requests where guardian_email = 'nomsa.dlamini@example.com'),
  'T-DB-6 development seed has three learners and Naledi history with two lesson completions');

update public.learners set grade = 9, updated_at = '2000-01-01T00:00:00Z'
where id = (select id from auth.users where email = 'naledi.k@example.com');
select ok((select updated_at > '2000-01-01T00:00:00Z'::timestamptz from public.learners
  where id = (select id from auth.users where email = 'naledi.k@example.com')),
  'T-DB-2 changing grade refreshes updated_at');
update public.learners set grade = 10, updated_at = '2000-01-01T00:00:00Z'
where id = (select id from auth.users where email = 'naledi.k@example.com');
update public.learners set display_name = 'Naledi K', updated_at = '2000-01-01T00:00:00Z'
where id = (select id from auth.users where email = 'naledi.k@example.com');
select is((select updated_at from public.learners where id =
  (select id from auth.users where email = 'naledi.k@example.com')),
  '2000-01-01T00:00:00Z'::timestamptz, 'T-DB-2 changing another field preserves updated_at');

insert into public.goals(learner_id,topic_id,career_id,title,target_score,target_date)
values ((select id from auth.users where email='naledi.k@example.com'),
        (select id from public.topics where title='TEST ONLY Solving linear equations'),
        (select id from public.careers where title='TEST ONLY Software Developer'),
        'TEST ONLY career cascade goal',90,current_date+30);
delete from public.careers where title = 'TEST ONLY Software Developer';
select ok((select career_id is null from public.goals where title='TEST ONLY career cascade goal'),
  'T-DB-3 deleting a career clears the optional goal link');
select throws_ok($$delete from public.topics where title = 'TEST ONLY Solving linear equations'$$,
  '23503', null, 'T-DB-3 a topic referenced by lesson, attempts and goals cannot be deleted');
insert into public.lesson_sessions (learner_id, lesson_id)
values (current_setting('test.naledi_id')::uuid,
  (select l.id from public.lessons l where l.title = 'TEST ONLY Understanding cells'));
delete from auth.users where email = 'naledi.k@example.com';
select ok(not exists (select 1 from public.learners where display_name = 'Naledi K')
  and not exists (select 1 from public.consent_requests where guardian_name = 'Lerato Khumalo')
  and not exists (select 1 from public.quiz_attempts where submission_id in (
    '00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000000102', '00000000-0000-0000-0000-000000000103'))
  and not exists (select 1 from public.lesson_completions where learner_id = current_setting('test.naledi_id')::uuid)
  and not exists (select 1 from public.lesson_sessions where learner_id = current_setting('test.naledi_id')::uuid)
  and not exists (select 1 from public.consent_requests where learner_id = current_setting('test.naledi_id')::uuid)
  and not exists (select 1 from public.goals where learner_id = current_setting('test.naledi_id')::uuid),
  'T-DB-3/T-SEC-4a deleting the Auth user cascades through learner-owned records');

select is(public.topic_level(59), 'Needs practice', 'T-DB-4 scores below 60 need practice');
select is(public.topic_level(60), 'Developing', 'T-DB-4 60 starts Developing');
select is(public.topic_level(80), 'Strong', 'T-DB-4 80 starts Strong');
select is(public.sast_today(), (now() at time zone 'Africa/Johannesburg')::date, 'T-DB-5 SAST date uses the Africa/Johannesburg clock');

insert into public.login_attempts (email_hash, attempted_at) values
  (repeat('c', 64), now() - interval '25 hours'),
  (repeat('d', 64), now() - interval '23 hours');
select public.cleanup_login_attempts();
select ok(not exists (select 1 from public.login_attempts where email_hash = repeat('c', 64))
  and exists (select 1 from public.login_attempts where email_hash = repeat('d', 64)),
  'T-DB-6 cleanup removes only attempts older than 24 hours');

select * from finish();
rollback;
