-- Inquiries are visible to the project owner in the database dashboard only.
begin;
create table public.partnership_inquiries (
  submitted_at timestamptz not null default now(),
  company text not null check (length(company) between 1 and 120),
  name text not null check (length(name) between 1 and 120),
  email text not null check (length(email) between 3 and 180 and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),
  website text check (length(website) <= 250),
  budget text not null check (budget in ('$10K–$20K', '$20K–$50K', '$50K+')),
  timeline text not null check (timeline in ('Within 4 weeks', '1–3 months', 'Over 3 months', 'Flexible')),
  idea text not null check (length(idea) between 1 and 1500),
  id uuid primary key
);
alter table public.partnership_inquiries enable row level security;
revoke all on public.partnership_inquiries from public, anon, authenticated;
create index partnership_by_email on public.partnership_inquiries (lower(email),submitted_at desc);

-- No read access or returning submissions to anonymous callers. An interrupted
-- submission can retry using the same random request ID.
create function public.submit_partnership_inquiry(
  p_id uuid, p_company text, p_name text, p_email text, p_website text,
  p_budget text, p_timeline text, p_idea text
) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext('partnership:' || lower(trim(p_email))));
  if exists (select 1 from public.partnership_inquiries where id = p_id) then
    return true;
  end if;
  if (select count(*) from public.partnership_inquiries
      where lower(email) = lower(trim(p_email)) and submitted_at > now() - interval '1 hour') >= 5 then
    return false;
  end if;
  insert into public.partnership_inquiries (id,company,name,email,website,budget,timeline,idea)
  values (p_id,trim(p_company),trim(p_name),trim(p_email),nullif(trim(p_website),''),p_budget,p_timeline,trim(p_idea));
  return true;
end;
$$;
revoke all on function public.submit_partnership_inquiry(uuid,text,text,text,text,text,text,text) from public, anon, authenticated;
grant execute on function public.submit_partnership_inquiry(uuid,text,text,text,text,text,text,text) to anon;
commit;
