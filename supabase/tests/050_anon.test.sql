begin;
select plan(28);
select set_config('test.naledi_id',(select id::text from auth.users where email='naledi.k@example.com'),true);
select set_config('test.sipho_id',(select id::text from auth.users where email='sipho.d@example.com'),true);
select set_config('test.thando_id',(select id::text from auth.users where email='thando.m@example.com'),true);
select set_config('test.cells_lesson_id',(select id::text from public.lessons where title='TEST ONLY Understanding cells'),true);

select ok(not exists (
  select 1 from pg_class c join pg_namespace n on n.oid=c.relnamespace
  where n.nspname='public' and c.relkind in ('r','p')
    and has_table_privilege('anon',c.oid,'SELECT,INSERT,UPDATE,DELETE')
), 'T-SEC-25b anon has no table privileges');
select ok(not exists (
  select 1 from pg_proc p join pg_namespace n on n.oid=p.pronamespace
  where n.nspname='public' and has_function_privilege('anon',p.oid,'EXECUTE')
), 'T-SEC-25b anon has no PostgreSQL function privileges');
set local role anon;
select throws_ok($$select id from public.learners limit 1$$,'42501',null,
  'T-SEC-25b anon cannot select a protected table');
select throws_ok($$select public.topic_level(80)$$,'42501',null,
  'T-SEC-25b anon cannot call a protected PostgreSQL function');
reset role;

set local role service_role;
delete from public.learners where id=current_setting('test.sipho_id')::uuid;
select lives_ok($$insert into public.learners(id,display_name,grade,age_group,consent_status)
  values(current_setting('test.sipho_id')::uuid,'TEST ONLY service learner',11,'13 to 17','Pending')$$,
  'T-SEC-2a service role can create a learner row');
select is((select count(*) from public.learners where id=current_setting('test.sipho_id')::uuid),1::bigint,
  'T-SEC-2a service-created learner is persisted');
select lives_ok($$insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash)
  values(current_setting('test.thando_id')::uuid,'TEST ONLY guardian','service-consent@example.com',repeat('c',64))$$,
  'T-SEC-6a service role can create a consent request');
select lives_ok($$update public.consent_requests set decision='Approved',used_at=now()
  where token_hash=repeat('c',64)$$,'T-SEC-6a service role can update a consent request');
select is((select decision from public.consent_requests where token_hash=repeat('c',64)),'Approved',
  'T-SEC-6a service update persists the guardian decision');
select lives_ok($$insert into public.topics(subject,title,grade,description)
  values('Mathematics','TEST ONLY service role topic',10,'TEST ONLY content')$$,
  'T-SEC-8a service role can create a topic');
select lives_ok($$update public.topics set description='TEST ONLY updated content'
  where title='TEST ONLY service role topic'$$,'T-SEC-8a service role can update a topic');
select lives_ok($$insert into public.questions(topic_id,question_text,option_1,option_2,option_3,option_4,correct_option)
  values((select id from public.topics where title='TEST ONLY service role topic'),'TEST ONLY question','TEST ONLY 1','TEST ONLY 2','TEST ONLY 3','TEST ONLY 4',1)$$,
  'T-SEC-8a service role can create a question');
select lives_ok($$insert into public.lessons(topic_id,title,content,example,practice_question,practice_answer)
  values((select id from public.topics where title='TEST ONLY service role topic'),'TEST ONLY service role lesson','TEST ONLY','TEST ONLY','TEST ONLY?','TEST ONLY')$$,
  'T-SEC-8a service role can create a lesson');
select lives_ok($$update public.lessons set content='TEST ONLY updated lesson'
  where title='TEST ONLY service role lesson'$$,'T-SEC-8a service role can update a lesson');
select lives_ok($$insert into public.careers(title,field,description,responsibilities,relevant_subjects,qualifications,source_url,last_verified_at)
  values('TEST ONLY service role career','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','https://example.com','2026-10-01')$$,
  'T-SEC-8a service role can create a career');
select lives_ok($$update public.careers set description='TEST ONLY updated career'
  where title='TEST ONLY service role career'$$,'T-SEC-8a service role can update a career');
select lives_ok($$insert into public.lesson_sessions(learner_id,lesson_id)
  values(current_setting('test.naledi_id')::uuid,current_setting('test.cells_lesson_id')::uuid)$$,
  'T-SEC-26a service role can create a lesson session');
select is((select count(*) from public.lesson_sessions where learner_id=current_setting('test.naledi_id')::uuid),1::bigint,
  'T-SEC-26a service role can read a lesson session');
select lives_ok($$insert into public.login_attempts(email_hash) values(repeat('e',64))$$,
  'T-SEC-26a service role can create a login attempt');
select is((select count(*) from public.login_attempts where email_hash=repeat('e',64)),1::bigint,
  'T-SEC-26a service role can read a login attempt');
reset role;

set local role authenticated;
select set_config('request.jwt.claims',json_build_object('sub',current_setting('test.naledi_id'),'role','authenticated')::text,true);
select throws_ok($$select * from public.lesson_sessions$$,'42501',null,'T-SEC-26b learners cannot read lesson sessions');
select throws_ok($$insert into public.lesson_sessions(learner_id,lesson_id)
  values(auth.uid(),current_setting('test.cells_lesson_id')::uuid)$$,'42501',null,'T-SEC-26b learners cannot create lesson sessions');
select throws_ok($$update public.lesson_sessions set started_at=now() where learner_id=auth.uid()$$,'42501',null,
  'T-SEC-26b learners cannot update lesson sessions');
select throws_ok($$delete from public.lesson_sessions where learner_id=auth.uid()$$,'42501',null,
  'T-SEC-26b learners cannot delete lesson sessions');
select throws_ok($$select * from public.login_attempts$$,'42501',null,'T-SEC-26b learners cannot read login attempts');
select throws_ok($$insert into public.login_attempts(email_hash) values(repeat('f',64))$$,'42501',null,
  'T-SEC-26b learners cannot create login attempts');
select throws_ok($$update public.login_attempts set attempted_at=now() where email_hash=repeat('e',64)$$,'42501',null,
  'T-SEC-26b learners cannot update login attempts');
select throws_ok($$delete from public.login_attempts where email_hash=repeat('e',64)$$,'42501',null,
  'T-SEC-26b learners cannot delete login attempts');

select * from finish();
rollback;
