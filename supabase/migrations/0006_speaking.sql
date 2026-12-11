-- Speaking: each recorded practice test or lesson exercise, with its AI feedback.
-- Audio is never uploaded; only the transcripts, timing figures and feedback are stored.

create table public.speaking_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('test', 'lesson')),
  source_id text not null,                  -- speaking test id or lesson slug
  parts int[] not null,                     -- which parts were taken (1, 2, 3)
  submitted_at timestamptz not null default now(),
  band numeric(2,1),                        -- null when AI marking was not available
  fluency int, lexical int, grammar int, pronunciation int,
  answers jsonb not null,                   -- questions, transcripts, seconds, pauses
  feedback jsonb                            -- the full AI feedback
);
create index speaking_attempts_user_idx on public.speaking_attempts (user_id, submitted_at desc);

alter table public.speaking_attempts enable row level security;
create policy "own speaking attempts" on public.speaking_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
