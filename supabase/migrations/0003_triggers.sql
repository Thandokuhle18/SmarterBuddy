create or replace function public.learners_set_updated_at()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
begin
  if new.grade is distinct from old.grade then new.updated_at := now(); end if;
  return new;
end $$;
create trigger learners_set_updated_at before update on public.learners
for each row execute function public.learners_set_updated_at();

create or replace function public.consent_guardian_differs()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
declare learner_email text;
begin
  select lower(u.email) into learner_email from auth.users u where u.id = new.learner_id;
  new.guardian_email := lower(new.guardian_email);
  if learner_email is not null and learner_email = new.guardian_email then
    raise exception 'guardian_email_matches_learner';
  end if;
  return new;
end $$;
create trigger consent_guardian_differs before insert on public.consent_requests
for each row execute function public.consent_guardian_differs();

create or replace function public.consent_limit_per_day()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(new.learner_id::text, 0));
  if (select count(*) from public.consent_requests c where c.learner_id = new.learner_id
      and (c.created_at at time zone 'Africa/Johannesburg')::date = (new.created_at at time zone 'Africa/Johannesburg')::date) >= 3 then
    raise exception 'rate_limit_consent';
  end if;
  return new;
end $$;
create trigger consent_limit_per_day before insert on public.consent_requests
for each row execute function public.consent_limit_per_day();

create or replace function public.consent_limit_per_guardian()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(lower(new.guardian_email), 0));
  if (select count(*) from public.consent_requests c where lower(c.guardian_email) = lower(new.guardian_email)
      and (c.created_at at time zone 'Africa/Johannesburg')::date = (new.created_at at time zone 'Africa/Johannesburg')::date) >= 3 then
    raise exception 'rate_limit_guardian';
  end if;
  return new;
end $$;
create trigger consent_limit_per_guardian before insert on public.consent_requests
for each row execute function public.consent_limit_per_guardian();

create or replace function public.topics_publish_needs_content()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
begin
  if new.published and (select count(*) from public.questions q where q.topic_id = new.id) <> 10 then
    raise exception 'topic_requires_ten_questions';
  end if;
  if new.published and not exists (select 1 from public.lessons l where l.topic_id = new.id and l.published) then
    raise exception 'topic_requires_published_lesson';
  end if;
  return new;
end $$;
create trigger topics_publish_needs_content before insert or update of published on public.topics
for each row execute function public.topics_publish_needs_content();

create or replace function public.questions_keep_published_valid()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
declare tid uuid; question_count integer; old_count integer; new_count integer;
begin
  if tg_op = 'INSERT' then
    select count(*) + 1 into new_count from public.questions q where q.topic_id = new.topic_id;
    if exists (select 1 from public.topics t where t.id = new.topic_id and t.published) and new_count <> 10 then
      raise exception 'published_topic_requires_ten_questions';
    end if;
    return new;
  end if;
  if tg_op = 'DELETE' then
    select count(*) - 1 into old_count from public.questions q where q.topic_id = old.topic_id;
    if exists (select 1 from public.topics t where t.id = old.topic_id and t.published) and old_count <> 10 then
      raise exception 'published_topic_requires_ten_questions';
    end if;
    return old;
  end if;
  if new.topic_id is distinct from old.topic_id then
    select count(*) - 1 into old_count from public.questions q where q.topic_id = old.topic_id;
    select count(*) + 1 into new_count from public.questions q where q.topic_id = new.topic_id;
    if exists (select 1 from public.topics t where t.id = old.topic_id and t.published) and old_count <> 10 then
      raise exception 'published_topic_requires_ten_questions';
    end if;
    if exists (select 1 from public.topics t where t.id = new.topic_id and t.published) and new_count <> 10 then
    raise exception 'published_topic_requires_ten_questions';
    end if;
  end if;
  return new;
end $$;
create trigger questions_keep_published_valid before insert or delete or update of topic_id on public.questions
for each row execute function public.questions_keep_published_valid();

create or replace function public.lessons_keep_topic_valid()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
begin
  if exists (select 1 from public.topics t where t.id = old.topic_id and t.published)
     and (tg_op = 'DELETE' or not new.published) then
    raise exception 'published_topic_requires_published_lesson';
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;
create trigger lessons_keep_topic_valid before update or delete on public.lessons
for each row execute function public.lessons_keep_topic_valid();

create or replace function public.limit_quizzes_per_day()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(new.learner_id::text, 1));
  if (select count(*) from public.quiz_attempts a where a.learner_id = new.learner_id
      and (a.created_at at time zone 'Africa/Johannesburg')::date = (new.created_at at time zone 'Africa/Johannesburg')::date) >= 20 then
    raise exception 'rate_limit_quizzes';
  end if;
  if not public.quiz_unlocked(new.learner_id, new.topic_id) then raise exception 'lesson_required'; end if;
  return new;
end $$;
create trigger limit_quizzes_per_day before insert on public.quiz_attempts
for each row execute function public.limit_quizzes_per_day();

create or replace function public.lesson_completion_published()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
begin
  if not exists (select 1 from public.lessons l where l.id = new.lesson_id and l.published) then
    raise exception 'lesson_not_published';
  end if;
  return new;
end $$;
create trigger lesson_completion_published before insert or update on public.lesson_completions
for each row execute function public.lesson_completion_published();

create or replace function public.goals_validate_insert()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
declare latest_score integer; learner_grade integer; creation_day date;
begin
  perform pg_advisory_xact_lock(hashtextextended(new.learner_id::text, 2));
  creation_day := (new.created_at at time zone 'Africa/Johannesburg')::date;
  select l.grade into learner_grade from public.learners l where l.id = new.learner_id;
  if not exists (select 1 from public.topics t where t.id = new.topic_id and t.grade = learner_grade) then raise exception 'goal_topic_grade'; end if;
  select a.score into latest_score from public.quiz_attempts a
    where a.learner_id = new.learner_id and a.topic_id = new.topic_id order by a.created_at desc limit 1;
  if latest_score is null then raise exception 'goal_requires_attempt'; end if;
  if new.target_score <= latest_score then raise exception 'goal_target_must_exceed_latest'; end if;
  if new.target_date < creation_day or new.target_date > creation_day + 365 then raise exception 'goal_date_range'; end if;
  if new.status = 'Active' and (select count(*) from public.goals g where g.learner_id = new.learner_id and g.status = 'Active') >= 5 then raise exception 'goal_limit'; end if;
  return new;
end $$;
create trigger goals_validate_insert before insert on public.goals
for each row execute function public.goals_validate_insert();

create or replace function public.goals_only_cancel()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
begin
  if old.status = 'Active' and new.status = 'Completed'
     and (to_jsonb(new) - 'status') is not distinct from (to_jsonb(old) - 'status')
     and exists (select 1 from public.quiz_attempts a where a.learner_id = old.learner_id
       and a.topic_id = old.topic_id and a.score >= old.target_score and a.created_at > old.created_at) then
    return new;
  end if;
  if old.status = new.status and old.career_id is not null and new.career_id is null
     and (to_jsonb(new) - 'career_id') is not distinct from (to_jsonb(old) - 'career_id') then
    return new;
  end if;
  if old.status <> 'Active' or new.status <> 'Cancelled'
     or (to_jsonb(new) - 'status' - 'career_id') is distinct from (to_jsonb(old) - 'status' - 'career_id')
     or (new.career_id is distinct from old.career_id and (old.career_id is null or new.career_id is not null)) then
    raise exception 'goal_update_not_allowed';
  end if;
  return new;
end $$;
create trigger goals_only_cancel before update on public.goals
for each row execute function public.goals_only_cancel();

create or replace function public.complete_goals_after_attempt()
returns trigger language plpgsql security invoker set search_path = public, pg_temp as $$
begin
  update public.goals g set status = 'Completed'
    where g.learner_id = new.learner_id and g.topic_id = new.topic_id and g.status = 'Active'
      and g.target_score <= new.score and g.created_at < new.created_at;
  return new;
end $$;
create trigger complete_goals_after_attempt after insert on public.quiz_attempts
for each row execute function public.complete_goals_after_attempt();

create or replace function public.expire_overdue_consents()
returns void language plpgsql security invoker set search_path = public, pg_temp as $$
begin
  update public.learners l set consent_status = 'Expired'
  where l.consent_status = 'Pending'
    and exists (select 1 from public.consent_requests c where c.learner_id = l.id and c.expires_at < now() and c.used_at is null
      and c.created_at = (select max(c2.created_at) from public.consent_requests c2 where c2.learner_id = l.id));
end $$;

create or replace function public.cleanup_login_attempts()
returns void language sql security invoker set search_path = public, pg_temp as $$
  delete from public.login_attempts where attempted_at < now() - interval '24 hours'
$$;
