-- The Orchard: the whole database setup, in one file.
-- In Supabase, open SQL Editor -> New query, paste in everything here and click Run.
-- It is safe to run again, and running it again is how you update: every part
-- checks what already exists. Nothing in it deletes your students' work.
--
-- Parts:
--   1. Everyone's saved data (the docs table) and deleting your own account
--   2. Safe saving across devices (version numbers, merging updates)
--   3. Social: profiles, friends, notes and cheers
--   4. Social: messages, admins and badges
--   5. Social: the Admin badge
--   6. Social: study rooms, announcements and admin stats
--   7. The Vault: exam board papers kept privately
--   8. Friends: paper challenges and shared flashcard decks
--   9. Tidying up things the site no longer uses
--
-- To make yourself an admin (for badges, announcements and Vault papers), put the
-- email you sign in with below and run just this line:
-- insert into public.admins (user_id) select id from auth.users where email = 'you@example.com' on conflict do nothing;

-- ============================================================================
-- 1. Everyone's saved data
-- ============================================================================

create table if not exists public.docs (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  path       text not null check (char_length(path) between 1 and 300),
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, path)
);

alter table public.docs enable row level security;

drop policy if exists "Read own data"   on public.docs;
drop policy if exists "Add own data"    on public.docs;
drop policy if exists "Change own data" on public.docs;
drop policy if exists "Remove own data" on public.docs;

create policy "Read own data"   on public.docs for select to authenticated using ((select auth.uid()) = user_id);
create policy "Add own data"    on public.docs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Change own data" on public.docs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Remove own data" on public.docs for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.docs from anon;
grant select, insert, update, delete on public.docs to authenticated;

-- Lets a signed-in person delete their own account (and, through the
-- cascade above, all of their data). It can't touch anyone else's.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ============================================================================
-- 2. Safe saving across devices
-- ============================================================================

-- Each document has a version that goes up by one on every save. The app sends
-- the version it last saw; if another device saved in between, doc_put hands back
-- the newer copy instead of overwriting it, and the app merges the two.
alter table public.docs add column if not exists version bigint not null default 1;

create or replace function public.docs_bump()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$$;
drop trigger if exists docs_bump on public.docs;
create trigger docs_bump before update on public.docs for each row execute function public.docs_bump();

-- Saves a whole document if the account still holds version p_base
-- (0: it shouldn't exist yet; null: save regardless).
-- Returns {ok: true, version} or {ok: false, version, data} with the newer copy.
create or replace function public.doc_put(p_path text, p_data jsonb, p_base bigint default null)
returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
declare
  me  uuid := auth.uid();
  cur public.docs%rowtype;
  v   bigint;
begin
  if me is null then raise exception 'Not signed in'; end if;
  select * into cur from public.docs where user_id = me and path = p_path for update;
  if not found then
    if p_base is not null and p_base > 0 then
      return jsonb_build_object('ok', false, 'version', 0, 'data', null);
    end if;
    insert into public.docs (user_id, path, data) values (me, p_path, p_data)
      on conflict (user_id, path) do nothing
      returning version into v;
    if v is null then
      select * into cur from public.docs where user_id = me and path = p_path;
      return jsonb_build_object('ok', false, 'version', cur.version, 'data', cur.data);
    end if;
    return jsonb_build_object('ok', true, 'version', v);
  end if;
  if p_base is not null and p_base <> cur.version then
    return jsonb_build_object('ok', false, 'version', cur.version, 'data', cur.data);
  end if;
  update public.docs set data = p_data where user_id = me and path = p_path returning version into v;
  return jsonb_build_object('ok', true, 'version', v);
end;
$$;

-- Changes some fields of a document in one step, keeping the rest.
create or replace function public.doc_merge(p_path text, p_patch jsonb)
returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  r  public.docs%rowtype;
begin
  if me is null then raise exception 'Not signed in'; end if;
  insert into public.docs as d (user_id, path, data) values (me, p_path, p_patch)
    on conflict (user_id, path) do update set data = d.data || excluded.data
    returning * into r;
  return jsonb_build_object('version', r.version, 'data', r.data);
end;
$$;

revoke all on function public.doc_put(text, jsonb, bigint) from public, anon;
revoke all on function public.doc_merge(text, jsonb) from public, anon;
grant execute on function public.doc_put(text, jsonb, bigint) to authenticated;
grant execute on function public.doc_merge(text, jsonb) to authenticated;

-- ============================================================================
-- 3. Social: profiles, friends, notes and cheers
-- ============================================================================

create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  handle       text not null unique check (handle ~ '^[a-z0-9_]{3,20}$'),
  display_name text not null check (char_length(btrim(display_name)) between 1 and 40),
  avatar       jsonb not null default '{}'::jsonb check (pg_column_size(avatar) < 1500),
  status       text check (char_length(status) <= 80),
  share_stats  boolean not null default true,
  stats        jsonb check (stats is null or pg_column_size(stats) < 1500),
  last_seen    timestamptz,
  created_at   timestamptz not null default now()
);

create table if not exists public.friend_requests (
  id         bigint generated always as identity primary key,
  from_id    uuid not null references public.profiles (id) on delete cascade,
  to_id      uuid not null references public.profiles (id) on delete cascade,
  status     text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  check (from_id <> to_id)
);
-- One link per pair, whichever direction it was sent in
create unique index if not exists friend_requests_pair on public.friend_requests (least(from_id, to_id), greatest(from_id, to_id));

create table if not exists public.notes (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  body       text not null check (char_length(btrim(body)) between 1 and 140),
  created_at timestamptz not null default now()
);
create index if not exists notes_user_time on public.notes (user_id, created_at desc);

create table if not exists public.cheers (
  note_id    bigint not null references public.notes (id) on delete cascade,
  user_id    uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (note_id, user_id)
);

-- ---------- Helpers ----------------------------------------------------------
create or replace function public.is_friend(a uuid, b uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.friend_requests r
    where r.status = 'accepted'
      and ((r.from_id = a and r.to_id = b) or (r.from_id = b and r.to_id = a))
  );
$$;

-- Exact handle lookup only, so nobody can browse the list of users.
create or replace function public.find_profile(h text)
returns table (id uuid, handle text, display_name text, avatar jsonb)
language sql stable security definer set search_path = '' as $$
  select p.id, p.handle, p.display_name, p.avatar
  from public.profiles p
  where auth.uid() is not null and p.handle = lower(btrim(h, ' @'))
  limit 1;
$$;

-- Name and avatar for people you've sent a request to (no stats, no status).
create or replace function public.my_outgoing()
returns table (request_id bigint, id uuid, handle text, display_name text, avatar jsonb, created_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select r.id, p.id, p.handle, p.display_name, p.avatar, r.created_at
  from public.friend_requests r join public.profiles p on p.id = r.to_id
  where r.from_id = auth.uid() and r.status = 'pending'
  order by r.created_at desc;
$$;

-- Accept a request sent to you. Only the person it was sent to can do this.
create or replace function public.accept_request(req bigint)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.friend_requests set status = 'accepted'
  where id = req and to_id = auth.uid() and status = 'pending';
  if not found then raise exception 'Request not found'; end if;
end;
$$;

-- Send a request. If they already asked you, this accepts theirs instead.
create or replace function public.send_request(target uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); existing public.friend_requests%rowtype;
begin
  if me is null then raise exception 'Not signed in'; end if;
  if target = me then raise exception 'That''s you'; end if;
  if not exists (select 1 from public.profiles where id = me) then raise exception 'Set up your profile first'; end if;
  select * into existing from public.friend_requests
   where least(from_id, to_id) = least(me, target) and greatest(from_id, to_id) = greatest(me, target);
  if found then
    if existing.status = 'accepted' then return 'already_friends'; end if;
    if existing.to_id = me then
      update public.friend_requests set status = 'accepted' where id = existing.id;
      return 'accepted';
    end if;
    return 'already_sent';
  end if;
  if (select count(*) from public.friend_requests where from_id = me and created_at > now() - interval '1 day') >= 30 then
    raise exception 'Too many requests today. Try again tomorrow.';
  end if;
  insert into public.friend_requests (from_id, to_id) values (me, target);
  return 'sent';
end;
$$;

-- How many notes you've posted in the last day (used for a daily limit).
create or replace function public.my_notes_today()
returns integer language sql stable security definer set search_path = '' as $$
  select count(*)::int from public.notes where user_id = auth.uid() and created_at > now() - interval '1 day';
$$;

revoke execute on function public.is_friend(uuid, uuid), public.find_profile(text), public.my_outgoing(),
  public.accept_request(bigint), public.send_request(uuid), public.my_notes_today() from public, anon;
grant execute on function public.is_friend(uuid, uuid), public.find_profile(text), public.my_outgoing(),
  public.accept_request(bigint), public.send_request(uuid), public.my_notes_today() to authenticated;

-- ---------- Row-level security ----------------------------------------------
alter table public.profiles enable row level security;
alter table public.friend_requests enable row level security;
alter table public.notes enable row level security;
alter table public.cheers enable row level security;

drop policy if exists "See self, friends and people who asked you" on public.profiles;
drop policy if exists "Create own profile" on public.profiles;
drop policy if exists "Edit own profile" on public.profiles;
create policy "See self, friends and people who asked you" on public.profiles for select to authenticated using (
  id = (select auth.uid())
  or public.is_friend((select auth.uid()), id)
  or exists (select 1 from public.friend_requests r where r.from_id = profiles.id and r.to_id = (select auth.uid()) and r.status = 'pending')
);
create policy "Create own profile" on public.profiles for insert to authenticated with check (id = (select auth.uid()));
create policy "Edit own profile" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

drop policy if exists "See your own requests" on public.friend_requests;
drop policy if exists "Remove your own requests or friendships" on public.friend_requests;
create policy "See your own requests" on public.friend_requests for select to authenticated using ((select auth.uid()) in (from_id, to_id));
create policy "Remove your own requests or friendships" on public.friend_requests for delete to authenticated using ((select auth.uid()) in (from_id, to_id));
-- (Sending and accepting go through send_request / accept_request.)

drop policy if exists "Read your and your friends' notes" on public.notes;
drop policy if exists "Post your own notes" on public.notes;
drop policy if exists "Delete your own notes" on public.notes;
create policy "Read your and your friends' notes" on public.notes for select to authenticated using (
  user_id = (select auth.uid()) or public.is_friend((select auth.uid()), user_id)
);
create policy "Post your own notes" on public.notes for insert to authenticated with check (
  user_id = (select auth.uid())
  and public.my_notes_today() < 30
);
create policy "Delete your own notes" on public.notes for delete to authenticated using (user_id = (select auth.uid()));

drop policy if exists "See cheers on notes you can see" on public.cheers;
drop policy if exists "Cheer notes you can see" on public.cheers;
drop policy if exists "Remove your own cheers" on public.cheers;
create policy "See cheers on notes you can see" on public.cheers for select to authenticated using (
  exists (select 1 from public.notes n where n.id = cheers.note_id)
);
create policy "Cheer notes you can see" on public.cheers for insert to authenticated with check (
  user_id = (select auth.uid()) and exists (select 1 from public.notes n where n.id = cheers.note_id)
);
create policy "Remove your own cheers" on public.cheers for delete to authenticated using (user_id = (select auth.uid()));

revoke all on public.profiles, public.friend_requests, public.notes, public.cheers from anon;
grant select, insert, update on public.profiles to authenticated;
grant select, delete on public.friend_requests to authenticated;
grant select, insert, delete on public.notes to authenticated;
grant select, insert, delete on public.cheers to authenticated;

-- ============================================================================
-- 4. Social: messages, admins and badges
-- ============================================================================

create table if not exists public.messages (
  id         bigint generated always as identity primary key,
  from_id    uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  to_id      uuid not null references public.profiles (id) on delete cascade,
  body       text not null check (char_length(btrim(body)) between 1 and 500),
  created_at timestamptz not null default now(),
  read_at    timestamptz,
  check (from_id <> to_id)
);
create index if not exists messages_to_unread on public.messages (to_id, read_at);
create index if not exists messages_pair on public.messages (least(from_id, to_id), greatest(from_id, to_id), created_at desc);

create or replace function public.my_messages_last_hour()
returns integer language sql stable security definer set search_path = '' as $$
  select count(*)::int from public.messages where from_id = auth.uid() and created_at > now() - interval '1 hour';
$$;

-- Mark everything a friend has sent you as read.
create or replace function public.mark_read(friend uuid)
returns void language sql security definer set search_path = '' as $$
  update public.messages set read_at = now()
  where to_id = auth.uid() and from_id = friend and read_at is null;
$$;

alter table public.messages enable row level security;
drop policy if exists "Read your own conversations" on public.messages;
drop policy if exists "Message your friends" on public.messages;
drop policy if exists "Unsend your own messages" on public.messages;
create policy "Read your own conversations" on public.messages for select to authenticated using ((select auth.uid()) in (from_id, to_id));
create policy "Message your friends" on public.messages for insert to authenticated with check (
  from_id = (select auth.uid()) and public.is_friend((select auth.uid()), to_id) and public.my_messages_last_hour() < 120
);
create policy "Unsend your own messages" on public.messages for delete to authenticated using (from_id = (select auth.uid()));

-- ---------- Admins and badges ------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;
drop policy if exists "See whether you are an admin" on public.admins;
create policy "See whether you are an admin" on public.admins for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

create table if not exists public.awards (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  badge      text not null check (badge in ('crown', 'diamond', 'laurel', 'flame', 'star', 'heart')),
  note       text check (char_length(note) <= 80),
  awarded_by uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, badge)
);
alter table public.awards enable row level security;
drop policy if exists "See badges of people you can see" on public.awards;
drop policy if exists "Admins give badges" on public.awards;
drop policy if exists "Admins take badges back" on public.awards;
create policy "See badges of people you can see" on public.awards for select to authenticated using (
  user_id = (select auth.uid()) or public.is_friend((select auth.uid()), user_id) or public.is_admin()
  or exists (select 1 from public.friend_requests r where r.from_id = awards.user_id and r.to_id = (select auth.uid()))
);
create policy "Admins give badges" on public.awards for insert to authenticated with check (public.is_admin() and awarded_by = (select auth.uid()));
create policy "Admins take badges back" on public.awards for delete to authenticated using (public.is_admin());

-- Everything an admin has handed out, with names (admins only).
create or replace function public.admin_awards()
returns table (id bigint, user_id uuid, handle text, display_name text, badge text, note text, created_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select a.id, a.user_id, p.handle, p.display_name, a.badge, a.note, a.created_at
  from public.awards a join public.profiles p on p.id = a.user_id
  where public.is_admin()
  order by a.created_at desc;
$$;

revoke execute on function public.my_messages_last_hour(), public.mark_read(uuid), public.is_admin(), public.admin_awards() from public, anon;
grant execute on function public.my_messages_last_hour(), public.mark_read(uuid), public.is_admin(), public.admin_awards() to authenticated;

revoke all on public.messages, public.admins, public.awards from anon;
grant select, insert, delete on public.messages to authenticated;
grant select on public.admins to authenticated;
grant select, insert, delete on public.awards to authenticated;

-- ---------- Make yourself an admin -------------------------------------------
-- Replace the email below with the one you sign in with, then run just this line:
-- insert into public.admins (user_id) select id from auth.users where email = 'you@example.com' on conflict do nothing;

-- ============================================================================
-- 5. Social: the Admin badge
-- ============================================================================

create or replace function public.admin_ids()
returns table (user_id uuid)
language sql stable security definer set search_path = '' as $$
  select a.user_id from public.admins a where auth.uid() is not null;
$$;

revoke execute on function public.admin_ids() from public, anon;
grant execute on function public.admin_ids() to authenticated;

-- ============================================================================
-- 6. Social: study rooms, announcements and admin stats
-- ============================================================================

create table if not exists public.rooms (
  id         uuid primary key default gen_random_uuid(),
  owner_id   uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  name       text not null check (char_length(btrim(name)) between 1 and 40),
  minutes    integer not null default 25 check (minutes between 5 and 180),
  started_at timestamptz,
  ends_at    timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists rooms_owner on public.rooms (owner_id, created_at desc);

create table if not exists public.room_members (
  room_id   uuid not null references public.rooms (id) on delete cascade,
  user_id   uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  subject   text check (char_length(subject) <= 60),
  joined_at timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  primary key (room_id, user_id)
);

-- Can the signed-in person see this room? (Owner, or a friend of the owner.)
create or replace function public.can_see_room(r uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.rooms x
    where x.id = r and (x.owner_id = auth.uid() or public.is_friend(auth.uid(), x.owner_id))
  );
$$;

-- The owner starts (or restarts) the shared countdown.
create or replace function public.start_room(r uuid, mins integer)
returns timestamptz language plpgsql security definer set search_path = '' as $$
declare t timestamptz := now();
begin
  if mins < 5 or mins > 180 then raise exception 'Choose between 5 and 180 minutes'; end if;
  update public.rooms set minutes = mins, started_at = t, ends_at = t + make_interval(mins => mins)
  where id = r and owner_id = auth.uid();
  if not found then raise exception 'Only the person who opened the room can start it'; end if;
  return t;
end;
$$;

-- The server's clock, so everyone's countdown agrees.
create or replace function public.server_now()
returns timestamptz language sql stable as $$ select now(); $$;

alter table public.rooms enable row level security;
alter table public.room_members enable row level security;
drop policy if exists "See your and your friends' rooms" on public.rooms;
drop policy if exists "Open a room" on public.rooms;
drop policy if exists "Rename your room" on public.rooms;
drop policy if exists "Close your room" on public.rooms;
create policy "See your and your friends' rooms" on public.rooms for select to authenticated using (
  owner_id = (select auth.uid()) or public.is_friend((select auth.uid()), owner_id)
);
create policy "Open a room" on public.rooms for insert to authenticated with check (
  owner_id = (select auth.uid()) and started_at is null and ends_at is null
);
create policy "Rename your room" on public.rooms for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "Close your room" on public.rooms for delete to authenticated using (owner_id = (select auth.uid()));

drop policy if exists "See who is in rooms you can see" on public.room_members;
drop policy if exists "Join rooms you can see" on public.room_members;
drop policy if exists "Update your own membership" on public.room_members;
drop policy if exists "Leave a room" on public.room_members;
create policy "See who is in rooms you can see" on public.room_members for select to authenticated using (public.can_see_room(room_id));
create policy "Join rooms you can see" on public.room_members for insert to authenticated with check (user_id = (select auth.uid()) and public.can_see_room(room_id));
create policy "Update your own membership" on public.room_members for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Leave a room" on public.room_members for delete to authenticated using (user_id = (select auth.uid()));

-- ---------- Announcements (admins post, everyone reads) ---------------------
create table if not exists public.announcements (
  id         bigint generated always as identity primary key,
  body       text not null check (char_length(btrim(body)) between 1 and 240),
  tone       text not null default 'info' check (tone in ('info', 'good', 'warn')),
  created_by uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz
);
alter table public.announcements enable row level security;
drop policy if exists "Everyone reads announcements" on public.announcements;
drop policy if exists "Admins post announcements" on public.announcements;
drop policy if exists "Admins remove announcements" on public.announcements;
create policy "Everyone reads announcements" on public.announcements for select to authenticated using (true);
create policy "Admins post announcements" on public.announcements for insert to authenticated with check (public.is_admin() and created_by = (select auth.uid()));
create policy "Admins remove announcements" on public.announcements for delete to authenticated using (public.is_admin());

-- ---------- Admin stats (counts only, admins only) ---------------------------
create or replace function public.admin_stats()
returns table (accounts bigint, profiles bigint, active_week bigint, online_now bigint, friendships bigint,
               notes_week bigint, messages_week bigint, rooms_week bigint, badges bigint)
language sql stable security definer set search_path = '' as $$
  select
    (select count(*) from auth.users),
    (select count(*) from public.profiles),
    (select count(*) from public.profiles where last_seen > now() - interval '7 days'),
    (select count(*) from public.profiles where last_seen > now() - interval '5 minutes'),
    (select count(*) from public.friend_requests where status = 'accepted'),
    (select count(*) from public.notes where created_at > now() - interval '7 days'),
    (select count(*) from public.messages where created_at > now() - interval '7 days'),
    (select count(*) from public.rooms where created_at > now() - interval '7 days'),
    (select count(*) from public.awards)
  where public.is_admin();
$$;

revoke execute on function public.can_see_room(uuid), public.start_room(uuid, integer), public.server_now(), public.admin_stats() from public, anon;
grant execute on function public.can_see_room(uuid), public.start_room(uuid, integer), public.server_now(), public.admin_stats() to authenticated;
revoke all on public.rooms, public.room_members, public.announcements from anon;
grant select, insert, update, delete on public.rooms to authenticated;
grant select, insert, update, delete on public.room_members to authenticated;
grant select, insert, delete on public.announcements to authenticated;

-- ============================================================================
-- 7. The Vault: exam board papers kept privately
-- ============================================================================

-- Papers kept privately: exam board papers live here rather than in the public
--    repository. Anyone signed in can read them; only admins can add or change them
--    (on The Vault → Manage papers). Uses the admins list from the Social setup.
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

-- ============================================================================
-- 8. Friends: paper challenges and shared flashcard decks
-- ============================================================================

-- One row per thing sent to a friend: a challenge to do a Vault paper, or a deck of
-- flashcards. Only the two people involved can see it. Each person records their own
-- result on a challenge through share_result, so nobody can change the other's score.
create table if not exists public.friend_shares (
  id          bigint generated always as identity primary key,
  kind        text not null check (kind in ('challenge', 'deck')),
  from_id     uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  to_id       uuid not null references public.profiles (id) on delete cascade,
  data        jsonb not null check (octet_length(data::text) < 20000),
  from_result jsonb,
  to_result   jsonb,
  created_at  timestamptz not null default now(),
  seen_at     timestamptz,
  check (from_id <> to_id)
);
create index if not exists friend_shares_to on public.friend_shares (to_id, created_at desc);
create index if not exists friend_shares_from on public.friend_shares (from_id, created_at desc);

create or replace function public.my_shares_last_hour()
returns integer language sql stable security definer set search_path = '' as $$
  select count(*)::int from public.friend_shares where from_id = auth.uid() and created_at > now() - interval '1 hour';
$$;

-- Record your own result on a challenge, or mark something sent to you as seen.
create or replace function public.share_result(p_id bigint, p_result jsonb default null, p_seen boolean default false)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_result is not null and octet_length(p_result::text) > 2000 then raise exception 'result too large'; end if;
  update public.friend_shares set
    from_result = case when from_id = auth.uid() and p_result is not null then p_result else from_result end,
    to_result   = case when to_id   = auth.uid() and p_result is not null then p_result else to_result end,
    seen_at     = case when to_id   = auth.uid() and p_seen and seen_at is null then now() else seen_at end
  where id = p_id and auth.uid() in (from_id, to_id);
end;
$$;

alter table public.friend_shares enable row level security;
drop policy if exists "See what you sent or were sent" on public.friend_shares;
drop policy if exists "Send to your friends" on public.friend_shares;
drop policy if exists "Remove what you sent or were sent" on public.friend_shares;
create policy "See what you sent or were sent" on public.friend_shares for select to authenticated using ((select auth.uid()) in (from_id, to_id));
create policy "Send to your friends" on public.friend_shares for insert to authenticated with check (
  from_id = (select auth.uid()) and public.is_friend((select auth.uid()), to_id) and public.my_shares_last_hour() < 60
);
create policy "Remove what you sent or were sent" on public.friend_shares for delete to authenticated using ((select auth.uid()) in (from_id, to_id));
revoke all on public.friend_shares from anon;
grant select, insert, delete on public.friend_shares to authenticated;
revoke all on function public.share_result(bigint, jsonb, boolean) from public, anon;
grant execute on function public.share_result(bigint, jsonb, boolean), public.my_shares_last_hour() to authenticated;

-- ============================================================================
-- 9. Tidying up
-- ============================================================================

-- The Vault used to send answers to an outside AI marker. That has been removed,
-- so its allowance counter and flagged-marks table go too.
drop function if exists public.vault_take_mark(integer);
drop table if exists public.vault_ai_usage;
drop table if exists public.vault_flags;
