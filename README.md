# IELTS Academic Prep

A web app where self-study students learn IELTS Academic first and then assess themselves. Each of the 7 Academic Reading question types and the 6 Listening question types has a short lesson and a guided drill with hints; tests are auto-scored to an estimated band, and the weakest question type links back to its lesson.

This is stage 1 (foundations) of the [product plan](https://claude.ai/artifact/DrySvzewpeoyvCeeLXaPdm).

## What is here

| Area | Where |
| --- | --- |
| Learning path home, lesson pages, test player, results | `src/app`, `src/components` |
| Optional entry placement test: goal, starting band, lesson order, baseline | `src/app/start`, `src/components/Onboarding.tsx`, `src/lib/placement.ts` |
| Original lessons and the first practice passage | `src/content` |
| How to improve: mistake patterns, tips and a weekly plan (rule-based) | `src/lib/advice.ts`, `src/components/ImprovePlan.tsx` |
| Listening lessons, tests and scripts (original) | `src/content/listening-lessons.ts`, `src/content/listening-tests.ts` |
| Listening audio (browser speech), test player and results | `src/lib/speech.ts`, `src/components/Audio.tsx`, `src/components/ListeningPlayer.tsx` |
| Answer checking and raw-score-to-band conversion | `src/lib/scoring.ts` (tests in `scoring.test.ts`) |
| Progress (browser storage, synced to Supabase when signed in) | `src/lib/progress.ts` |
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

Students then sign in with an emailed link (which lands on the placement page), and each submitted test is also saved to `attempts` and `answers`.

## Deploy to Vercel

The app is ready to import as it is; no `vercel.json` is needed.

1. In Vercel, choose **Add New > Project** and import `ielts-study-platform` from GitHub.
2. Keep the detected settings: framework **Next.js**, build command `next build`, Node.js 20.9 or later (set in `package.json`).
3. Leave environment variables empty and press **Deploy**. The site runs in **guest mode**: every lesson and test works, and progress is saved in each student's browser.
4. Each push to `main` redeploys automatically, and each pull request gets its own preview link.

To turn on accounts later, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` under Project settings > Environment Variables, redeploy, and add the Vercel URL (for example `https://your-app.vercel.app/**`) as a redirect URL in Supabase (Authentication > URL configuration).

## Band scores

IELTS publishes only benchmark points for Academic Reading (15 = band 5, 23 = 6, 30 = 7, 35 = 8 out of 40) and says exact cut-offs vary by test version. The table in `scoring.ts` matches those points, so results are always labelled as an estimate. A single passage is scaled to 40 questions.

## Listening audio

Listening recordings are not audio files. Each script is read aloud by the browser's built-in text-to-speech (the Web Speech API): it is free, needs no hosting, and lets us add or edit recordings by editing text. Each speaker is given a different English voice of the right sex where the device has one (British voices first), and a different pitch where it does not. Voice quality depends on the device: Chrome, Edge and Safari have good voices; a browser with none shows the transcript instead.

Tests follow the real format: the recording plays once, with reading time before each section and two minutes to check at the end (one minute in the placement test). Lessons can be replayed and show the transcript. Results show where each answer was heard.

If more natural audio is wanted later, the same scripts can be turned into MP3 files with a neural text-to-speech service and stored in Supabase Storage (`sections.audio_path` already exists).

Listening bands use the common Academic Listening table, which matches the IELTS published benchmarks (16 = band 5, 23 = 6, 30 = 7, 35 = 8).

## Stack

Next.js (App Router, TypeScript), Supabase (Postgres, Auth, Storage), Vitest. Hosting: Vercel.
