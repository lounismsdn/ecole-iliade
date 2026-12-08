-- École Iliade: photos uploaded from "Contenu du site" (formations, actualités).
-- Public bucket: anyone can view a photo by its address, only staff can add or remove one.
-- Safe to run more than once.

begin;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 8388608, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Staff upload site media" on storage.objects;
create policy "Staff upload site media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'site-media' and public.is_staff());

drop policy if exists "Staff delete site media" on storage.objects;
create policy "Staff delete site media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'site-media' and public.is_staff());

commit;
