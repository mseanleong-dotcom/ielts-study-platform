import type { ReactNode } from "react";

/** Simple drawings for picture questions. Ids like "clock-7-15" and "day-Tue" are drawn from their values. */

const INK = "#14295E";
const line = { fill: "none", stroke: INK, strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function clock(h: number, m: number): ReactNode {
  const hand = (turn: number, length: number) => {
    const a = turn * 2 * Math.PI;
    return { x2: (60 + length * Math.sin(a)).toFixed(1), y2: (60 - length * Math.cos(a)).toFixed(1) };
  };
  return (
    <>
      <circle cx={60} cy={60} r={50} fill="#fff" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = ((i + 1) / 12) * 2 * Math.PI;
        return (
          <text key={i} x={(60 + 39 * Math.sin(a)).toFixed(1)} y={(60 - 39 * Math.cos(a) + 4.5).toFixed(1)} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK}>
            {i + 1}
          </text>
        );
      })}
      <line x1={60} y1={60} {...hand(((h % 12) + m / 60) / 12, 20)} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={60} y1={60} {...hand(m / 60, 31)} stroke="#C2410C" strokeWidth={4} strokeLinecap="round" />
      <circle cx={60} cy={60} r={4} fill={INK} />
    </>
  );
}

function day(name: string): ReactNode {
  return (
    <>
      <rect x={16} y={22} width={88} height={82} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
      <path d="M16 46V30a8 8 0 0 1 8-8h72a8 8 0 0 1 8 8v16z" fill="#FF6B1A" stroke={INK} strokeWidth={4} />
      <path d="M38 14v16M82 14v16" {...line} />
      <text x={60} y={86} textAnchor="middle" fontSize={32} fontWeight={800} fill={INK}>{name}</text>
    </>
  );
}

function cloud(fill: string): ReactNode {
  return <path d="M30 70c-24 0-22-32 2-31 4-26 44-28 50-5 26-6 36 36 10 36z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
}

/** A crossroads seen from above, with the way to go. */
function way(turn: string): ReactNode {
  const to = { left: "M60 102V60H26M38 48L24 60l14 12", right: "M60 102V60h34M82 48l14 12-14 12", straight: "M60 102V24M48 36l12-14 12 14" }[turn];
  return to && (
    <>
      <rect x={6} y={6} width={108} height={108} rx={8} fill="#BFE3C5" stroke={INK} strokeWidth={4} />
      <path d="M44 8v104M76 8v104M8 44h104M8 76h104" stroke={INK} strokeWidth={3} />
      <path d="M46 8h28v104H46zM8 46h104v28H8z" fill="#fff" />
      <path d={to} {...line} stroke="#E0442E" strokeWidth={8} />
    </>
  );
}

/** Three shops in a row: a cinema (film), a café (cup) and a bookshop (book) at the given place. */
function row(place: number): ReactNode {
  const shops = ["film", "cup"];
  shops.splice(place - 1, 0, "book");
  return shops.map((shop, i) => (
    <g key={shop} transform={`translate(${3 + i * 39} 0)`}>
      <path d="M2 100V40h32v60z" fill={{ film: "#8FB4FF", cup: "#FFB3A0", book: "#FFD23F" }[shop]} stroke={INK} strokeWidth={3} />
      <path d="M0 40l5-14h26l5 14z" fill="#fff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M12 100V80h12v20" fill="#fff" stroke={INK} strokeWidth={3} />
      {shop === "film" && <path d="M7 50h15v16H7zM22 56l8-5v14l-8-5z" fill="#fff" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />}
      {shop === "cup" && <path d="M8 52h15v8c0 8-15 8-15 0zM23 54c7 0 7 7 0 7" fill="#fff" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />}
      {shop === "book" && <path d="M18 54c-4-4-8-4-12-2v14c4-2 8-2 12 2 4-4 8-4 12-2V52c-4-2-8-2-12 2zM18 54v14" fill="#fff" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />}
    </g>
  ));
}

function temperature(degrees: string): ReactNode {
  const top = 82 - Number(degrees) * 1.6;
  return (
    <>
      <path d="M20 86V22a12 12 0 0 1 24 0v64a18 18 0 1 1-24 0z" fill="#fff" stroke={INK} strokeWidth={4} />
      <path d={`M32 98V${top}`} stroke="#E0442E" strokeWidth={9} strokeLinecap="round" /><circle cx={32} cy={98} r={10} fill="#E0442E" />
      <text x={84} y={72} textAnchor="middle" fontSize={34} fontWeight={800} fill={INK}>{degrees}°</text>
    </>
  );
}

const DRAWINGS: Record<string, ReactNode> = {
  egg: (
    <>
      <path d="M58 20c20-6 28 12 38 22s14 30-2 40-22 18-42 14-34-8-38-28 8-24 18-32 12-12 26-16z" fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={58} cy={58} r={18} fill="#FFD23F" stroke={INK} strokeWidth={4} />
    </>
  ),
  banana: (
    <>
      <path d="M30 22c-2 40 22 68 66 64 6-1 6-9 0-11C70 70 48 52 42 20c-2-6-12-5-12 2z" fill="#FFD23F" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M36 17l-2-8M98 84l8 3" {...line} strokeWidth={7} />
    </>
  ),
  cereal: (
    <>
      <path d="M82 50l24-34" {...line} strokeWidth={6} />
      <ellipse cx={60} cy={56} rx={46} ry={13} fill="#fff" stroke={INK} strokeWidth={4} />
      {[[36, 55], [48, 60], [58, 52], [70, 60], [80, 54], [46, 51]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4} fill="#FFD23F" stroke={INK} strokeWidth={2} />)}
      <path d="M14 58c2 28 20 44 46 44s44-16 46-44c-8 16-84 16-92 0z" fill="#8FB4FF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </>
  ),
  walk: (
    <>
      <path d="M36 38a32 26 0 0 1 64 0c-6-5-12-5-16 0-5-5-11-5-16 0-5-5-11-5-16 0-4-5-10-5-16 0z" fill="#FF6B1A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M68 38v28" {...line} />
      <circle cx={48} cy={48} r={8} fill="#FFD23F" stroke={INK} strokeWidth={4} />
      <path d="M46 58l-2 24M46 63l22 3M45 64L32 76M44 82l14 11 2 15M44 82L36 96l-14 8" {...line} strokeWidth={5} />
      <path d="M16 26l-4 10M24 48l-4 10M106 50l-4 10M100 72l-4 10M12 66l-4 10" {...line} stroke="#3D5A99" strokeWidth={3} />
    </>
  ),
  bike: (
    <>
      <circle cx={30} cy={78} r={20} fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={90} cy={78} r={20} fill="#fff" stroke={INK} strokeWidth={4} />
      <path d="M30 78l16-32h32L58 78H30M58 78L44 40M90 78L76 34h12M36 40h16" {...line} stroke="#C2410C" strokeWidth={5} />
    </>
  ),
  bus: (
    <>
      <rect x={10} y={26} width={100} height={62} rx={9} fill="#FFD23F" stroke={INK} strokeWidth={4} />
      {[18, 40, 62].map((x) => <rect key={x} x={x} y={36} width={17} height={18} rx={2} fill="#fff" stroke={INK} strokeWidth={3} />)}
      <rect x={85} y={36} width={17} height={50} rx={2} fill="#fff" stroke={INK} strokeWidth={3} />
      <circle cx={32} cy={90} r={10} fill="#fff" stroke={INK} strokeWidth={5} />
      <circle cx={72} cy={90} r={10} fill="#fff" stroke={INK} strokeWidth={5} />
    </>
  ),
  ball: (
    <>
      <circle cx={60} cy={60} r={46} fill="#FF8A3D" stroke={INK} strokeWidth={4} />
      <path d="M60 14v92M14 60h92M28 28c18 18 18 46 0 64M92 28c-18 18-18 46 0 64" {...line} strokeWidth={3.5} />
    </>
  ),
  guitar: (
    <g transform="rotate(40 60 60)">
      <rect x={55} y={2} width={10} height={56} fill="#fff" stroke={INK} strokeWidth={3} />
      <rect x={51} y={-8} width={18} height={14} rx={3} fill={INK} />
      <path d="M60 48c14 0 19 8 16 17-2 6 9 10 9 24 0 17-11 25-25 25s-25-8-25-25c0-14 11-18 9-24-3-9 2-17 16-17z" fill="#FF8A3D" stroke={INK} strokeWidth={4} />
      <circle cx={60} cy={76} r={8} fill={INK} />
      <path d="M50 98h20" {...line} />
      <path d="M58 4v92M62 4v92" stroke={INK} strokeWidth={1} />
    </g>
  ),
  book: (
    <>
      <path d="M60 32c-14-11-32-11-48-6v64c16-5 34-5 48 6 14-11 32-11 48-6V26c-16-5-34-5-48 6z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M60 32v64M22 42c9-2 19-1 28 4M22 56c9-2 19-1 28 4M22 70c9-2 19-1 28 4M98 42c-9-2-19-1-28 4M98 56c-9-2-19-1-28 4M98 70c-9-2-19-1-28 4" {...line} strokeWidth={3} />
    </>
  ),
  castle: (
    <>
      <path d="M12 104V38h12v10h12V38h12v18h24V38h12v10h12V38h12v66z" fill="#D5D9E4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M48 104V82c0-16 24-16 24 0v22z" fill="#5B6B92" stroke={INK} strokeWidth={4} />
      <path d="M60 56V16l24 9-24 9" fill="#FF6B1A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </>
  ),
  museum: (
    <>
      <path d="M12 46l48-30 48 30z" fill="#FFD23F" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M18 46h84v46H18z" fill="#FFF1B8" stroke={INK} strokeWidth={4} />
      {[24, 46, 66, 88].map((x) => <rect key={x} x={x} y={48} width={9} height={44} fill="#fff" stroke={INK} strokeWidth={3} />)}
      <path d="M10 92h100v13H10z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </>
  ),
  hospital: (
    <>
      <path d="M20 104V18h80v86z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M53 26h14v11h11v14H67v11H53V51H42V37h11z" fill="#E0442E" stroke={INK} strokeWidth={3} />
      <path d="M50 104V76h20v28zM28 72h14v16H28zM78 72h14v16H78z" fill="#8FB4FF" stroke={INK} strokeWidth={4} />
    </>
  ),
  bridge: (
    <>
      <path d="M6 84h108v24H6z" fill="#8FB4FF" stroke={INK} strokeWidth={4} />
      <path d="M6 62c30-30 78-30 108 0v32H92c-4-24-60-24-64 0H6z" fill="#FF8A3D" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M6 50c30-30 78-30 108 0M32 37v12M60 30v12M88 37v12" {...line} />
    </>
  ),
  fountain: (
    <>
      <path d="M60 80V34M60 34c-6-20-30-16-30 14M60 34c6-20 30-16 30 14M60 34V14" {...line} stroke="#5E93E8" strokeWidth={6} />
      <path d="M34 62h52l-10 12H44z" fill="#D5D9E4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M54 74h12v14H54zM10 86h100l-8 20H18z" fill="#D5D9E4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </>
  ),
  gate: (
    <>
      <circle cx={60} cy={44} r={24} fill="#7CC48A" stroke={INK} strokeWidth={4} />
      <path d="M8 104V34h16v70zM96 104V34h16v70z" fill="#C68A5B" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M24 58h72M24 94h72M36 52v50M48 52v50M60 52v50M72 52v50M84 52v50" {...line} strokeWidth={5} />
    </>
  ),
  sun: (
    <>
      <circle cx={60} cy={60} r={25} fill="#FFD23F" stroke={INK} strokeWidth={4} />
      <path d="M60 10v14M60 96v14M10 60h14M96 60h14M25 25l10 10M85 85l10 10M95 25L85 35M35 85L25 95" {...line} stroke="#FF6B1A" strokeWidth={6} />
    </>
  ),
  rain: <>{cloud("#8FB4FF")}<path d="M38 80l-7 20M60 80l-7 20M82 80l-7 20" {...line} stroke="#3D5A99" strokeWidth={6} /></>,
  snow: <>{cloud("#fff")}{[[34, 84], [60, 84], [86, 84], [46, 102], [74, 102]].map(([x, y]) => <path key={x} d={`M${x - 7} ${y}h14M${x} ${y - 7}v14M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`} {...line} stroke="#5E93E8" strokeWidth={2.5} />)}</>,
  fog: (
    <>
      <path d="M8 88l30-48 20 28 16-22 38 42z" fill="#7CC48A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M6 54h70M36 68h78M8 82h84M28 96h82" {...line} stroke="#fff" strokeWidth={11} />
      <path d="M6 54h70M36 68h78M8 82h84M28 96h82" {...line} stroke="#8E9BBB" strokeWidth={7} />
    </>
  ),
  wind: <path d="M10 46h62c18 0 18-26 2-24M10 64h84c20 0 20 26 2 24M10 82h46c16 0 16 22 2 20" {...line} stroke="#5E93E8" strokeWidth={7} />,
  umbrella: (
    <>
      <path d="M12 60c4-60 92-60 96 0-8-9-16-9-24 0-8-9-16-9-24 0-8-9-16-9-24 0-8-9-16-9-24 0z" fill="#FF6B1A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M60 14V8M60 60v36c0 14-18 14-18 2" {...line} strokeWidth={5} />
    </>
  ),
  scarf: (
    <>
      <path d="M28 26c18 14 46 14 64 0l8 18c-22 20-58 20-80 0z" fill="#FF8A3D" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M62 50l24-6 8 56-24 5z" fill="#FF8A3D" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M66 66l23-5M69 84l23-5M74 105l2 8M83 103l2 8M92 101l2 8" {...line} />
    </>
  ),
  cap: (
    <>
      <path d="M22 72c0-56 66-56 66 0z" fill="#5E93E8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M22 72h66c16 0 24 6 24 14-20-6-60-6-90-2z" fill="#3D5A99" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M55 30v42" {...line} strokeWidth={3} /><circle cx={55} cy={28} r={4} fill={INK} />
    </>
  ),
  farm: (
    <>
      <path d="M4 92h112v20H4z" fill="#7CC48A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M14 92V52l26-24 26 24v40z" fill="#E0442E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M28 92V64h24v28M28 64l24 28M52 64L28 92" {...line} stroke="#fff" /><path d="M28 92V64h24v28z" {...line} strokeWidth={3} />
      <path d="M76 92V34c0-16 26-16 26 0v58z" fill="#D5D9E4" stroke={INK} strokeWidth={4} /><path d="M76 50h26M76 70h26" {...line} strokeWidth={3} />
    </>
  ),
  flats: (
    <>
      <rect x={30} y={8} width={60} height={104} rx={3} fill="#FFE3D1" stroke={INK} strokeWidth={4} />
      {[18, 36, 54, 72].map((y) => [40, 55, 70].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width={10} height={11} fill="#8FB4FF" stroke={INK} strokeWidth={2.5} />))}
      <rect x={52} y={92} width={16} height={20} fill="#3D5A99" stroke={INK} strokeWidth={3} /><path d="M8 112h104" {...line} />
    </>
  ),
  houseboat: (
    <>
      <path d="M0 84h120v32H0z" fill="#8FB4FF" /><path d="M24 74V42h64v32z" fill="#FFD23F" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M18 42h76" {...line} strokeWidth={6} /><path d="M34 52h12v12H34zM54 52h12v12H54z" fill="#fff" stroke={INK} strokeWidth={3} /><path d="M74 74V52h9v22" fill="#fff" stroke={INK} strokeWidth={3} />
      <path d="M78 40V24h8v16" fill="#5B6B92" stroke={INK} strokeWidth={3} /><path d="M6 74h108l-14 24H20z" fill="#C2410C" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M6 108c8-6 14-6 22 0s14 6 22 0 14-6 22 0 14 6 22 0 14-6 20 0" {...line} stroke="#fff" />
    </>
  ),
  sofa: (
    <>
      <path d="M22 62V44c0-8 6-12 12-12h52c6 0 12 4 12 12v18z" fill="#7CC48A" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M60 32v34" {...line} strokeWidth={3} />
      <path d="M26 66h68v16H26z" fill="#BFE3C5" stroke={INK} strokeWidth={4} /><path d="M8 58c0-10 18-10 18 0v24h68V58c0-10 18-10 18 0v36H8z" fill="#7CC48A" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M20 94v10M100 94v10" {...line} strokeWidth={6} />
    </>
  ),
  mirror: (
    <>
      <ellipse cx={60} cy={60} rx={36} ry={48} fill="#C68A5B" stroke={INK} strokeWidth={4} /><ellipse cx={60} cy={60} rx={26} ry={38} fill="#DCEBFF" stroke={INK} strokeWidth={4} />
      <path d="M48 62l20-26M52 78l24-32" {...line} stroke="#fff" strokeWidth={6} />
    </>
  ),
  lamp: (
    <>
      <path d="M36 14h48l16 40H20z" fill="#FFD23F" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M60 54v46" {...line} strokeWidth={6} /><path d="M36 108c0-12 48-12 48 0z" fill="#5E93E8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M78 56v16" {...line} strokeWidth={3} /><circle cx={78} cy={76} r={4} fill={INK} />
    </>
  ),
};

function draw(id: string): ReactNode | undefined {
  const [kind, a, b] = id.split("-");
  if (kind === "clock") return clock(Number(a), Number(b));
  if (kind === "day") return day(a);
  if (kind === "way") return way(a);
  if (kind === "row") return row(Number(a));
  if (kind === "temp") return temperature(a);
  return DRAWINGS[id];
}

export const hasPicture = (id: string) => draw(id) !== undefined;

export function Picture({ id, label }: { id: string; label: string }) {
  return (
    <svg className="pic" viewBox="0 0 120 120" role="img" aria-label={label}>
      {draw(id)}
    </svg>
  );
}
