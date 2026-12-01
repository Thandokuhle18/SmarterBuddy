create or replace function public.sast_today()
returns date
language sql
stable
security invoker
set search_path = public, pg_temp
as $$ select (now() at time zone 'Africa/Johannesburg')::date $$;

create or replace function public.has_learner_access()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.learners l
    where l.id = auth.uid() and l.consent_status in ('Approved', 'Not needed')
  )
$$;

create or replace function public.topic_level(score integer)
returns text
language sql
immutable
security invoker
set search_path = public, pg_temp
as $$
  select case when score < 60 then 'Needs practice'
              when score < 80 then 'Developing'
              else 'Strong' end
$$;

create or replace function public.quiz_unlocked(learner uuid, topic uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.lessons l
    join public.lesson_completions c on c.lesson_id = l.id and c.learner_id = learner
    where l.topic_id = topic and l.published
      and not exists (
        select 1 from public.quiz_attempts a
        where a.learner_id = learner and a.topic_id = topic
          and a.created_at = (select max(a2.created_at) from public.quiz_attempts a2 where a2.learner_id = learner and a2.topic_id = topic)
          and a.score < 80 and c.completed_at <= a.created_at
      )
  )
$$;
