# IELTS Academic Prep

A web app where self-study students learn IELTS Academic first and then assess themselves. Each of the 7 Academic Reading question types and the 6 Listening question types has a short lesson and a guided drill with hints; tests are auto-scored to an estimated band, and the weakest question type links back to its lesson.

This is stage 1 (foundations) of the [product plan](https://claude.ai/artifact/DrySvzewpeoyvCeeLXaPdm).

## What is here

| Area | Where |
| --- | --- |
| Learning path home, lesson pages, test player, results | `src/app`, `src/components` |
| Optional entry placement test: goal, starting band, lesson order, baseline | `src/app/start`, `src/components/Onboarding.tsx`, `src/lib/placement.ts` |
| Original lessons and the first practice passage | `src/content` |
| How to improve: mistake patterns and tips (rule-based) | `src/lib/advice.ts`, `src/components/ImprovePlan.tsx` |
| The one weekly study plan for all four skills, worked out from saved results (rule-based) | `src/lib/study-plan.ts`, `src/components/StudyPlan.tsx` |
| Listening lessons, tests and scripts (original) | `src/content/listening-lessons.ts`, `src/content/listening-tests.ts` |
| Listening audio (browser speech), test player and results | `src/lib/speech.ts`, `src/components/Audio.tsx`, `src/components/ListeningPlayer.tsx` |
| Answer checking and raw-score-to-band conversion | `src/lib/scoring.ts` (tests in `scoring.test.ts`) |
| Progress (browser storage, synced to Supabase when signed in) | `src/lib/progress.ts` |
| Accounts: progress follows a signed-in student to any device; guest progress is merged on sign-in | `src/lib/cloud-sync.ts`, `src/lib/merge-progress.ts`, `supabase/migrations/0007_user_state.sql` |
| Writing lessons, Task 1 and Task 2 prompts and full tests (original) | `src/content/writing` |
| Task 1 charts, tables, process diagram and maps (drawn from the prompt data) | `src/components/WritingVisual.tsx` |
| Writing player, AI feedback view and writing progress | `src/components/Writing*.tsx`, `src/lib/writing-progress.ts` |
| AI feedback: shared Claude client and band rounding; Writing marking route | `src/lib/ai`, `src/lib/writing-feedback.ts`, `src/app/api/feedback/writing` |
| Student profile: name, about me, target band, exam date, a photo shown in a site-chosen frame | `src/app/profile`, `src/components/Profile*.tsx`, `src/lib/profile.ts`, `supabase/migrations/0008_student_profiles.sql` |
| Photo frames (swap in your own designs here) | `src/content/frames.ts`, `public/frames/` |
| Academic words, and Listening spelling (words to hear and type) | `src/content/academic-words.ts`, `src/content/spelling.ts`, `src/components/WordSets.tsx` |
| Personal progress dashboard: band history per skill, lessons completed, vocabulary | `src/components/ProgressDashboard.tsx`, `src/lib/dashboard.ts` |
| Pre-IELTS path for teens (A2 to B1): units, steps and pictures. Original content; no score | `src/content/pre-ielts.ts`, `src/content/pre-words.ts` (vocabulary page), `src/content/sounds.ts`, `src/content/pictures.tsx`, `src/content/scenes.tsx`, `src/components/PreIelts.tsx`, `src/app/pre-ielts` |
| Database schema with row-level security | `supabase/migrations/0001_init.sql` |

All passages, questions and lessons are original. Do not add Cambridge or official IELTS material.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # scoring tests
npm run build
```

Without Supabase settings the app runs in **guest mode**: everything works and progress is saved in the browser.

## Turn on accounts (Supabase)

1. Create a Supabase project.
2. Run the files in `supabase/migrations` in order in its SQL editor (or `supabase db push` with the Supabase CLI).
3. Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Project settings > API).
4. In Authentication > URL configuration, add your site URL (for example `http://localhost:3000`) as a redirect URL.

Students then sign in with an emailed link (which lands on the learning path). Progress still lives in the browser first; when signed in, the whole of it (lessons, tests, placement, Writing and Speaking) is copied to the `user_state` table a moment after each change and merged back in on sign-in and whenever the tab is reopened, so it follows the student to any device. Work done as a guest before signing in is merged into the account. Signing out clears the browser's copy, so a shared computer does not show the last student's progress. Each submitted test is also saved to `attempts` and `answers`.

## Student profiles and photo frames

Each student has a profile page (`/profile`, linked from their photo in the header) with their name, a short "about me", target band, exam date with a countdown, and their progress: a band history chart per skill, lessons completed and vocabulary quizzes.

The profile photo is always shown inside one of the frames listed in `src/content/frames.ts`; students cannot upload a frame of their own. To use your own frame designs, put each square image (SVG, or PNG with a transparent window) in `public/frames/`, then edit the list: `window` is where the photo sits, in percent of the frame. The first frame is the default.

Photos must be JPG, PNG or WebP, up to 5 MB. The browser crops each one to a square and redraws it as a JPEG (which drops location data). Guests keep a small copy in the browser. Signed-in students' photos go to the private `avatars` storage bucket (JPEG only, 1 MB cap, each student can only read and change their own folder), created by migration 0008.

## Deploy to Vercel

The app is ready to import as it is; no `vercel.json` is needed.

1. In Vercel, choose **Add New > Project** and import `ielts-study-platform` from GitHub.
2. Keep the detected settings: framework **Next.js**, build command `next build`, Node.js 20.9 or later (set in `package.json`).
3. Leave environment variables empty and press **Deploy**. The site runs in **guest mode**: every lesson and test works, and progress is saved in each student's browser.
4. Each push to `main` redeploys automatically, and each pull request gets its own preview link.

To turn on accounts later, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` under Project settings > Environment Variables, redeploy, and add the Vercel URL (for example `https://your-app.vercel.app/**`) as a redirect URL in Supabase (Authentication > URL configuration).

## Turn on AI feedback (Writing)

Writing answers are marked by Claude (model `claude-opus-5-5`) through a server route, so the key never reaches the browser. Without a key, the Writing pages still work: lessons, drills and drafts are all there, and submitting shows a self-check list instead of feedback.

1. Create an API key in the Claude Console (console.anthropic.com > API keys) and add some credit under Billing.
2. In Vercel, open the project > Settings > Environment Variables, add `ANTHROPIC_API_KEY` with the key as its value (all environments), and redeploy. Locally, put it in `.env.local`.

Each answer costs roughly 5 to 15 US cents to mark (most of it is the written feedback). To limit spending, each visitor can ask for 10 markings an hour (best effort, per server instance), answers are capped at 500 words (Task 1) and 800 words (Task 2), and you can set a monthly spend limit in the Claude Console.

Bands: each criterion gets a whole band from 0 to 9, the task band is their average rounded as IELTS does (.25 up to .5, .75 up to the next band), and a full test combines the tasks with Task 2 counted twice. All are labelled as estimates.

## Speaking with AI feedback

Speaking has a lesson on how it is marked, a lesson for each of the three parts (sample answers at two levels, a recorded model answer, useful phrases), and three full tests that can also be taken one part at a time. All questions and cue cards are original.

| Area | Where |
| --- | --- |
| Lessons, tests and the examiner's script | `src/content/speaking.ts` |
| Test runner: examiner audio, recording, Part 2 preparation minute, time limits | `src/components/SpeakingSession.tsx`, `src/lib/speech-capture.ts` |
| Marking route (Claude) and its prompt and schema | `src/app/api/feedback/speaking/route.ts`, `src/lib/speaking-feedback.ts` |
| Results, improvement plan and timing checks | `src/components/SpeakingResults.tsx`, `src/lib/speaking-advice.ts` |
| Saved attempts (Supabase) | `supabase/migrations/0006_speaking.sql` |

How it works: the examiner's lines are Kokoro MP3s (regenerated with the Listening audio steps below). The browser's own speech recognition turns each answer into text (Chrome, Edge and Safari; other browsers type the answer instead), while a level meter times the answer and counts pauses of two seconds or more. The recording itself never leaves the browser. At the end, the transcripts and timing figures go to `/api/feedback/speaking`, which asks Claude (`claude-opus-5-5`, through the shared helpers in `src/lib/ai/`) for a whole band on each of the four criteria, priorities, comments on each answer, better vocabulary and grammar corrections. The overall band is the criteria average with IELTS rounding. Pronunciation is estimated from the transcript, and the page says so.

**Turning AI marking on.** Without a key, everything works except the band: students see their transcripts, timings and a self-check. To turn it on, create an API key at console.anthropic.com (API keys), then in Vercel open the project, go to **Settings > Environment Variables**, add `ANTHROPIC_API_KEY` with the key as its value for Production and Preview, and redeploy. Each visitor is limited to 12 markings an hour (best effort, in server memory). A full test costs a few cents to mark.

## Band scores

IELTS publishes only benchmark points for Academic Reading (15 = band 5, 23 = 6, 30 = 7, 35 = 8 out of 40) and says exact cut-offs vary by test version. The table in `scoring.ts` matches those points, so results are always labelled as an estimate. A single passage is scaled to 40 questions.

## Listening audio

Every listening script (lesson examples, drills and tests) has a recorded MP3 in `public/audio`, made with the open-source [Kokoro](https://github.com/hexgrad/kokoro) voice model (Apache 2.0) in British voices. `src/content/audio-manifest.json` holds each file's line timings, so the player follows the transcript and counts down reading time. A script that has been edited since its audio was made, or has none, falls back to the browser's built-in voices, and a test fails until the audio is regenerated.

To regenerate after editing a script:

```bash
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx soundfile
# download kokoro-v1.0.onnx and voices-v1.0.bin from
# https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 into /tmp/kmodel
npx tsx scripts/export-audio-scripts.ts > /tmp/audio-scripts.json
/tmp/tts/bin/python scripts/generate-audio.py /tmp/audio-scripts.json /tmp/kmodel
```

Single words (the Pre-IELTS words, Sounds steps and sound chart) are recorded by `scripts/word_audio.py`, which the command above calls. The voice model adds an extra sound when it is given one word on its own, so each word is cut out of a sentence, and a take is used only when two speech recognisers hear the right word. The script lists any word it is unsure of. It needs a few more downloads, listed at the top of the file.

Only changed scripts are regenerated. ffmpeg is needed.

Tests follow the real format: the recording plays once, with reading time before each section and two minutes to check at the end (one minute in the placement test). Lessons can be replayed and show the transcript. Results show where each answer was heard.

Listening bands use the common Academic Listening table, which matches the IELTS published benchmarks (16 = band 5, 23 = 6, 30 = 7, 35 = 8).

## Stack

Next.js (App Router, TypeScript), Supabase (Postgres, Auth, Storage), Vitest. Hosting: Vercel.
