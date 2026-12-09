-- IELTS Academic self-study platform: initial schema (stage 1).
-- Content tables are readable by everyone; student data is private to each student (row-level security).

create extension if not exists pgcrypto;

-- Student profile, one row per auth user.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  target_band numeric(2,1) check (target_band between 1 and 9),
  exam_date date,
  plan text not null default 'free' check (plan in ('free', 'paid')),
  created_at timestamptz not null default now()
);

-- Content -------------------------------------------------------------------

create table public.question_types (
  id text primary key,                      -- e.g. 'tfng'
  skill text not null check (skill in ('reading', 'listening')),
  name text not null
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  question_type_id text not null references public.question_types (id),
  slug text not null unique,
  title text not null,
  body jsonb not null,                      -- strategy steps, trap, worked example
  drill jsonb not null,                     -- guided drill items with hints
  position int not null default 0
);

create table public.tests (
  id text primary key,                      -- e.g. 'green-roofs'
  skill text not null check (skill in ('reading', 'listening')),
  mode text not null check (mode in ('practice', 'full')),
  title text not null,
  duration_min int not null,
  is_free boolean not null default false
);

create table public.sections (
  id uuid primary key default gen_random_uuid(),
  test_id text not null references public.tests (id) on delete cascade,
  position int not null,
  title text,
  passage jsonb,                            -- paragraphs for reading
  audio_path text,                          -- storage path for listening
  transcript text
);

create table public.question_groups (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.sections (id) on delete cascade,
  question_type_id text not null references public.question_types (id),
  position int not null,
  title text not null,
  instructions text not null,
  shared_options jsonb
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.question_groups (id) on delete cascade,
  number int not null,
  prompt text not null,
  tail text,
  correct_answers text[] not null,
  word_limit int,
  paragraph text,
  explanation text
);

create table public.band_tables (
  skill text not null check (skill in ('reading', 'listening')),
  raw_min int not null,
  band numeric(2,1) not null,
  primary key (skill, raw_min)
);

-- Student activity ------------------------------------------------------------

create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  test_id text not null references public.tests (id),
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  seconds_used int,
  correct int,
  total int,
  raw40 int,
  band numeric(2,1)
);
create index attempts_user_idx on public.attempts (user_id, submitted_at desc);

create table public.answers (
  attempt_id uuid not null references public.attempts (id) on delete cascade,
  question_number int not null,
  question_type_id text not null references public.question_types (id),
  response text,
  is_correct boolean not null,
  primary key (attempt_id, question_number)
);

create table public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_type_id text not null references public.question_types (id),
  step text not null check (step in ('learn', 'drill', 'quiz', 'practised')),
  best_score numeric,
  practised_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, question_type_id)
);

-- Row-level security ------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.attempts enable row level security;
alter table public.answers enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.question_types enable row level security;
alter table public.lessons enable row level security;
alter table public.tests enable row level security;
alter table public.sections enable row level security;
alter table public.question_groups enable row level security;
alter table public.questions enable row level security;
alter table public.band_tables enable row level security;

create policy "own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "own attempts" on public.attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own answers" on public.answers
  for all using (exists (select 1 from public.attempts a where a.id = attempt_id and a.user_id = auth.uid()))
  with check (exists (select 1 from public.attempts a where a.id = attempt_id and a.user_id = auth.uid()));
create policy "own lesson progress" on public.lesson_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Content is public to read; only the service role writes it.
create policy "read content" on public.question_types for select using (true);
create policy "read content" on public.lessons for select using (true);
create policy "read content" on public.tests for select using (true);
create policy "read content" on public.sections for select using (true);
create policy "read content" on public.question_groups for select using (true);
create policy "read content" on public.questions for select using (true);
create policy "read content" on public.band_tables for select using (true);

-- Create a profile when someone signs up.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Reference data -------------------------------------------------------------------

insert into public.question_types (id, skill, name) values
  ('matching_headings', 'reading', 'Matching headings'),
  ('tfng', 'reading', 'True / False / Not Given'),
  ('sentence_completion', 'reading', 'Sentence completion');

insert into public.band_tables (skill, raw_min, band) values
  ('reading', 39, 9), ('reading', 37, 8.5), ('reading', 35, 8), ('reading', 33, 7.5),
  ('reading', 30, 7), ('reading', 27, 6.5), ('reading', 23, 6), ('reading', 19, 5.5),
  ('reading', 15, 5), ('reading', 13, 4.5), ('reading', 10, 4), ('reading', 8, 3.5),
  ('reading', 6, 3), ('reading', 4, 2.5), ('reading', 2, 2), ('reading', 1, 1), ('reading', 0, 0);

insert into public.tests (id, skill, mode, title, duration_min, is_free) values
  ('green-roofs', 'reading', 'practice', 'Gardens above the street', 20, true);
