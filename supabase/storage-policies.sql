insert into storage.buckets (id, name, public)
values
  ('gallery', 'gallery', true),
  ('stories', 'stories', true),
  ('reviews', 'reviews', true),
  ('uploads', 'uploads', false),
  ('founder', 'founder', true),
  ('blog', 'blog', true)
on conflict (id) do nothing;

create policy "Public can read public buckets"
on storage.objects for select
using (bucket_id in ('gallery', 'stories', 'reviews', 'founder', 'blog'));

create policy "Admins upload public assets"
on storage.objects for insert
with check (bucket_id in ('gallery', 'stories', 'reviews', 'founder', 'blog') and public.is_admin());

create policy "Admins update public assets"
on storage.objects for update
using (bucket_id in ('gallery', 'stories', 'reviews', 'founder', 'blog') and public.is_admin());

create policy "Admins delete public assets"
on storage.objects for delete
using (bucket_id in ('gallery', 'stories', 'reviews', 'founder', 'blog') and public.is_admin());

create policy "Anyone can upload order references"
on storage.objects for insert
with check (bucket_id = 'uploads');

create policy "Admins read order references"
on storage.objects for select
using (bucket_id = 'uploads' and public.is_admin());
