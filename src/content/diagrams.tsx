import type { ReactNode } from "react";

/** A numbered label box placed on a diagram; the student fills in its words. */
function Gap({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <rect x={x - 15} y={y - 13} width="30" height="26" rx="6" className="d-gap" />
      <text x={x} y={y + 5} textAnchor="middle" className="d-gapn">{n}</text>
    </g>
  );
}

function Label({ x, y, children, anchor = "start" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end" }) {
  return <text x={x} y={y} textAnchor={anchor} className="d-label">{children}</text>;
}

/** Rainwater harvesting system: gaps 1 to 3 are the gutter, the filter and the tank. */
function RainHarvest() {
  return (
    <svg viewBox="0 0 640 330" role="img" aria-label="Rainwater harvesting system with three numbered parts to label">
      {/* house */}
      <polygon points="40,130 170,50 300,130" className="d-shape" />
      <rect x="62" y="130" width="216" height="160" className="d-shape" />
      <Label x={170} y={110} anchor="middle">roof</Label>
      {/* gutter */}
      <rect x="290" y="126" width="34" height="12" rx="3" className="d-metal" />
      <line x1="314" y1="132" x2="360" y2="96" className="d-lead" />
      <Gap x={378} y={90} n={1} />
      {/* downpipe */}
      <rect x="306" y="138" width="12" height="80" className="d-metal" />
      <Label x={330} y={182}>downpipe</Label>
      {/* filter */}
      <rect x="288" y="218" width="48" height="30" rx="4" className="d-filter" />
      <line x1="336" y1="233" x2="378" y2="233" className="d-lead" />
      <Gap x={396} y={233} n={2} />
      {/* pipe to tank */}
      <path d="M312 248 V272 H446" className="d-pipe" />
      {/* tank */}
      <rect x="446" y="170" width="110" height="130" rx="14" className="d-tank" />
      <rect x="450" y="215" width="102" height="81" rx="10" className="d-water" />
      <line x1="501" y1="170" x2="501" y2="140" className="d-lead" />
      <Gap x={501} y={124} n={3} />
      {/* pump and tap */}
      <circle cx="590" cy="280" r="16" className="d-metal" />
      <path d="M556 280 H574" className="d-pipe" />
      <Label x={590} y={318} anchor="middle">pump</Label>
      <path d="M590 264 V200 H612 V214" className="d-pipe" />
      <Label x={604} y={190} anchor="middle">tap</Label>
      <line x1="20" y1="300" x2="620" y2="300" className="d-ground" />
    </svg>
  );
}

const DIAGRAMS: Record<string, { title: string; draw: () => ReactNode }> = {
  "rain-harvest": { title: "A rainwater harvesting system", draw: RainHarvest },
};

export function Diagram({ id }: { id: string }) {
  const d = DIAGRAMS[id];
  if (!d) return null;
  return (
    <figure className="diagram">
      {d.draw()}
      <figcaption>{d.title}</figcaption>
    </figure>
  );
}
