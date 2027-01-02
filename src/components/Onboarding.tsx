"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ALL_LESSONS, lessonForType, TYPE_NAMES } from "@/content/lessons";
import { allQuestions, PLACEMENT_TEST } from "@/content/tests";
import { listeningQuestions, PLACEMENT_LISTENING } from "@/content/listening-tests";
import { gapToTarget, preIeltsAverage, recommendLessonOrder, weakestStart } from "@/lib/placement";
import { recordPlacement, recordPlacementListening, saveGoal, skipPlacement, useProgress } from "@/lib/progress";
import { studyPlan } from "@/lib/study-plan";
import { useWriting } from "@/lib/writing-progress";
import { Result, TestPlayer, type Submitted } from "./TestPlayer";
import { ListeningPlayer, ListeningResult } from "./ListeningPlayer";
import { PreIeltsSuggestion } from "./PreIeltsSuggestion";
import { PlacementSpeaking, PlacementWriting } from "./PlacementExtras";

const BANDS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
const PATH = ALL_LESSONS.map((l) => l.type);

type Step = "goal" | "test" | "between" | "listening" | "extras" | "writing" | "speaking" | "done";

export function Onboarding({ only }: { only?: "listening" | "writing" | "speaking" }) {
  const router = useRouter();
  const progress = useProgress();
  const [step, setStep] = useState<Step>("goal");
  const [reading, setReading] = useState<Submitted | null>(null);
  const [listening, setListening] = useState<Submitted | null>(null);
  const [target, setTarget] = useState<number>(progress.goal?.targetBand ?? 7);
  const [examDate, setExamDate] = useState(progress.goal?.examDate ?? "");

  if (only === "listening") return <ListeningOnly />;
  if (only) return <ExtraOnly skill={only} />;

  async function onGoal(e: React.FormEvent, take: boolean) {
    e.preventDefault();
    await saveGoal({ targetBand: target, examDate: examDate || undefined });
    if (take) setStep("test");
    else {
      skipPlacement();
      router.push("/ielts");
    }
  }

  if (step === "test") {
    return (
      <TestPlayer
        test={PLACEMENT_TEST}
        onSubmitted={(r) => {
          const order = recommendLessonOrder(r.score.byType, PATH);
          void recordPlacement(PLACEMENT_TEST.id, r.score, r.used, allQuestions(PLACEMENT_TEST), r.answers, order);
          setReading(r);
          setStep("between");
        }}
        renderResult={() => null}
      />
    );
  }

  if (step === "between" && reading) {
    return (
      <div className="narrow onboard">
        <h1>Reading part done. Now a short Listening part</h1>
        <p>
          You will hear one phone call and answer 6 questions. It takes about 4 minutes. The recording plays once, as
          in the real test, so turn your sound on or use headphones.
        </p>
        <div className="row start">
          <button className="btn primary" type="button" onClick={() => setStep("listening")}>Start the Listening part</button>
          <button className="btn" type="button" onClick={() => setStep("extras")}>Skip Listening</button>
        </div>
      </div>
    );
  }

  if (step === "listening" && reading) {
    return (
      <ListeningPlayer
        test={PLACEMENT_LISTENING}
        onSubmitted={(r) => {
          const order = recommendLessonOrder([...reading.score.byType, ...r.score.byType], PATH);
          recordPlacementListening(PLACEMENT_LISTENING.id, r.score, r.used, listeningQuestions(PLACEMENT_LISTENING), r.answers, order);
          setListening(r);
          setStep("extras");
        }}
        renderResult={() => null}
      />
    );
  }

  if (step === "extras" && reading) {
    return <ExtrasChoice listening={listening} onPick={setStep} />;
  }

  if (step === "writing" && reading) return <PlacementWriting onDone={() => setStep("extras")} doneLabel="Continue" />;
  if (step === "speaking" && reading) return <PlacementSpeaking onDone={() => setStep("extras")} doneLabel="Continue" />;

  if (step === "done" && reading) {
    return <PlacementResult r={reading} l={listening} target={target} onPick={setStep} />;
  }

  return (
    <form className="narrow onboard" onSubmit={(e) => onGoal(e, true)}>
      <h1>Set your goal, then find your starting point</h1>
      <p>
        A short placement test gives you a starting band for Reading and Listening and tells you which lessons to do
        first. It is optional: you can skip it and start learning straight away.
      </p>
      <label htmlFor="target">Target band</label>
      <select id="target" value={target} onChange={(e) => setTarget(Number(e.target.value))}>
        {BANDS.map((b) => <option key={b} value={b}>{b.toFixed(1)}</option>)}
      </select>
      <label htmlFor="exam">Exam date (optional)</label>
      <input id="exam" type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
      {progress.placement && (
        <p className="warn">
          You have taken the placement test before. Taking it again replaces your starting bands and lesson order. Your
          earlier attempt stays in your results history.
        </p>
      )}
      <div className="row start">
        <button className="btn primary" type="submit">{progress.placement ? "Retake the placement test" : "Take the placement test"}</button>
        <button className="btn" type="button" onClick={(e) => onGoal(e, false)}>Skip for now</button>
      </div>
      <p className="note">Part 1 is Reading: 12 questions, about 15 minutes. Part 2 is Listening: one recording and 6 questions, about 4 minutes, so turn your sound on. You can skip the Listening part. After that you can add optional Writing (20 minutes) and Speaking (about 3 minutes) parts, marked by AI.</p>
    </form>
  );
}

/** After Reading and Listening: the optional, AI-marked Writing and Speaking parts. */
function ExtrasChoice({ listening, onPick }: { listening: Submitted | null; onPick: (s: Step) => void }) {
  const { placement } = useProgress();
  const w = placement?.writing;
  const sp = placement?.speaking;
  return (
    <div className="narrow onboard">
      <h1>{listening ? "Reading and Listening done." : "Reading done."} Add Writing and Speaking?</h1>
      <p>
        These two short parts are optional. An AI examiner marks each one and gives you a starting band, the top two
        things to work on and the lesson to start with. You can skip them now and add them later from your learning path.
      </p>
      <ol className="path">
        <li>
          <button type="button" className="pathcard" onClick={() => onPick("writing")}>
            <span className="step">W</span>
            <span>
              <span className="nm">Writing{w ? `: band ${w.band.toFixed(1)}` : ""}</span>
              <span className="st">
                {w ? "Done. Take it again to replace this band." : "One Task 2 essay, 20 minutes, at least 180 words"}
              </span>
            </span>
          </button>
        </li>
        <li>
          <button type="button" className="pathcard" onClick={() => onPick("speaking")}>
            <span className="step">S</span>
            <span>
              <span className="nm">Speaking{sp ? `: band ${sp.band.toFixed(1)}` : ""}</span>
              <span className="st">
                {sp
                  ? "Done. Take it again to replace this band."
                  : "One Part 2 topic: 1 minute to prepare, up to 2 minutes to talk. Uses your microphone (in Firefox you type what you said)."}
              </span>
            </span>
          </button>
        </li>
      </ol>
      <div className="row start">
        <button className="btn primary" type="button" onClick={() => onPick("done")}>
          {w || sp ? "See my results" : "Skip these and see my results"}
        </button>
      </div>
    </div>
  );
}

function PlacementResult({ r, l, target, onPick }: { r: Submitted; l: Submitted | null; target: number; onPick: (s: Step) => void }) {
  const progress = useProgress();
  const writing = useWriting();
  const { placement } = progress;
  const w = placement?.writing;
  const sp = placement?.speaking;
  const byType = [...r.score.byType, ...(l?.score.byType ?? [])];
  const order = recommendLessonOrder(byType, PATH);
  const tested = order.filter((t) => byType.some((b) => b.type === t));
  const untested = order.filter((t) => !tested.includes(t));
  const measured = [
    { skill: "Reading", band: r.score.band },
    { skill: "Listening", band: l?.score.band },
    { skill: "Writing", band: w?.band },
    { skill: "Speaking", band: sp?.band },
  ];
  const bands = measured.map((m) => m.band);
  const low = preIeltsAverage(bands) != null;
  const several = measured.filter((m) => m.band != null).length > 1;
  const weaker = weakestStart(measured)!;
  const gap = gapToTarget(weaker.band, target);
  const first = lessonForType(order[0])!;
  // The same first step as the weekly plan further down the page.
  const next = studyPlan(progress, writing)?.next ?? { name: first.name, href: `/learn/${first.slug}` };
  const perfect = byType.every((b) => b.correct === b.total);
  return (
    <>
      <div className="result">
        <div className="hero">
          <div className="bands">
            <div className="band">
              <div className="big">{r.score.band.toFixed(1)}</div>
              <div className="cap">Starting Reading band</div>
            </div>
            {l && (
              <div className="band">
                <div className="big">{l.score.band.toFixed(1)}</div>
                <div className="cap">Starting Listening band</div>
              </div>
            )}
            {w && (
              <div className="band">
                <div className="big">{w.band.toFixed(1)}</div>
                <div className="cap">Starting Writing band</div>
              </div>
            )}
            {sp && (
              <div className="band">
                <div className="big">{sp.band.toFixed(1)}</div>
                <div className="cap">Starting Speaking band</div>
              </div>
            )}
          </div>
          <div>
            <h1>
              {gap
                ? `${several ? `Your weakest skill, ${weaker.skill}, is ` : ""}${gap.toFixed(1)} bands ${several ? "below" : "to"} your target of ${target.toFixed(1)}`
                : `You are already at your target of ${target.toFixed(1)}`}
            </h1>
            <p>
              Reading: {r.score.correct} of {r.score.total} correct, about {r.score.raw40} / 40 on a full test.
              {l ? ` Listening: ${l.score.correct} of ${l.score.total} correct, about ${l.score.raw40} / 40.` : " You skipped the Listening part; you can take a Listening test at any time."}{" "}
              This is your baseline: your progress is measured against it. A short test is a rough guide, so expect it to move as you practise.
            </p>
            <PreIeltsSuggestion bands={bands} />
            <h2 className="sm">{low ? "If you start IELTS now: your question types, weakest first" : perfect ? "Suggested next step" : "Your question types, weakest first"}</h2>
            <ol className="recs">
              {tested.map((t) => {
                const tr = byType.find((b) => b.type === t)!;
                const lesson = lessonForType(t)!;
                return (
                  <li key={t}>
                    <Link href={`/learn/${lesson.slug}`}>{TYPE_NAMES[t]}</Link>
                    <span className="v">{tr.correct} / {tr.total}</span>
                  </li>
                );
              })}
            </ol>
            {untested.length > 0 && (
              <p className="note">Not tested yet, so they come after these: {untested.map((t) => TYPE_NAMES[t]).join(", ")}.</p>
            )}
            <div className="row start">
              {perfect ? (
                <Link className="btn primary" href="/test/green-roofs">Take a practice passage</Link>
              ) : (
                <Link className={`btn ${low ? "" : "primary"}`} href={next.href}>Start with {next.name}</Link>
              )}
              <Link className="btn" href="/ielts">Go to my learning path</Link>
            </div>
            {(w || sp) && (
              <>
                <h2 className="sm">Writing and Speaking: what to work on</h2>
                <ul className="recs">
                  {w && (
                    <li>
                      <b>Writing:</b> {w.points.join(" ")} Start with <Link href={w.lesson.href}>{w.lesson.name}</Link>.
                    </li>
                  )}
                  {sp && (
                    <li>
                      <b>Speaking:</b> {sp.points.join(" ")} Start with <Link href={sp.lesson.href}>{sp.lesson.name}</Link>.
                    </li>
                  )}
                </ul>
              </>
            )}
            {!l && (
              <p className="note">
                Skipped Listening?{" "}
                <button className="linkbtn" type="button" onClick={() => onPick("listening")}>Take the Listening part now</button> (about 4
                minutes) to get a Listening band too. You can also add it later from your learning path.
              </p>
            )}
            {(!w || !sp) && (
              <p className="note">
                Want a {!w && !sp ? "Writing and Speaking" : !w ? "Writing" : "Speaking"} band too?{" "}
                {!w && <button className="linkbtn" type="button" onClick={() => onPick("writing")}>Take the Writing part</button>}
                {!w && !sp && " or "}
                {!sp && <button className="linkbtn" type="button" onClick={() => onPick("speaking")}>{w ? "Take" : "take"} the Speaking part</button>}
                . {!w && !sp ? "They are" : "It is"} optional and marked by AI.
              </p>
            )}
          </div>
        </div>
      </div>
      <Result test={PLACEMENT_TEST} result={r} answers={r.answers} hideHero />
      {l && <ListeningResult test={PLACEMENT_LISTENING} result={l} hideHero hidePlan />}
    </>
  );
}

/** The Listening part on its own, for a student whose placement test has no Listening band yet (or who wants to redo it). */
function ListeningOnly() {
  const progress = useProgress();
  const placement = progress.placement;
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState<Submitted | null>(null);

  if (!placement) {
    return (
      <div className="narrow onboard">
        <h1>Take the placement test first</h1>
        <p>The Listening part comes after the Reading part of the placement test.</p>
        <div className="row start">
          <Link className="btn primary" href="/start">Take the placement test</Link>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <>
        <div className="result">
          <div className="hero">
            <div className="bands">
              <div className="band">
                <div className="big">{placement.band.toFixed(1)}</div>
                <div className="cap">Starting Reading band</div>
              </div>
              <div className="band">
                <div className="big">{result.score.band.toFixed(1)}</div>
                <div className="cap">Starting Listening band</div>
              </div>
            </div>
            <div>
              <h1>Listening added to your starting point</h1>
              <p>
                Listening: {result.score.correct} of {result.score.total} correct, about {result.score.raw40} / 40 on a full
                test. Your recommended lesson order now includes the Listening question types.
              </p>
              <PreIeltsSuggestion bands={[placement.band, result.score.band, placement.writing?.band, placement.speaking?.band]} />
              <div className="row start">
                <Link className="btn primary" href="/ielts">Go to my learning path</Link>
              </div>
            </div>
          </div>
        </div>
        <ListeningResult test={PLACEMENT_LISTENING} result={result} hideHero hidePlan />
      </>
    );
  }

  if (started) {
    return (
      <ListeningPlayer
        test={PLACEMENT_LISTENING}
        onSubmitted={(r) => {
          const order = recommendLessonOrder([...placement.byType, ...r.score.byType], PATH);
          recordPlacementListening(PLACEMENT_LISTENING.id, r.score, r.used, listeningQuestions(PLACEMENT_LISTENING), r.answers, order);
          setResult(r);
        }}
        renderResult={() => null}
      />
    );
  }

  return (
    <div className="narrow onboard">
      <h1>{placement.listening ? "Redo the Listening part of the placement test" : "Add the Listening part of the placement test"}</h1>
      <p>
        You will hear one phone call and answer 6 questions. It takes about 4 minutes. The recording plays once, as in the
        real test, so turn your sound on or use headphones. Your Reading band stays as it is.
      </p>
      <div className="row start">
        <button className="btn primary" type="button" onClick={() => setStarted(true)}>Start the Listening part</button>
        <Link className="btn" href="/ielts">Not now</Link>
      </div>
    </div>
  );
}

/** The Writing or Speaking part on its own, added to a placement test taken earlier. */
function ExtraOnly({ skill }: { skill: "writing" | "speaking" }) {
  const router = useRouter();
  const { placement } = useProgress();
  if (!placement) {
    return (
      <div className="narrow onboard">
        <h1>Take the placement test first</h1>
        <p>The {skill === "writing" ? "Writing" : "Speaking"} part comes after the Reading part of the placement test.</p>
        <div className="row start">
          <Link className="btn primary" href="/start">Take the placement test</Link>
        </div>
      </div>
    );
  }
  const Part = skill === "writing" ? PlacementWriting : PlacementSpeaking;
  return <Part onDone={() => router.push("/ielts")} doneLabel="Go to my learning path" />;
}
