import { clampCriterion, overallFromCriteria } from "@/lib/ai/bands";
import { clientKey, createRateLimiter, FeedbackError, gradeWithClaude } from "@/lib/ai/claude";
import {
  CRITERIA,
  gradeSchema,
  gradingPrompt,
  MIN_WORDS,
  requestSchema,
  SYSTEM_PROMPT,
  totalWords,
  type SpeakingFeedback,
} from "@/lib/speaking-feedback";

/** Marking a full test takes Claude up to about a minute. */
export const maxDuration = 120;

/** Per visitor: a few full tests and lesson exercises an hour. */
const allow = createRateLimiter({ limit: 12, windowMs: 60 * 60 * 1000 });

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "The request could not be read.", code: "bad_request" }, { status: 400 });
  }
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "The answers were not in the expected format.", code: "bad_request" }, { status: 400 });
  }
  const request = parsed.data;
  if (totalWords(request.answers) < MIN_WORDS) {
    return Response.json(
      { error: `There is not enough speech to rate yet (fewer than ${MIN_WORDS} words). Try answering in a few full sentences.`, code: "too_short" },
      { status: 422 },
    );
  }
  if (!allow(clientKey(req))) {
    return Response.json({ error: "You have asked for a lot of feedback this hour. Try again later.", code: "rate_limited" }, { status: 429 });
  }

  try {
    const grade = await gradeWithClaude({ system: SYSTEM_PROMPT, prompt: gradingPrompt(request), schema: gradeSchema, maxTokens: 16000 });
    const criteria = Object.fromEntries(
      CRITERIA.map((c) => {
        const g = grade[c];
        return [c, { ...g, band: Math.max(1, clampCriterion(g.band)), strengths: g.strengths.slice(0, 2), improvements: g.improvements.slice(0, 3) }];
      }),
    ) as SpeakingFeedback["criteria"];
    const feedback: SpeakingFeedback = {
      overall: overallFromCriteria(CRITERIA.map((c) => criteria[c].band)),
      criteria,
      priorities: grade.priorities.slice(0, 3),
      answers: grade.answers.filter((a) => a.index >= 0 && a.index < request.answers.length),
      vocabulary: grade.vocabulary.slice(0, 6),
      corrections: grade.corrections.slice(0, 6),
    };
    return Response.json(feedback);
  } catch (e) {
    if (e instanceof FeedbackError) return Response.json({ error: e.message, code: e.code }, { status: e.status });
    console.error("Speaking feedback failed", e);
    return Response.json({ error: "Something went wrong while marking. Try again.", code: "upstream" }, { status: 500 });
  }
}
