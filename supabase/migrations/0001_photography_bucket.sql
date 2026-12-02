-- Photography bucket: private, images only, 10 MB max.
-- No anon/authenticated policies on purpose: clients never read this bucket
-- directly. The Next.js server (service_role) issues signed URLs server-side.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'photography',
  'photography',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Future admin browsing (once an admin role exists):
-- create policy "photography_admin_read" on storage.objects
--   for select to authenticated
--   using (bucket_id = 'photography' and public.is_admin());
