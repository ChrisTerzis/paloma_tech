-- Historical: first version used JWT app_metadata.role = 'admin'.
-- Run 003_admins_table.sql instead — it drops this policy if present and uses public.admins.
--
-- (Kept so migration order stays clear; safe to run before 003.)

create policy "customers_select_admin"
  on public.customers
  for select
  to authenticated
  using (
    coalesce((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin'
  );
