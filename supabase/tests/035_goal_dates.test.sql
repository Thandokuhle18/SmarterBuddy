begin;
select plan(5);
select throws_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date)
  values ((select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Solving linear equations'),'TEST ONLY bad goal',70,current_date+1)$$,
  'P0001', 'goal_target_must_exceed_latest', 'T-BR9-1 goal target must exceed the latest topic score');
select throws_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date,created_at)
  values ((select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Solving linear equations'),'TEST ONLY too early',90,'2026-10-19','2026-10-20T10:00:00Z')$$,
  'P0001', 'goal_date_range', 'T-BR9-2 a target date before creation is rejected');
select throws_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date,created_at)
  values ((select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Solving linear equations'),'TEST ONLY too late',90,'2027-10-21','2026-10-20T10:00:00Z')$$,
  'P0001', 'goal_date_range', 'T-BR9-2 a target date 366 days after creation is rejected');
select lives_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date,created_at)
  values ((select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Solving linear equations'),'TEST ONLY date boundary',90,'2027-10-20','2026-10-20T10:00:00Z')$$,
  'T-BR9-2 a target date 365 days after creation is accepted');
select lives_ok($$insert into public.goals(learner_id,topic_id,title,target_score,target_date)
  values ((select id from auth.users where email='naledi.k@example.com'),
    (select id from public.topics where title='TEST ONLY Solving linear equations'),'TEST ONLY creation day goal',90,
    (now() at time zone 'Africa/Johannesburg')::date)$$,
  'T-BR9-2 a target on the creation day is accepted');
select * from finish();
rollback;
