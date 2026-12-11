"use client";

import type { CriteriaColumn, CriteriaRow, ScoreBandRow } from "@/content/criteria";
import { useProgress } from "@/lib/progress";

/** True when this row covers the student's target band (6.5 lights up 6 and 7). */
function isTarget(band: string, target?: number) {
  if (target == null) return false;
  const n = Number(band);
  if (Number.isNaN(n)) return target < 4;
  return n === Math.floor(target) || n === Math.ceil(target);
}

function TargetNote({ target }: { target?: number }) {
  if (target == null) return null;
  return <p className="note">Your target band is {target.toFixed(1)}. Its rows are highlighted.</p>;
}

/** Bands down the side, the four criteria across. Scrolls sideways on small screens. */
export function CriteriaTable({ columns, rows, caption }: { columns: CriteriaColumn[]; rows: CriteriaRow[]; caption: string }) {
  const target = useProgress().goal?.targetBand;
  return (
    <>
      <div className="crit4">
        {columns.map((c) => (
          <div key={c.id} id={c.id} className="critcard">
            <b>{c.name}</b>
            <span>{c.about}</span>
          </div>
        ))}
      </div>
      <TargetNote target={target} />
      <div className="tablewrap" tabIndex={0} role="region" aria-label={caption}>
        <table className="criteria">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col">Band</th>
              {columns.map((c) => <th scope="col" key={c.id}>{c.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.band} className={isTarget(r.band, target) ? "target" : undefined}>
                <th scope="row"><span className="bandno">{r.band}</span><span className="bandlabel">{r.label}</span></th>
                {r.cells.map((cell, i) => <td key={columns[i].id}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function ScoreBandTable({ rows }: { rows: ScoreBandRow[] }) {
  const target = useProgress().goal?.targetBand;
  return (
    <>
      <TargetNote target={target} />
      <div className="tablewrap" tabIndex={0} role="region" aria-label="Reading and Listening scores and bands">
        <table className="criteria scores">
          <thead>
            <tr>
              <th scope="col">Band</th>
              <th scope="col" className="num">Reading (Academic), correct out of 40</th>
              <th scope="col" className="num">Listening, correct out of 40</th>
              <th scope="col">What a student at this band can typically do</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.band} className={target === r.band ? "target" : undefined}>
                <th scope="row"><span className="bandno">{r.band.toFixed(1)}</span></th>
                <td className="num">{r.reading}</td>
                <td className="num">{r.listening}</td>
                <td>{r.canDo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
