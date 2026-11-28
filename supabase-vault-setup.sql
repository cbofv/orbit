-- The Orchard: The Vault's AI marking. Run this once in Supabase
-- (SQL Editor -> New query -> paste -> Run). Safe to run again.

-- 1. A daily allowance of AI markings per student, so costs stay predictable.
create table if not exists public.vault_ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day     date not null,
  used    integer not null default 0,
  primary key (user_id, day)
);
alter table public.vault_ai_usage enable row level security;
drop policy if exists "Read own usage" on public.vault_ai_usage;
create policy "Read own usage" on public.vault_ai_usage for select to authenticated using ((select auth.uid()) = user_id);
revoke all on public.vault_ai_usage from anon;
grant select on public.vault_ai_usage to authenticated;

-- Takes one marking from today's allowance (UK days). Returns how many have been
-- used today, or -1 if the allowance is already used up. Only the marking
-- function calls this, with the student's own sign-in.
create or replace function public.vault_take_mark(p_limit integer)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  today date := (now() at time zone 'Europe/London')::date;
  n integer;
begin
  if me is null then raise exception 'Not signed in'; end if;
  insert into public.vault_ai_usage (user_id, day, used) values (me, today, 1)
  on conflict (user_id, day) do update set used = public.vault_ai_usage.used + 1
    where public.vault_ai_usage.used < greatest(p_limit, 1)
  returning used into n;
  return coalesce(n, -1);
end;
$$;
revoke all on function public.vault_take_mark(integer) from public, anon;
grant execute on function public.vault_take_mark(integer) to authenticated;

-- 2. Marks a student thinks are wrong. Students add and see their own; you can
--    read them all in Table Editor -> vault_flags.
create table if not exists public.vault_flags (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  paper_id   text not null check (char_length(paper_id) <= 80),
  part_id    text not null check (char_length(part_id) <= 80),
  awarded    integer,
  max_marks  integer,
  reason     text not null check (char_length(reason) between 1 and 1000),
  answer     jsonb,
  created_at timestamptz not null default now()
);
alter table public.vault_flags enable row level security;
drop policy if exists "Add own flags" on public.vault_flags;
drop policy if exists "Read own flags" on public.vault_flags;
create policy "Add own flags"  on public.vault_flags for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Read own flags" on public.vault_flags for select to authenticated using ((select auth.uid()) = user_id);
revoke all on public.vault_flags from anon;
grant select, insert on public.vault_flags to authenticated;

-- 3. Papers kept privately: exam board papers live here rather than in the public
--    repository. Anyone signed in can read them; only admins can add or change them
--    (on The Vault → Manage papers). Uses the admins list from the Social setup.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;
drop policy if exists "See whether you are an admin" on public.admins;
create policy "See whether you are an admin" on public.admins for select to authenticated using (user_id = (select auth.uid()));
grant select on public.admins to authenticated;
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create table if not exists public.vault_papers (
  id         text primary key check (id ~ '^[a-z0-9][a-z0-9-]{0,79}$'),
  summary    jsonb not null,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.vault_papers enable row level security;
drop policy if exists "Signed-in people read papers" on public.vault_papers;
drop policy if exists "Admins add papers" on public.vault_papers;
drop policy if exists "Admins change papers" on public.vault_papers;
drop policy if exists "Admins remove papers" on public.vault_papers;
create policy "Signed-in people read papers" on public.vault_papers for select to authenticated using (true);
create policy "Admins add papers"    on public.vault_papers for insert to authenticated with check (public.is_admin());
create policy "Admins change papers" on public.vault_papers for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins remove papers" on public.vault_papers for delete to authenticated using (public.is_admin());
revoke all on public.vault_papers from anon;
grant select, insert, update, delete on public.vault_papers to authenticated;

-- To make yourself an admin (if you haven't already for Social), put the email
-- you sign in with below and run just this line:
-- insert into public.admins (user_id) select id from auth.users where email = 'you@example.com' on conflict do nothing;
