"use client";

import Link from "next/link";
import { bandHistory, latestBands, grammarSummary, lessonsCompleted, SKILLS, templatesSummary, vocabularySummary } from "@/lib/dashboard";
import { jaeSummary } from "@/lib/jae";
import { preSummary } from "@/lib/pre-ielts";
import { useProgress } from "@/lib/progress";
import { useWriting } from "@/lib/writing-progress";
import { BandChart } from "./BandChart";
import { StudyPlan } from "./StudyPlan";

const pct = (done: number, total: number) => (total ? Math.round((done / total) * 100) : 0);

/** The student's own progress: bands per skill over time, lessons completed and vocabulary. */
export function ProgressDashboard() {
  const progress = useProgress();
  const writing = useWriting();
  const history = bandHistory(progress, writing);
  const { latest, overall } = latestBands(history);
  const lessons = lessonsCompleted(progress, writing);
  const vocab = vocabularySummary(progress);
  const grammar = grammarSummary(progress);
  const templates = templatesSummary(progress);
  const jae = jaeSummary(progress);
  const pre = preSummary(progress);
  const target = progress.goal?.targetBand;
  const lessonTotal = SKILLS.reduce((n, s) => n + lessons[s.id].total, 0);
  const lessonDone = SKILLS.reduce((n, s) => n + lessons[s.id].done, 0);
  const tests = SKILLS.reduce((n, s) => n + history[s.id].length, 0);

  return (
    <div className="dash">
      <div className="tiles">
        <div className="tile">
          <span className="cap">Estimated overall band</span>
          <b>{overall != null ? overall.toFixed(1) : "–"}</b>
          <span className="note">{overall != null ? "From your latest band in each skill" : "Shows once you have a band in all four skills"}</span>
        </div>
        <div className="tile">
          <span className="cap">Lessons completed</span>
          <b>{lessonDone}<small> of {lessonTotal}</small></b>
          <span className="note">{pct(lessonDone, lessonTotal)}% of all lessons</span>
        </div>
        <div className="tile">
          <span className="cap">Bands earned</span>
          <b>{tests}</b>
          <span className="note">Tests and marked answers</span>
        </div>
        <div className="tile">
          <span className="cap">Vocabulary quizzes</span>
          <b>{vocab.sets.done}<small> of {vocab.sets.total}</small></b>
          <span className="note">{vocab.questions.done} of {vocab.questions.total} questions right</span>
        </div>
      </div>

      <StudyPlan />

      <h2>Band history</h2>
      <p className="muted">Each dot is one estimated band, oldest on the left.{target != null ? ` The dashed line is your target of ${target.toFixed(1)}.` : ""}</p>
      <div className="bcharts">
        {SKILLS.map((s) => <BandChart key={s.id} name={s.name} points={history[s.id]} target={target} />)}
      </div>
      <details className="btable">
        <summary>Show every band as a table</summary>
        <table className="results">
          <thead><tr><th>Date</th><th>Skill</th><th>What</th><th className="num">Band</th></tr></thead>
          <tbody>
            {SKILLS.flatMap((s) => history[s.id].map((p) => ({ ...p, skill: s.name })))
              .sort((a, b) => b.at.localeCompare(a.at))
              .map((p, i) => (
                <tr key={p.at + i}>
                  <td>{new Date(p.at).toLocaleDateString()}</td>
                  <td>{p.skill}</td>
                  <td>{p.label}</td>
                  <td className="num">{p.band.toFixed(1)}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </details>

      <h2>Lessons completed</h2>
      <div className="types">
        {SKILLS.map((s) => {
          const c = lessons[s.id];
          return (
            <div className="type" key={s.id}>
              <Link href={`/${s.id}`}>{s.name}</Link>
              <span className="meter" role="img" aria-label={`${c.done} of ${c.total}`}><i style={{ width: `${pct(c.done, c.total)}%` }} /></span>
              <span className="num">{c.done} of {c.total}</span>
            </div>
          );
        })}
        <div className="type">
          <Link href="/vocabulary">Vocabulary</Link>
          <span className="meter" role="img" aria-label={`${vocab.sets.done} of ${vocab.sets.total} quizzes`}><i style={{ width: `${pct(vocab.sets.done, vocab.sets.total)}%` }} /></span>
          <span className="num">{vocab.sets.done} of {vocab.sets.total}</span>
        </div>
        <div className="type">
          <Link href="/grammar">Grammar</Link>
          <span className="meter" role="img" aria-label={`${grammar.bands.done} of ${grammar.bands.total} bands`}><i style={{ width: `${pct(grammar.bands.done, grammar.bands.total)}%` }} /></span>
          <span className="num">{grammar.bands.done} of {grammar.bands.total}</span>
        </div>
        <div className="type">
          <Link href="/writing/templates">Paragraph templates</Link>
          <span className="meter" role="img" aria-label={`${templates.bands.done} of ${templates.bands.total} bands`}><i style={{ width: `${pct(templates.bands.done, templates.bands.total)}%` }} /></span>
          <span className="num">{templates.bands.done} of {templates.bands.total}</span>
        </div>
      </div>
      <h2>Pre-IELTS</h2>
      <p className="muted">Units finished on the Pre-IELTS path. They have no score and do not change your IELTS bands.</p>
      <div className="types">
        <div className="type">
          <Link href="/pre-ielts">Pre-IELTS units</Link>
          <span className="meter" role="img" aria-label={`${pre.units.done} of ${pre.units.total} units`}><i style={{ width: `${pct(pre.units.done, pre.units.total)}%` }} /></span>
          <span className="num">{pre.units.done} of {pre.units.total}</span>
        </div>
        <div className="type">
          <Link href="/pre-ielts">Pre-IELTS questions answered</Link>
          <span className="meter" role="img" aria-label={`${pre.questions.done} of ${pre.questions.total} questions`}><i style={{ width: `${pct(pre.questions.done, pre.questions.total)}%` }} /></span>
          <span className="num">{pre.questions.done} of {pre.questions.total}</span>
        </div>
      </div>
      <h2>JAE English</h2>
      <p className="muted">Units practised on the JAE learning path. JAE practice has no score and does not change your IELTS bands.</p>
      <div className="types">
        <div className="type">
          <Link href="/jae">JAE units</Link>
          <span className="meter" role="img" aria-label={`${jae.units.done} of ${jae.units.total} units`}><i style={{ width: `${pct(jae.units.done, jae.units.total)}%` }} /></span>
          <span className="num">{jae.units.done} of {jae.units.total}</span>
        </div>
        <div className="type">
          <Link href="/jae">JAE unit questions answered</Link>
          <span className="meter" role="img" aria-label={`${jae.questions.done} of ${jae.questions.total} questions`}><i style={{ width: `${pct(jae.questions.done, jae.questions.total)}%` }} /></span>
          <span className="num">{jae.questions.done} of {jae.questions.total}</span>
        </div>
        <div className="type">
          <Link href="/jae/practice">JAE practice papers</Link>
          <span className="meter" role="img" aria-label={`${jae.papers.done} of ${jae.papers.total} papers`}><i style={{ width: `${pct(jae.papers.done, jae.papers.total)}%` }} /></span>
          <span className="num">{jae.papers.done} of {jae.papers.total}</span>
        </div>
      </div>
      {latest.reading == null && latest.listening == null && (
        <p className="note">New here? <Link href="/start">Take the placement test</Link> to set your starting band.</p>
      )}
    </div>
  );
}
