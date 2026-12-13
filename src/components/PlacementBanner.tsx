"use client";

import Link from "next/link";
import { lessonForType } from "@/content/lessons";
import { gapToTarget } from "@/lib/placement";
import { lessonStatus, useProgress } from "@/lib/progress";

export function PlacementBanner() {
  const { placement, placementSkipped, goal, lessons } = useProgress();

  if (!placement) {
    return (
      <div className="banner">
        <div>
          <b>{placementSkipped ? "Want a starting band?" : "New here? Find your starting point."}</b>
          <p>A 15-minute placement test gives you a starting band and the lessons to do first.</p>
        </div>
        <Link className="btn primary" href="/start">Take the placement test</Link>
      </div>
    );
  }

  const latest = Math.min(placement.band, placement.listening?.band ?? placement.band);
  const gap = gapToTarget(latest, goal?.targetBand);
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
        {goal && <span><b>{goal.targetBand.toFixed(1)}</b> target{gap ? `, ${gap.toFixed(1)} to go` : ""}</span>}
        {goal?.examDate && <span><b>{new Date(`${goal.examDate}T00:00`).toLocaleDateString()}</b> exam</span>}
      </div>
      <div className="row start">
        {!placement.listening && (
          <Link className="btn" href="/start/listening">Add the Listening part (4 min)</Link>
        )}
        {next ? (
          <Link className="btn primary" href={`/learn/${next.slug}`}>Next: {next.name}</Link>
        ) : (
          <Link className="btn primary" href="/test/green-roofs">Take a practice passage</Link>
        )}
      </div>
      <p className="note retake">
        <Link href="/start">Retake the placement test</Link> to get new starting bands.
      </p>
    </div>
  );
}
