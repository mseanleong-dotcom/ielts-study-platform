-- Accounts: each student's saved progress, so it follows them to any device.
-- The app keeps progress in the browser and copies it here when the student is signed in.
-- `progress` holds Reading, Listening, Speaking, the goal and the placement baseline; `writing` holds Writing.

create table public.user_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  progress jsonb not null default '{}'::jsonb,
  writing jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_state enable row level security;
create policy "own saved progress" on public.user_state
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
