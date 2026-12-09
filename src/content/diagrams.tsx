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

/** Solar salt works, seen from above: gaps 6 to 9 are the gate, the ponds, the pans and the heaps. */
function SaltWorks() {
  const ponds = [0, 1, 2];
  return (
    <svg viewBox="0 0 680 290" role="img" aria-label="Solar salt works with four numbered parts to label">
      <defs>
        <marker id="salt-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" className="d-arrowhead" />
        </marker>
      </defs>
      {/* sea */}
      <rect x="10" y="60" width="70" height="170" rx="6" className="d-water" />
      <Label x={45} y={150} anchor="middle">sea</Label>
      {/* gate */}
      <rect x="86" y="132" width="14" height="26" className="d-metal" />
      <line x1="93" y1="132" x2="93" y2="84" className="d-lead" />
      <Gap x={93} y={68} n={6} />
      {/* reservoir */}
      <rect x="106" y="80" width="120" height="130" rx="8" className="d-water" />
      <Label x={166} y={150} anchor="middle">reservoir</Label>
      <text x={166} y={232} textAnchor="middle" className="d-note">sand and mud settle here</text>
      <line x1="226" y1="145" x2="246" y2="145" className="d-flow" markerEnd="url(#salt-arrow)" />
      {/* evaporation ponds */}
      {ponds.map((i) => (
        <rect key={i} x={252 + i * 58} y={92 + i * 8} width="50" height={106 - i * 16} rx="6" className="d-water" style={{ opacity: 1 - i * 0.18 }} />
      ))}
      <line x1="333" y1="90" x2="333" y2="60" className="d-lead" />
      <Gap x={333} y={44} n={7} />
      <line x1="418" y1="145" x2="438" y2="145" className="d-flow" markerEnd="url(#salt-arrow)" />
      {/* crystallising pans */}
      <rect x="444" y="110" width="44" height="70" rx="5" className="d-salt" />
      <rect x="494" y="110" width="44" height="70" rx="5" className="d-salt" />
      <line x1="491" y1="180" x2="491" y2="216" className="d-lead" />
      <Gap x={491} y={232} n={8} />
      <line x1="540" y1="145" x2="560" y2="145" className="d-flow" markerEnd="url(#salt-arrow)" />
      {/* heaps */}
      <polygon points="566,170 596,118 626,170" className="d-salt" />
      <polygon points="604,170 634,124 664,170" className="d-salt" />
      <line x1="615" y1="118" x2="615" y2="86" className="d-lead" />
      <Gap x={615} y={70} n={9} />
      <text x={340} y={278} textAnchor="middle" className="d-note">water flows from left to right as it evaporates</text>
    </svg>
  );
}

const DIAGRAMS: Record<string, { title: string; draw: () => ReactNode }> = {
  "rain-harvest": { title: "A rainwater harvesting system", draw: RainHarvest },
  "salt-works": { title: "A solar salt works", draw: SaltWorks },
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
