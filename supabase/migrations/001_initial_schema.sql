create extension if not exists "uuid-ossp";

create type public.order_status as enum ('new', 'contacted', 'confirmed', 'completed', 'cancelled');
create type public.payment_status as enum ('pending', 'partial', 'paid', 'refunded');
create type public.publish_status as enum ('draft', 'published');
create type public.review_status as enum ('pending', 'approved', 'rejected', 'published');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

create table public.lead_sources (
  id uuid primary key default uuid_generate_v4(),
  name text unique not null,
  created_at timestamptz not null default now()
);

insert into public.lead_sources (name)
values ('Website'), ('Instagram'), ('WhatsApp'), ('Google Business Profile'), ('Referral'), ('Manual')
on conflict do nothing;

create table public.orders (
  id uuid primary key default uuid_generate_v4(),
  customer_name text not null,
  phone text not null,
  email text,
  delivery_area text not null,
  event_date date not null,
  cake_category text not null,
  flavor text not null,
  weight text not null,
  budget text,
  custom_message text,
  special_instructions text,
  occasion text,
  memory_note text,
  source text default 'Website',
  status public.order_status not null default 'new',
  advance_amount numeric(10,2) default 0,
  total_amount numeric(10,2) default 0,
  balance_amount numeric(10,2) generated always as (greatest(total_amount - advance_amount, 0)) stored,
  payment_status public.payment_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_images (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references public.orders(id) on delete cascade,
  image_url text not null,
  alt_text text,
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default uuid_generate_v4(),
  name text unique not null,
  slug text unique not null,
  description text,
  starting_price numeric(10,2),
  sort_order int default 0,
  created_at timestamptz not null default now()
);

create table public.gallery_items (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references public.categories(id) on delete set null,
  title text not null,
  slug text unique not null,
  description text,
  starting_price numeric(10,2),
  flavours text[] default '{}',
  seo_title text,
  seo_description text,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.gallery_images (
  id uuid primary key default uuid_generate_v4(),
  gallery_item_id uuid not null references public.gallery_items(id) on delete cascade,
  image_url text not null,
  thumbnail_url text,
  medium_url text,
  alt_text text,
  sort_order int default 0,
  created_at timestamptz not null default now()
);

create table public.stories (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  customer_occasion text not null,
  story text not null,
  memory_notes text,
  event_date date not null default current_date,
  seo_title text,
  seo_description text,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.story_images (
  id uuid primary key default uuid_generate_v4(),
  story_id uuid not null references public.stories(id) on delete cascade,
  image_url text not null,
  alt_text text,
  sort_order int default 0,
  created_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  rating int not null check (rating between 1 and 5),
  review text not null,
  occasion text,
  cake_photo_url text,
  status public.review_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contacts (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text,
  phone text,
  message text not null,
  created_at timestamptz not null default now()
);

create table public.settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table public.blog_categories (
  id uuid primary key default uuid_generate_v4(),
  name text unique not null,
  slug text unique not null,
  created_at timestamptz not null default now()
);

create table public.blog_posts (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references public.blog_categories(id) on delete set null,
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  seo_title text,
  seo_description text,
  status public.publish_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default uuid_generate_v4(),
  actor_id uuid references public.users(id) on delete set null,
  action text not null,
  table_name text,
  record_id uuid,
  metadata jsonb default '{}',
  created_at timestamptz not null default now()
);

create index orders_event_date_idx on public.orders(event_date);
create index orders_status_idx on public.orders(status);
create index orders_created_at_idx on public.orders(created_at desc);
create index gallery_items_status_idx on public.gallery_items(status);
create index stories_status_idx on public.stories(status);
create index reviews_status_idx on public.reviews(status);
create index contacts_created_at_idx on public.contacts(created_at desc);
create index blog_posts_status_idx on public.blog_posts(status);

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.users
    where id = auth.uid() and role = 'admin'
  );
$$;

alter table public.users enable row level security;
alter table public.orders enable row level security;
alter table public.order_images enable row level security;
alter table public.categories enable row level security;
alter table public.gallery_items enable row level security;
alter table public.gallery_images enable row level security;
alter table public.stories enable row level security;
alter table public.story_images enable row level security;
alter table public.reviews enable row level security;
alter table public.contacts enable row level security;
alter table public.lead_sources enable row level security;
alter table public.settings enable row level security;
alter table public.blog_categories enable row level security;
alter table public.blog_posts enable row level security;
alter table public.audit_logs enable row level security;

create policy "Public can read published categories" on public.categories for select using (true);
create policy "Public can read published gallery" on public.gallery_items for select using (status = 'published');
create policy "Public can read gallery images" on public.gallery_images for select using (true);
create policy "Public can read published stories" on public.stories for select using (status = 'published');
create policy "Public can read story images" on public.story_images for select using (true);
create policy "Public can read published reviews" on public.reviews for select using (status = 'published');
create policy "Public can read blog categories" on public.blog_categories for select using (true);
create policy "Public can read published blog posts" on public.blog_posts for select using (status = 'published');

create policy "Anyone can create orders" on public.orders for insert with check (true);
create policy "Anyone can attach order reference images" on public.order_images for insert with check (true);
create policy "Anyone can create contacts" on public.contacts for insert with check (true);
create policy "Anyone can submit reviews" on public.reviews for insert with check (status = 'pending');

create policy "Admins manage users" on public.users for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage orders" on public.orders for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage order images" on public.order_images for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage gallery" on public.gallery_items for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage gallery images" on public.gallery_images for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage stories" on public.stories for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage story images" on public.story_images for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage reviews" on public.reviews for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage contacts" on public.contacts for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage lead sources" on public.lead_sources for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage settings" on public.settings for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage blog categories" on public.blog_categories for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage blog posts" on public.blog_posts for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins read audit logs" on public.audit_logs for select using (public.is_admin());

insert into public.settings (key, value)
values
  ('business', '{"businessName":"Frostory Studio","whatsappNumber":"918595278090","instagramUrl":"https://www.instagram.com/frostory_studio","googleReviewUrl":"","googleBusinessUrl":"","businessHours":"By preorder","serviceAreas":["Delhi","Noida","Ghaziabad","Gurugram","Faridabad"]}'::jsonb)
on conflict (key) do update set value = excluded.value;
