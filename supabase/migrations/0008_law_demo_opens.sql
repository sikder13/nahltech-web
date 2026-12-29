-- 0008_law_demo_opens.sql
-- Nahl Technologies web — opens of private per-firm law demo pages.
-- This file is the source of truth. Dashboard SQL editor is verification only.
--
-- DO NOT apply this from the app. Run it once in the Supabase SQL editor for
-- project nahltech-web (ref posdwhozfmlofsvqfohn) before relying on the tally.
--
-- One row is one open of /demo/law/<slug>/<token>. The raw IP is never stored.
-- Coarse location comes from Vercel's geo headers when they are present.

create table public.law_demo_opens (
  id bigint generated always as identity primary key,
  slug text not null check (char_length(slug) between 2 and 80),
  opened_at timestamptz not null default now(),
  referrer text,
  user_agent text,
  recipient text,
  campaign_params jsonb not null default '{}'::jsonb,
  country text,
  region text,
  city text
);

create index law_demo_opens_slug_idx on public.law_demo_opens (slug);
create index law_demo_opens_opened_at_idx on public.law_demo_opens (opened_at desc);

alter table public.law_demo_opens enable row level security;
revoke all on public.law_demo_opens from anon, authenticated;
revoke all on sequence public.law_demo_opens_id_seq from anon, authenticated;

comment on table public.law_demo_opens is
  'Opens of private law-firm demo pages. No raw IP. Service role writes only.';

-- Opens per firm, with first and last open time:
--
-- select slug,
--        count(*) as opens,
--        min(opened_at) as first_open,
--        max(opened_at) as last_open
-- from public.law_demo_opens
-- group by slug
-- order by last_open desc;
