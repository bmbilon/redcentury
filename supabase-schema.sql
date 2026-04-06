-- Red Century: Waitlist Schema
-- Run this in Supabase SQL Editor (https://supabase.com/dashboard → SQL Editor)

-- ── Waitlist Signups ──
create table if not exists public.waitlist_signups (
  id            uuid primary key default gen_random_uuid(),
  email         text not null,
  first_name    text,
  city          text,
  source        text,          -- e.g. 'hero', 'cta', 'instagram'
  campaign      text,          -- UTM campaign
  interest_type text,          -- future: 'restoration', 'protection', etc.
  referral_code text,
  status        text not null default 'pending',  -- pending | confirmed | unsubscribed
  confirmed_at  timestamptz,
  created_at    timestamptz not null default now()
);

-- Unique constraint on email (prevent duplicates)
create unique index if not exists waitlist_signups_email_idx
  on public.waitlist_signups (email);

-- ── Email Events (optional: track Resend webhook events) ──
create table if not exists public.email_events (
  id          uuid primary key default gen_random_uuid(),
  signup_id   uuid references public.waitlist_signups(id),
  email       text not null,
  event_type  text not null,   -- e.g. 'sent', 'delivered', 'opened', 'clicked', 'bounced'
  resend_id   text,
  payload     jsonb,
  created_at  timestamptz not null default now()
);

-- ── Referral Codes (optional: for future referral incentives) ──
create table if not exists public.referral_codes (
  id          uuid primary key default gen_random_uuid(),
  signup_id   uuid references public.waitlist_signups(id),
  code        text not null unique,
  uses        int not null default 0,
  created_at  timestamptz not null default now()
);

-- ── Row Level Security ──
alter table public.waitlist_signups enable row level security;
alter table public.email_events enable row level security;
alter table public.referral_codes enable row level security;

-- Allow inserts from anon (the landing page)
create policy "Allow anonymous waitlist signups"
  on public.waitlist_signups
  for insert
  to anon
  with check (true);

-- Block reads from anon (only service_role / dashboard can read)
-- No select policy = no public reads

