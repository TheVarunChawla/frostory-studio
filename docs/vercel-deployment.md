# Vercel Deployment Guide

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Set framework preset to Next.js.
4. Add environment variables:
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`
   - `NEXT_PUBLIC_INSTAGRAM_URL`
5. Deploy.
6. Confirm `/robots.txt`, `/sitemap.xml`, `/order`, and `/admin`.
7. Add the deployed URL to Supabase Auth redirect URLs.

Production checklist:

- Replace placeholder founder and gallery photos with real optimized assets.
- Configure Google Business and Google review URLs in `settings`.
- Create the first admin user.
- Test WhatsApp order redirect on mobile.
- Submit a review and approve it from the admin workflow.
- Connect a real domain and set `NEXT_PUBLIC_SITE_URL` to the canonical URL.
- Run Lighthouse on mobile and desktop after real assets are uploaded.
