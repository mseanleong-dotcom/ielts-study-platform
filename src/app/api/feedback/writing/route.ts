import { aiConfigured, clientKey, createRateLimiter, FeedbackError } from "@/lib/ai/claude";
import { countWords, getPrompt } from "@/content/writing/prompts";
import { markWriting } from "@/lib/writing-feedback";

/** Marking one essay takes Claude up to a minute or two. */
export const maxDuration = 300;

/** Per visitor: enough for a few full tests an hour, not enough to run up a large bill. */
const allow = createRateLimiter({ limit: 10, windowMs: 60 * 60 * 1000 });

const MAX_WORDS = { 1: 500, 2: 800 } as const;
const MIN_WORDS = 30;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Send JSON with promptId and answer.", code: "bad_request" }, { status: 400 });
  }
  const { promptId, answer } = (body ?? {}) as { promptId?: unknown; answer?: unknown };
  const prompt = typeof promptId === "string" ? getPrompt(promptId) : undefined;
  if (!prompt || typeof answer !== "string") {
    return Response.json({ error: "Unknown writing task.", code: "bad_request" }, { status: 400 });
  }
  const text = answer.trim();
  const words = countWords(text);
  if (words < MIN_WORDS) {
    return Response.json({ error: `Write at least ${MIN_WORDS} words before asking for feedback.`, code: "too_short" }, { status: 400 });
  }
  if (words > MAX_WORDS[prompt.task] || text.length > MAX_WORDS[prompt.task] * 12) {
    return Response.json({ error: `That is too long to mark. Keep Task ${prompt.task} under ${MAX_WORDS[prompt.task]} words.`, code: "too_long" }, { status: 400 });
  }
  if (!aiConfigured()) {
    return Response.json({ error: "AI feedback is not switched on for this site yet.", code: "not_configured" }, { status: 503 });
  }
  if (!allow(clientKey(req))) {
    return Response.json({ error: "You have asked for a lot of feedback this hour. Try again later.", code: "rate_limited" }, { status: 429 });
  }

  try {
    const feedback = await markWriting(prompt, text, words);
    return Response.json(feedback);
  } catch (e) {
    if (e instanceof FeedbackError) return Response.json({ error: e.message, code: e.code }, { status: e.status });
    console.error("Writing feedback failed", e);
    return Response.json({ error: "Something went wrong while marking. Try again.", code: "upstream" }, { status: 500 });
  }
}
