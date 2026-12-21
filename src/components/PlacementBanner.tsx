"use client";

import Link from "next/link";
import { lessonForType } from "@/content/lessons";
import { gapToTarget, weakestStart } from "@/lib/placement";
import { lessonStatus, useProgress } from "@/lib/progress";

export function PlacementBanner() {
  const { placement, placementSkipped, goal, lessons } = useProgress();

  if (!placement) {
    return (
      <div className="banner cta">
        <div>
          <b>{placementSkipped ? "Want a starting band?" : "New here? Find your starting point."}</b>
          <p>A 15-minute placement test gives you a starting band and the lessons to do first.</p>
        </div>
        <Link className="btn primary" href="/start">Take the placement test</Link>
      </div>
    );
  }

  const latest = weakestStart([
    { skill: "Reading", band: placement.band },
    { skill: "Listening", band: placement.listening?.band },
    { skill: "Writing", band: placement.writing?.band },
    { skill: "Speaking", band: placement.speaking?.band },
  ])!;
  const gap = gapToTarget(latest.band, goal?.targetBand);
  const missing = [
    !placement.listening && { href: "/start/listening", label: "Listening (4 min)" },
    !placement.writing && { href: "/start/writing", label: "Writing (20 min)" },
    !placement.speaking && { href: "/start/speaking", label: "Speaking (3 min)" },
  ].filter((m): m is { href: string; label: string } => Boolean(m));
  const nextType = placement.recommended.find((t) => {
    const l = lessonForType(t);
    return l && !lessonStatus(lessons[t], l.drill.length).practised;
  });
  const next = nextType ? lessonForType(nextType) : undefined;
  return (
    <div className="banner">
      <div className="figs">
        <span><b>{placement.band.toFixed(1)}</b> starting Reading band</span>
        {placement.listening && <span><b>{placement.listening.band.toFixed(1)}</b> starting Listening band</span>}
        {placement.writing && <span><b>{placement.writing.band.toFixed(1)}</b> starting Writing band</span>}
        {placement.speaking && <span><b>{placement.speaking.band.toFixed(1)}</b> starting Speaking band</span>}
        {goal && <span><b>{goal.targetBand.toFixed(1)}</b> target{gap ? `, ${gap.toFixed(1)} to go` : ""}</span>}
        {goal?.examDate && <span><b>{new Date(`${goal.examDate}T00:00`).toLocaleDateString()}</b> exam</span>}
      </div>
      <div className="row start">
        {next ? (
          <Link className="btn primary" href={`/learn/${next.slug}`}>Next: {next.name}</Link>
        ) : (
          <Link className="btn primary" href="/test/green-roofs">Take a practice passage</Link>
        )}
      </div>
      {missing.length > 0 && (
        <p className="note retake">
          Add to your starting point:{" "}
          {missing.map((m, i) => (
            <span key={m.href}>
              {i > 0 && " · "}
              <Link href={m.href}>{m.label}</Link>
            </span>
          ))}
          {!placement.writing && !placement.speaking ? ". Writing and Speaking are marked by AI." : !placement.writing ? ". Writing is marked by AI." : !placement.speaking ? ". Speaking is marked by AI." : "."}
        </p>
      )}
      <p className="note retake">
        <Link href="/start">Retake the placement test</Link> to get new starting bands.
      </p>
    </div>
  );
}
