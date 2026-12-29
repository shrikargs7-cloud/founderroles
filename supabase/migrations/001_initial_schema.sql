-- FounderRoles.in — Initial Database Schema & RLS Policies (MVP v1.0)
-- Run this migration in your Supabase SQL Editor or via Supabase CLI.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- 1. Admin Allowlist & Security Helper
-- ---------------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

-- Users can only read their own admin membership row
drop policy if exists "admin_users_select_self" on public.admin_users;
create policy "admin_users_select_self"
  on public.admin_users
  for select
  to authenticated
  using (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- 2. Jobs Table
-- ---------------------------------------------------------------------------
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  company_name text not null,
  company_logo text,
  category text not null check (
    category in (
      'Founder''s Office',
      'Chief of Staff',
      'Growth & GTM',
      'Strategy & Operations',
      'Business Development',
      'Founding Generalist'
    )
  ),
  location text not null,
  work_mode text not null check (work_mode in ('Remote', 'Hybrid', 'On-site')),
  employment_type text not null check (employment_type in ('Full-time', 'Internship')),
  experience_required text not null,
  compensation text,
  description text not null,
  responsibilities text[] not null default '{}',
  requirements text[] not null default '{}',
  application_url text not null check (application_url ~ '^https?://'),
  application_deadline date,
  verification_status text not null default 'unverified' check (
    verification_status in ('verified_active', 'closing_soon', 'unverified', 'expired')
  ),
  last_verified_at timestamptz,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_jobs_slug on public.jobs (slug);
create index if not exists idx_jobs_category on public.jobs (category);
create index if not exists idx_jobs_verification_status on public.jobs (verification_status);
create index if not exists idx_jobs_is_featured on public.jobs (is_featured);
create index if not exists idx_jobs_created_at on public.jobs (created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_jobs_updated_at on public.jobs;
create trigger trg_jobs_updated_at
  before update on public.jobs
  for each row
  execute function public.set_updated_at();

alter table public.jobs enable row level security;

drop policy if exists "jobs_public_select" on public.jobs;
create policy "jobs_public_select"
  on public.jobs
  for select
  to anon, authenticated
  using (true);

drop policy if exists "jobs_admin_insert" on public.jobs;
create policy "jobs_admin_insert"
  on public.jobs
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "jobs_admin_update" on public.jobs;
create policy "jobs_admin_update"
  on public.jobs
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "jobs_admin_delete" on public.jobs;
create policy "jobs_admin_delete"
  on public.jobs
  for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- 3. Mentors Table (publicly readable only when approval_status = 'approved')
-- ---------------------------------------------------------------------------
create table if not exists public.mentors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  designation text not null,
  company text not null,
  expertise text[] not null default '{}',
  biography text not null,
  profile_image text,
  linkedin_url text not null check (linkedin_url ~ '^https?://'),
  approval_status text not null default 'pending' check (
    approval_status in ('pending', 'approved', 'rejected', 'inactive')
  ),
  created_at timestamptz not null default now()
);

create index if not exists idx_mentors_approval_status on public.mentors (approval_status);

alter table public.mentors enable row level security;

drop policy if exists "mentors_public_select_approved" on public.mentors;
create policy "mentors_public_select_approved"
  on public.mentors
  for select
  to anon, authenticated
  using (approval_status = 'approved' or public.is_admin());

drop policy if exists "mentors_admin_insert" on public.mentors;
create policy "mentors_admin_insert"
  on public.mentors
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "mentors_admin_update" on public.mentors;
create policy "mentors_admin_update"
  on public.mentors
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "mentors_admin_delete" on public.mentors;
create policy "mentors_admin_delete"
  on public.mentors
  for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- 4. Mentor Applications Table
-- ---------------------------------------------------------------------------
create table if not exists public.mentor_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  linkedin_url text not null check (linkedin_url ~ '^https?://'),
  designation text not null,
  company text not null,
  expertise text[] not null default '{}',
  experience text not null,
  introduction text not null,
  why_mentor text not null,
  status text not null default 'pending' check (
    status in ('pending', 'approved', 'rejected')
  ),
  created_at timestamptz not null default now()
);

alter table public.mentor_applications enable row level security;

drop policy if exists "mentor_applications_public_insert" on public.mentor_applications;
create policy "mentor_applications_public_insert"
  on public.mentor_applications
  for insert
  to anon, authenticated
  with check (status = 'pending');

drop policy if exists "mentor_applications_admin_select" on public.mentor_applications;
create policy "mentor_applications_admin_select"
  on public.mentor_applications
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "mentor_applications_admin_update" on public.mentor_applications;
create policy "mentor_applications_admin_update"
  on public.mentor_applications
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "mentor_applications_admin_delete" on public.mentor_applications;
create policy "mentor_applications_admin_delete"
  on public.mentor_applications
  for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- 5. Mentorship Requests Table
-- ---------------------------------------------------------------------------
create table if not exists public.mentorship_requests (
  id uuid primary key default gen_random_uuid(),
  mentor_id uuid references public.mentors(id) on delete set null,
  mentor_name text not null,
  requester_name text not null,
  requester_email text not null,
  linkedin_url text not null check (linkedin_url ~ '^https?://'),
  current_role text not null,
  message text not null,
  status text not null default 'new' check (
    status in ('new', 'reviewed', 'connected', 'archived')
  ),
  created_at timestamptz not null default now()
);

alter table public.mentorship_requests enable row level security;

drop policy if exists "mentorship_requests_public_insert" on public.mentorship_requests;
create policy "mentorship_requests_public_insert"
  on public.mentorship_requests
  for insert
  to anon, authenticated
  with check (status = 'new');

drop policy if exists "mentorship_requests_admin_select" on public.mentorship_requests;
create policy "mentorship_requests_admin_select"
  on public.mentorship_requests
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "mentorship_requests_admin_update" on public.mentorship_requests;
create policy "mentorship_requests_admin_update"
  on public.mentorship_requests
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "mentorship_requests_admin_delete" on public.mentorship_requests;
create policy "mentorship_requests_admin_delete"
  on public.mentorship_requests
  for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- 6. Resources Table (publicly readable only when published_status = 'published')
-- ---------------------------------------------------------------------------
create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null check (
    category in (
      'Understanding Founder''s Office',
      'How to enter startup Growth roles',
      'Strategy and Operations career guides',
      'Startup interview preparation',
      'Skills required in early-stage startups',
      'Experiences and insights from startup operators'
    )
  ),
  excerpt text not null,
  content text not null,
  cover_image text,
  published_status text not null default 'draft' check (
    published_status in ('draft', 'published')
  ),
  created_at timestamptz not null default now()
);

create index if not exists idx_resources_slug on public.resources (slug);
create index if not exists idx_resources_published_status on public.resources (published_status);

alter table public.resources enable row level security;

drop policy if exists "resources_public_select_published" on public.resources;
create policy "resources_public_select_published"
  on public.resources
  for select
  to anon, authenticated
  using (published_status = 'published' or public.is_admin());

drop policy if exists "resources_admin_insert" on public.resources;
create policy "resources_admin_insert"
  on public.resources
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "resources_admin_update" on public.resources;
create policy "resources_admin_update"
  on public.resources
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "resources_admin_delete" on public.resources;
create policy "resources_admin_delete"
  on public.resources
  for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- 7. Community Submissions Table
-- ---------------------------------------------------------------------------
create table if not exists public.community_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  interest text not null,
  status text not null default 'new' check (
    status in ('new', 'reviewed', 'invited', 'archived')
  ),
  created_at timestamptz not null default now()
);

alter table public.community_submissions enable row level security;

drop policy if exists "community_submissions_public_insert" on public.community_submissions;
create policy "community_submissions_public_insert"
  on public.community_submissions
  for insert
  to anon, authenticated
  with check (status = 'new');

drop policy if exists "community_submissions_admin_select" on public.community_submissions;
create policy "community_submissions_admin_select"
  on public.community_submissions
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "community_submissions_admin_update" on public.community_submissions;
create policy "community_submissions_admin_update"
  on public.community_submissions
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "community_submissions_admin_delete" on public.community_submissions;
create policy "community_submissions_admin_delete"
  on public.community_submissions
  for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- 8. Storage Buckets (Optional — run if uploading logos, headshots, covers)
-- ---------------------------------------------------------------------------
-- insert into storage.buckets (id, name, public)
-- values ('founderroles-media', 'founderroles-media', true)
-- on conflict (id) do nothing;
