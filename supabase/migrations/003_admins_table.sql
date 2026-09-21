-- Admins are rows in public.admins linked to auth.users (not JWT app_metadata).
-- Run after 001_customers.sql (and 002 if you had it — this replaces the old customers SELECT policy).
--
-- Bootstrap: create a user under Authentication → Users, note their UUID, then run:
--   insert into public.admins (user_id) values ('<auth.users.id>');
-- (Use the SQL Editor; RLS blocks inserts from the browser anon/authenticated clients.)

create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id)
);

create index if not exists admins_user_id_idx on public.admins (user_id);

alter table public.admins enable row level security;

-- Lets signed-in users verify their own admin row (for the admin UI); they cannot see other admins.
create policy "admins_select_own"
  on public.admins
  for select
  to authenticated
  using (user_id = auth.uid());

-- Replace app_metadata-based policy from 002 (if present).
drop policy if exists "customers_select_admin" on public.customers;

create policy "customers_select_admin"
  on public.customers
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.admins a
      where a.user_id = auth.uid()
    )
  );
