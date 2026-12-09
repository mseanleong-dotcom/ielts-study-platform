-- Entry placement test: stored as an ordinary attempt and linked from the profile as the baseline.

insert into public.tests (id, skill, mode, title, duration_min, is_free) values
  ('placement-1', 'reading', 'practice', 'Placement test', 15, true);

alter table public.profiles
  add column baseline_attempt_id uuid references public.attempts (id) on delete set null;
