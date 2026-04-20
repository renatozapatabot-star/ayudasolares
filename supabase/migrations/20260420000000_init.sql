-- AyudaSolares · initial schema
-- Three tables: intakes (user submissions), complaints_tracker (public complaint records),
-- attorneys (directory of counsel we can route people to).
--
-- RLS enabled on every table. Anonymous users can only INSERT into intakes;
-- everything else is service-role only until authenticated roles are defined.

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- intakes
-- ----------------------------------------------------------------------------
create table if not exists public.intakes (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null,
  phone        text not null,
  installer    text,
  issue_type   text,
  description  text,
  source       text,
  status       text not null default 'new'
);

create index if not exists intakes_created_at_idx on public.intakes (created_at desc);
create index if not exists intakes_status_idx     on public.intakes (status);

alter table public.intakes enable row level security;

drop policy if exists "anon can insert intakes" on public.intakes;
create policy "anon can insert intakes"
  on public.intakes
  for insert
  to anon, authenticated
  with check (true);

-- No select/update/delete for anon — service role bypasses RLS by default.

-- ----------------------------------------------------------------------------
-- complaints_tracker
-- ----------------------------------------------------------------------------
create table if not exists public.complaints_tracker (
  id                 uuid primary key default gen_random_uuid(),
  installer          text not null,
  complaint_summary  text not null,
  source_url         text,
  source_type        text,
  date_filed         date
);

create index if not exists complaints_installer_idx  on public.complaints_tracker (installer);
create index if not exists complaints_date_filed_idx on public.complaints_tracker (date_filed desc);

alter table public.complaints_tracker enable row level security;

drop policy if exists "public read complaints" on public.complaints_tracker;
create policy "public read complaints"
  on public.complaints_tracker
  for select
  to anon, authenticated
  using (true);

-- ----------------------------------------------------------------------------
-- attorneys
-- ----------------------------------------------------------------------------
create table if not exists public.attorneys (
  id             uuid primary key default gen_random_uuid(),
  name           text not null,
  firm           text,
  email          text,
  phone          text,
  contract_type  text,
  monthly_fee    numeric(10, 2),
  active         boolean not null default true
);

create index if not exists attorneys_active_idx on public.attorneys (active);

alter table public.attorneys enable row level security;

-- No anon policies — attorneys table is operator-only for now.
