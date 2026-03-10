-- Mountain Out? Supabase Migration
-- Run this in the Supabase SQL Editor (supabase.com > your project > SQL Editor)

-- ============================================
-- 1. PROFILES TABLE (extends auth.users)
-- ============================================
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text not null default '',
  avatar_url text,
  bio text,
  favorite_viewpoint_id text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Anyone can read profiles
create policy "Profiles are publicly readable"
  on public.profiles for select
  using (true);

-- Users can update their own profile
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ============================================
-- 2. AUTO-CREATE PROFILE ON SIGNUP (trigger)
-- ============================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data ->> 'display_name',
      new.raw_user_meta_data ->> 'full_name',
      'User'
    )
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================
-- 3. PHOTOS TABLE
-- ============================================
create table public.photos (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  image_path text not null,
  thumbnail_path text not null,
  latitude double precision,
  longitude double precision,
  neighborhood text,
  viewpoint_id text,
  caption text,
  is_visible_in_photo boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.photos enable row level security;

-- Anyone can read photos
create policy "Photos are publicly readable"
  on public.photos for select
  using (true);

-- Authenticated users can insert their own photos
create policy "Users can insert their own photos"
  on public.photos for insert
  with check (auth.uid() = user_id);

-- Users can delete their own photos
create policy "Users can delete their own photos"
  on public.photos for delete
  using (auth.uid() = user_id);

-- Index for feed queries
create index photos_created_at_idx on public.photos (created_at desc);
create index photos_user_id_idx on public.photos (user_id);

-- ============================================
-- 4. SUMMITS TABLE (likes/votes)
-- ============================================
create table public.summits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  photo_id uuid references public.photos on delete cascade not null,
  created_at timestamptz not null default now(),
  unique (user_id, photo_id)
);

alter table public.summits enable row level security;

-- Anyone can read summits
create policy "Summits are publicly readable"
  on public.summits for select
  using (true);

-- Users can insert their own summits
create policy "Users can insert their own summits"
  on public.summits for insert
  with check (auth.uid() = user_id);

-- Users can delete their own summits
create policy "Users can delete their own summits"
  on public.summits for delete
  using (auth.uid() = user_id);

-- ============================================
-- 5. PHOTO FEED VIEW (joins photos + profiles + summit count)
-- ============================================
create or replace view public.photo_feed as
select
  p.id,
  p.user_id,
  p.image_path,
  p.thumbnail_path,
  p.latitude,
  p.longitude,
  p.neighborhood,
  p.viewpoint_id,
  p.caption,
  p.is_visible_in_photo,
  p.created_at,
  pr.display_name,
  pr.avatar_url,
  coalesce(s.summit_count, 0)::int as summit_count
from public.photos p
join public.profiles pr on pr.id = p.user_id
left join (
  select photo_id, count(*) as summit_count
  from public.summits
  group by photo_id
) s on s.photo_id = p.id;

-- ============================================
-- 6. STORAGE BUCKET FOR PHOTOS
-- ============================================
insert into storage.buckets (id, name, public)
values ('photos', 'photos', true);

-- Anyone can read photos (public bucket)
create policy "Public photo read access"
  on storage.objects for select
  using (bucket_id = 'photos');

-- Authenticated users can upload to their own folder
create policy "Users can upload their own photos"
  on storage.objects for insert
  with check (
    bucket_id = 'photos'
    and auth.role() = 'authenticated'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Users can delete their own photos
create policy "Users can delete their own photos"
  on storage.objects for delete
  using (
    bucket_id = 'photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
