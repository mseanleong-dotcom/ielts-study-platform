import type { ReactNode } from "react";
import type { Visual } from "@/content/writing/types";
import { describeVisual } from "@/content/writing/prompts";

/** Task 1 charts, drawn from the prompt's data so the picture and the AI marker's data always agree. */
export function WritingVisual({ visual, big }: { visual: Visual; /** Fewer, larger numbers and names, for Pre-IELTS students and phones. Line and bar charts only. */ big?: boolean }) {
  return (
    <figure className={`wvis ${big ? "big" : ""}`}>
      <figcaption className="wvis-title">{visual.title}</figcaption>
      {visual.kind === "line" && <LineChart v={visual} big={big} />}
      {visual.kind === "bar" && <BarChart v={visual} big={big} />}
      {visual.kind === "pie" && <PieCharts v={visual} />}
      {visual.kind === "table" && <DataTable v={visual} />}
      {visual.kind === "diagram" && (visual.id === "paper-recycling" ? <PaperRecycling /> : <HarbourMaps />)}
      <details className="wvis-text">
        <summary>Read the {visual.kind === "diagram" ? "diagram" : "data"} as text</summary>
        <p>{describeVisual(visual)}</p>
      </details>
    </figure>
  );
}

const fmt = (n: number) => n.toLocaleString("en");

function ticks(yMax: number) {
  const n = yMax % 6 === 0 ? 6 : yMax % 5 === 0 ? 5 : 4;
  return Array.from({ length: n + 1 }, (_, i) => (yMax / n) * i);
}

function Legend({ names }: { names: string[] }) {
  return (
    <ul className="wvis-legend">
      {names.map((n, i) => (
        <li key={n}><i className={`c${i}`} />{n}</li>
      ))}
    </ul>
  );
}

const W = 640;
const H = 340;
/** The width of a big chart. It is drawn smaller, so its text looks larger. */
const BIG = 440;
const M = { l: 52, r: 112, t: 16, b: 40 };

function Axes({ yMax, unit, right = M.r, width = W, children }: { yMax: number; unit: string; right?: number; width?: number; children: ReactNode }) {
  const y = (v: number) => M.t + (H - M.t - M.b) * (1 - v / yMax);
  return (
    <>
      {ticks(yMax).map((t) => (
        <g key={t}>
          <line x1={M.l} x2={width - right} y1={y(t)} y2={y(t)} className="wv-grid" />
          <text x={M.l - 8} y={y(t) + 4} textAnchor="end" className="wv-tick">{fmt(t)}</text>
        </g>
      ))}
      <text x={12} y={M.t + (H - M.t - M.b) / 2} transform={`rotate(-90 12 ${M.t + (H - M.t - M.b) / 2})`} textAnchor="middle" className="wv-tick">{unit}</text>
      {children}
    </>
  );
}

function LineChart({ v, big }: { v: Extract<Visual, { kind: "line" }>; big?: boolean }) {
  const width = big ? BIG : W;
  // One line is named by the chart's title, so it needs no name beside it.
  const single = big && v.series.length === 1;
  const right = single ? 16 : big ? 84 : M.r;
  const x = (i: number) => M.l + 16 + ((width - M.l - right - 32) * i) / (v.xLabels.length - 1);
  const y = (val: number) => M.t + (H - M.t - M.b) * (1 - val / v.yMax);
  return (
    <>
      <svg viewBox={`0 0 ${width} ${H}`} role="img" aria-label={`Line graph. ${describeVisual(v)}`}>
        <Axes yMax={v.yMax} unit={v.unit} right={right} width={width}>
          {v.xLabels.map((l, i) => (
            <text key={l} x={x(i)} y={H - M.b + 22} textAnchor="middle" className="wv-tick">{l}</text>
          ))}
          {v.series.map((s, si) => (
            <g key={s.name} className={`c${si}`}>
              <polyline points={s.values.map((val, i) => `${x(i)},${y(val)}`).join(" ")} className="wv-line" />
              {s.values.map((val, i) => (
                <Marker key={i} shape={si} x={x(i)} y={y(val)} />
              ))}
              {!single && <text x={x(s.values.length - 1) + 12} y={y(s.values[s.values.length - 1]) + 4} className="wv-end">{s.name}</text>}
            </g>
          ))}
        </Axes>
      </svg>
      {!single && <Legend names={v.series.map((s) => s.name)} />}
    </>
  );
}

/** Different marker shapes, so lines can be told apart without colour. */
function Marker({ shape, x, y }: { shape: number; x: number; y: number }) {
  if (shape % 3 === 1) return <rect x={x - 4.5} y={y - 4.5} width={9} height={9} className="wv-dot" />;
  if (shape % 3 === 2) return <polygon points={`${x},${y - 6} ${x + 5.5},${y + 4} ${x - 5.5},${y + 4}`} className="wv-dot" />;
  return <circle cx={x} cy={y} r={4.5} className="wv-dot" />;
}

function BarChart({ v, big }: { v: Extract<Visual, { kind: "bar" }>; big?: boolean }) {
  const width = big ? BIG : W;
  const right = big ? 8 : 24;
  const inner = width - M.l - right;
  const groupW = inner / v.categories.length;
  const barW = Math.min(36, (groupW * 0.7) / v.series.length);
  const y = (val: number) => M.t + (H - M.t - M.b) * (1 - val / v.yMax);
  return (
    <>
      <svg viewBox={`0 0 ${width} ${H}`} role="img" aria-label={`Bar chart. ${describeVisual(v)}`}>
        <Axes yMax={v.yMax} unit={v.unit} right={right} width={width}>
          {v.categories.map((c, ci) => {
            const gx = M.l + groupW * ci + (groupW - barW * v.series.length) / 2;
            return (
              <g key={c}>
                {v.series.map((s, si) => (
                  <g key={s.name} className={`c${si}`}>
                    <rect x={gx + si * barW} y={y(s.values[ci])} width={barW - 3} height={H - M.b - y(s.values[ci])} className="wv-bar" />
                    <text x={gx + si * barW + (barW - 3) / 2} y={y(s.values[ci]) - 5} textAnchor="middle" className="wv-val">{fmt(s.values[ci])}</text>
                  </g>
                ))}
                <text x={M.l + groupW * ci + groupW / 2} y={H - M.b + 22} textAnchor="middle" className="wv-tick">{c}</text>
              </g>
            );
          })}
        </Axes>
      </svg>
      {(!big || v.series.length > 1) && <Legend names={v.series.map((s) => s.name)} />}
    </>
  );
}

function PieCharts({ v }: { v: Extract<Visual, { kind: "pie" }> }) {
  const names = v.pies[0].slices.map((s) => s.name);
  return (
    <>
      <div className="wvis-pies">
        {v.pies.map((p) => {
          const total = p.slices.reduce((a, s) => a + s.value, 0);
          let start = -Math.PI / 2;
          return (
            <div key={p.label}>
              <svg viewBox="-110 -110 220 220" role="img" aria-label={`${p.label}: ${p.slices.map((s) => `${s.name} ${s.value}${v.unit}`).join(", ")}`}>
                {p.slices.map((s) => {
                  const angle = (s.value / total) * Math.PI * 2;
                  const end = start + angle;
                  const large = angle > Math.PI ? 1 : 0;
                  const r = 100;
                  // Rounded, because the server and the browser can differ in the last decimal place.
                  const at = (radius: number, a: number) => [Math.cos(a), Math.sin(a)].map((n) => Math.round(radius * n * 100) / 100);
                  const d = `M0 0 L${at(r, start).join(" ")} A${r} ${r} 0 ${large} 1 ${at(r, end).join(" ")} Z`;
                  const [lx, ly] = at(66, start + angle / 2);
                  start = end;
                  const ci = names.indexOf(s.name);
                  return (
                    <g key={s.name} className={`c${ci}`}>
                      <path d={d} className="wv-slice" />
                      {s.value >= 5 && (
                        <text x={lx} y={ly + 5} textAnchor="middle" className="wv-pct">{s.value}{v.unit}</text>
                      )}
                    </g>
                  );
                })}
              </svg>
              <p className="wvis-plabel">{p.label}</p>
            </div>
          );
        })}
      </div>
      <Legend names={names} />
      {v.pies.some((p) => p.slices.some((s) => s.value < 5)) && <p className="note">Slices under 5% are not labelled on the chart: {v.pies.map((p) => p.slices.filter((s) => s.value < 5).map((s) => `${s.name} ${s.value}${v.unit} (${p.label})`).join(", ")).filter(Boolean).join("; ")}.</p>}
    </>
  );
}

function DataTable({ v }: { v: Extract<Visual, { kind: "table" }> }) {
  return (
    <div className="wvis-table">
      <table className="results">
        <thead>
          <tr><th>{v.unit}</th>{v.columns.map((c) => <th key={c} className="num">{c}</th>)}</tr>
        </thead>
        <tbody>
          {v.rows.map((r) => (
            <tr key={r.label}><td>{r.label}</td>{r.values.map((x, i) => <td key={i} className="num">{fmt(x)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const PAPER_STAGES: string[][] = [
  ["Used paper collected", "from homes and offices"],
  ["Sorted into grades", "by hand and machine"],
  ["Pulper: mixed with", "water and chemicals"],
  ["Screened to remove", "staples, plastic, glue"],
  ["De-inking: air bubbles", "lift ink off as foam"],
  ["Pressed into a sheet", "on a mesh belt"],
  ["Dried on heated", "metal rollers"],
  ["Wound onto reels and", "sent to manufacturers"],
];

function PaperRecycling() {
  const bw = 148;
  const bh = 74;
  const step = 170;
  const x0 = 12;
  const pos = (i: number) => (i < 4 ? { x: x0 + i * step, y: 30 } : { x: x0 + (7 - i) * step, y: 210 });
  return (
    <svg viewBox="0 0 680 320" role="img" aria-label="Process diagram of paper recycling in eight stages, forming a cycle">
      <defs>
        <marker id="wv-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="wv-arrowhead" />
        </marker>
      </defs>
      {PAPER_STAGES.map((lines, i) => {
        const { x, y } = pos(i);
        return (
          <g key={i}>
            <rect x={x} y={y} width={bw} height={bh} rx={10} className="wv-stage" />
            <circle cx={x + 16} cy={y + 16} r={11} className="wv-num" />
            <text x={x + 16} y={y + 20} textAnchor="middle" className="wv-numt">{i + 1}</text>
            <text x={x + bw / 2} y={y + 46} textAnchor="middle" className="wv-st1">{lines[0]}</text>
            <text x={x + bw / 2} y={y + 63} textAnchor="middle" className="wv-st2">{lines[1]}</text>
          </g>
        );
      })}
      {[0, 1, 2].map((i) => (
        <line key={`t${i}`} x1={x0 + i * step + bw + 2} y1={67} x2={x0 + (i + 1) * step - 3} y2={67} className="wv-flow" markerEnd="url(#wv-arrow)" />
      ))}
      <path d={`M${x0 + 3 * step + bw / 2} ${30 + bh + 2} V${206}`} className="wv-flow" markerEnd="url(#wv-arrow)" />
      {[0, 1, 2].map((i) => (
        <line key={`b${i}`} x1={x0 + (3 - i) * step - 2} y1={247} x2={x0 + (2 - i) * step + bw + 3} y2={247} className="wv-flow" markerEnd="url(#wv-arrow)" />
      ))}
      <path d={`M${x0 + bw / 2} ${206} V${30 + bh + 6}`} className="wv-flow dashed" markerEnd="url(#wv-arrow)" />
      <text x={x0 + bw / 2 + 10} y={160} className="wv-st2">new paper is used,</text>
      <text x={x0 + bw / 2 + 10} y={176} className="wv-st2">then recycled again</text>
    </svg>
  );
}

function HarbourMap({ year }: { year: "1995" | "Today" }) {
  const old = year === "1995";
  return (
    <div>
      <svg viewBox="0 0 300 280" role="img" aria-label={`Map of Westcliff harbour, ${year}`}>
        <rect x="0" y="0" width="300" height="280" className="wv-land" />
        <text x="150" y="16" textAnchor="middle" className="wv-st2">N ↑ · town centre</text>
        {/* sea and harbour basin */}
        <path d="M0 225 H300 V280 H0 Z" className="wv-sea" />
        <path d="M95 225 V150 H215 V225 Z" className="wv-sea" />
        <text x="155" y="262" textAnchor="middle" className="wv-sea-t">Sea</text>
        <text x="155" y="196" textAnchor="middle" className="wv-sea-t">Harbour</text>
        {/* beach, south-west */}
        <rect x="6" y={old ? 205 : 195} width={old ? 52 : 80} height={old ? 20 : 30} className="wv-beach" />
        <text x={old ? 32 : 46} y={old ? 219 : 214} textAnchor="middle" className="wv-lab">Beach</text>
        {!old && <><rect x="6" y="182" width="80" height="10" className="wv-path" /><text x="46" y="178" textAnchor="middle" className="wv-lab">Promenade</text></>}
        {/* west quay: railway or cycle path */}
        {old ? (
          <>
            <path d="M70 24 V128" className="wv-rail" />
            <rect x="44" y="128" width="56" height="24" className="wv-bld" />
            <text x="72" y="144" textAnchor="middle" className="wv-lab">Goods stn</text>
            <text x="64" y="76" textAnchor="end" className="wv-lab">Railway</text>
          </>
        ) : (
          <>
            <path d="M70 24 V128" className="wv-cycle" />
            <rect x="44" y="128" width="56" height="24" className="wv-new" />
            <text x="72" y="144" textAnchor="middle" className="wv-lab">Bus stop</text>
            <text x="64" y="76" textAnchor="end" className="wv-lab">Cycle path</text>
          </>
        )}
        {/* quay building in the middle */}
        <rect x="118" y="112" width="74" height="30" className={old ? "wv-bld" : "wv-new"} />
        <text x="155" y="131" textAnchor="middle" className="wv-lab">{old ? "Fish market" : "Restaurants"}</text>
        {/* east side warehouses */}
        <rect x="222" y="150" width="34" height="32" className={old ? "wv-bld" : "wv-new"} />
        <rect x="222" y="186" width="34" height="32" className={old ? "wv-bld" : "wv-new"} />
        <text x="262" y="170" className="wv-lab">{old ? "Ware-" : "Apart-"}</text>
        <text x="262" y="182" className="wv-lab">{old ? "houses" : "ments"}</text>
        {/* east end: boatyard or marina */}
        <rect x="222" y="226" width="72" height="24" className={old ? "wv-bld" : "wv-new"} />
        <text x="258" y="242" textAnchor="middle" className="wv-lab">{old ? "Boatyard" : "Marina"}</text>
        {/* north-east: car park and hotel */}
        {old ? (
          <>
            <rect x="200" y="30" width="90" height="64" className="wv-park" />
            <text x="245" y="66" textAnchor="middle" className="wv-lab">Car park</text>
          </>
        ) : (
          <>
            <rect x="200" y="30" width="44" height="64" className="wv-park" />
            <text x="222" y="60" textAnchor="middle" className="wv-lab">Car</text>
            <text x="222" y="72" textAnchor="middle" className="wv-lab">park</text>
            <rect x="248" y="30" width="42" height="64" className="wv-new" />
            <text x="269" y="66" textAnchor="middle" className="wv-lab">Hotel</text>
          </>
        )}
        {/* footbridge today */}
        {!old && <><path d="M95 205 H215" className="wv-bridge" /><text x="155" y="218" textAnchor="middle" className="wv-lab">Footbridge</text></>}
        {/* boats */}
        {old ? <text x="155" y="168" textAnchor="middle" className="wv-lab">fishing boats</text> : <text x="155" y="168" textAnchor="middle" className="wv-lab">yachts</text>}
      </svg>
      <p className="wvis-plabel">{year}</p>
    </div>
  );
}

function HarbourMaps() {
  return (
    <>
      <div className="wvis-pies"><HarbourMap year="1995" /><HarbourMap year="Today" /></div>
      <p className="note">Buildings that are new or have a new use today are shaded darker.</p>
    </>
  );
}
