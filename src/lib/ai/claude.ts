import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { z } from "zod";

/**
 * Shared Claude API access for AI feedback (Writing and Speaking).
 * Server only: the API key never reaches the browser.
 * Set ANTHROPIC_API_KEY in the deployment's environment variables to turn AI feedback on.
 */
export const FEEDBACK_MODEL = "claude-opus-5-5";

let client: Anthropic | null = null;

/** Null until ANTHROPIC_API_KEY is set: the routes then answer 503 and the page explains. */
export function getClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  client ??= new Anthropic();
  return client;
}

export const aiConfigured = () => Boolean(process.env.ANTHROPIC_API_KEY);

/** Why grading failed, in words safe to show a student. */
export class FeedbackError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: "not_configured" | "refused" | "bad_output" | "rate_limited" | "upstream",
  ) {
    super(message);
  }
}

/**
 * One grading call: Claude reads the system and user prompts and answers with JSON
 * that matches the zod schema. Returns the parsed object, or throws FeedbackError.
 */
export async function gradeWithClaude<S extends z.ZodType>({
  system,
  prompt,
  schema,
  maxTokens = 16000,
}: {
  system: string;
  prompt: string;
  schema: S;
  maxTokens?: number;
}): Promise<z.infer<S>> {
  const anthropic = getClient();
  if (!anthropic) throw new FeedbackError("AI feedback is not set up on this site yet.", 503, "not_configured");

  let message;
  try {
    message = await anthropic.beta.messages.parse({
      model: FEEDBACK_MODEL,
      max_tokens: maxTokens,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      thinking: { type: "adaptive" },
      output_config: { effort: "medium", format: betaZodOutputFormat(schema) },
      system,
      messages: [{ role: "user", content: prompt }],
    });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      throw new FeedbackError("The feedback service is busy. Try again in a minute.", 429, "rate_limited");
    }
    if (error instanceof Anthropic.AuthenticationError) {
      throw new FeedbackError("AI feedback is not set up correctly on this site (the API key was rejected).", 503, "not_configured");
    }
    if (error instanceof Anthropic.APIError && /credit balance/i.test(error.message)) {
      console.error("Claude API credit has run out");
      throw new FeedbackError("AI marking is not available right now.", 503, "not_configured");
    }
    if (error instanceof Anthropic.APIError) {
      console.error("Claude API error", error.status, error.message);
      throw new FeedbackError("The feedback service had a problem. Try again shortly.", 502, "upstream");
    }
    throw error;
  }

  if (message.stop_reason === "refusal") {
    throw new FeedbackError("This answer could not be marked. Check that it is your own response to the task.", 422, "refused");
  }
  if (message.stop_reason === "max_tokens" || !message.parsed_output) {
    throw new FeedbackError("The feedback came back incomplete. Try again.", 502, "bad_output");
  }
  return message.parsed_output as z.infer<S>;
}

/**
 * A small per-visitor limit so one browser cannot run up the API bill.
 * It lives in server memory, so it is best effort on serverless hosting
 * (each warm instance counts separately). Real limits come with sign-in and the paid tier.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();
  return function allow(key: string): boolean {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) hits.clear();
    return true;
  };
}

/** The caller's address, for rate limiting. */
export function clientKey(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}
