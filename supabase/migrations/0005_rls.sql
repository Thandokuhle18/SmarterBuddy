alter table public.learners enable row level security;
alter table public.consent_requests enable row level security;
alter table public.topics enable row level security;
alter table public.questions enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_sessions enable row level security;
alter table public.lesson_completions enable row level security;
alter table public.goals enable row level security;
alter table public.careers enable row level security;
alter table public.login_attempts enable row level security;

revoke all on all tables in schema public from public, anon, authenticated;
revoke execute on all functions in schema public from public, anon, authenticated;
grant usage on schema public to authenticated, service_role;
grant all on all tables in schema public to service_role;
grant select on auth.users to service_role;

grant select (id, display_name, grade, age_group, consent_status, created_at, updated_at) on public.learners to authenticated;
grant update (grade) on public.learners to authenticated;
grant select (id, learner_id, guardian_name, guardian_email, expires_at, used_at, decision, created_at) on public.consent_requests to authenticated;
grant select on public.topics to authenticated;
grant select on public.quiz_attempts to authenticated;
grant select (id, topic_id, title, content, example, practice_question, min_study_seconds, published, updated_at) on public.lessons to authenticated;
grant select on public.lesson_completions to authenticated;
grant select on public.goals to authenticated;
grant insert (learner_id, topic_id, career_id, title, target_score, target_date) on public.goals to authenticated;
grant update (status) on public.goals to authenticated;
grant select on public.careers to authenticated;

create policy learners_select_own on public.learners for select to authenticated using (id = auth.uid());
create policy learners_update_grade on public.learners for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy consent_select_own on public.consent_requests for select to authenticated using (learner_id = auth.uid());
create policy topics_select_accessible on public.topics for select to authenticated
  using (public.has_learner_access() and published and grade = (select l.grade from public.learners l where l.id = auth.uid()));
create policy quiz_attempts_select_own on public.quiz_attempts for select to authenticated using (learner_id = auth.uid());
create policy lessons_select_published on public.lessons for select to authenticated
  using (public.has_learner_access() and published);
create policy lesson_completions_select_own on public.lesson_completions for select to authenticated using (learner_id = auth.uid());
create policy goals_select_own on public.goals for select to authenticated using (learner_id = auth.uid());
create policy goals_insert_own on public.goals for insert to authenticated
  with check (learner_id = auth.uid() and public.has_learner_access());
create policy goals_update_own on public.goals for update to authenticated
  using (learner_id = auth.uid()) with check (learner_id = auth.uid());
create policy careers_select_published on public.careers for select to authenticated
  using (public.has_learner_access() and published);

grant execute on function public.sast_today() to authenticated, service_role;
grant execute on function public.has_learner_access() to authenticated, service_role;
grant execute on function public.topic_level(integer) to authenticated, service_role;
grant execute on function public.quiz_unlocked(uuid, uuid) to authenticated, service_role;
grant execute on function public.start_lesson(uuid) to authenticated;
grant execute on function public.submit_practice(uuid, text) to authenticated;
grant execute on function public.complete_lesson(uuid) to authenticated;
grant execute on function public.expire_overdue_consents() to service_role;
grant execute on function public.cleanup_login_attempts() to service_role;
