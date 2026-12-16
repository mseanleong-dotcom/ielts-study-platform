"use client";

import { useState } from "react";
import type { BandPoint } from "@/lib/dashboard";

const W = 320;
const H = 150;
const PAD = { l: 28, r: 12, t: 12, b: 22 };
const MIN = 3;
const MAX = 9;
const TICKS = [3, 5, 7, 9];

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short" });

/** One skill's estimated bands over time, with the target as a dashed line. Hover or focus a dot for details. */
export function BandChart({ name, points, target }: { name: string; points: BandPoint[]; target?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const shown = points.slice(-12);
  const x = (i: number) => PAD.l + (shown.length === 1 ? (W - PAD.l - PAD.r) / 2 : (i * (W - PAD.l - PAD.r)) / (shown.length - 1));
  const y = (b: number) => PAD.t + ((MAX - Math.max(MIN, Math.min(MAX, b))) * (H - PAD.t - PAD.b)) / (MAX - MIN);
  const latest = shown.at(-1);
  const first = shown[0];
  const change = latest && first && shown.length > 1 ? latest.band - first.band : 0;
  const tip = hover != null ? shown[hover] : null;

  return (
    <figure className="bchart">
      <figcaption>
        <span className="nm">{name}</span>
        {latest ? (
          <span className="bnow">
            <b>{latest.band.toFixed(1)}</b>
            {change !== 0 && <span className={change > 0 ? "up" : "down"}>{change > 0 ? "▲" : "▼"} {Math.abs(change).toFixed(1)} since first</span>}
          </span>
        ) : (
          <span className="muted">No band yet</span>
        )}
      </figcaption>
      {shown.length ? (
        <div className="bplot">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${name} bands: ${shown.map((p) => p.band.toFixed(1)).join(", ")}`}>
            {TICKS.map((t) => (
              <g key={t}>
                <line className="grid" x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} />
                <text className="tick" x={PAD.l - 6} y={y(t) + 4} textAnchor="end">{t}</text>
              </g>
            ))}
            {target != null && (
              <g>
                <line className="target" x1={PAD.l} x2={W - PAD.r} y1={y(target)} y2={y(target)} />
                <text className="tick" x={W - PAD.r} y={y(target) - 4} textAnchor="end">Target {target.toFixed(1)}</text>
              </g>
            )}
            {shown.length > 1 && <polyline className="line" points={shown.map((p, i) => `${x(i)},${y(p.band)}`).join(" ")} />}
            {shown.map((p, i) => (
              <g key={p.at + i}>
                <circle className={`dot ${hover === i ? "on" : ""}`} cx={x(i)} cy={y(p.band)} r={hover === i ? 6 : 4.5} />
                <circle
                  className="hit"
                  cx={x(i)}
                  cy={y(p.band)}
                  r={14}
                  tabIndex={0}
                  aria-label={`${p.band.toFixed(1)} on ${fmtDate(p.at)}, ${p.label}`}
                  onPointerEnter={() => setHover(i)}
                  onPointerLeave={() => setHover(null)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                />
              </g>
            ))}
            <text className="tick" x={PAD.l} y={H - 4}>{fmtDate(shown[0].at)}</text>
            {shown.length > 1 && <text className="tick" x={W - PAD.r} y={H - 4} textAnchor="end">{fmtDate(shown.at(-1)!.at)}</text>}
          </svg>
          {tip && hover != null && (
            <span className="btip" style={{ left: `${(x(hover) / W) * 100}%`, top: `${(y(tip.band) / H) * 100}%` }}>
              <b>{tip.band.toFixed(1)}</b> {fmtDate(tip.at)}
              <span>{tip.label}</span>
            </span>
          )}
        </div>
      ) : (
        <p className="bempty muted">Take a test to see your band here.</p>
      )}
    </figure>
  );
}
