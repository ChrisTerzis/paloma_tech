-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query), or via Supabase CLI migrate.
-- Creates public.customers for the Contact page form (name, email, message).

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

comment on table public.customers is 'Contact form submissions from the marketing site.';

create index if not exists customers_created_at_idx on public.customers (created_at desc);

alter table public.customers enable row level security;

-- Allow anonymous visitors to submit the contact form (anon key from the browser).
create policy "customers_insert_anon"
  on public.customers
  for insert
  to anon
  with check (true);

-- Optional: replace the policy above with authenticated-only inserts if you use Supabase Auth for admins only
-- and route form submissions through an Edge Function with a service role.
