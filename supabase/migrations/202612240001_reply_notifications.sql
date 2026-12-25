begin;
-- No backfill: only replies and project feedback posted after this migration.
create table public.reply_email_preferences (
 user_id uuid primary key references auth.users(id) on delete cascade,
 enabled boolean not null default true,
 unsubscribe_token uuid not null unique default gen_random_uuid()
);
create table public.reply_email_queue (
 id uuid primary key default gen_random_uuid(),
 kind text not null check(kind in ('article_reply','project_comment','project_review')),
 source_id uuid not null, recipient_id uuid not null references auth.users(id) on delete cascade,
 actor_id uuid not null references auth.users(id) on delete cascade,
 payload jsonb not null,
 status text not null default 'pending' check(status in ('pending','sending','sent','cancelled','failed')),
 attempts integer not null default 0,
 lease_id uuid, available_at timestamptz not null default now(),
 created_at timestamptz not null default now(), sent_at timestamptz, provider_id text,
 unique(kind,source_id,recipient_id)
);
create index reply_email_pending on public.reply_email_queue(status,available_at);
alter table public.reply_email_preferences enable row level security;
alter table public.reply_email_queue enable row level security;
revoke all on public.reply_email_preferences,public.reply_email_queue from public,anon,authenticated;

create function public.reply_email_preference(p_enabled boolean default null) returns boolean
language plpgsql security definer set search_path='' as $$
declare actor uuid:=public.feedback_actor(); result boolean;
begin
 insert into public.reply_email_preferences(user_id) values(actor) on conflict do nothing;
 if p_enabled is not null then
  update public.reply_email_preferences set enabled=p_enabled where user_id=actor;
  if not p_enabled then update public.reply_email_queue set status='cancelled' where recipient_id=actor and status in ('pending','sending'); end if;
 end if;
 select enabled into result from public.reply_email_preferences where user_id=actor;
 return result;
end $$;

create function public.reply_email_unsubscribe(p_token uuid) returns void
language plpgsql security definer set search_path='' as $$
declare recipient uuid;
begin
 update public.reply_email_preferences set enabled=false where unsubscribe_token=p_token returning user_id into recipient;
 update public.reply_email_queue set status='cancelled' where recipient_id=recipient and status in ('pending','sending');
end $$;

create function public.enqueue_reply_email() returns trigger
language plpgsql security definer set search_path='' as $$
declare recipient uuid; actor uuid; kind text; heading text; destination text; address text; name text; optout uuid;
begin
 if new.status<>'published' then return new; end if;
 if tg_table_name='learn_comments' then
  if new.parent_id is null or not public.learn_comment_visible(new.parent_id) then return new; end if;
  select author_id into recipient from public.learn_comments where id=new.parent_id and article_id=new.article_id;
  actor:=new.author_id; kind:='article_reply'; heading:=new.article_title;
  -- Only internal, known routes are put in notification links.
  if new.article_slug !~ '^[a-z0-9-]+$' then return new; end if;
  destination:='/learn/'||new.article_slug||'#comment-'||new.id;
 else
  select owner_id,title into recipient,heading from public.feedback_projects where id=new.project_id and status='approved';
  if tg_table_name='feedback_reviews' then actor:=new.reviewer_id; kind:='project_review';
  else actor:=new.author_id; kind:='project_comment'; end if;
  destination:='/feedback?project='||new.project_id;
 end if;
 if recipient is null or recipient=actor then return new; end if;
 if exists(select 1 from public.feedback_members where user_id in (actor,recipient) and blocked) then return new; end if;
 select email into address from auth.users where id=recipient and email_confirmed_at is not null;
 if address is null then return new; end if;
 insert into public.reply_email_preferences(user_id) values(recipient) on conflict do nothing;
 select unsubscribe_token into optout from public.reply_email_preferences where user_id=recipient and enabled;
 if optout is null then return new; end if;
 select display_name into name from public.feedback_members where user_id=actor;
 insert into public.reply_email_queue(kind,source_id,recipient_id,actor_id,payload)
 values(kind,new.id,recipient,actor,jsonb_build_object('to',address,'actor',name,'title',heading,'path',destination,'unsubscribeToken',optout,'kind',kind))
 on conflict do nothing;
 return new;
end $$;
create trigger learn_reply_email after insert on public.learn_comments for each row execute function public.enqueue_reply_email();
create trigger project_comment_email after insert on public.feedback_comments for each row execute function public.enqueue_reply_email();
create trigger project_review_email after insert on public.feedback_reviews for each row execute function public.enqueue_reply_email();

create function public.reply_email_source_visible(p_kind text,p_id uuid) returns boolean
language sql stable security definer set search_path='' as $$
 select case
 when p_kind='article_reply' then public.learn_comment_visible(p_id)
 when p_kind='project_comment' then exists(select 1 from public.feedback_comments c join public.feedback_projects p on p.id=c.project_id where c.id=p_id and c.status='published' and p.status='approved')
 when p_kind='project_review' then exists(select 1 from public.feedback_reviews r join public.feedback_projects p on p.id=r.project_id where r.id=p_id and r.status='published' and p.status='approved')
 else false end;
$$;

create function public.reply_email_claim(p_limit integer default 10) returns jsonb
language plpgsql security definer set search_path='' as $$
declare jobs jsonb;
begin
 -- Do not retry beyond Resend's 24-hour idempotency window, or email hidden content.
 update public.reply_email_queue q set status='cancelled'
 where q.status in ('pending','sending') and (
  q.created_at<now()-interval '20 hours' or
  not public.reply_email_source_visible(q.kind,q.source_id) or
  not exists(select 1 from public.reply_email_preferences p where p.user_id=q.recipient_id and p.enabled) or
  not exists(select 1 from auth.users u where u.id=q.recipient_id and u.email_confirmed_at is not null and u.email=q.payload->>'to') or
  exists(select 1 from public.feedback_members m where m.user_id in (q.actor_id,q.recipient_id) and m.blocked)
 );
 update public.reply_email_queue set status='failed' where status in ('pending','sending') and attempts>=6 and available_at<=now();
 with selected as (
  select id from public.reply_email_queue where status in ('pending','sending') and available_at<=now() and attempts<6
  order by created_at for update skip locked limit greatest(1,least(p_limit,10))
 ), claimed as (
  update public.reply_email_queue q set status='sending',attempts=attempts+1,lease_id=gen_random_uuid(),available_at=now()+interval '5 minutes'
  from selected s where q.id=s.id returning q.id,q.lease_id,q.payload
 ) select coalesce(jsonb_agg(to_jsonb(claimed)),'[]'::jsonb) into jobs from claimed;
 return jobs;
end $$;
create function public.reply_email_finish(p_id uuid,p_lease_id uuid,p_provider_id text default null,p_retry boolean default false) returns void
language plpgsql security definer set search_path='' as $$
begin
 update public.reply_email_queue set
  status=case when p_provider_id is not null then 'sent' when p_retry and attempts<6 then 'pending' else 'failed' end,
  sent_at=case when p_provider_id is not null then now() else null end,
  provider_id=p_provider_id,available_at=now()+interval '5 minutes'
 where id=p_id and lease_id=p_lease_id and status='sending';
end $$;
revoke all on function public.reply_email_preference(boolean),public.reply_email_unsubscribe(uuid),public.enqueue_reply_email(),public.reply_email_source_visible(text,uuid),public.reply_email_claim(integer),public.reply_email_finish(uuid,uuid,text,boolean) from public,anon,authenticated;
grant execute on function public.reply_email_preference(boolean) to authenticated;
grant execute on function public.reply_email_unsubscribe(uuid),public.reply_email_claim(integer),public.reply_email_finish(uuid,uuid,text,boolean) to service_role;
notify pgrst,'reload schema';
commit;
