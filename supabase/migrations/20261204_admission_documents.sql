-- École Iliade: private storage for documents sent with an online pre-registration.
-- Run once in the Supabase SQL editor, after 20261203_site_v2.sql. Additive: the old site keeps working.
--
-- How it is used:
--   * POST /api/admission (service role) creates the registration, then one signed
--     upload URL per file, at  <dossier id>/<document>-<n>.<ext>  e.g. ILIADE-2026-48213/birth-1.jpg
--   * The browser PUTs each file to its signed URL; nothing goes through the web server.
--   * POST /api/admission/<id>/documents (service role) lists the folder and switches on
--     the matching has_* columns of `registrations`.
--
-- The bucket is private and has no policy for anon or authenticated users, so files can
-- only be read with the service role (or a signed download URL created by it). Staff
-- access from the admin comes with the admin port.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'admission-documents',
  'admission-documents',
  false,
  10485760, -- 10 MB, same limit as the form
  array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'application/pdf']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
