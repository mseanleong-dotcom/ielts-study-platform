-- Writing: essays marked by AI feedback. Prompts live in the app code (src/content/writing),
-- so prompt_id is plain text rather than a foreign key.

create table public.writing_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  prompt_id text not null,
  -- Set when the task was part of a full Writing test.
  test_id text,
  task smallint not null check (task in (1, 2)),
  answer text not null,
  words integer not null,
  seconds_used integer,
  band numeric(2, 1) not null,
  -- {"task": 6, "coherence": 6, "lexical": 5, "grammar": 6}
  criteria jsonb not null,
  -- The full feedback shown to the student.
  feedback jsonb not null,
  submitted_at timestamptz not null default now()
);

create index writing_attempts_user on public.writing_attempts (user_id, submitted_at desc);

alter table public.writing_attempts enable row level security;

create policy "own writing attempts" on public.writing_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
