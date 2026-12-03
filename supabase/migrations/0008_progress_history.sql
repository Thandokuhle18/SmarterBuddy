drop policy topics_select_accessible on public.topics;
create policy topics_select_accessible on public.topics for select to authenticated
  using (
    public.has_learner_access()
    and published
    and (
      grade = (select l.grade from public.learners l where l.id = auth.uid())
      or exists (
        select 1 from public.quiz_attempts a
        where a.learner_id = auth.uid() and a.topic_id = topics.id
      )
    )
  );
