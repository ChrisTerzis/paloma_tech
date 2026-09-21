-- Waitlist emails from "Sign Up for Early Access" on the marketing site.

create table if not exists public.early_access_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text,
  created_at timestamptz not null default now()
);

comment on table public.early_access_signups is 'Early access / waitlist signups (email + optional page source).';

create unique index if not exists early_access_signups_email_normalized_idx
  on public.early_access_signups (lower(trim(email)));

create index if not exists early_access_signups_created_at_idx
  on public.early_access_signups (created_at desc);

alter table public.early_access_signups enable row level security;

create policy "early_access_signups_insert_anon"
  on public.early_access_signups
  for insert
  to anon
  with check (true);

-- Logged-in visitors (e.g. admins testing the form) use the authenticated role, not anon.
create policy "early_access_signups_insert_authenticated"
  on public.early_access_signups
  for insert
  to authenticated
  with check (true);

create policy "early_access_signups_select_admin"
  on public.early_access_signups
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.admins a
      where a.user_id = auth.uid()
    )
  );
