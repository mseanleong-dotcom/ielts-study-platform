-- Listening: question types, the Academic Listening band table and the listening tests.
-- Also registers the full Reading tests, so signed-in attempts on them can be saved.

insert into public.question_types (id, skill, name) values
  ('l_form_completion', 'listening', 'Form and note completion'),
  ('l_multiple_choice', 'listening', 'Multiple choice'),
  ('l_matching', 'listening', 'Matching'),
  ('l_map_labelling', 'listening', 'Plan and map labelling'),
  ('l_sentence_completion', 'listening', 'Sentence completion'),
  ('l_short_answer', 'listening', 'Short-answer questions')
on conflict (id) do nothing;

insert into public.band_tables (skill, raw_min, band) values
  ('listening', 39, 9), ('listening', 37, 8.5), ('listening', 35, 8), ('listening', 32, 7.5),
  ('listening', 30, 7), ('listening', 26, 6.5), ('listening', 23, 6), ('listening', 18, 5.5),
  ('listening', 16, 5), ('listening', 13, 4.5), ('listening', 10, 4), ('listening', 8, 3.5),
  ('listening', 6, 3), ('listening', 4, 2.5), ('listening', 2, 2), ('listening', 1, 1), ('listening', 0, 0)
on conflict (skill, raw_min) do nothing;

-- duration_min for listening is the approximate length of the recording.
insert into public.tests (id, skill, mode, title, duration_min, is_free) values
  ('listening-practice-1', 'listening', 'practice', 'Joining a photography course', 5, true),
  ('listening-full-1', 'listening', 'full', 'Full Listening Test 1', 22, true),
  ('placement-listening-1', 'listening', 'practice', 'Placement test: Listening', 4, true),
  ('full-1', 'reading', 'full', 'Full Reading Test 1', 60, true),
  ('full-2', 'reading', 'full', 'Full Reading Test 2', 60, true),
  ('full-3', 'reading', 'full', 'Full Reading Test 3', 60, true)
on conflict (id) do nothing;
