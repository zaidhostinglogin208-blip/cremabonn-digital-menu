-- Run this in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 160),
  price numeric(10,2) not null check (price > 0),
  category text not null,
  available boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','manager')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.admin_users where user_id = auth.uid()); $$;

create or replace function public.is_owner()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.admin_users where user_id = auth.uid() and role = 'owner'); $$;

alter table public.menu_items enable row level security;
alter table public.admin_users enable row level security;

drop policy if exists "Public can read available menu" on public.menu_items;
create policy "Public can read available menu" on public.menu_items
for select to anon, authenticated using (available = true or public.is_admin());

drop policy if exists "Admins can add menu items" on public.menu_items;
create policy "Admins can add menu items" on public.menu_items
for insert to authenticated with check (public.is_admin());

drop policy if exists "Admins can update menu items" on public.menu_items;
create policy "Admins can update menu items" on public.menu_items
for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Owners can delete menu items" on public.menu_items;
create policy "Owners can delete menu items" on public.menu_items
for delete to authenticated using (public.is_owner());

drop policy if exists "Admins can read own admin profile" on public.admin_users;
create policy "Admins can read own admin profile" on public.admin_users
for select to authenticated using (user_id = auth.uid());

-- Important: Do not create a public INSERT policy for admin_users.
-- Create users through Supabase Dashboard > Authentication, then assign roles
-- using the SQL statements in SETUP.md while signed in as project owner.
