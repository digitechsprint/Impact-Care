-- Stores submissions from the Impact Care site's contact / appointment / careers forms.
-- Lives in the shared Fovestta Supabase project; written server-side with the service role key.
create table if not exists public.impact_care_submissions (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  page        text,
  name        text,
  email       text,
  phone       text,
  message     text,
  payload     jsonb not null default '{}'::jsonb
);

-- RLS on with no policies: only the service role key can read/write.
alter table public.impact_care_submissions enable row level security;
