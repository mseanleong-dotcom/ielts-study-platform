-- Student profiles: a name, a short "about me", a profile photo and the frame it is shown in.
-- The profiles row already exists for each student (0001); this adds the new fields and the photo storage.
-- Target band and exam date stay where 0001 put them.

alter table public.profiles
  add column if not exists about text,
  add column if not exists frame_id text,
  add column if not exists avatar_path text,
  add column if not exists updated_at timestamptz not null default now();

alter table public.profiles
  add constraint profiles_display_name_length check (char_length(display_name) <= 40),
  add constraint profiles_about_length check (char_length(about) <= 200),
  -- Frames are chosen by the site owner in src/content/frames.ts; the app falls back to the default for an unknown id.
  add constraint profiles_frame_id_format check (frame_id ~ '^[a-z0-9-]{1,40}$'),
  -- A photo always lives in the student's own folder of the avatars bucket.
  add constraint profiles_avatar_path_own check (avatar_path is null or avatar_path like (id::text || '/%'));

-- Profile photos. Private: only the student can see or change their own photo.
-- The app crops every photo to a square, resizes it and saves it as JPEG (which also strips location data),
-- so the bucket accepts only JPEG files up to 1 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', false, 1048576, array['image/jpeg'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "read own photo" on storage.objects
  for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "add own photo" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "replace own photo" on storage.objects
  for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "remove own photo" on storage.objects
  for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
