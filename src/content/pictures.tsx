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
};

function draw(id: string): ReactNode | undefined {
  const [kind, a, b] = id.split("-");
  if (kind === "clock") return clock(Number(a), Number(b));
  if (kind === "day") return day(a);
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
