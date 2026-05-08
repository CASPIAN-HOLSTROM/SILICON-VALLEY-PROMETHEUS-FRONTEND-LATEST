create extension if not exists pgcrypto;

do $$
begin
  if not exists (
    select 1
    from pg_type
    where typname = 'workspace_role'
      and typnamespace = 'public'::regnamespace
  ) then
    create type public.workspace_role as enum ('owner', 'admin', 'editor', 'viewer');
  end if;
end
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create or replace function public.generate_default_workspace_name(user_email text)
returns text
language plpgsql
immutable
as $$
declare
  email_prefix text;
begin
  email_prefix := nullif(split_part(coalesce(user_email, ''), '@', 1), '');

  if email_prefix is null then
    return 'My Workspace';
  end if;

  return email_prefix || '''s Workspace';
end;
$$;

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  default_workspace_id uuid references public.workspaces (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.workspace_role not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint workspace_members_workspace_user_unique unique (workspace_id, user_id)
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  created_by uuid references auth.users (id) on delete set null,
  title text not null,
  status text not null default 'draft',
  thumbnail_url text,
  preview_kind text,
  source_asset_id uuid,
  source_profile jsonb,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint projects_status_check check (status in ('draft', 'processing', 'ready', 'exported')),
  constraint projects_preview_kind_check check (
    preview_kind is null or preview_kind in ('video', 'image')
  )
);

create table if not exists public.assets (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  project_id uuid references public.projects (id) on delete set null,
  created_by uuid references auth.users (id) on delete set null,
  kind text not null,
  name text not null,
  mime_type text,
  size_bytes bigint,
  storage_provider text not null default 'local',
  storage_key text,
  public_url text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.renders (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  project_id uuid references public.projects (id) on delete set null,
  created_by uuid references auth.users (id) on delete set null,
  status text not null default 'queued',
  output_kind text,
  storage_provider text not null default 'local',
  storage_key text,
  public_url text,
  mime_type text,
  file_size_bytes bigint,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint renders_status_check check (status in ('queued', 'running', 'ready', 'failed'))
);

create table if not exists public.social_accounts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  created_by uuid references auth.users (id) on delete set null,
  provider text not null,
  provider_account_id text not null,
  handle text,
  display_name text,
  avatar_url text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint social_accounts_provider_account_unique unique (provider, provider_account_id)
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  created_by uuid references auth.users (id) on delete set null,
  provider text not null default 'stripe',
  plan_id text,
  status text not null default 'inactive',
  stripe_customer_id text,
  stripe_subscription_id text,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint subscriptions_provider_subscription_unique unique (provider, stripe_subscription_id)
);

create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  created_by uuid references auth.users (id) on delete set null,
  event_type text not null,
  quantity integer not null default 1,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists profiles_default_workspace_id_idx
  on public.profiles (default_workspace_id);

create index if not exists workspace_members_user_id_idx
  on public.workspace_members (user_id);

create index if not exists workspace_members_workspace_id_idx
  on public.workspace_members (workspace_id);

create index if not exists projects_workspace_id_updated_at_idx
  on public.projects (workspace_id, updated_at desc);

create index if not exists assets_workspace_id_created_at_idx
  on public.assets (workspace_id, created_at desc);

create index if not exists assets_project_id_idx
  on public.assets (project_id);

create index if not exists renders_workspace_id_updated_at_idx
  on public.renders (workspace_id, updated_at desc);

create index if not exists renders_project_id_idx
  on public.renders (project_id);

create index if not exists social_accounts_workspace_id_created_at_idx
  on public.social_accounts (workspace_id, created_at desc);

create index if not exists subscriptions_workspace_id_updated_at_idx
  on public.subscriptions (workspace_id, updated_at desc);

create index if not exists usage_events_workspace_id_created_at_idx
  on public.usage_events (workspace_id, created_at desc);

drop trigger if exists set_workspaces_updated_at on public.workspaces;
create trigger set_workspaces_updated_at
before update on public.workspaces
for each row execute function public.set_updated_at();

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists set_workspace_members_updated_at on public.workspace_members;
create trigger set_workspace_members_updated_at
before update on public.workspace_members
for each row execute function public.set_updated_at();

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

drop trigger if exists set_assets_updated_at on public.assets;
create trigger set_assets_updated_at
before update on public.assets
for each row execute function public.set_updated_at();

drop trigger if exists set_renders_updated_at on public.renders;
create trigger set_renders_updated_at
before update on public.renders
for each row execute function public.set_updated_at();

drop trigger if exists set_social_accounts_updated_at on public.social_accounts;
create trigger set_social_accounts_updated_at
before update on public.social_accounts
for each row execute function public.set_updated_at();

drop trigger if exists set_subscriptions_updated_at on public.subscriptions;
create trigger set_subscriptions_updated_at
before update on public.subscriptions
for each row execute function public.set_updated_at();

create or replace function public.is_workspace_member(target_workspace_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = target_workspace_id
      and wm.user_id = auth.uid()
  );
$$;

create or replace function public.workspace_role_for_user(target_workspace_id uuid)
returns public.workspace_role
language sql
stable
security definer
set search_path = public
as $$
  select wm.role
  from public.workspace_members wm
  where wm.workspace_id = target_workspace_id
    and wm.user_id = auth.uid()
  limit 1;
$$;

create or replace function public.has_workspace_role(
  target_workspace_id uuid,
  allowed_roles public.workspace_role[]
)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = target_workspace_id
      and wm.user_id = auth.uid()
      and wm.role = any(allowed_roles)
  );
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  next_workspace_id uuid := gen_random_uuid();
  next_workspace_name text;
begin
  next_workspace_name := public.generate_default_workspace_name(new.email);

  insert into public.workspaces (id, name, created_by)
  values (next_workspace_id, next_workspace_name, new.id);

  insert into public.profiles (
    id,
    email,
    full_name,
    avatar_url,
    default_workspace_id
  )
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url',
    next_workspace_id
  )
  on conflict (id) do update
  set
    email = excluded.email,
    full_name = coalesce(excluded.full_name, public.profiles.full_name),
    avatar_url = coalesce(excluded.avatar_url, public.profiles.avatar_url),
    default_workspace_id = coalesce(public.profiles.default_workspace_id, excluded.default_workspace_id),
    updated_at = timezone('utc', now());

  insert into public.workspace_members (workspace_id, user_id, role)
  values (next_workspace_id, new.id, 'owner')
  on conflict (workspace_id, user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_prometheus_workspace on auth.users;
create trigger on_auth_user_created_prometheus_workspace
after insert on auth.users
for each row execute procedure public.handle_new_auth_user();

alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.projects enable row level security;
alter table public.assets enable row level security;
alter table public.renders enable row level security;
alter table public.social_accounts enable row level security;
alter table public.subscriptions enable row level security;
alter table public.usage_events enable row level security;

drop policy if exists "profiles_select_self" on public.profiles;
create policy "profiles_select_self"
on public.profiles
for select
using (auth.uid() = id);

drop policy if exists "profiles_update_self" on public.profiles;
create policy "profiles_update_self"
on public.profiles
for update
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "workspaces_select_member" on public.workspaces;
create policy "workspaces_select_member"
on public.workspaces
for select
using (public.is_workspace_member(id));

drop policy if exists "workspaces_insert_owner" on public.workspaces;
create policy "workspaces_insert_owner"
on public.workspaces
for insert
with check (auth.uid() = created_by);

drop policy if exists "workspaces_update_admin" on public.workspaces;
create policy "workspaces_update_admin"
on public.workspaces
for update
using (public.has_workspace_role(id, array['owner', 'admin']::public.workspace_role[]))
with check (public.has_workspace_role(id, array['owner', 'admin']::public.workspace_role[]));

drop policy if exists "workspaces_delete_owner" on public.workspaces;
create policy "workspaces_delete_owner"
on public.workspaces
for delete
using (public.has_workspace_role(id, array['owner']::public.workspace_role[]));

drop policy if exists "workspace_members_select_member" on public.workspace_members;
create policy "workspace_members_select_member"
on public.workspace_members
for select
using (public.is_workspace_member(workspace_id));

drop policy if exists "workspace_members_insert_admin" on public.workspace_members;
create policy "workspace_members_insert_admin"
on public.workspace_members
for insert
with check (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]));

drop policy if exists "workspace_members_update_admin" on public.workspace_members;
create policy "workspace_members_update_admin"
on public.workspace_members
for update
using (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]));

drop policy if exists "workspace_members_delete_admin" on public.workspace_members;
create policy "workspace_members_delete_admin"
on public.workspace_members
for delete
using (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]));

drop policy if exists "projects_select_member" on public.projects;
create policy "projects_select_member"
on public.projects
for select
using (public.is_workspace_member(workspace_id));

drop policy if exists "projects_insert_editor" on public.projects;
create policy "projects_insert_editor"
on public.projects
for insert
with check (
  public.has_workspace_role(workspace_id, array['owner', 'admin', 'editor']::public.workspace_role[])
  and auth.uid() = created_by
);

drop policy if exists "projects_update_editor" on public.projects;
create policy "projects_update_editor"
on public.projects
for update
using (public.has_workspace_role(workspace_id, array['owner', 'admin', 'editor']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner', 'admin', 'editor']::public.workspace_role[]));

drop policy if exists "projects_delete_admin" on public.projects;
create policy "projects_delete_admin"
on public.projects
for delete
using (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]));

drop policy if exists "assets_select_member" on public.assets;
create policy "assets_select_member"
on public.assets
for select
using (public.is_workspace_member(workspace_id));

drop policy if exists "assets_insert_editor" on public.assets;
create policy "assets_insert_editor"
on public.assets
for insert
with check (
  public.has_workspace_role(workspace_id, array['owner', 'admin', 'editor']::public.workspace_role[])
  and auth.uid() = created_by
);

drop policy if exists "assets_update_editor" on public.assets;
create policy "assets_update_editor"
on public.assets
for update
using (public.has_workspace_role(workspace_id, array['owner', 'admin', 'editor']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner', 'admin', 'editor']::public.workspace_role[]));

drop policy if exists "assets_delete_admin" on public.assets;
create policy "assets_delete_admin"
on public.assets
for delete
using (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]));

drop policy if exists "renders_select_member" on public.renders;
create policy "renders_select_member"
on public.renders
for select
using (public.is_workspace_member(workspace_id));

drop policy if exists "renders_insert_editor" on public.renders;
create policy "renders_insert_editor"
on public.renders
for insert
with check (
  public.has_workspace_role(workspace_id, array['owner', 'admin', 'editor']::public.workspace_role[])
  and auth.uid() = created_by
);

drop policy if exists "renders_update_editor" on public.renders;
create policy "renders_update_editor"
on public.renders
for update
using (public.has_workspace_role(workspace_id, array['owner', 'admin', 'editor']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner', 'admin', 'editor']::public.workspace_role[]));

drop policy if exists "renders_delete_admin" on public.renders;
create policy "renders_delete_admin"
on public.renders
for delete
using (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]));

drop policy if exists "social_accounts_select_member" on public.social_accounts;
create policy "social_accounts_select_member"
on public.social_accounts
for select
using (public.is_workspace_member(workspace_id));

drop policy if exists "social_accounts_insert_admin" on public.social_accounts;
create policy "social_accounts_insert_admin"
on public.social_accounts
for insert
with check (
  public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[])
  and auth.uid() = created_by
);

drop policy if exists "social_accounts_update_admin" on public.social_accounts;
create policy "social_accounts_update_admin"
on public.social_accounts
for update
using (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]));

drop policy if exists "social_accounts_delete_admin" on public.social_accounts;
create policy "social_accounts_delete_admin"
on public.social_accounts
for delete
using (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]));

drop policy if exists "subscriptions_select_member" on public.subscriptions;
create policy "subscriptions_select_member"
on public.subscriptions
for select
using (public.is_workspace_member(workspace_id));

drop policy if exists "subscriptions_insert_admin" on public.subscriptions;
create policy "subscriptions_insert_admin"
on public.subscriptions
for insert
with check (
  public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[])
  and auth.uid() = created_by
);

drop policy if exists "subscriptions_update_admin" on public.subscriptions;
create policy "subscriptions_update_admin"
on public.subscriptions
for update
using (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]))
with check (public.has_workspace_role(workspace_id, array['owner', 'admin']::public.workspace_role[]));

drop policy if exists "usage_events_select_member" on public.usage_events;
create policy "usage_events_select_member"
on public.usage_events
for select
using (public.is_workspace_member(workspace_id));

drop policy if exists "usage_events_insert_editor" on public.usage_events;
create policy "usage_events_insert_editor"
on public.usage_events
for insert
with check (
  public.has_workspace_role(workspace_id, array['owner', 'admin', 'editor']::public.workspace_role[])
  and auth.uid() = created_by
);
