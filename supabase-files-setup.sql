-- The Orchard: My files
-- A private storage bucket for your own files (e.g. your poetry anthology PDF).
-- Nothing in it is public. Each person can only see, add or delete files in
-- their own folder (named after their user id). Safe to run more than once.
--
-- Run this once in Supabase: SQL Editor → New query → paste → Run.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('my-files', 'my-files', false, 52428800, array['application/pdf', 'image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "my-files: read own" on storage.objects;
drop policy if exists "my-files: add own" on storage.objects;
drop policy if exists "my-files: change own" on storage.objects;
drop policy if exists "my-files: delete own" on storage.objects;

create policy "my-files: read own" on storage.objects for select to authenticated
  using (bucket_id = 'my-files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "my-files: add own" on storage.objects for insert to authenticated
  with check (bucket_id = 'my-files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "my-files: change own" on storage.objects for update to authenticated
  using (bucket_id = 'my-files' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'my-files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "my-files: delete own" on storage.objects for delete to authenticated
  using (bucket_id = 'my-files' and (storage.foldername(name))[1] = auth.uid()::text);
