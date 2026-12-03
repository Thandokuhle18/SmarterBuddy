begin;
select plan(42);
select set_config('test.naledi_id',(select id::text from auth.users where email='naledi.k@example.com'),true);
select set_config('test.sipho_id',(select id::text from auth.users where email='sipho.d@example.com'),true);
insert into public.topics(subject,title,grade,description)
values('Mathematics','TEST ONLY hidden RLS topic',10,'TEST ONLY');
insert into public.lessons(topic_id,title,content,example,practice_question,practice_answer)
select id,'TEST ONLY hidden RLS lesson','TEST ONLY','TEST ONLY','TEST ONLY?','TEST ONLY'
from public.topics where title='TEST ONLY hidden RLS topic';
insert into public.careers(title,field,description,responsibilities,relevant_subjects,qualifications,source_url,last_verified_at)
values('TEST ONLY hidden RLS career','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','https://example.com','2026-10-01');

set local role authenticated;
select set_config('request.jwt.claims', json_build_object('sub',current_setting('test.naledi_id'),'role','authenticated')::text,true);
select is((select count(id) from public.learners),1::bigint,'T-SEC-1a Naledi reads her own learner row');
select is((select count(*) from public.learners where display_name in ('Sipho D','Thando M')),0::bigint,
  'T-SEC-1b Naledi cannot read Sipho or Thando');
select lives_ok($$update public.learners set grade=11 where id=auth.uid()$$,'T-SEC-3a Naledi can update her own grade');
update public.learners set grade=10 where id=auth.uid();
select throws_ok($$update public.learners set consent_status='Declined' where id=auth.uid()$$,
  '42501',null,'T-SEC-3b Naledi cannot update consent_status');
select throws_ok($$update public.learners set display_name='TEST ONLY changed' where id=auth.uid()$$,
  '42501',null,'T-SEC-3b Naledi cannot update display_name');
update public.learners set grade=12 where id=current_setting('test.sipho_id')::uuid;
reset role;
select is((select grade from public.learners where id=current_setting('test.sipho_id')::uuid),11,
  'T-SEC-3b updating Sipho by id changes zero rows');
set local role authenticated;
select set_config('request.jwt.claims', json_build_object('sub',current_setting('test.naledi_id'),'role','authenticated')::text,true);
select throws_ok($$delete from public.learners where id=auth.uid()$$,'42501',null,
  'T-SEC-4b Naledi cannot delete her learner row directly');
select throws_ok($$insert into public.learners(id,display_name,grade,age_group,consent_status)
  values(gen_random_uuid(),'TEST ONLY browser insert',10,'18 or older','Not needed')$$,'42501',null,
  'T-SEC-2b Naledi cannot create a learner row directly');
select is((select count(id) from public.consent_requests where learner_id=auth.uid()),1::bigint,
  'T-SEC-5a Naledi can read her own granted consent columns');
select is((select count(id) from public.consent_requests where learner_id<>auth.uid()),0::bigint,
  'T-SEC-5b Naledi cannot see another learner consent request');
select throws_ok($$select token_hash from public.consent_requests$$,'42501',null,
  'T-SEC-5c Naledi cannot select token_hash');
select throws_ok($$select * from public.consent_requests$$,'42501',null,
  'T-SEC-5c select star fails because token_hash is not granted');
select throws_ok($$insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash)
  values(auth.uid(),'TEST ONLY guardian','browser-test@example.com',repeat('1',64))$$,'42501',null,
  'T-SEC-6b Naledi cannot create a consent request directly');
select throws_ok($$update public.consent_requests set guardian_name='TEST ONLY changed' where learner_id=auth.uid()$$,'42501',null,
  'T-SEC-6b Naledi cannot update a consent request directly');
select is((select count(*) from public.topics),2::bigint,
  'T-SEC-7a Naledi sees the two published Grade 10 topics');
select is((select count(*) from public.topics where grade<>10 or not published),0::bigint,
  'T-SEC-7b Naledi sees no other grade or unpublished topic');
reset role;
update public.topics set grade=9 where title='TEST ONLY Solving linear equations';
set local role authenticated;
select is((select count(*) from public.topics where title='TEST ONLY Solving linear equations'),1::bigint,
  'T-BR8-1 learner can read an earlier-grade topic with their own quiz history');
reset role;
update public.topics set grade=10 where title='TEST ONLY Solving linear equations';
set local role authenticated;
select set_config('request.jwt.claims', json_build_object('sub',current_setting('test.naledi_id'),'role','authenticated')::text,true);
select throws_ok($$select id from public.questions limit 1$$,'42501',null,
  'T-SEC-9b Naledi cannot select quiz questions');
select is((select count(*) from public.quiz_attempts where learner_id=auth.uid()),3::bigint,
  'T-SEC-10a Naledi can read her own quiz attempts');
select is((select count(*) from public.quiz_attempts where learner_id<>current_setting('test.naledi_id')::uuid),
  0::bigint,'T-SEC-10b Naledi cannot read other learners attempts');
select throws_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values(gen_random_uuid(),auth.uid(),(select id from public.topics where title='TEST ONLY Cells: structure and function'),80,8)$$,
  '42501',null,'T-SEC-11b Naledi cannot submit an attempt directly');
select is((select count(id) from public.lessons),2::bigint,'T-SEC-12a Naledi reads the published lessons');
select throws_ok($$select practice_answer from public.lessons$$,'42501',null,
  'T-SEC-12b Naledi cannot read the practice answer column');
select throws_ok($$insert into public.lesson_completions(learner_id,lesson_id)
  values(auth.uid(),(select id from public.lessons where title='TEST ONLY Understanding cells'))$$,'42501',null,
  'T-SEC-13b Naledi cannot create a lesson completion directly');
select throws_ok($$update public.lesson_completions set completed_at=now() where learner_id=auth.uid()$$,'42501',null,
  'T-SEC-13b Naledi cannot update a lesson completion directly');
select is((select count(*) from public.lesson_completions where learner_id<>auth.uid()),0::bigint,
  'T-BR12-1 Naledi cannot read another learner lesson completion');
select is((select count(*) from public.goals where learner_id=auth.uid()),1::bigint,
  'T-SEC-14a Naledi reads her own goal');
select lives_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date)
  values(auth.uid(),(select id from public.topics where title='TEST ONLY Cells: structure and function'),
  'TEST ONLY SEC14 allowed',90,current_date+30)$$,'T-SEC-14a Naledi can create a valid goal');
select throws_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date)
  values(current_setting('test.sipho_id')::uuid,
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),
    'TEST ONLY foreign learner goal',90,current_date+30)$$,
  'P0001','goal_topic_grade','T-SEC-14b Naledi cannot create a goal for another learner');
select is((select count(*) from public.goals where learner_id<>current_setting('test.naledi_id')::uuid),
  0::bigint,'T-SEC-14b Naledi cannot read another learner goal');
select lives_ok($$update public.goals set status='Cancelled' where title='TEST ONLY Reach 80% in linear equations'$$,
  'T-SEC-15a Naledi can cancel her own active goal');
select throws_ok($$update public.goals set title='TEST ONLY changed' where title='TEST ONLY SEC14 allowed'$$,
  '42501',null,'T-SEC-15b Naledi cannot edit a goal title');
select throws_ok($$update public.goals set status='Completed' where title='TEST ONLY SEC14 allowed'$$,
  'P0001','goal_update_not_allowed','T-SEC-15b Naledi cannot mark a goal completed directly');
select is((select count(*) from public.careers),5::bigint,'T-SEC-16a Naledi sees only published careers');
select throws_ok($$insert into public.topics(subject,title,grade,description)
  values('Mathematics','TEST ONLY browser topic',10,'TEST ONLY')$$,'42501',null,
  'T-SEC-8b Naledi cannot create topics');
select throws_ok($$insert into public.questions(topic_id,question_text,option_1,option_2,option_3,option_4,correct_option)
  values((select id from public.topics where title='TEST ONLY Cells: structure and function'),'TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY',1)$$,
  '42501',null,'T-SEC-8b Naledi cannot create questions');
select throws_ok($$update public.lessons set title='TEST ONLY changed' where title='TEST ONLY Understanding cells'$$,'42501',null,
  'T-SEC-8b Naledi cannot update lessons');
select throws_ok($$delete from public.careers where title='TEST ONLY Doctor'$$,'42501',null,
  'T-SEC-8b Naledi cannot delete careers');
reset role;

set local role authenticated;
select set_config('request.jwt.claims', json_build_object('sub',current_setting('test.sipho_id'),'role','authenticated')::text,true);
select is((select count(*) from public.topics),0::bigint,'T-SEC-7b Sipho with Pending consent sees no topics');
select is((select count(*) from public.lessons),0::bigint,'T-SEC-12b Sipho with Pending consent sees no lessons');
select is((select count(*) from public.careers),0::bigint,'T-SEC-16b Sipho with Pending consent sees no careers');
select throws_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date)
  values(auth.uid(),(select id from public.topics where title='TEST ONLY Cells: structure and function'),
  'TEST ONLY pending goal',90,current_date+30)$$,'P0001','goal_topic_grade',
  'T-SEC-14b Sipho without consent cannot create a goal');

select * from finish();
rollback;
