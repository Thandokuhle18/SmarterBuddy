create or replace function public.start_lesson(lesson_id uuid)
returns table(started_at timestamptz, min_study_seconds integer)
language plpgsql security definer set search_path = public, pg_temp as $$
declare learner uuid := auth.uid();
begin
  if learner is null or not public.has_learner_access() then raise exception 'not_allowed'; end if;
  if not exists (select 1 from public.lessons l where l.id = lesson_id and l.published) then raise exception 'not_allowed'; end if;
  insert into public.lesson_sessions (learner_id, lesson_id) values (learner, lesson_id)
    on conflict on constraint lesson_sessions_pkey do nothing;
  return query select s.started_at, l.min_study_seconds
    from public.lesson_sessions s join public.lessons l on l.id = s.lesson_id
    where s.learner_id = learner and s.lesson_id = start_lesson.lesson_id;
end $$;

create or replace function public.submit_practice(lesson_id uuid, answer text)
returns text
language plpgsql security definer set search_path = public, pg_temp as $$
declare learner uuid := auth.uid(); result text;
begin
  if learner is null or not public.has_learner_access() then raise exception 'not_allowed'; end if;
  if answer is null or char_length(btrim(answer)) = 0 or char_length(answer) > 300 then raise exception 'practice_answer_invalid'; end if;
  update public.lesson_sessions s set practice_submitted_at = now()
    where s.learner_id = learner and s.lesson_id = submit_practice.lesson_id;
  if not found then raise exception 'lesson_session_required'; end if;
  select l.practice_answer into result from public.lessons l
    where l.id = submit_practice.lesson_id and l.published;
  if result is null then raise exception 'not_allowed'; end if;
  return result;
end $$;

create or replace function public.complete_lesson(lesson_id uuid)
returns timestamptz
language plpgsql security definer set search_path = public, pg_temp as $$
declare learner uuid := auth.uid(); done_at timestamptz;
begin
  if learner is null or not public.has_learner_access() then raise exception 'not_allowed'; end if;
  if not exists (
    select 1 from public.lesson_sessions s join public.lessons l on l.id = s.lesson_id
    where s.learner_id = learner and s.lesson_id = complete_lesson.lesson_id
      and s.practice_submitted_at is not null
      and now() - s.started_at >= make_interval(secs => l.min_study_seconds)
  ) then
    if exists (select 1 from public.lesson_sessions s where s.learner_id = learner and s.lesson_id = complete_lesson.lesson_id and s.practice_submitted_at is null) then
      raise exception 'practice_required';
    end if;
    if exists (select 1 from public.lesson_sessions s where s.learner_id = learner and s.lesson_id = complete_lesson.lesson_id) then
      raise exception 'study_time';
    end if;
    raise exception 'lesson_session_required';
  end if;
  insert into public.lesson_completions (learner_id, lesson_id, completed_at)
    values (learner, complete_lesson.lesson_id, now())
    on conflict on constraint lesson_completions_learner_id_lesson_id_key
    do update set completed_at = excluded.completed_at
    returning completed_at into done_at;
  delete from public.lesson_sessions s
    where s.learner_id = learner and s.lesson_id = complete_lesson.lesson_id;
  return done_at;
end $$;
