-- Lead logbook for the starter package.
-- Run once in Supabase > SQL Editor > New query > paste > Run.

create table if not exists public.leads (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  name          text not null,
  phone         text,
  email         text,
  service       text,
  city          text,
  message       text,
  contact_pref  text,
  source_page   text,
  status        text not null default 'New'
                check (status in ('New', 'Contacted', 'Quoted', 'Won', 'Lost')),
  notes         text
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- Who may open the logbook. Add the owner's sign-in email here (lowercase).
create table if not exists public.logbook_owners (email text primary key);
alter table public.logbook_owners enable row level security;
revoke all on public.logbook_owners from anon, authenticated;
-- insert into public.logbook_owners (email) values ('owner@example.com');

create or replace function public.is_logbook_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.logbook_owners o where o.email = lower(auth.jwt() ->> 'email'));
$$;
revoke all on function public.is_logbook_owner() from public, anon;
grant execute on function public.is_logbook_owner() to authenticated;

-- Row Level Security: the public website key can do nothing.
-- New leads arrive only through the website's server function (secret key).
-- Only signed-in users listed in logbook_owners can read and update.
-- Also turn OFF public sign-ups: Authentication > Sign In / Providers > Allow new users to sign up.
alter table public.leads enable row level security;

drop policy if exists "owner can read leads" on public.leads;
create policy "owner can read leads" on public.leads
  for select to authenticated using (public.is_logbook_owner());

drop policy if exists "owner can update leads" on public.leads;
create policy "owner can update leads" on public.leads
  for update to authenticated using (public.is_logbook_owner()) with check (public.is_logbook_owner());

-- Signed-in users may only change status and notes, nothing else.
revoke update on public.leads from authenticated;
grant select on public.leads to authenticated;
grant update (status, notes) on public.leads to authenticated;
revoke all on public.leads from anon;
