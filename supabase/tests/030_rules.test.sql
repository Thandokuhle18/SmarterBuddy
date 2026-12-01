begin;
select plan(70);
select throws_ok($$insert into public.topics(subject,title,grade,description) values ('Mathematics','TEST ONLY bad grade',7,'TEST ONLY')$$,
  '23514', null, 'T-BR1-1 grade 7 is rejected');
select throws_ok($$insert into public.topics(subject,title,grade,description) values ('Mathematics','TEST ONLY bad grade',13,'TEST ONLY')$$,
  '23514', null, 'T-BR1-1 grade 13 is rejected');
select lives_ok($$insert into public.topics(subject,title,grade,description) values ('Mathematics','TEST ONLY grade 8',8,'TEST ONLY')$$,
  'T-BR1-1 grade 8 is accepted');
select lives_ok($$insert into public.topics(subject,title,grade,description) values ('Mathematics','TEST ONLY grade 12',12,'TEST ONLY')$$,
  'T-BR1-1 grade 12 is accepted');
select throws_ok($$insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash)
  values ((select id from auth.users where email='naledi.k@example.com'),'TEST ONLY guardian','NALEDI.K@example.com',repeat('1',64))$$,
  'P0001', 'guardian_email_matches_learner', 'T-BR2-1 guardian email matching the learner is rejected without regard to case');
select ok((select expires_at between created_at + interval '6 days 23 hours' and created_at + interval '7 days 1 hour'
  from public.consent_requests where token_hash = repeat('a',64)), 'T-BR2-2 consent expiry defaults to seven days');
select throws_ok($$insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash,used_at)
  values ((select id from auth.users where email='sipho.d@example.com'),'TEST ONLY guardian','test-only-1@example.com',repeat('2',64),now())$$,
  '23514', null, 'T-BR2-2 used_at cannot be set without a decision');
select throws_ok($$insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash,decision)
  values ((select id from auth.users where email='sipho.d@example.com'),'TEST ONLY guardian','bad-decision@example.com',repeat('9',64),'Approved')$$,
  '23514', null, 'T-BR2-2 a decision cannot be set without used_at');
select throws_ok($$insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash)
  values ((select id from auth.users where email='sipho.d@example.com'),'TEST ONLY guardian','bad-hash@example.com',repeat('8',63))$$,
  '23514', null, 'T-BR2-2 a token hash must be 64 characters');
select throws_ok($$insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash)
  values ((select id from auth.users where email='sipho.d@example.com'),'TEST ONLY guardian','duplicate-hash@example.com',repeat('a',64))$$,
  '23505', null, 'T-BR2-2 duplicate token hashes are rejected');
select lives_ok($$insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash)
  values ((select id from auth.users where email='naledi.k@example.com'),'TEST ONLY guardian','test-only-2@example.com',repeat('3',64)),
         ((select id from auth.users where email='naledi.k@example.com'),'TEST ONLY guardian','test-only-3@example.com',repeat('4',64)),
         ((select id from auth.users where email='naledi.k@example.com'),'TEST ONLY guardian','test-only-4@example.com',repeat('5',64))$$,
  'T-BR2-3 the first three same-day learner requests succeed');
select throws_ok($$insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash)
  values ((select id from auth.users where email='naledi.k@example.com'),'TEST ONLY guardian','test-only-5@example.com',repeat('6',64))$$,
  'P0001', 'rate_limit_consent', 'T-BR2-3 a fourth same-day request for one learner is rejected');
update public.consent_requests set created_at=now()-interval '2 days',expires_at=now()-interval '1 day' where token_hash=repeat('b',64);
select public.expire_overdue_consents();
select is((select consent_status from public.learners where id=(select id from auth.users where email='sipho.d@example.com')),
  'Expired', 'T-BR2-4 the newest expired unused request expires a Pending learner');
update public.learners set consent_status='Pending' where id=(select id from auth.users where email='sipho.d@example.com');
insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash,created_at,expires_at,used_at,decision)
values ((select id from auth.users where email='sipho.d@example.com'),'TEST ONLY guardian','already-used@example.com',repeat('0',64),
  now()-interval '1 day',now()-interval '2 hours',now()-interval '1 hour','Declined');
select public.expire_overdue_consents();
select is((select consent_status from public.learners where id=(select id from auth.users where email='sipho.d@example.com')),
  'Pending', 'T-BR2-4 an expired but used newest request does not expire the learner');
select is((select consent_status from public.learners where id=(select id from auth.users where email='naledi.k@example.com')),
  'Approved', 'T-BR2-4 an approved learner stays approved');
select is((select consent_status from public.learners where id=(select id from auth.users where email='thando.m@example.com')),
  'Not needed', 'T-BR2-4 a learner who does not need consent stays unchanged');
select throws_ok($$update public.learners set age_group='18 or older' where id=(select id from auth.users where email='sipho.d@example.com')$$,
  '23514', null, 'T-BR2-5 age group and consent status must agree');
select throws_ok($$update public.learners set consent_status='Not needed' where id=(select id from auth.users where email='naledi.k@example.com')$$,
  '23514', null, 'T-BR2-5 a learner aged 13 to 17 cannot skip consent');
select throws_ok($$update public.learners set display_name='' where id=(select id from auth.users where email='naledi.k@example.com')$$,
  '23514', null, 'T-BR3-1 an empty display name is rejected');
select lives_ok($$update public.learners set display_name='N' where id=(select id from auth.users where email='naledi.k@example.com')$$,
  'T-BR3-1 a one-character display name is accepted');
select lives_ok($$update public.learners set display_name=repeat('N',40) where id=(select id from auth.users where email='naledi.k@example.com')$$,
  'T-BR3-1 a 40-character display name is accepted');
select throws_ok($$update public.learners set display_name=repeat('N',41) where id=(select id from auth.users where email='naledi.k@example.com')$$,
  '23514', null, 'T-BR3-1 a 41-character display name is rejected');
update public.learners set display_name='Naledi K' where id=(select id from auth.users where email='naledi.k@example.com');
insert into public.topics(id,subject,title,grade,description) values
  ('aaaaaaaa-0000-0000-0000-000000000001','Mathematics','TEST ONLY publication test',10,'TEST ONLY');
insert into public.lessons(topic_id,title,content,example,practice_question,practice_answer,published)
values ('aaaaaaaa-0000-0000-0000-000000000001','TEST ONLY lesson','TEST ONLY','TEST ONLY','TEST ONLY?','TEST ONLY',true);
insert into public.questions(topic_id,question_text,option_1,option_2,option_3,option_4,correct_option)
select 'aaaaaaaa-0000-0000-0000-000000000001', 'TEST ONLY question '||g, 'TEST ONLY 1','TEST ONLY 2','TEST ONLY 3','TEST ONLY 4',1
from generate_series(1,9) g;
select throws_ok($$update public.topics set published=true where id='aaaaaaaa-0000-0000-0000-000000000001'$$,
  'P0001', 'topic_requires_ten_questions', 'T-BR4-1 publishing with nine questions is rejected');
insert into public.questions(topic_id,question_text,option_1,option_2,option_3,option_4,correct_option)
values ('aaaaaaaa-0000-0000-0000-000000000001','TEST ONLY question 10','TEST ONLY 1','TEST ONLY 2','TEST ONLY 3','TEST ONLY 4',1);
select lives_ok($$update public.topics set published=true where id='aaaaaaaa-0000-0000-0000-000000000001'$$,
  'T-BR4-1 publishing with exactly ten questions and a published lesson succeeds');
select throws_ok($$insert into public.questions(topic_id,question_text,option_1,option_2,option_3,option_4,correct_option)
  values ('aaaaaaaa-0000-0000-0000-000000000001','TEST ONLY extra','TEST ONLY 1','TEST ONLY 2','TEST ONLY 3','TEST ONLY 4',1)$$,
  'P0001', 'published_topic_requires_ten_questions', 'T-BR4-1 adding an eleventh question is blocked');
select throws_ok($$delete from public.questions where id=(select id from public.questions where topic_id='aaaaaaaa-0000-0000-0000-000000000001' limit 1)$$,
  'P0001', 'published_topic_requires_ten_questions', 'T-BR4-1 deleting a question from a published topic is blocked');
select throws_ok($$insert into public.questions(topic_id,question_text,option_1,option_2,option_3,option_4,correct_option)
  values ((select id from public.topics where title='TEST ONLY grade 8'),'TEST ONLY invalid','TEST ONLY 1','TEST ONLY 2','TEST ONLY 3','TEST ONLY 4',0)$$,
  '23514', null, 'T-BR4-2 correct_option zero is rejected');
select throws_ok($$insert into public.questions(topic_id,question_text,option_1,option_2,option_3,option_4,correct_option)
  values ((select id from public.topics where title='TEST ONLY grade 8'),'TEST ONLY invalid','TEST ONLY 1','TEST ONLY 2','TEST ONLY 3','TEST ONLY 4',5)$$,
  '23514', null, 'T-BR4-2 correct_option five is rejected');
select throws_ok($$insert into public.questions(topic_id,question_text,option_1,option_2,option_3,option_4,correct_option)
  values ((select id from public.topics where title='TEST ONLY grade 8'),'TEST ONLY invalid','TEST ONLY 1',null,'TEST ONLY 3','TEST ONLY 4',1)$$,
  '23502', null, 'T-BR4-2 a question must have all four options');
select throws_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),55,5)$$,
  '23514', null, 'T-BR4-3 a score not divisible by ten is rejected');
select lives_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),80,8)$$,
  'T-BR4-3 score equals correct_count times ten');
select lives_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),0,0)$$,
  'T-BR4-3 a zero score is accepted');
update public.lesson_completions set completed_at=now()+interval '1 second'
where learner_id=(select id from auth.users where email='naledi.k@example.com')
  and lesson_id=(select id from public.lessons where title='TEST ONLY Understanding cells');
select lives_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),100,10)$$,
  'T-BR4-3 a 100 score is accepted');
select lives_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),80,8)$$,
  'T-BR4-3 a later 80 score is accepted after a 100 score');
select throws_ok($$update public.lessons set published=false where topic_id='aaaaaaaa-0000-0000-0000-000000000001'$$,
  'P0001', 'published_topic_requires_published_lesson', 'T-BR4-5 a published topic lesson cannot be unpublished');
select throws_ok($$delete from public.lessons where topic_id='aaaaaaaa-0000-0000-0000-000000000001'$$,
  'P0001', 'published_topic_requires_published_lesson', 'T-BR4-5 a published topic lesson cannot be deleted');
insert into public.topics(id,subject,title,grade,description) values
  ('dddddddd-0000-0000-0000-000000000001','Mathematics','TEST ONLY eleven question topic',10,'TEST ONLY');
insert into public.questions(topic_id,question_text,option_1,option_2,option_3,option_4,correct_option)
select 'dddddddd-0000-0000-0000-000000000001','TEST ONLY question '||g,'TEST ONLY 1','TEST ONLY 2','TEST ONLY 3','TEST ONLY 4',1 from generate_series(1,11) g;
insert into public.lessons(topic_id,title,content,example,practice_question,practice_answer,published)
values ('dddddddd-0000-0000-0000-000000000001','TEST ONLY eleven question lesson','TEST ONLY','TEST ONLY','TEST ONLY?','TEST ONLY',true);
select throws_ok($$update public.topics set published=true where id='dddddddd-0000-0000-0000-000000000001'$$,
  'P0001','topic_requires_ten_questions','T-BR4-1 a topic with eleven questions cannot be published');
insert into public.topics(id,subject,title,grade,description) values
  ('eeeeeeee-0000-0000-0000-000000000001','Mathematics','TEST ONLY unpublished lesson topic',10,'TEST ONLY');
insert into public.questions(topic_id,question_text,option_1,option_2,option_3,option_4,correct_option)
select 'eeeeeeee-0000-0000-0000-000000000001','TEST ONLY question '||g,'TEST ONLY 1','TEST ONLY 2','TEST ONLY 3','TEST ONLY 4',1 from generate_series(1,10) g;
insert into public.lessons(topic_id,title,content,example,practice_question,practice_answer)
values ('eeeeeeee-0000-0000-0000-000000000001','TEST ONLY unpublished lesson body','TEST ONLY','TEST ONLY','TEST ONLY?','TEST ONLY');
select throws_ok($$update public.topics set published=true where id='eeeeeeee-0000-0000-0000-000000000001'$$,
  'P0001','topic_requires_published_lesson','T-BR4-5 a topic cannot publish without a published lesson');
insert into public.topics(id,subject,title,grade,description) values
  ('bbbbbbbb-0000-0000-0000-000000000001','Mathematics','TEST ONLY unpublished lesson',10,'TEST ONLY');
insert into public.lessons(topic_id,title,content,example,practice_question,practice_answer)
values ('bbbbbbbb-0000-0000-0000-000000000001','TEST ONLY unpublished lesson','TEST ONLY','TEST ONLY','TEST ONLY?','TEST ONLY');
select throws_ok($$insert into public.lesson_completions(learner_id,lesson_id)
  values ((select id from auth.users where email='naledi.k@example.com'),
          (select id from public.lessons where topic_id='bbbbbbbb-0000-0000-0000-000000000001'))$$,
  'P0001', 'lesson_not_published', 'T-BR7-2 an unpublished lesson cannot be completed');
select throws_ok($$insert into public.lesson_completions(learner_id,lesson_id)
  values ((select id from auth.users where email='naledi.k@example.com'),
          (select id from public.lessons where title='TEST ONLY Understanding cells'))$$,
  '23505', null, 'T-BR7-1 a second completion row for a lesson is rejected');
select throws_ok($$insert into public.careers(title,field,description,responsibilities,relevant_subjects,qualifications,source_url,last_verified_at)
  values('TEST ONLY unsafe URL','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','javascript:alert(1)','2026-10-01')$$,
  '23514', null, 'T-BR10-4 javascript URLs are rejected');
select throws_ok($$insert into public.careers(title,field,description,responsibilities,relevant_subjects,qualifications,source_url,last_verified_at)
  values('TEST ONLY data URL','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','data:text/plain,test','2026-10-01')$$,
  '23514', null, 'T-BR10-4 data URLs are rejected');
select lives_ok($$insert into public.careers(title,field,description,responsibilities,relevant_subjects,qualifications,source_url,last_verified_at)
  values('TEST ONLY http URL','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','http://example.com','2026-10-01')$$,
  'T-BR10-4 http and https sources are accepted');
select lives_ok($$insert into public.careers(title,field,description,responsibilities,relevant_subjects,qualifications,source_url,last_verified_at)
  values('TEST ONLY https URL','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY','https://example.com','2026-10-01')$$,
  'T-BR10-4 HTTPS sources are accepted');
select is((select published from public.careers where title='TEST ONLY http URL'),false,
  'T-BR15-1 new careers default to unpublished');
select throws_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values('00000000-0000-0000-0000-000000000101',(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),80,8)$$,
  '23505', null, 'T-BR14-1 a duplicate submission_id is rejected');
select is((select published from public.topics where title='TEST ONLY grade 8'),false,
  'T-BR15-1 new topics default to unpublished');
select is((select min_study_seconds from public.lessons where topic_id='aaaaaaaa-0000-0000-0000-000000000001'),120,
  'T-BR18-1 lesson study duration defaults to 120 seconds');
select throws_ok($$insert into public.lessons(topic_id,title,content,example,practice_question,practice_answer,min_study_seconds)
  values ((select id from public.topics where title='TEST ONLY grade 8'),'TEST ONLY invalid duration','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY',29)$$,
  '23514', null, 'T-BR18-1 a study duration below 30 seconds is rejected');
select throws_ok($$insert into public.lessons(topic_id,title,content,example,practice_question,practice_answer,min_study_seconds)
  values ((select id from public.topics where title='TEST ONLY grade 8'),'TEST ONLY invalid duration','TEST ONLY','TEST ONLY','TEST ONLY','TEST ONLY',1801)$$,
  '23514', null, 'T-BR18-1 a study duration above 1800 seconds is rejected');
select is((select published from public.lessons where topic_id='bbbbbbbb-0000-0000-0000-000000000001'),false,
  'T-BR15-1 new lessons default to unpublished');
select throws_ok($$insert into public.topics(subject,title,grade,description,published)
  values ('Mathematics','TEST ONLY missing lesson',10,'TEST ONLY',true)$$,
  'P0001', 'topic_requires_ten_questions', 'T-BR4-1 topics cannot publish until they have ten questions');
update public.goals set status='Cancelled' where learner_id=(select id from auth.users where email='naledi.k@example.com') and status='Active';
insert into public.goals(learner_id,topic_id,title,target_score,target_date)
select (select id from auth.users where email='naledi.k@example.com'),
       (select id from public.topics where title='TEST ONLY Cells: structure and function'),
       'TEST ONLY active goal '||g,90,current_date+30
from generate_series(1,3) g;
insert into public.goals(learner_id,topic_id,title,target_score,target_date)
select (select id from auth.users where email='naledi.k@example.com'),
       (select id from public.topics where title='TEST ONLY Cells: structure and function'),
       'TEST ONLY active goal extra '||g,90,current_date+30
from generate_series(1,2) g;
select throws_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date)
  values ((select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),'TEST ONLY sixth goal',90,current_date+30)$$,
  'P0001', 'goal_limit', 'T-BR9-3 the sixth active goal is rejected');
update public.goals set status='Cancelled' where title='TEST ONLY active goal 1';
select lives_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date)
  values ((select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),'TEST ONLY replacement goal',90,current_date+30)$$,
  'T-BR9-3 cancelling an active goal makes room for another');
update public.goals set status='Cancelled' where learner_id=(select id from auth.users where email='naledi.k@example.com') and status='Active';
insert into public.topics(id,subject,title,grade,description) values
  ('cccccccc-0000-0000-0000-000000000001','Mathematics','TEST ONLY Grade 11 goal topic',11,'TEST ONLY');
select throws_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date)
  values ((select id from auth.users where email='naledi.k@example.com'),
    'cccccccc-0000-0000-0000-000000000001','TEST ONLY wrong grade goal',90,current_date+30)$$,
  'P0001', 'goal_topic_grade', 'T-BR9-4 a goal on another grade topic is rejected');
select throws_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date)
  values ((select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY unpublished lesson'),'TEST ONLY no attempt',90,current_date+30)$$,
  'P0001', 'goal_requires_attempt', 'T-BR9-8 a goal without a quiz attempt is rejected');
insert into public.goals(learner_id,topic_id,title,target_score,target_date,created_at)
values ((select id from auth.users where email='naledi.k@example.com'),
  (select id from public.topics where title='TEST ONLY Cells: structure and function'),'TEST ONLY complete goal',90,current_date+30,now()-interval '1 hour');
insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count,created_at)
values (gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
  (select id from public.topics where title='TEST ONLY Cells: structure and function'),90,9,now());
select is((select status from public.goals where title='TEST ONLY complete goal'),'Completed',
  'T-BR9-5 a later attempt at the goal target completes the goal');
insert into public.goals(learner_id,topic_id,title,target_score,target_date,created_at)
values ((select id from auth.users where email='naledi.k@example.com'),
  (select id from public.topics where title='TEST ONLY Cells: structure and function'),'TEST ONLY incomplete goal',100,current_date+30,now()-interval '1 hour');
insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count,created_at)
values (gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
  (select id from public.topics where title='TEST ONLY Cells: structure and function'),80,8,now()+interval '1 second');
select is((select status from public.goals where title='TEST ONLY incomplete goal'),'Active',
  'T-BR9-6 an attempt below the goal target leaves it active');
insert into public.goals(learner_id,topic_id,title,target_score,target_date,created_at)
values ((select id from auth.users where email='naledi.k@example.com'),
  (select id from public.topics where title='TEST ONLY Cells: structure and function'),'TEST ONLY future goal',100,
  (now() at time zone 'Africa/Johannesburg')::date+2,now()+interval '1 hour');
insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count,created_at)
values (gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
  (select id from public.topics where title='TEST ONLY Cells: structure and function'),100,10,now());
select is((select status from public.goals where title='TEST ONLY future goal'),'Active',
  'T-BR9-6 an attempt before the goal was created does not complete it');
insert into public.goals(learner_id,topic_id,title,target_score,target_date)
values ((select id from auth.users where email='naledi.k@example.com'),
  (select id from public.topics where title='TEST ONLY Solving linear equations'),
  'TEST ONLY date boundary',90,current_date+30);
select throws_ok($$update public.goals set title='TEST ONLY edited' where title='TEST ONLY date boundary'$$,
  'P0001', 'goal_update_not_allowed', 'T-BR9-7 a learner cannot edit a goal title');
insert into public.goals(learner_id,topic_id,title,target_score,target_date,status)
values ((select id from auth.users where email='naledi.k@example.com'),
  (select id from public.topics where title='TEST ONLY Solving linear equations'),'TEST ONLY completed seed goal',90,current_date+30,'Completed');
select throws_ok($$update public.goals set status='Active' where title='TEST ONLY completed seed goal'$$,
  'P0001', 'goal_update_not_allowed', 'T-BR9-7 a completed goal cannot be reopened');
insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash,created_at)
values ((select id from auth.users where email='naledi.k@example.com'),'TEST ONLY guardian','shared-limit@example.com',repeat('9',64),date_trunc('day',now())-interval '1 day'),
       ((select id from auth.users where email='sipho.d@example.com'),'TEST ONLY guardian','SHARED-LIMIT@example.com',repeat('e',64),date_trunc('day',now())-interval '1 day'),
       ((select id from auth.users where email='thando.m@example.com'),'TEST ONLY guardian','Shared-Limit@example.com',repeat('f',64),date_trunc('day',now())-interval '1 day');
select throws_ok($$insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash,created_at)
  values ((select id from auth.users where email='naledi.k@example.com'),'TEST ONLY guardian','sHaReD-LiMiT@example.com',repeat('0',64),date_trunc('day',now())-interval '1 day')$$,
  'P0001', 'rate_limit_guardian', 'T-BR19-1 guardian address limit spans learners and ignores email case');
insert into public.topics(subject,title,grade,description)
values ('Mathematics','TEST ONLY lesson-first topic',10,'TEST ONLY');
insert into public.lessons(topic_id,title,content,example,practice_question,practice_answer,published)
select id,'TEST ONLY lesson-first lesson','TEST ONLY','TEST ONLY','TEST ONLY?','TEST ONLY',true
from public.topics where title='TEST ONLY lesson-first topic';
select throws_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY lesson-first topic'),50,5)$$,
  'P0001', 'lesson_required', 'T-BR17-1 a first attempt without a completed lesson is rejected');
insert into public.lesson_completions(learner_id,lesson_id)
select (select id from auth.users where email='naledi.k@example.com'), id
from public.lessons where title='TEST ONLY lesson-first lesson';
select lives_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY lesson-first topic'),50,5)$$,
  'T-BR17-2 completing the lesson permits the first attempt');
select throws_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY lesson-first topic'),70,7)$$,
  'P0001', 'lesson_required', 'T-BR17-3 a below-80 attempt requires another lesson completion');
update public.lesson_completions set completed_at=now()+interval '1 second'
where lesson_id=(select id from public.lessons where title='TEST ONLY lesson-first lesson')
  and learner_id=(select id from auth.users where email='naledi.k@example.com');
select lives_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count,created_at)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY lesson-first topic'),70,7,now()+interval '2 seconds')$$,
  'T-BR17-3 completing again after the latest attempt unlocks the next attempt');
select lives_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),80,8)$$,
  'T-BR17-4 a score of 80 or more permits another attempt without a new completion');
select throws_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY unpublished lesson'),80,8)$$,
  'P0001', 'lesson_required', 'T-BR17-4 an unpublished lesson locks the quiz');
insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count,created_at)
select gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
       (select id from public.topics where title='TEST ONLY Cells: structure and function'),80,8,'2027-01-01T12:00:00Z'
from generate_series(1,20);
select throws_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count,created_at)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),80,8,'2027-01-01T12:00:01Z')$$,
  'P0001', 'rate_limit_quizzes', 'T-BR16-1 the twenty-first same-day attempt is rejected');
select lives_ok($$insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count,created_at)
  values(gen_random_uuid(),(select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Cells: structure and function'),80,8,'2027-01-02T12:00:00Z')$$,
  'T-BR16-1 the next SAST day has a fresh attempt allowance');
select * from finish();
rollback;
