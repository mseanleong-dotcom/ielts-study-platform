-- Table access for the app's API roles.
-- Supabase projects created since mid-2026 no longer give the API roles (anon, authenticated)
-- access to new public tables automatically: without these grants every request is refused
-- before row-level security is even checked. RLS still decides which rows each student sees.
-- Safe to run more than once.

-- Course content: anyone may read it.
grant select on
  public.question_types, public.lessons, public.tests, public.sections,
  public.question_groups, public.questions, public.band_tables
to anon, authenticated;

-- Student data: signed-in students only, limited to their own rows by the RLS policies.
grant select, insert, update, delete on
  public.profiles, public.attempts, public.answers, public.lesson_progress,
  public.writing_attempts, public.speaking_attempts, public.user_state
to authenticated;

-- Server-side jobs.
grant select, insert, update, delete on all tables in schema public to service_role;
