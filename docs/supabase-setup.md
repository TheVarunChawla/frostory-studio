# Supabase Setup

1. Create a Supabase project.
2. Run `supabase/migrations/001_initial_schema.sql` in the SQL editor.
3. Run `supabase/storage-policies.sql` after the schema migration.
4. Create the first user in Supabase Auth.
5. Insert or update the matching row in `public.users` with `role = 'admin'`.
6. Enable Google Auth in Supabase Auth providers and add the Vercel callback URL.
7. Add the values from `.env.example` to Vercel.

Required buckets:

- `gallery`
- `stories`
- `reviews`
- `uploads`
- `founder`
- `blog`

The app works with local fallback content when Supabase env vars are absent. Once env vars are configured, public pages read published records and forms write leads.
