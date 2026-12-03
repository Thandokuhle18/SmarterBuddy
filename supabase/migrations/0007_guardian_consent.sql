create or replace function public.record_guardian_consent(p_token_hash text, p_decision text)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare request_row public.consent_requests%rowtype;
begin
  if p_decision not in ('Approved', 'Declined') then
    raise exception 'invalid_decision';
  end if;
  select * into request_row
  from public.consent_requests
  where token_hash = p_token_hash and used_at is null and expires_at > now()
  for update;
  if request_row.id is not null then
    perform pg_advisory_xact_lock(hashtextextended(request_row.learner_id::text, 0));
  end if;
  if request_row.id is null or exists (
    select 1 from public.consent_requests newer
    where newer.learner_id = request_row.learner_id and newer.created_at > request_row.created_at
  ) then
    raise exception 'consent_expired_or_used';
  end if;
  update public.consent_requests
  set used_at = now(), decision = p_decision
  where id = request_row.id and used_at is null;
  if not found then raise exception 'consent_expired_or_used'; end if;
  update public.learners set consent_status = p_decision where id = request_row.learner_id;
  return request_row.learner_id;
end
$$;
revoke all on function public.record_guardian_consent(text, text) from public, anon, authenticated;
grant execute on function public.record_guardian_consent(text, text) to service_role;
