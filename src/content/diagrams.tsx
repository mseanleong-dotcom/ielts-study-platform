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

/** Pencil making as a five-stage flow: gaps 6 to 9. */
function PencilProcess() {
  const xs = [20, 150, 280, 410, 540];
  return (
    <svg viewBox="0 0 660 220" role="img" aria-label="How pencils are made, five stages with four numbered gaps to label">
      <defs>
        <marker id="pencil-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" className="d-arrowhead" />
        </marker>
      </defs>
      {xs.map((x) => <rect key={x} x={x} y={70} width={100} height={70} rx="8" className="d-shape" />)}
      {xs.slice(0, 4).map((x) => <line key={x} x1={x + 102} y1={105} x2={x + 128} y2={105} className="d-flow" markerEnd="url(#pencil-arrow)" />)}
      <text x={70} y={100} textAnchor="middle" className="d-label">graphite +</text>
      <Gap x={70} y={120} n={6} />
      <text x={200} y={100} textAnchor="middle" className="d-label">baked in a</text>
      <Gap x={200} y={120} n={7} />
      <text x={330} y={100} textAnchor="middle" className="d-label">cut into</text>
      <Gap x={330} y={120} n={8} />
      <text x={460} y={100} textAnchor="middle" className="d-label">leads laid</text>
      <text x={460} y={122} textAnchor="middle" className="d-label">in grooves</text>
      <text x={590} y={100} textAnchor="middle" className="d-label">shaped and</text>
      <Gap x={590} y={120} n={9} />
      <text x={70} y={170} textAnchor="middle" className="d-note">mixed with water</text>
      <text x={200} y={170} textAnchor="middle" className="d-note">rods hardened</text>
      <text x={330} y={170} textAnchor="middle" className="d-note">wood prepared</text>
      <text x={460} y={170} textAnchor="middle" className="d-note">glued, then closed</text>
      <text x={590} y={170} textAnchor="middle" className="d-note">finished pencils</text>
    </svg>
  );
}

/** A safety bicycle seen from the side: gaps 1 to 4. */
function Bicycle() {
  return (
    <svg viewBox="0 0 620 330" role="img" aria-label="A safety bicycle with four numbered parts to label">
      <circle cx="150" cy="220" r="80" className="d-tyre" />
      <circle cx="150" cy="220" r="68" className="d-rim" />
      <circle cx="450" cy="220" r="80" className="d-tyre" />
      <circle cx="450" cy="220" r="68" className="d-rim" />
      <polyline points="150,220 290,220 250,110 150,220" className="d-frame" />
      <polyline points="290,220 420,120 250,110" className="d-frame" />
      <line x1="420" y1="120" x2="450" y2="220" className="d-frame" />
      <line x1="250" y1="110" x2="240" y2="88" className="d-frame" />
      <rect x="214" y="78" width="54" height="12" rx="6" className="d-metal" />
      <line x1="420" y1="120" x2="412" y2="88" className="d-frame" />
      <line x1="396" y1="86" x2="436" y2="86" className="d-frame" />
      <circle cx="290" cy="220" r="20" className="d-metal" />
      <path d="M150 208 L290 200 M150 232 L290 240" className="d-chain" />
      <line x1="290" y1="220" x2="306" y2="258" className="d-frame" />
      <rect x="294" y="256" width="26" height="8" rx="3" className="d-metal" />
      <Label x={424} y={74} anchor="middle">handlebars</Label>
      <Label x={290} y={186} anchor="middle">chainwheel</Label>
      <line x1="205" y1="203" x2="98" y2="128" className="d-lead" />
      <Gap x={86} y={118} n={1} />
      <line x1="241" y1="78" x2="241" y2="46" className="d-lead" />
      <Gap x={241} y={32} n={2} />
      <line x1="530" y1="220" x2="572" y2="220" className="d-lead" />
      <Gap x={590} y={220} n={3} />
      <line x1="320" y1="258" x2="360" y2="276" className="d-lead" />
      <Gap x={378} y={278} n={4} />
      <line x1="10" y1="302" x2="610" y2="302" className="d-ground" />
    </svg>
  );
}


/** A lettered place on a plan, for listening map labelling. */
function Spot({ x, y, l }: { x: number; y: number; l: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="14" className="d-gap" />
      <text x={x} y={y + 5} textAnchor="middle" className="d-gapn">{l}</text>
    </g>
  );
}

function North({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y - 16} L${x + 7} ${y + 4} L${x} ${y} L${x - 7} ${y + 4} Z`} className="d-arrowhead" />
      <text x={x} y={y + 20} textAnchor="middle" className="d-label">N</text>
    </g>
  );
}

/** Walled garden for the map labelling lesson. Entrance at the bottom; letters A to F. */
function GardenPlan() {
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Plan of a walled garden with places lettered A to F. The entrance is at the bottom middle and a fountain is in the centre.">
      <rect x="30" y="20" width="500" height="300" rx="6" className="d-grass" />
      <path d="M280 320 V40" className="d-walk" />
      <path d="M60 170 H500" className="d-walk" />
      <circle cx="280" cy="170" r="28" className="d-pond" />
      <Label x={280} y={216} anchor="middle">fountain</Label>
      <rect x="250" y="316" width="60" height="10" className="d-gate" />
      <Label x={280} y={348} anchor="middle">Entrance</Label>
      <Spot x={110} y={280} l="A" />
      <Spot x={110} y={70} l="B" />
      <Spot x={280} y={50} l="C" />
      <Spot x={450} y={70} l="D" />
      <Spot x={360} y={140} l="E" />
      <Spot x={450} y={280} l="F" />
      <North x={505} y={52} />
    </svg>
  );
}

/** Nature reserve for Full Listening Test 1, Part 2. Main gate at the bottom; letters A to I. */
function ReservePlan() {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label="Map of a nature reserve with places lettered A to I. The main gate is at the bottom, a path runs north to a lake, and a cross path runs east to west.">
      <rect x="20" y="20" width="600" height="340" rx="8" className="d-grass" />
      <rect x="30" y="300" width="150" height="54" rx="4" className="d-shape" />
      <Label x={105} y={332} anchor="middle">car park</Label>
      <path d="M320 360 V170" className="d-walk" />
      <path d="M90 240 H560" className="d-walk" />
      <path d="M180 330 H320" className="d-walk thin" />
      <ellipse cx="320" cy="110" rx="130" ry="58" className="d-pond" />
      <Label x={320} y={115} anchor="middle">lake</Label>
      <rect x="290" y="356" width="60" height="10" className="d-gate" />
      <Label x={320} y={390} anchor="middle">Main gate</Label>
      <Spot x={260} y={300} l="A" />
      <Spot x={385} y={320} l="B" />
      <Spot x={260} y={210} l="C" />
      <Spot x={380} y={270} l="D" />
      <Spot x={570} y={205} l="E" />
      <Spot x={70} y={205} l="F" />
      <Spot x={160} y={110} l="G" />
      <Spot x={480} y={110} l="H" />
      <Spot x={320} y={36} l="I" />
      <North x={590} y={52} />
    </svg>
  );
}

/** Museum ground floor for Full Listening Test 3, Part 2. Entrance at the bottom; letters A to H. */
function MuseumPlan() {
  const rooms: [number, number, number, number, string][] = [
    [50, 280, 130, 80, "A"],
    [470, 280, 120, 80, "B"],
    [50, 140, 110, 100, "C"],
    [50, 40, 110, 80, "D"],
    [230, 40, 180, 45, "E"],
    [480, 40, 110, 80, "F"],
    [480, 140, 110, 100, "G"],
    [390, 290, 60, 70, "H"],
  ];
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label="Ground floor plan of a museum with rooms lettered A to H. The entrance and reception are at the bottom and the main gallery is in the middle.">
      <rect x="40" y="30" width="560" height="340" rx="4" className="d-shape" />
      {rooms.map(([x, y, w, h, l]) => (
        <g key={l}>
          <rect x={x} y={y} width={w} height={h} rx="3" className="d-room" />
          <Spot x={x + w / 2} y={y + h / 2} l={l} />
        </g>
      ))}
      <rect x="200" y="100" width="240" height="160" rx="4" className="d-gallery" />
      <Label x={320} y={185} anchor="middle">Main gallery</Label>
      <rect x="270" y="300" width="100" height="22" rx="4" className="d-metal" />
      <Label x={320} y={345} anchor="middle">Reception</Label>
      <rect x="290" y="366" width="60" height="10" className="d-gate" />
      <Label x={320} y={394} anchor="middle">Entrance</Label>
      <North x={618} y={52} />
    </svg>
  );
}

const DIAGRAMS: Record<string, { title: string; draw: () => ReactNode }> = {
  "pencil-process": { title: "How pencils are made", draw: PencilProcess },
  "bicycle": { title: "A safety bicycle", draw: Bicycle },
  "rain-harvest": { title: "A rainwater harvesting system", draw: RainHarvest },
  "salt-works": { title: "A solar salt works", draw: SaltWorks },
  "garden-plan": { title: "A walled garden", draw: GardenPlan },
  "reserve-plan": { title: "Hollin Water nature reserve", draw: ReservePlan },
  "museum-plan": { title: "Ashford Museum: ground floor", draw: MuseumPlan },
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
