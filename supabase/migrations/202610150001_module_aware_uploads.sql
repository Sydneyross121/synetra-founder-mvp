-- Allow authenticated Synetra organization owners/admins to create module
-- containers. RLS continues to isolate every insert by organization.
grant insert on public.learning_modules to authenticated;

create policy "admins create learning modules"
on public.learning_modules for insert
to authenticated
with check (
  public.is_org_admin(organization_id)
  and status in ('draft', 'active')
);
