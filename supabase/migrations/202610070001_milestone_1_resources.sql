create extension if not exists pgcrypto;

create type public.organization_role as enum ('owner', 'admin', 'learner');
create type public.resource_category as enum (
  'anatomy',
  'instrumentation',
  'procedure',
  'complications',
  'device_knowledge'
);
create type public.resource_kind as enum (
  'product_document',
  'surgical_technique',
  'device_image',
  'case_note',
  'presentation',
  'study_note',
  'expert_resource'
);
create type public.resource_upload_status as enum (
  'pending',
  'available',
  'failed',
  'quarantined'
);
create type public.resource_review_status as enum (
  'pending_review',
  'approved',
  'retired'
);

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organization_memberships (
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.organization_role not null default 'learner',
  created_at timestamptz not null default now(),
  primary key (organization_id, user_id)
);

create table public.learning_modules (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  title text not null,
  slug text not null,
  anatomical_region text not null,
  status text not null default 'active' check (status in ('draft', 'active', 'retired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, slug)
);

create table public.resources (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  learning_module_id uuid not null references public.learning_modules(id) on delete cascade,
  category public.resource_category not null,
  uploaded_by uuid not null references auth.users(id) on delete restrict,
  title text not null check (char_length(title) between 1 and 240),
  original_filename text not null check (char_length(original_filename) between 1 and 240),
  kind public.resource_kind not null,
  storage_bucket text not null default 'educational-resources',
  storage_path text not null unique,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes > 0 and size_bytes <= 26214400),
  upload_status public.resource_upload_status not null default 'pending',
  review_status public.resource_review_status not null default 'pending_review',
  source_name text,
  source_version text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index organization_memberships_user_idx on public.organization_memberships (user_id);
create index learning_modules_org_slug_idx on public.learning_modules (organization_id, slug);
create index resources_module_category_idx on public.resources (learning_module_id, category, upload_status);

alter table public.organizations enable row level security;
alter table public.organization_memberships enable row level security;
alter table public.learning_modules enable row level security;
alter table public.resources enable row level security;

-- Tables created through a raw SQL migration do not reliably inherit the
-- browser roles' table privileges. RLS still decides which rows are visible;
-- these grants only allow authenticated requests to reach those policies.
grant usage on schema public to authenticated;
grant select on public.organizations to authenticated;
grant select on public.organization_memberships to authenticated;
grant select on public.learning_modules to authenticated;
grant select, insert, update on public.resources to authenticated;

create function public.is_org_admin(target_organization_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.organization_memberships membership
    where membership.organization_id = target_organization_id
      and membership.user_id = auth.uid()
      and membership.role in ('owner', 'admin')
  );
$$;

create function public.is_org_member(target_organization_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.organization_memberships membership
    where membership.organization_id = target_organization_id
      and membership.user_id = auth.uid()
  );
$$;

create policy "members read organization"
on public.organizations for select
to authenticated
using (public.is_org_member(id));

create policy "members read own membership"
on public.organization_memberships for select
to authenticated
using (user_id = auth.uid() or public.is_org_admin(organization_id));

create policy "members read active modules"
on public.learning_modules for select
to authenticated
using (public.is_org_member(organization_id));

create policy "admins read all resources; learners read approved"
on public.resources for select
to authenticated
using (
  public.is_org_admin(organization_id)
  or (
    public.is_org_member(organization_id)
    and review_status = 'approved'
    and upload_status = 'available'
  )
);

create policy "admins create resources"
on public.resources for insert
to authenticated
with check (
  uploaded_by = auth.uid()
  and public.is_org_admin(organization_id)
  and exists (
    select 1 from public.learning_modules module
    where module.id = learning_module_id
      and module.organization_id = resources.organization_id
  )
);

create policy "admins update resources"
on public.resources for update
to authenticated
using (public.is_org_admin(organization_id))
with check (public.is_org_admin(organization_id));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'educational-resources',
  'educational-resources',
  false,
  26214400,
  array['application/pdf', 'image/png', 'image/jpeg']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "admins upload educational resources"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'educational-resources'
  and public.is_org_admin(((storage.foldername(name))[1])::uuid)
);

create policy "authorized users read educational resources"
on storage.objects for select
to authenticated
using (
  bucket_id = 'educational-resources'
  and (
    public.is_org_admin(((storage.foldername(name))[1])::uuid)
    or exists (
      select 1 from public.resources resource
      where resource.storage_path = name
        and resource.review_status = 'approved'
        and resource.upload_status = 'available'
        and public.is_org_member(resource.organization_id)
    )
  )
);

-- Stable development seed IDs let the front end associate resources before
-- customer-facing content management exists.
insert into public.organizations (id, name, slug)
values ('10000000-0000-4000-8000-000000000001', 'Synetra', 'synetra')
on conflict (id) do nothing;

insert into public.learning_modules (
  id,
  organization_id,
  title,
  slug,
  anatomical_region,
  status
)
values (
  '20000000-0000-4000-8000-000000000001',
  '10000000-0000-4000-8000-000000000001',
  'Compression FT Screw',
  'compression-ft',
  'Foot & Ankle',
  'active'
)
on conflict (id) do nothing;

-- After creating the founder in Authentication > Users, run this separately
-- with the real auth user UUID. Never invent or commit that UUID:
-- insert into public.organization_memberships (organization_id, user_id, role)
-- values ('10000000-0000-4000-8000-000000000001', '<FOUNDER_AUTH_USER_UUID>', 'owner');
