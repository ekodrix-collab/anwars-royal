-- Gallery Items
create table gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text,
  category text check (category in ('wedding','corporate','birthday','celebrity','sadya','other')),
  image_url text not null,
  video_url text,
  display_order int default 0,
  is_featured bool default false,
  created_at timestamptz default now()
);

-- Menu Items
create table menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  category text check (category in ('starter','main_course','biriyani','dessert','live_counter','beverage')),
  image_url text,
  dietary_tag text check (dietary_tag in ('veg','non_veg','jain')),
  is_available bool default true,
  display_order int default 0,
  created_at timestamptz default now()
);

-- Packages
create table packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tier text check (tier in ('silver','gold','platinum')),
  description text,
  items_included text[],
  cta_label text default 'Get a Quote',
  is_active bool default true,
  created_at timestamptz default now()
);

-- Services
create table services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique,
  description text,
  image_url text,
  included_items text[],
  display_order int default 0,
  is_active bool default true,
  created_at timestamptz default now()
);

-- Testimonials
create table testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  event_type text,
  rating int check (rating between 1 and 5),
  quote text not null,
  video_url text,
  is_approved bool default false,
  is_featured bool default false,
  event_date date,
  created_at timestamptz default now()
);

-- Inquiries
create table inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  event_type text,
  event_date date,
  guest_count int,
  message text,
  is_read bool default false,
  created_at timestamptz default now()
);

-- Job Listings
create table job_listings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  employment_type text check (employment_type in ('full_time','part_time','contract')),
  location text default 'Kerala',
  description text,
  requirements text[],
  is_active bool default true,
  created_at timestamptz default now()
);

-- Site Settings (key-value)
create table site_settings (
  key text primary key,
  value text,
  updated_at timestamptz default now()
);

-- Team Members
create table team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  bio text,
  image_url text,
  display_order int default 0,
  is_active bool default true
);

-- Enable RLS
alter table gallery_items enable row level security;
alter table menu_items enable row level security;
alter table packages enable row level security;
alter table services enable row level security;
alter table testimonials enable row level security;
alter table inquiries enable row level security;
alter table job_listings enable row level security;
alter table site_settings enable row level security;
alter table team_members enable row level security;

-- Public read access policies
create policy "Public can view gallery" on gallery_items for select using (true);
create policy "Public can view menu" on menu_items for select using (true);
create policy "Public can view packages" on packages for select using (true);
create policy "Public can view services" on services for select using (true);
create policy "Public can view approved testimonials" on testimonials for select using (is_approved = true);
create policy "Public can view active jobs" on job_listings for select using (is_active = true);
create policy "Public can view site settings" on site_settings for select using (true);
create policy "Public can view active team members" on team_members for select using (is_active = true);

-- Inquiries public insert
create policy "Public can insert inquiries" on inquiries for insert with check (true);

-- Admin full access policies (requires auth)
create policy "Admin full access gallery" on gallery_items to authenticated using (true) with check (true);
create policy "Admin full access menu" on menu_items to authenticated using (true) with check (true);
create policy "Admin full access packages" on packages to authenticated using (true) with check (true);
create policy "Admin full access services" on services to authenticated using (true) with check (true);
create policy "Admin full access testimonials" on testimonials to authenticated using (true) with check (true);
create policy "Admin full access inquiries" on inquiries to authenticated using (true) with check (true);
create policy "Admin full access jobs" on job_listings to authenticated using (true) with check (true);
create policy "Admin full access site settings" on site_settings to authenticated using (true) with check (true);
create policy "Admin full access team members" on team_members to authenticated using (true) with check (true);
