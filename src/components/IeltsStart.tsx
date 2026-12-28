"use client";

import Link from "next/link";
import { lessonForType } from "@/content/lessons";
import { roundBand } from "@/lib/ai/bands";
import { measuredBand } from "@/lib/levels";
import { gapToTarget, IELTS_START, preIeltsAverage } from "@/lib/placement";
import { lessonStatus, useProgress } from "@/lib/progress";
import { useWriting } from "@/lib/writing-progress";
import { StartCard, StartChoice } from "./StartHere";

/** For the IELTS home page: two ways to begin, or the student's starting band and next lesson. */
export function IeltsStart() {
  const progress = useProgress();
  const writing = useWriting();
  const { placement, goal, lessons } = progress;

  if (!placement) {
    return (
      <StartChoice
        test={{ title: "Find your IELTS level", text: "A 15-minute test gives you a starting band and the lessons to do first.", href: "/start", action: "Take the placement test" }}
        choose={{ title: "Choose a lesson", text: "Do you know what to practise? Go straight to the skill that you want.", href: "#lessons", action: "See the lessons" }}
      />
    );
  }

  const parts = [
    { skill: "Reading", band: placement.band },
    { skill: "Listening", band: placement.listening?.band },
    { skill: "Writing", band: placement.writing?.band },
    { skill: "Speaking", band: placement.speaking?.band },
  ].filter((p): p is { skill: string; band: number } => p.band != null);
  const band = roundBand(parts.reduce((sum, p) => sum + p.band, 0) / parts.length);
  const target = goal?.targetBand;
  const gap = gapToTarget(band, target);
  // The latest bands, so the suggestion goes away once later tests are high enough.
  const low = preIeltsAverage((["reading", "listening", "writing", "speaking"] as const).map(
    (skill) => measuredBand(skill, progress, writing.attempts.map((a) => a.band))?.band,
  )) != null;
  const missing = [
    !placement.listening && { href: "/start/listening", label: "Listening (4 min)" },
    !placement.writing && { href: "/start/writing", label: "Writing (20 min, marked by AI)" },
    !placement.speaking && { href: "/start/speaking", label: "Speaking (3 min, marked by AI)" },
  ].filter((m): m is { href: string; label: string } => Boolean(m));
  const nextType = placement.recommended.find((t) => {
    const l = lessonForType(t);
    return l && !lessonStatus(lessons[t], l.drill.length).practised;
  });
  const lesson = nextType && lessonForType(nextType);
  const next = lesson ? { name: lesson.name, href: `/learn/${lesson.slug}` } : { name: "a practice passage", href: "/test/green-roofs" };
  const facts = [
    parts.map((p) => `${p.skill} ${p.band.toFixed(1)}`).join(", "),
    target != null && `your target is ${target.toFixed(1)}${gap ? `: ${gap.toFixed(1)} to go` : ""}`,
    goal?.examDate && `exam on ${new Date(`${goal.examDate}T00:00`).toLocaleDateString()}`,
  ].filter(Boolean).join(" · ");

  return (
    <StartCard
      label={`Your starting band is ${band.toFixed(1)}`}
      title={low ? "Next: Pre-IELTS" : `Next: ${next.name}`}
      bar={band / 9}
      mark={target != null ? target / 9 : undefined}
      text={low ? <>{facts}<br />The IELTS lessons start at about band {IELTS_START}. Pre-IELTS builds the English you need first, step by step.</> : facts}
      href={low ? "/pre-ielts/check" : next.href}
      action={low ? "Find my Pre-IELTS level" : lesson ? "Start the lesson" : "Start the passage"}
      test={{ href: "/start", label: "Take the placement test again" }}
    >
      {low && <p>Want to look at IELTS now? <Link href={next.href}>Start with {next.name}</Link></p>}
      {missing.length > 0 && (
        <p>
          Add to your starting band:{" "}
          {missing.map((m, i) => <span key={m.href}>{i > 0 && " · "}<Link href={m.href}>{m.label}</Link></span>)}
        </p>
      )}
    </StartCard>
  );
}
