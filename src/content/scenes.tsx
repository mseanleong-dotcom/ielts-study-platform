import type { ReactNode } from "react";
import { draw } from "./pictures";

/**
 * Drawings that go with the reading texts. They set the scene but must not give away an answer.
 * Every scene is 320 by 220.
 */

const INK = "#14295E";
const SKIN = ["#F7CFA8", "#E3AC7D", "#C68A5B"];
const s = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const line = { ...s, fill: "none" } as const;

type Person = { x: number; y: number; skin?: 0 | 1 | 2; shirt: string; hair: string; style: "short" | "long" | "bun" | "curly"; glasses?: boolean; children?: ReactNode };

/** Head and shoulders. x and y are the middle of the face; anything in `children` is drawn on top. */
function Person({ x, y, skin = 0, shirt, hair, style, glasses, children }: Person) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {style === "long" && <path d="M-26-4c0-34 52-34 52 0v36c0 6-52 6-52 0z" fill={hair} {...s} />}
      {style === "bun" && <circle cx={0} cy={-30} r={11} fill={hair} {...s} />}
      <path d="M-36 78c0-34 12-46 36-46s36 12 36 46z" fill={shirt} {...s} />
      <path d="M-7 18v14c0 7 14 7 14 0V18z" fill={SKIN[skin]} {...s} />
      <circle cx={0} cy={0} r={23} fill={SKIN[skin]} {...s} />
      {style === "curly" ? (
        <path d="M-23 0c-9-4-7-15 0-16-2-10 9-15 14-10 4-8 16-7 18 0 8-4 16 3 13 11 8 2 8 13 1 15-3-6-5-9-10-10-8 3-20 3-27 0-5 2-7 5-9 10z" fill={hair} {...s} />
      ) : (
        <path d="M-23 1c-4-36 50-36 46 0-3-7-6-11-11-13-9 5-20 5-27 1-4 3-6 6-8 12z" fill={hair} {...s} />
      )}
      <circle cx={-8} cy={3} r={2.4} fill={INK} />
      <circle cx={8} cy={3} r={2.4} fill={INK} />
      {glasses && <path d="M-15 3a7 7 0 1 0 14 0a7 7 0 1 0-14 0M1 3a7 7 0 1 0 14 0a7 7 0 1 0-14 0" {...line} strokeWidth={2} />}
      <path d="M-7 11c4 5 10 5 14 0" {...line} strokeWidth={2.5} />
      {children}
    </g>
  );
}

const Sun = ({ x, y, r = 18 }: { x: number; y: number; r?: number }) => <circle cx={x} cy={y} r={r} fill="#FFD23F" {...s} />;

/** About 60 wide and 28 high, with its bottom left corner at x, y. */
const Cloud = ({ x, y, fill = "#fff" }: { x: number; y: number; fill?: string }) => (
  <path transform={`translate(${x} ${y})`} d="M8 0c-14 0-12-18 2-17 2-14 24-15 28-3 14-4 22 20 8 20z" fill={fill} {...s} />
);

const Tree = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0v-30" {...line} stroke="#8A5A36" strokeWidth={9} />
    <circle cx={0} cy={-46} r={24} fill="#7CC48A" {...s} />
  </g>
);

/** Slanting rain in a box. */
const Rain = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <path d={Array.from({ length: Math.floor(w / 26) * Math.floor(h / 26) }, (_, i) => `M${x + (i % Math.floor(w / 26)) * 26 + (Math.floor(i / Math.floor(w / 26)) % 2) * 13} ${y + Math.floor(i / Math.floor(w / 26)) * 26}l-5 12`).join("")} {...line} stroke="#3D5A99" />
);

/** A sheet of paper or a sign with lines of writing. */
const Notice = ({ x, y, w, h, fill = "#fff" }: { x: number; y: number; w: number; h: number; fill?: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={5} fill={fill} {...s} />
    {Array.from({ length: Math.floor((h - 14) / 14) }, (_, i) => <path key={i} d={`M${x + 12} ${y + 17 + i * 14}h${(w - 24) * (i % 2 ? 0.65 : 1)}`} {...line} />)}
  </g>
);

const Ground = ({ y, fill = "#7CC48A" }: { y: number; fill?: string }) => <path d={`M0 ${y}h320v${220 - y}H0z`} fill={fill} {...s} />;
const Back = ({ fill }: { fill: string }) => <rect width={320} height={220} fill={fill} />;

/** A small picture from pictures.tsx, with its top left corner at x, y. */
const Small = ({ id, x, y, size }: { id: string; x: number; y: number; size: number }) => <g transform={`translate(${x} ${y}) scale(${size / 120})`}>{draw(id)}</g>;

/** Four small scenes in a square, each drawn in a box of 160 by 110. */
const Four = ({ fills, children }: { fills: [string, string, string, string]; children: [ReactNode, ReactNode, ReactNode, ReactNode] }) => (
  <>
    {children.map((child, i) => (
      <svg key={i} x={(i % 2) * 160} y={Math.floor(i / 2) * 110} width={160} height={110} viewBox="0 0 160 110"><rect width={160} height={110} fill={fills[i]} />{child}</svg>
    ))}
    <path d="M160 0v220M0 110h320" {...line} stroke="#fff" strokeWidth={6} />
  </>
);

/** Shop front stripes, w wide, in steps of 20. */
const Awning = ({ x, y, w, fill }: { x: number; y: number; w: number; fill: string }) => (
  <g>{Array.from({ length: w / 20 }, (_, i) => <path key={i} d={`M${x + i * 20} ${y}h20v18c0 9-20 9-20 0z`} fill={i % 2 ? "#fff" : fill} {...s} />)}</g>
);

const Flower = ({ x, y, fill, stem = 34 }: { x: number; y: number; fill: string; stem?: number }) => (
  <g transform={`translate(${x} ${y})`}><path d={`M0 0v${stem}`} {...line} stroke="#2E8B57" strokeWidth={4} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={0} cy={-7} r={5.5} fill={fill} {...s} strokeWidth={2} transform={`rotate(${a})`} />)}<circle r={4.5} fill="#FFD23F" {...s} strokeWidth={2} /></g>
);

/** A whole person, walking, about 100 high. x and y are the middle of the face. */
const Walker = ({ x, y, ...p }: Person) => (
  <g transform={`translate(${x} ${y}) scale(.56)`}><path d="M-10 74l-12 50M10 74l14 48" {...line} strokeWidth={14} /><Person x={0} y={0} {...p} /></g>
);

/** Someone on a bike. x and y are the middle of the bike, between the wheels. */
const Rider = ({ x, y, ...p }: Person) => (
  <g transform={`translate(${x} ${y}) scale(.6)`}><circle cx={-32} cy={10} r={24} fill="#fff" {...s} /><circle cx={34} cy={10} r={24} fill="#fff" {...s} /><path d="M-32 10l16-34h36L4 10h-36M4 10l-20-42M34 10L20-40h16" {...line} stroke="#3D5A99" strokeWidth={6} /><path d="M-12-34l22 18-6 26" {...line} strokeWidth={13} /><g transform="translate(-8 -98) scale(.86)"><Person x={0} y={0} {...p} /></g><path d="M8-58l24 20" {...line} strokeWidth={13} /><path d="M8-58l24 20" {...line} stroke={p.shirt} strokeWidth={8} /></g>
);

/** A row of town buildings standing on y = 124. */
const Shops = () => (
  <g>
    {([[0, 58, 62, "#FFE9A8"], [58, 46, 78, "#FFB3A0"], [104, 40, 54, "#BFE3C5"], [180, 44, 58, "#D9C8F0"], [224, 48, 80, "#FFE3D1"], [272, 48, 64, "#FFE9A8"]] as const).map(([x, w, h, fill]) => <g key={x}><path d={`M${x} 124v-${h}h${w}v${h}z`} fill={fill} {...s} /><path d={`M${x + 8} ${134 - h}h12v14h-12zM${x + w - 20} ${134 - h}h12v14h-12z`} fill="#8FB4FF" {...s} strokeWidth={2} /><path d={`M${x + 8} 124v-22h${w - 16}v22`} fill="#CFE3FF" {...s} strokeWidth={2} /></g>)}
  </g>
);

const ClockTower = () => (
  <g><path d="M144 124V44h36v80z" fill="#C68A5B" {...s} /><path d="M138 44l24-34 24 34z" fill="#5B6B92" {...s} /><circle cx={162} cy={62} r={12} fill="#fff" {...s} /><path d="M162 62v-7M162 62h5" {...line} strokeWidth={2.5} /><path d="M154 124v-24c0-10 16-10 16 0v24z" fill="#5B6B92" {...s} /></g>
);

/** A car about 58 wide, with the bottom of its wheels at y. */
const Car = ({ x, y, fill }: { x: number; y: number; fill: string }) => (
  <g transform={`translate(${x} ${y})`}><path d="M0-6v-14c0-4 6-6 10-6l8-12h22l10 12c6 0 8 4 8 8v12z" fill={fill} {...s} /><path d="M16-26l5-8h16l7 8z" fill="#CFE3FF" {...s} strokeWidth={2} />{[14, 44].map((c) => <circle key={c} cx={c} cy={-6} r={6.5} fill="#3B3B3B" {...s} />)}</g>
);

/** A small sitting cat. x and y are the bottom middle. */
const Kitten = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}><path d="M10-6c14 2 14-12 8-16" {...line} strokeWidth={8} /><path d="M10-6c14 2 14-12 8-16" {...line} stroke="#C9CDD8" strokeWidth={4} /><path d="M-12 0c-2-22 26-22 24 0z" fill="#C9CDD8" {...s} strokeWidth={2.5} /><path d="M-12-24l-1-13 8 5h10l8-5-1 13c0 14-24 14-24 0z" fill="#C9CDD8" {...s} strokeWidth={2.5} /><circle cx={-5} cy={-24} r={1.8} fill={INK} /><circle cx={5} cy={-24} r={1.8} fill={INK} /><path d="M-2-20h4l-2 2z" fill="#E0442E" /></g>
);

const SCENES: Record<string, { label: string; art: ReactNode }> = {
  kitchen: {
    label: "A girl and her grandmother cooking together in a kitchen",
    art: (
      <>
        <rect width={320} height={220} fill="#FFF1B8" />
        <rect x={118} y={16} width={84} height={62} rx={4} fill="#BFD6FF" {...s} />
        <path d="M118 62l14-14v-14h12v20l12-8v-22h14v28l12-10v-12h20" {...line} strokeWidth={2} />
        <path d="M160 16v62M118 78h84" {...line} />
        <rect x={14} y={18} width={72} height={40} rx={4} fill="#FF8A3D" {...s} />
        <path d="M50 18v40M44 36v6M56 36v6" {...line} />
        <path d="M236 30h70M250 30v14M272 30v22M294 30v12" {...line} />
        <circle cx={250} cy={52} r={8} fill="#fff" {...s} />
        <path d="M264 52h16l-3 16h-10z" fill="#8FB4FF" {...s} />
        <path d="M294 42l-6 18h12z" fill="#fff" {...s} />
        <Person x={92} y={104} shirt="#8FB4FF" hair="#D5D9E4" style="bun" glasses />
        <Person x={228} y={112} shirt="#FF6B1A" hair="#2B2233" style="long" />
        <path d="M0 176h320v44H0z" fill="#fff" {...s} />
        <path d="M116 150h88c0 20-16 28-44 28s-44-8-44-28z" fill="#5B6B92" {...s} />
        <path d="M204 154l30-8" {...line} strokeWidth={7} />
        <path d="M126 150c4-9 14-9 18-3 5-8 16-8 20 0 6-7 16-5 18 3z" fill="#7CC48A" {...s} />
        <path d="M146 132c-6-8 6-10 0-18M168 130c-6-8 6-10 0-18" {...line} stroke="#3D5A99" />
        <path d="M34 196h40M40 190c0 10 28 10 28 0z" fill="#FFD23F" {...s} />
        <path d="M256 196c0-12 34-12 34 0z" fill="#FF8A3D" {...s} />
      </>
    ),
  },
  seaside: {
    label: "A boy in a small town by the sea, with boats and colourful houses",
    art: (
      <>
        <rect width={320} height={220} fill="#CFE3FF" />
        <circle cx={276} cy={36} r={18} fill="#FFD23F" {...s} />
        <path d="M0 96c40-34 90-46 150-30l40 40H0z" fill="#9FD3A8" {...s} />
        {[["#FF8A3D", 8, 72], ["#fff", 46, 58], ["#FFD23F", 84, 66], ["#FFB3A0", 122, 78]].map(([fill, x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path d="M0 14h36v46H0z" fill={String(fill)} {...s} />
            <path d="M-4 14L18-4l22 18z" fill="#C2410C" {...s} />
            <rect x={7} y={22} width={8} height={10} fill="#BFD6FF" {...s} strokeWidth={2} />
            <rect x={22} y={22} width={8} height={10} fill="#BFD6FF" {...s} strokeWidth={2} />
            <rect x={13} y={42} width={10} height={18} fill={INK} />
          </g>
        ))}
        <path d="M0 132h320v88H0z" fill="#5E93E8" {...s} />
        <path d="M20 156c8-6 16-6 24 0s16 6 24 0M60 190c8-6 16-6 24 0s16 6 24 0M262 182c8-6 16-6 24 0s16 6 24 0" {...line} stroke="#fff" />
        <path d="M120 164h62l-10 18h-42z" fill="#FF6B1A" {...s} />
        <path d="M148 164v-52l30 44h-30" fill="#fff" {...s} />
        <Person x={238} y={132} skin={1} shirt="#FFD23F" hair="#4A2C1A" style="curly" />
        <path d="M194 210h126v10H194z" fill="#E8D3A8" {...s} />
      </>
    ),
  },
  twins: {
    label: "A girl with a book and a boy with a tennis racket",
    art: (
      <>
        <rect width={320} height={220} fill="#FFE3D1" />
        <rect x={14} y={18} width={88} height={64} rx={3} fill="#fff" {...s} />
        <path d="M14 50h88" {...line} />
        {[["#FF6B1A", 20, 26], ["#8FB4FF", 32, 24], ["#FFD23F", 44, 28], ["#7CC48A", 58, 24], ["#14295E", 72, 27]].map(([fill, x, y]) => <rect key={x} x={Number(x)} y={Number(y)} width={10} height={50 - Number(y)} fill={String(fill)} {...s} strokeWidth={2} />)}
        {[["#FFD23F", 24, 58], ["#7CC48A", 38, 56], ["#FF8A3D", 52, 60], ["#8FB4FF", 82, 57]].map(([fill, x, y]) => <rect key={x} x={Number(x)} y={Number(y)} width={10} height={82 - Number(y)} fill={String(fill)} {...s} strokeWidth={2} />)}
        <rect x={214} y={16} width={86} height={66} rx={3} fill="#CFE3FF" {...s} />
        <path d="M257 16v66M214 49h86" {...line} />
        <Person x={104} y={110} skin={2} shirt="#8FB4FF" hair="#2B1B14" style="long" />
        <Person x={216} y={110} skin={2} shirt="#7CC48A" hair="#2B1B14" style="short" />
        <path d="M0 184h320v36H0z" fill="#E8D3A8" {...s} />
        <path d="M104 166c-12-8-28-8-42-3v42c14-5 30-5 42 3 12-8 28-8 42-3v-42c-14-5-30-5-42 3z" fill="#fff" {...s} />
        <path d="M104 166v42" {...line} />
        <g transform="translate(272 138) rotate(18)">
          <path d="M0 24v44" {...line} strokeWidth={8} />
          <ellipse cx={0} cy={0} rx={19} ry={25} fill="#fff" {...s} stroke="#C2410C" strokeWidth={5} />
          <path d="M-8-20v40M0-23v46M8-20v40M-16-9h32M-17 2h34M-15 12h30" {...line} strokeWidth={1.5} />
        </g>
        <circle cx={226} cy={198} r={10} fill="#D7F26B" {...s} />
      </>
    ),
  },
  fridge: {
    label: "A note on a fridge door",
    art: (
      <>
        <rect width={320} height={220} fill="#FFE3D1" />
        <path d="M0 196h320v24H0z" fill="#E8D3A8" {...s} />
        <rect x={96} y={12} width={128} height={190} rx={12} fill="#fff" {...s} />
        <path d="M96 76h128M112 40v22M112 92v44" {...line} strokeWidth={5} />
        <rect x={138} y={92} width={66} height={60} fill="#FFD23F" {...s} transform="rotate(-4 170 120)" />
        <path d="M148 110l42-3M149 121l42-3M150 132l28-2" {...line} strokeWidth={2.5} />
        <circle cx={170} cy={92} r={6} fill="#FF6B1A" {...s} />
        <path d="M20 128h60v68H20z" fill="#8FB4FF" {...s} />
        <path d="M34 128c0-24 32-24 32 0z" fill="#FF8A3D" {...s} />
        <path d="M244 140h62v56h-62z" fill="#8FB4FF" {...s} />
        <path d="M262 140v-26h22v26zM284 120c12-2 12 14 0 12" fill="#fff" {...s} />
      </>
    ),
  },
  pool: {
    label: "A person swimming in a pool",
    art: (
      <>
        <rect width={320} height={220} fill="#FFF1B8" />
        <path d="M0 72h320v148H0z" fill="#5E93E8" {...s} />
        <path d="M0 60h320v14H0z" fill="#fff" {...s} />
        {[116, 176].map((y) => <path key={y} d={`M0 ${y}h320`} {...line} stroke="#fff" strokeDasharray="14 12" strokeWidth={6} />)}
        <path d="M252 104V30c0-18 26-18 26 0M286 104V30c0-18 26-18 26 0M252 56h34M252 80h34" {...line} strokeWidth={5} />
        <path d="M92 150c20-34 46-36 62-12" fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" />
        <path d="M92 150c20-34 46-36 62-12" fill="none" stroke={SKIN[1]} strokeWidth={11} strokeLinecap="round" />
        <circle cx={176} cy={138} r={20} fill={SKIN[1]} {...s} />
        <path d="M156 136c0-28 40-28 40 0z" fill="#FF6B1A" {...s} />
        <path d="M176 142h18" {...line} strokeWidth={6} />
        <path d="M64 158c12-8 24-8 36 0s24 8 36 0 24-8 36 0 24 8 36 0" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        <path d="M22 40h52M22 40l-8 18M74 40l8 18" {...line} strokeWidth={5} />
      </>
    ),
  },
  "bus-stop": {
    label: "A girl standing at a bus stop",
    art: (
      <>
        <rect width={320} height={220} fill="#CFE3FF" />
        <path d="M14 180V96h30v84M44 180V70h34v110M250 180V84h32v96M282 180v-66h30v66" fill="#fff" {...s} />
        <path d="M0 178h320v42H0z" fill="#5B6B92" {...s} />
        <path d="M10 202h34M74 202h34M138 202h34M202 202h34M266 202h34" {...line} stroke="#FFD23F" strokeWidth={5} />
        <Person x={150} y={102} shirt="#FF6B1A" hair="#2B2233" style="long" />
        <path d="M96 42h122l12 16H84z" fill="#FFD23F" {...s} />
        <path d="M94 58v122M220 58v122" {...line} strokeWidth={5} />
        <path d="M242 180V48" {...line} strokeWidth={5} />
        <rect x={226} y={20} width={56} height={34} rx={6} fill="#FF6B1A" {...s} />
        <rect x={236} y={27} width={36} height={16} rx={3} fill="#fff" {...s} strokeWidth={2} />
        <circle cx={243} cy={46} r={4} fill={INK} />
        <circle cx={265} cy={46} r={4} fill={INK} />
      </>
    ),
  },
  easel: {
    label: "A painting on an easel, with paints and brushes",
    art: (
      <>
        <rect width={320} height={220} fill="#FFF1B8" />
        <path d="M0 192h320v28H0z" fill="#E8D3A8" {...s} />
        <path d="M112 206l38-190M208 206L170 16M160 150v60" {...line} strokeWidth={7} />
        <rect x={92} y={36} width={136} height={104} fill="#CFE3FF" {...s} />
        <circle cx={202} cy={60} r={11} fill="#FFD23F" {...s} />
        <path d="M92 118l38-46 28 30 16-16 54 40v14H92z" fill="#7CC48A" {...s} />
        <path d="M84 140h152v10H84z" fill="#C68A5B" {...s} />
        <path d="M244 168c0-22 62-24 62 2 0 20-22 8-24 18s-38 6-38-20z" fill="#fff" {...s} />
        <circle cx={258} cy={166} r={5} fill="#FF6B1A" /><circle cx={274} cy={160} r={5} fill="#5E93E8" /><circle cx={291} cy={164} r={5} fill="#FFD23F" />
        <path d="M36 150l-8-46M48 150V92M60 150l10-42" {...line} strokeWidth={5} />
        <path d="M26 150h46l-6 42H32z" fill="#FF8A3D" {...s} />
      </>
    ),
  },
  basketball: {
    label: "A basketball going towards the hoop",
    art: (
      <>
        <rect width={320} height={220} fill="#FFE3D1" />
        <path d="M0 184h320v36H0z" fill="#E8A15F" {...s} />
        <path d="M268 184V60" {...line} strokeWidth={9} />
        <rect x={188} y={18} width={104} height={76} rx={5} fill="#fff" {...s} />
        <rect x={220} y={44} width={40} height={32} {...line} stroke="#C2410C" />
        <path d="M212 86l8 40h40l8-40M226 86l10 40M254 86l-10 40M214 100h52M218 113h44" {...line} strokeWidth={2} />
        <path d="M208 86h64" {...line} stroke="#FF6B1A" strokeWidth={7} />
        <path d="M44 160c14-60 50-92 92-98" {...line} stroke="#3D5A99" strokeDasharray="3 11" strokeWidth={4} />
        <circle cx={160} cy={62} r={25} fill="#FF8A3D" {...s} />
        <path d="M160 37v50M135 62h50M143 44c10 10 10 26 0 36M177 44c-10 10-10 26 0 36" {...line} strokeWidth={2.5} />
      </>
    ),
  },
  "diary-app": {
    label: "A phone with a diary app, with a moon and stars behind it",
    art: (
      <>
        <rect width={320} height={220} fill="#3D5A99" />
        <path d="M276 26a24 24 0 1 0 18 40 20 20 0 0 1-18-40z" fill="#FFD23F" {...s} />
        {[[30, 34], [70, 70], [230, 100], [206, 34], [296, 120]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3} fill="#FFF1B8" />)}
        <path d="M0 176h320v44H0z" fill="#C68A5B" {...s} />
        <rect x={104} y={14} width={104} height={186} rx={16} fill={INK} stroke="#fff" strokeWidth={3} />
        <rect x={113} y={30} width={86} height={150} rx={5} fill="#FFF9EC" />
        <path d="M113 30h86v26h-86z" fill="#FF6B1A" />
        <path d="M130 43h52" {...line} stroke="#fff" strokeWidth={5} />
        <path d="M126 80h60M126 102h60M126 124h34" {...line} strokeWidth={4} />
        <path d="M166 138l24-28 9 8-24 28-12 4z" fill="#FFD23F" {...s} />
        <path d="M236 176v-34h48v34z" fill="#fff" {...s} />
        <path d="M284 150c14-2 14 18 0 16" {...line} />
        <path d="M24 176c0-26 58-26 58 0z" fill="#8FB4FF" {...s} />
      </>
    ),
  },
  "cooking-club": {
    label: "Two students and a teacher cooking pizza in a school kitchen",
    art: (
      <>
        <rect width={320} height={220} fill="#CFE3FF" />
        <path d="M0 24h320M0 48h320M0 72h320M40 0v90M80 0v90M120 0v90M160 0v90M200 0v90M240 0v90M280 0v90" {...line} stroke="#fff" strokeWidth={2} />
        <rect x={112} y={12} width={96} height={30} rx={4} fill="#FFD23F" {...s} />
        <path d="M124 27h72" {...line} strokeWidth={5} />
        <Person x={66} y={104} shirt="#7CC48A" hair="#2B2233" style="short" />
        <Person x={160} y={92} skin={1} shirt="#fff" hair="#4A2C1A" style="bun" />
        <Person x={254} y={104} skin={2} shirt="#FF8A3D" hair="#2B1B14" style="curly" />
        <path d="M0 160h320v60H0z" fill="#fff" {...s} />
        <ellipse cx={160} cy={178} rx={58} ry={19} fill="#FFD23F" {...s} />
        <ellipse cx={160} cy={176} rx={48} ry={13} fill="#FF8A3D" {...s} strokeWidth={2} />
        {[[134, 173], [152, 181], [166, 171], [186, 178]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={7} ry={4} fill="#C2410C" />)}
        <path d="M40 176h44c0 24-44 24-44 0z" fill="#8FB4FF" {...s} />
        <path d="M66 172l14-28" {...line} strokeWidth={5} />
        <path d="M246 188l20-22 9 8-20 22z" fill="#E8D3A8" {...s} />
        <path d="M270 170l12-13" {...line} strokeWidth={6} />
      </>
    ),
  },
  "room-tidy": {
    label: "A small, tidy bedroom with a desk, a chair and a bed next to a window",
    art: (
      <>
        <rect width={320} height={220} fill="#FFF1B8" />
        <path d="M0 176h320v44H0z" fill="#E8D3A8" {...s} />
        <rect x={24} y={20} width={110} height={76} rx={4} fill="#BFD6FF" {...s} />
        <path d="M26 84h106M40 84V60h20v24M70 84V48h16v36M98 84V64h22v20" {...line} strokeWidth={2} />
        <path d="M79 20v76" {...line} />
        <path d="M24 20c10 26 4 52-6 80h-6V14h134v86h-8c-10-28-14-54-4-80z" fill="#FF8A3D" {...s} />
        <path d="M20 138h132v26H20z" fill="#8FB4FF" {...s} />
        <path d="M20 118v62M152 138v42" {...line} strokeWidth={7} />
        <rect x={26} y={124} width={36} height={16} rx={7} fill="#fff" {...s} />
        <path d="M200 124h100M208 124v56M292 124v56" {...line} strokeWidth={7} />
        <path d="M264 122v-20M250 102l8-20h14l8 20z" fill="#FFD23F" {...s} />
        <path d="M208 121v-10h30v10z" fill="#7CC48A" {...s} />
        <path d="M222 142h36M224 142v40M256 142v40M256 142v-30" {...line} stroke="#C2410C" strokeWidth={6} />
      </>
    ),
  },
  "room-bunks": {
    label: "A bedroom with one bed above another, and a yellow line on the floor",
    art: (
      <>
        <rect width={320} height={220} fill="#CFE3FF" />
        <path d="M0 168h320v52H0z" fill="#E8D3A8" {...s} />
        <path d="M168 168l-20 52h14l20-52z" fill="#FFD23F" {...s} strokeWidth={2} />
        <path d="M24 64h118v18H24z" fill="#FF8A3D" {...s} />
        <path d="M24 136h118v18H24z" fill="#7CC48A" {...s} />
        <rect x={28} y={50} width={32} height={15} rx={7} fill="#fff" {...s} />
        <rect x={28} y={122} width={32} height={15} rx={7} fill="#fff" {...s} />
        <path d="M20 34v146M146 34v146M120 82v98M120 100h26M120 120h26M120 164h26" {...line} strokeWidth={6} />
        <path d="M196 168V34h54v134z" fill="#C68A5B" {...s} />
        <circle cx={240} cy={106} r={4} fill={INK} />
        <path d="M268 168v-40h40v40z" fill="#8FB4FF" {...s} />
        <path d="M268 148h40" {...line} />
        <circle cx={288} cy={138} r={2.5} fill={INK} /><circle cx={288} cy={158} r={2.5} fill={INK} />
        <circle cx={288} cy={112} r={15} fill="#fff" {...s} />
        <path d="M288 104l8 6-3 9h-10l-3-9z" fill={INK} />
        <path d="M206 198c10-10 24-4 34-8 6 10-2 18-14 16s-22 2-20-8z" fill="#FF6B1A" {...s} />
      </>
    ),
  },
  "room-top": {
    label: "A bedroom under a roof, with shelves full of books",
    art: (
      <>
        <rect width={320} height={220} fill="#5B6B92" />
        <path d="M160 8L8 132v88h304v-88z" fill="#FFE3D1" {...s} />
        <path d="M160 8L8 132M160 8l152 124" {...line} stroke="#C2410C" strokeWidth={12} />
        <path d="M8 184h304v36H8z" fill="#E8D3A8" {...s} />
        <circle cx={160} cy={62} r={21} fill="#BFD6FF" {...s} />
        <path d="M160 41v42M139 62h42" {...line} />
        {[116, 156].map((y) => <path key={y} d={`M46 ${y}h84`} {...line} strokeWidth={6} />)}
        {[["#FF6B1A", 50, 20], ["#8FB4FF", 62, 24], ["#FFD23F", 74, 18], ["#7CC48A", 86, 23], ["#fff", 98, 20], ["#C2410C", 110, 24]].map(([fill, x, h]) => (
          <g key={x}>
            <rect x={Number(x)} y={114 - Number(h)} width={11} height={Number(h)} fill={String(fill)} {...s} strokeWidth={2} />
            <rect x={164 - Number(x) + 6 > 118 ? 116 : 170 - Number(x)} y={154 - Number(h)} width={11} height={Number(h)} fill={String(fill)} {...s} strokeWidth={2} />
          </g>
        ))}
        <path d="M168 154h122v24H168z" fill="#7CC48A" {...s} />
        <path d="M166 178v14M292 134v58" {...line} strokeWidth={7} />
        <rect x={250} y={140} width={36} height={16} rx={7} fill="#fff" {...s} />
        <path d="M188 154l16-10 16 10-16 5z" fill="#FFD23F" {...s} />
      </>
    ),
  },
  "birthday-table": {
    label: "A dinner table with a birthday cake, a fish and a bowl of soup",
    art: (
      <>
        <rect width={320} height={220} fill="#FFF1B8" />
        <path d="M0 14c40 26 80 26 106 0 30 26 78 26 108 0 30 26 72 26 106 0" {...line} />
        {[["#FF6B1A", 24, 24], ["#8FB4FF", 62, 31], ["#7CC48A", 132, 27], ["#FF6B1A", 176, 30], ["#8FB4FF", 240, 28], ["#7CC48A", 284, 27]].map(([fill, x, y]) => <path key={x} d={`M${x} ${y}h20l-10 18z`} fill={String(fill)} {...s} strokeWidth={2} />)}
        <path d="M0 142h320v78H0z" fill="#fff" {...s} />
        <path d="M0 142h320v14H0z" fill="#FF8A3D" {...s} />
        <path d="M116 126h88v34h-88z" fill="#FFB3A0" {...s} />
        <path d="M116 126c8 16 16 16 22 4 6 14 16 14 22 0 6 14 16 14 22 0 6 12 16 12 22-4v-8h-88z" fill="#fff" {...s} />
        <path d="M134 118V96M152 118V96M170 118V96M188 118V96" {...line} stroke="#5E93E8" strokeWidth={5} />
        {[134, 152, 170, 188].map((x) => <path key={x} d={`M${x} 92c-6-6 0-10 0-15 5 5 6 10 0 15z`} fill="#FFD23F" {...s} strokeWidth={2} />)}
        <path d="M100 160h120" {...line} strokeWidth={6} />
        <ellipse cx={60} cy={186} rx={48} ry={16} fill="#CFE3FF" {...s} />
        <path d="M28 186c14-16 40-16 52 0l14-10v20l-14-10c-12 14-38 14-52 0z" fill="#8FB4FF" {...s} />
        <circle cx={40} cy={184} r={2.5} fill={INK} />
        <path d="M226 180h72c0 34-72 34-72 0z" fill="#FF6B1A" {...s} />
        <path d="M250 170c-6-8 6-10 0-18M272 170c-6-8 6-10 0-18" {...line} stroke="#3D5A99" />
      </>
    ),
  },
  "paper-city": {
    label: "A boy behind a small city of buildings made from newspaper",
    art: (
      <>
        <rect width={320} height={220} fill="#FFE3D1" />
        <Person x={160} y={72} skin={1} shirt="#7CC48A" hair="#2B1B14" style="short" />
        <path d="M0 184h320v36H0z" fill="#E8D3A8" {...s} />
        {[[16, 112, 44], [66, 84, 34], [214, 92, 36], [258, 120, 46]].map(([x, y, w]) => (
          <g key={x}>
            <path d={`M${x} ${y}h${w}V190H${x}z`} fill="#fff" {...s} />
            <path d={`M${x - 4} ${y}l${w / 2 + 4}-20 ${w / 2 + 4} 20z`} fill="#D5D9E4" {...s} />
            {[14, 24, 34, 44, 54].map((d) => y + d < 176 && <path key={d} d={`M${x + 7} ${y + d}h${w - 14}`} {...line} stroke="#5B6B92" strokeWidth={2} />)}
          </g>
        ))}
        <path d="M106 142h108v48H106z" fill="#fff" {...s} />
        <path d="M100 142h120l-20-16h-80z" fill="#D5D9E4" {...s} />
        <circle cx={160} cy={156} r={9} fill="#FFD23F" {...s} />
        <path d="M160 151v5l4 3" {...line} strokeWidth={2} />
        <path d="M118 190v-18c0-10 16-10 16 0v18M152 190v-14c0-8 16-8 16 0v14M186 190v-18c0-10 16-10 16 0v18" fill="#BFD6FF" {...s} />
        <path d="M250 206l36-6M250 198l36 10" {...line} strokeWidth={4} />
        <circle cx={246} cy={196} r={5} {...line} stroke="#C2410C" /><circle cx={246} cy={208} r={5} {...line} stroke="#C2410C" />
      </>
    ),
  },
  "museum-front": {
    label: "A museum with wide steps and four tall columns",
    art: (
      <>
        <Back fill="#CFE3FF" /><Cloud x={14} y={52} /><Ground y={186} fill="#D5D9E4" />
        <path d="M66 84l94-54 94 54z" fill="#FFD23F" {...s} />
        <path d="M76 84h168v84H76z" fill="#FFF1B8" {...s} />
        <path d="M146 168v-46h28v46z" fill="#C2410C" {...s} />
        {[84, 118, 186, 220].map((x) => <rect key={x} x={x} y={86} width={16} height={82} fill="#fff" {...s} />)}
        <path d="M64 168h192v12H64zM52 180h216v12H52z" fill="#fff" {...s} />
        <Notice x={272} y={120} w={36} h={44} /><path d="M290 164v28" {...line} />
      </>
    ),
  },
  "town-bridge": {
    label: "A bridge over a river, with a sign and pots of paint in front",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={40} y={38} />
        <path d="M0 150h320v70H0z" fill="#8FB4FF" {...s} />
        <path d="M0 108c90-42 230-42 320 0v26c-26-12-38-14-60-20v42h-24v-48c-50-8-102-8-152 0v48H60v-42c-22 6-34 8-60 20z" fill="#FF8A3D" {...s} />
        <path d="M0 92c90-42 230-42 320 0M40 78v20M100 63v18M160 58v18M220 63v18M280 78v20" {...line} />
        <Ground y={184} /><path d="M136 158v40M184 158v40" {...line} /><Notice x={124} y={112} w={72} h={46} fill="#FFD23F" />
        <path d="M218 180h30v26h-30z" fill="#fff" {...s} /><path d="M218 188h30" {...line} stroke="#FF6B1A" strokeWidth={6} />
        <path d="M20 166h36M232 164h30" {...line} stroke="#fff" />
      </>
    ),
  },
  "park-gate": {
    label: "A park with trees, a bike and a playground slide",
    art: (
      <>
        <Back fill="#CFE3FF" /><Cloud x={210} y={46} /><Ground y={150} />
        <Tree x={36} y={158} /><Tree x={100} y={150} />
        <path d="M226 170V92h24v78M226 110h24M226 130h24M226 150h24" {...line} strokeWidth={5} />
        <path d="M250 92c14 40 26 66 56 74" {...line} stroke="#FF6B1A" strokeWidth={10} />
        <circle cx={106} cy={186} r={19} fill="#fff" {...s} /><circle cx={166} cy={186} r={19} fill="#fff" {...s} />
        <path d="M106 186l16-34h30l-18 34h-28M134 186l-14-40M166 186l-15-42h12M112 146h16" {...line} stroke="#C2410C" strokeWidth={5} />
      </>
    ),
  },
  "phone-map": {
    label: "A phone that shows a map with streets",
    art: (
      <>
        <Back fill="#FFE3D1" />
        <rect x={98} y={10} width={124} height={200} rx={16} fill={INK} />
        <rect x={107} y={24} width={106} height={170} rx={5} fill="#BFE3C5" />
        <path d="M107 70h106M107 140h106M140 24v170M186 24v170" stroke="#fff" strokeWidth={13} />
        <path d="M107 178c30-14 70 8 106-10v26H107z" fill="#8FB4FF" />
        <path d="M140 140c-20-26-13-40 0-40s20 14 0 40z" fill="#FF6B1A" {...s} /><circle cx={140} cy={114} r={5} fill="#fff" />
        <path d="M186 70c-20-26-13-40 0-40s20 14 0 40z" fill="#5E93E8" {...s} /><circle cx={186} cy={44} r={5} fill="#fff" />
      </>
    ),
  },
  "ticket-shop": {
    label: "A small ticket shop in front of a castle",
    art: (
      <>
        <Back fill="#CFE3FF" />
        <path d="M150 170V60h16v14h16V60h16v14h50V60h16v14h16V60h16v110z" fill="#D5D9E4" {...s} />
        <path d="M222 60V24l28 10-28 10" fill="#FF6B1A" {...s} /><path d="M208 170v-34c0-18 28-18 28 0v34" fill="#5B6B92" {...s} />
        <Ground y={166} />
        <path d="M30 100h92v90H30z" fill="#FFD23F" {...s} /><path d="M22 100l12-24h84l12 24z" fill="#C2410C" {...s} />
        <path d="M46 114h60v36H46z" fill="#fff" {...s} /><path d="M40 150h72" {...line} strokeWidth={6} />
        <path d="M52 124h48v16H52z" fill="#FF8A3D" {...s} /><path d="M84 124v16" {...line} strokeDasharray="3 5" />
      </>
    ),
  },
  "car-park": {
    label: "Two cars in a car park next to a large building with a red cross",
    art: (
      <>
        <Back fill="#CFE3FF" /><Ground y={146} fill="#D5D9E4" />
        <path d="M70 146V26h180v120z" fill="#fff" {...s} />
        <path d="M150 38h20v14h14v18h-14v14h-20V70h-14V52h14z" fill="#E0442E" {...s} />
        {[86, 208].map((x) => [44, 84].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width={28} height={24} fill="#BFD6FF" {...s} />))}
        <path d="M146 146v-36h28v36z" fill="#8FB4FF" {...s} />
        <path d="M20 160v54M160 160v54M300 160v54" {...line} stroke="#fff" strokeWidth={6} />
        {[["#FF8A3D", 40], ["#7CC48A", 180]].map(([fill, x]) => (
          <g key={x} transform={`translate(${x} 160)`}>
            <path d="M4 36V22l18-4 12-16h36l12 16 18 4v14z" fill={String(fill)} {...s} /><path d="M30 18l8-10h28l8 10z" fill="#fff" {...s} />
            <circle cx={24} cy={38} r={9} fill={INK} /><circle cx={80} cy={38} r={9} fill={INK} />
          </g>
        ))}
      </>
    ),
  },
  "shop-market": {
    label: "A market with clothes hanging in a row",
    art: (
      <>
        <Back fill="#CFE3FF" /><Ground y={186} fill="#E8D3A8" />
        <path d="M30 190V60M290 190V60" {...line} strokeWidth={7} />
        <path d="M16 62l18-38h252l18 38z" fill="#fff" {...s} />
        {[[34, 16], [106, 88], [178, 160], [250, 232]].map(([a, b]) => <path key={a} d={`M${a} 24h36l-${a > 150 ? 0 : 4} 38H${b}z`} fill="#FF6B1A" {...s} />)}
        <path d="M30 84h260" {...line} />
        <path d="M58 84l-10 14 10 8v38h44v-38l10-8-10-14-10 6H68z" fill="#8FB4FF" {...s} />
        <path d="M138 84h14l8 10 8-10h14l-6 34 22 54h-76l22-54z" fill="#FFB3A0" {...s} />
        <path d="M222 84h42l4 74h-18l-7-46-7 46h-18z" fill="#7CC48A" {...s} />
      </>
    ),
  },
  "shop-shoes": {
    label: "Shelves of sports shoes in a shop",
    art: (
      <>
        <Back fill="#FFF1B8" />
        {[72, 134, 196].map((y) => <path key={y} d={`M20 ${y}h280`} {...line} strokeWidth={7} />)}
        {[["#8FB4FF", 34, 68], ["#fff", 130, 68], ["#FF6B1A", 226, 68], ["#fff", 34, 130], ["#7CC48A", 130, 130], ["#5B6B92", 226, 130], ["#FFB3A0", 34, 192], ["#8FB4FF", 130, 192], ["#FFD23F", 226, 192]].map(([fill, x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <path d="M0-8v-26c8 6 16 4 20-2l22 20c10 2 18 4 18 8z" fill={String(fill)} {...s} /><path d="M0-8h60v7H0z" fill="#fff" {...s} /><path d="M24-26l-6 6M31-20l-6 6" {...line} />
          </g>
        ))}
      </>
    ),
  },
  "shop-online": {
    label: "A laptop that shows a jacket, next to an open box",
    art: (
      <>
        <Back fill="#FFE3D1" /><Ground y={170} fill="#E8D3A8" />
        <rect x={30} y={34} width={164} height={112} rx={8} fill={INK} /><rect x={39} y={43} width={146} height={94} fill="#fff" />
        <path d="M14 146h196l-10 16H24z" fill="#D5D9E4" {...s} />
        <path d="M92 58l-22 14 8 18 8-4v38h48V86l8 4 8-18-22-14-10 6h-16z" fill="#5E93E8" {...s} /><path d="M110 66v56" {...line} />
        <path d="M150 116h26v12h-26z" fill="#FF6B1A" {...s} />
        <path d="M222 124h80v66h-80z" fill="#C68A5B" {...s} /><path d="M222 124l-14-18h70l24 18zM302 124l12-20" fill="#E8D3A8" {...s} />
        <path d="M262 124v26" {...line} stroke="#E8D3A8" strokeWidth={10} />
      </>
    ),
  },
  outfits: {
    label: "Three outfits: a T-shirt, shorts and trainers; a long dress; and a suit with a tie",
    art: (
      <>
        <Back fill="#FFF1B8" /><path d="M14 22h292" {...line} strokeWidth={6} /><path d="M58 22v14M160 22v14M262 22v14" {...line} />
        <path d="M44 36l-24 16 9 20 9-5v45h40V67l9 5 9-20-24-16c-4 10-24 10-28 0z" fill="#7CC48A" {...s} />
        <path d="M36 122h44l6 42H62l-4-22-4 22H30z" fill="#5E93E8" {...s} />
        {[24, 62].map((x) => <path key={x} d={`M${x} 200v-22c6 5 10 4 13-1l13 13c5 1 7 4 7 10z`} fill="#FF6B1A" {...s} />)}
        <path d="M144 36h8c2 12 14 12 16 0h8l-3 46 27 100h-80l27-100z" fill="#FFB3A0" {...s} /><path d="M147 84h26" {...line} stroke="#C2410C" strokeWidth={6} />
        <path d="M246 36l-24 14 5 58 12 2v16h46v-16l12-2 5-58-24-14-16 14z" fill="#5B6B92" {...s} />
        <path d="M250 38l12 40 12-40-12 10z" fill="#fff" {...s} /><path d="M262 48l-5 8 5 20 5-20z" fill="#E0442E" {...s} />
        <path d="M239 126h46v76h-18l-5-52-5 52h-18z" fill="#5B6B92" {...s} />
      </>
    ),
  },
  "sale-window": {
    label: "A shop window with a swimsuit, a towel and sunglasses",
    art: (
      <>
        <Back fill="#FFE3D1" /><Ground y={194} fill="#D5D9E4" />
        <path d="M24 50h272v140H24z" fill="#fff" {...s} /><path d="M40 64h170v110H40z" fill="#CFE3FF" {...s} /><path d="M226 64h54v126h-54z" fill="#8FB4FF" {...s} /><circle cx={236} cy={130} r={4} fill={INK} />
        <path d="M14 50l14-30h264l14 30z" fill="#FF6B1A" {...s} />
        <path d="M66 78c2 18 4 18 2 32 0 18-6 24 2 38l20 16 20-16c8-14 2-20 2-38-2-14 0-14 2-32-8 0-6 14-24 14s-16-14-24-14z" fill="#FFD23F" {...s} />
        <path d="M134 84h56v56h-56z" fill="#7CC48A" {...s} /><path d="M134 98h56M134 126h56" {...line} stroke="#fff" strokeWidth={6} />
        <circle cx={150} cy={160} r={9} fill={INK} /><circle cx={176} cy={160} r={9} fill={INK} /><path d="M159 158h8" {...line} />
      </>
    ),
  },
  "post-desk": {
    label: "A machine by a door, and a person behind a post office desk",
    art: (
      <>
        <Back fill="#FFF1B8" /><Ground y={190} fill="#E8D3A8" />
        <Person x={90} y={82} skin={1} shirt="#5E93E8" hair="#2B2233" style="bun" />
        <path d="M20 128h150v64H20z" fill="#FF8A3D" {...s} /><path d="M14 128h162" {...line} strokeWidth={8} />
        <path d="M118 108h42v18h-42z" fill="#fff" {...s} /><path d="M118 108l21 11 21-11" {...line} />
        <path d="M192 70h48v122h-48z" fill="#8FB4FF" {...s} /><path d="M200 80h32v28h-32z" fill="#fff" {...s} /><path d="M202 148h28" {...line} strokeWidth={6} />
        {[204, 216, 228].map((x) => <circle key={x} cx={x} cy={124} r={4} fill="#FFD23F" stroke={INK} strokeWidth={2} />)}
        <path d="M254 34h52v158h-52z" fill="#C68A5B" {...s} /><circle cx={264} cy={118} r={4} fill={INK} />
      </>
    ),
  },
  "phone-shop": {
    label: "A phone with a new screen on a repair desk",
    art: (
      <>
        <Back fill="#CFE3FF" /><Ground y={150} fill="#E8D3A8" />
        <rect x={122} y={36} width={76} height={134} rx={12} fill={INK} /><rect x={130} y={50} width={60} height={104} rx={3} fill="#fff" />
        <path d="M144 104l12 14 22-30" {...line} stroke="#3E9A55" strokeWidth={8} />
        <path d="M30 190l60-34M224 160l58 32" {...line} strokeWidth={6} /><path d="M24 194l24-14M262 180l24 14" {...line} stroke="#FF6B1A" strokeWidth={12} />
        <path d="M30 40h60v42H56l-12 14V82H30z" fill="#fff" {...s} /><path d="M42 56h36M42 68h22" {...line} />
      </>
    ),
  },
  "book-counter": {
    label: "Piles of old books in a bookshop",
    art: (
      <>
        <Back fill="#FFE3D1" /><path d="M10 74h300" {...line} strokeWidth={7} />
        {[["#8FB4FF", 24, 46], ["#FFD23F", 44, 40], ["#C2410C", 64, 50], ["#7CC48A", 84, 42], ["#fff", 124, 48], ["#FF8A3D", 144, 40], ["#5B6B92", 164, 50], ["#FFD23F", 214, 44], ["#8FB4FF", 234, 50], ["#FFB3A0", 254, 38], ["#7CC48A", 274, 47]].map(([fill, x, h]) => <rect key={x} x={x} y={70 - Number(h)} width={18} height={h} fill={String(fill)} {...s} />)}
        <Ground y={184} fill="#C68A5B" />
        {[["#FF6B1A", 44, 162], ["#8FB4FF", 52, 142], ["#FFD23F", 40, 122], ["#7CC48A", 188, 162], ["#fff", 180, 142], ["#5E93E8", 192, 122], ["#FF8A3D", 184, 102]].map(([fill, x, y]) => <g key={`${x}-${y}`}><rect x={x} y={y} width={92} height={20} rx={3} fill={String(fill)} {...s} /><path d={`M${Number(x) + 12} ${y}v20`} {...line} /></g>)}
      </>
    ),
  },
  "toy-shelf": {
    label: "Shelves of board games in boxes",
    art: (
      <>
        <Back fill="#CFE3FF" />
        {[96, 190].map((y) => <path key={y} d={`M14 ${y}h292`} {...line} strokeWidth={8} />)}
        {[["#FF6B1A", 28, 32, 72, 60], ["#FFD23F", 112, 46, 84, 46], ["#7CC48A", 210, 24, 78, 68], ["#8FB4FF", 28, 124, 92, 62], ["#FFB3A0", 134, 138, 66, 48], ["#fff", 214, 118, 74, 68]].map(([fill, x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={4} fill={String(fill)} {...s} />)}
        <path d="M52 50h24v24H52z" fill="#fff" {...s} /><circle cx={64} cy={62} r={3.5} fill={INK} />
        <path d="M136 82V58h36v24zM136 70h36M154 58v24" {...line} />
        <path d="M248 40l7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#FFD23F" {...s} />
        <circle cx={58} cy={155} r={12} fill="#FF6B1A" {...s} /><circle cx={88} cy={155} r={12} fill="#FFD23F" {...s} />
        <path d="M156 174l11-24 11 24z" fill="#5E93E8" {...s} /><path d="M236 136h30v32h-30zM236 152h30M251 136v32" {...line} />
      </>
    ),
  },
  "store-lift": {
    label: "The closed doors of a lift, and a customer with shopping bags",
    art: (
      <>
        <Back fill="#FFF1B8" /><Ground y={186} fill="#D5D9E4" />
        <path d="M152 28h132v160H152z" fill="#8FB4FF" {...s} /><path d="M166 50h52v138h-52zM218 50h52v138h-52z" fill="#D5D9E4" {...s} />
        <Notice x={192} y={84} w={52} h={48} fill="#FFD23F" /><circle cx={218} cy={39} r={5} fill="#E0442E" />
        <Person x={76} y={82} skin={2} shirt="#7CC48A" hair="#2B1B14" style="curly" />
        <path d="M14 158h42v44H14zM98 158h42v44H98z" fill="#FF6B1A" {...s} /><path d="M24 158c0-16 22-16 22 0M108 158c0-16 22-16 22 0" {...line} />
      </>
    ),
  },
  "morning-run": {
    label: "A girl running with a small dog by a river as the sun comes up",
    art: (
      <>
        <Back fill="#FFE3D1" /><Sun x={236} y={92} r={30} />
        <path d="M0 96h320v40H0z" fill="#8FB4FF" {...s} /><path d="M206 110h60M220 122h32" {...line} stroke="#FFD23F" />
        <Ground y={134} /><path d="M0 164h320v36H0z" fill="#E8D3A8" {...s} />
        <Tree x={34} y={140} />
        <path d="M110 122l-6 28-24 8M112 122l22 22-6 30" {...line} strokeWidth={9} /><path d="M80 158l-6-12M126 175h14" {...line} stroke="#FF6B1A" strokeWidth={8} />
        <path d="M102 84c10-6 20-4 24 2l-6 40h-20z" fill="#FF6B1A" {...s} /><path d="M122 90l12 16 16-6M104 90l-16 14 6 14" {...line} stroke="#C68A5B" strokeWidth={7} />
        <path d="M104 58c-18-6-24 6-34 2 6 12 22 14 34 8z" fill="#2B1B14" {...s} /><circle cx={118} cy={62} r={17} fill={SKIN[2]} {...s} /><path d="M101 62c-4-26 34-26 34-6-12 2-20-4-24-2-4 1-6 4-10 8z" fill="#2B1B14" {...s} /><circle cx={126} cy={63} r={2.4} fill={INK} />
        <path d="M196 174l-10 14M206 174l4 14M232 172l-4 16M240 170l12 12" {...line} strokeWidth={6} />
        <path d="M192 156c14-8 30-6 44-4l6-14 14 4 10 8-6 8-12 2c-4 14-10 16-16 16h-32c-10 0-12-10-8-20z" fill="#C68A5B" {...s} /><path d="M192 160c-10-4-12-14-10-20M242 138l-4 14" {...line} strokeWidth={5} /><circle cx={252} cy={147} r={2.4} fill={INK} />
      </>
    ),
  },
  "in-bed": {
    label: "A boy in bed with a hot drink on the table next to him",
    art: (
      <>
        <Back fill="#CFE3FF" /><Ground y={186} fill="#E8D3A8" />
        <path d="M30 60v136M296 118v78" {...line} strokeWidth={9} /><path d="M30 84h40v70H30z" fill="#C68A5B" {...s} />
        <rect x={42} y={88} width={64} height={48} rx={12} fill="#fff" {...s} />
        <circle cx={90} cy={98} r={23} fill={SKIN[0]} {...s} /><path d="M67 98c-4-36 50-36 46 0-6-10-12-14-20-12-10 4-20 2-26 12z" fill="#4A2C1A" {...s} />
        <path d="M78 101l8 3M102 101l-8 3M84 112c4-4 8-4 12 0" {...line} /><circle cx={90} cy={105} r={4} fill="#E0442E" />
        <path d="M30 178v-42c30-16 60-18 90-14h152c18 0 24 12 24 24v32z" fill="#FF8A3D" {...s} /><path d="M118 122c-6 20-6 36 0 56M170 122v56M222 122v56" {...line} stroke="#FFD23F" strokeWidth={5} />
        <path d="M214 74h84" {...line} strokeWidth={7} /><path d="M240 48h28v24h-28z" fill="#fff" {...s} /><path d="M268 53c12 0 12 14 0 14M248 40c-5-7 5-9 0-16M260 40c-5-7 5-9 0-16" {...line} />
      </>
    ),
  },
  "typhoon-window": {
    label: "Strong wind and rain outside a window, and a candle inside",
    art: (
      <>
        <Back fill="#5B6B92" />
        <path d="M40 16h180v136H40z" fill="#3D4C78" {...s} />
        <path d="M150 152c4-40 0-62-26-84" {...line} stroke="#8A5A36" strokeWidth={9} /><path d="M130 72c-30-24-64-12-78 0 14 2 18 6 24 14 12-4 18 0 24 8 10-8 20-12 30-22z" fill="#7CC48A" {...s} />
        <path d="M60 34l-12 18M96 30l-12 18M184 34l-12 18M208 62l-12 18M190 100l-12 18M92 112l-12 18M66 122l-10 16M208 122l-10 16" stroke="#BFD6FF" strokeWidth={4} strokeLinecap="round" />
        <path d="M150 44h44c14 0 14-16 2-14M160 58h50" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        <path d="M44 20l172 128M216 20L44 148" stroke="#E8D3A8" strokeWidth={7} opacity={0.9} />
        <path d="M34 10h192v148H34zM130 14v140" {...line} stroke="#fff" strokeWidth={10} />
        <path d="M0 184h320v36H0z" fill="#C68A5B" {...s} />
        <circle cx={270} cy={112} r={36} fill="#FFD23F" opacity={0.35} /><path d="M258 138h24v48h-24z" fill="#fff" {...s} /><path d="M270 138v-8" {...line} /><path d="M270 130c-14-12-2-20 0-34 8 12 14 22 0 34z" fill="#FF8A3D" {...s} />
      </>
    ),
  },
  "story-picnic-1": {
    label: "Picture 1: a girl and a boy having a picnic in a sunny park",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={270} y={40} r={22} /><Ground y={130} /><Tree x={36} y={142} />
        <Person x={108} y={84} skin={0} shirt="#FF8A3D" hair="#2B2233" style="long" /><Person x={212} y={84} skin={1} shirt="#5E93E8" hair="#2B1B14" style="short" />
        <path d="M44 212l30-60h172l30 60z" fill="#fff" {...s} /><path d="M100 152l-14 60M160 152v60M220 152l14 60M62 180h196" {...line} stroke="#E0442E" strokeWidth={5} />
        <path d="M130 186l18-22 18 22z" fill="#FFD23F" {...s} /><path d="M188 164h14v24h-14z" fill="#FF6B1A" {...s} /><path d="M195 164v-10l8-4" {...line} />
      </>
    ),
  },
  "story-picnic-2": {
    label: "Picture 2: dark clouds and heavy rain, and the children running with their basket",
    art: (
      <>
        <Back fill="#8E9BBB" /><Cloud x={20} y={50} fill="#5B6B92" /><Cloud x={120} y={42} fill="#5B6B92" /><Cloud x={222} y={52} fill="#5B6B92" />
        <Ground y={150} fill="#5FA572" /><Tree x={292} y={160} />
        {[[92, "#FF8A3D", 0], [190, "#5E93E8", 1]].map(([x, shirt, skin]) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M0 152l-8 24-22 4M4 152l18 20-4 26" {...line} strokeWidth={8} /><path d="M-12 112c8-6 20-6 26 0l-4 42h-20z" fill={String(shirt)} {...s} />
            <path d="M12 116l20 14M-10 116l-18 12" {...line} stroke={SKIN[Number(skin)]} strokeWidth={7} />
            {skin === 0 && <path d="M-18 88c-20-2-24 12-34 10 10 12 26 8 36 0z" fill="#2B2233" {...s} />}
            <circle cx={2} cy={90} r={19} fill={SKIN[Number(skin)]} {...s} /><path d="M-17 90c-4-30 40-30 38-4-14 0-20-6-26-4-6 1-8 4-12 8z" fill="#2B2233" {...s} /><circle cx={10} cy={92} r={2.4} fill={INK} /><circle cx={14} cy={100} r={2.6} fill={INK} />
          </g>
        ))}
        <path d="M118 134h34l-5 24h-24z" fill="#E8D3A8" {...s} /><path d="M122 134c0-18 26-18 26 0" {...line} />
        <Rain x={14} y={66} w={300} h={140} />
      </>
    ),
  },
  "story-picnic-3": {
    label: "Picture 3: the children eating their picnic on the floor at home, with rain outside the window",
    art: (
      <>
        <Back fill="#FFE3D1" /><Ground y={140} fill="#E8D3A8" />
        <path d="M122 14h76v62h-76z" fill="#8E9BBB" {...s} /><Rain x={134} y={24} w={60} h={54} /><path d="M160 14v62" {...line} />
        <path d="M10 88h54v70H10z" fill="#7CC48A" {...s} /><path d="M10 118h54" {...line} />
        <Person x={108} y={92} skin={0} shirt="#FF8A3D" hair="#2B2233" style="long" /><Person x={212} y={92} skin={1} shirt="#5E93E8" hair="#2B1B14" style="short" />
        <path d="M44 214l30-54h172l30 54z" fill="#fff" {...s} /><path d="M100 160l-14 54M160 160v54M220 160l14 54M62 186h196" {...line} stroke="#E0442E" strokeWidth={5} />
        <path d="M130 192l18-22 18 22z" fill="#FFD23F" {...s} /><path d="M188 168h14v24h-14z" fill="#FF6B1A" {...s} />
      </>
    ),
  },
  "island-boat": {
    label: "A boat on the sea near a small green island",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={48} y={42} /><Cloud x={110} y={50} />
        <path d="M150 134c20-50 50-62 76-40 26-22 60-4 90 40z" fill="#7CC48A" {...s} /><path d="M232 134v-26h40v26z" fill="#fff" {...s} /><path d="M226 108l26-18 26 18z" fill="#C2410C" {...s} />
        <path d="M0 134h320v86H0z" fill="#8FB4FF" {...s} /><path d="M150 134h170v10H164z" fill="#FFF1B8" {...s} />
        <path d="M36 160h132l-18 34H58z" fill="#FF6B1A" {...s} /><path d="M66 134h66v26H66z" fill="#fff" {...s} />{[76, 97, 118].map((x) => <circle key={x} cx={x} cy={147} r={6} fill="#BFD6FF" {...s} />)}
        <path d="M100 134v-26l24 8-24 8" fill="#FFD23F" {...s} />
        <path d="M14 204h30M180 180h40M240 204h50M190 208h22" {...line} stroke="#fff" />
      </>
    ),
  },
  "story-hat-1": {
    label: "Picture 1: a girl in a yellow hat reading a book on the beach",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={44} y={40} /><path d="M0 104h320v50H0z" fill="#8FB4FF" {...s} /><Ground y={146} fill="#FFE9A8" />
        <Person x={170} y={104} skin={1} shirt="#FF8A3D" hair="#4A2C1A" style="long" />
        <path d="M130 88c20-10 60-10 80 0 0 8-80 8-80 0z" fill="#FFD23F" {...s} /><path d="M148 84c0-28 44-28 44 0z" fill="#FFD23F" {...s} /><path d="M148 82h44" {...line} stroke="#FF6B1A" strokeWidth={5} />
        <path d="M170 152c-12-8-26-8-38-4v38c12-4 26-4 38 4 12-8 26-8 38-4v-38c-12-4-26-4-38 4z" fill="#fff" {...s} /><path d="M170 152v38" {...line} />
        <path d="M30 112h26M70 126h30M250 116h34" {...line} stroke="#fff" /><path d="M262 196c0-14 24-14 24 0z" fill="#FFB3A0" {...s} />
      </>
    ),
  },
  "story-hat-2": {
    label: "Picture 2: the wind blows the hat towards the sea, and the girl looks surprised",
    art: (
      <>
        <Back fill="#CFE3FF" /><Cloud x={20} y={48} /><path d="M0 104h320v50H0z" fill="#8FB4FF" {...s} /><Ground y={146} fill="#FFE9A8" />
        <Person x={96} y={118} skin={1} shirt="#FF8A3D" hair="#4A2C1A" style="long" /><circle cx={96} cy={131} r={5} fill={INK} />
        <path d="M122 160l30-36" {...line} stroke={SKIN[1]} strokeWidth={9} />
        <g transform="translate(228 74) rotate(24)"><path d="M-40 4c20-10 60-10 80 0 0 8-80 8-80 0z" fill="#FFD23F" {...s} /><path d="M-22 0c0-28 44-28 44 0z" fill="#FFD23F" {...s} /><path d="M-22-2h44" {...line} stroke="#FF6B1A" strokeWidth={5} /></g>
        <path d="M110 40h56c16 0 16-18 2-16M96 58h80M130 76h44" {...line} stroke="#fff" strokeWidth={5} /><path d="M210 120h34M262 134h34" {...line} stroke="#fff" />
      </>
    ),
  },
  "story-hat-3": {
    label: "Picture 3: a brown dog brings the hat back, and the girl smiles",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={44} y={40} /><path d="M0 104h320v50H0z" fill="#8FB4FF" {...s} /><Ground y={146} fill="#FFE9A8" />
        <Person x={92} y={112} skin={1} shirt="#FF8A3D" hair="#4A2C1A" style="long" />
        <path d="M206 178v26M222 178v26M262 178v26M276 178v26" {...line} stroke="#8A5A36" strokeWidth={9} />
        <path d="M196 158c20-10 60-10 86-4 8 10 6 26-2 30h-74c-12-4-14-18-10-26z" fill="#A66A3F" {...s} /><path d="M282 156c14-8 16-20 14-30" {...line} stroke="#A66A3F" strokeWidth={9} />
        <circle cx={204} cy={142} r={21} fill="#A66A3F" {...s} /><path d="M214 124c14 2 14 20 8 30-8-4-14-16-8-30z" fill="#8A5A36" {...s} /><circle cx={198} cy={138} r={2.8} fill={INK} /><ellipse cx={184} cy={144} rx={5} ry={4} fill={INK} />
        <g transform="translate(166 162) rotate(-12) scale(.72)"><path d="M-40 4c20-10 60-10 80 0 0 8-80 8-80 0z" fill="#FFD23F" {...s} /><path d="M-22 0c0-28 44-28 44 0z" fill="#FFD23F" {...s} /><path d="M-22-2h44" {...line} stroke="#FF6B1A" strokeWidth={5} /></g>
        <path d="M150 180l-3 9M166 184l-2 9M182 180l-1 9" {...line} stroke="#3D5A99" />
      </>
    ),
  },
  "tram-stop": {
    label: "A tram at a stop in an old town",
    art: (
      <>
        <Back fill="#CFE3FF" />
        {[[0, 60, "#FFB3A0"], [62, 40, "#FFE9A8"], [124, 66, "#BFE3C5"], [186, 46, "#FFD9B8"], [248, 58, "#D9C8F0"]].map(([x, y, fill]) => (
          <g key={x}>
            <path d={`M${x} 170V${y}l31-26 31 26v110z`} fill={String(fill)} {...s} />
            <path d={`M${Number(x) + 22} ${Number(y) + 8}h18v20h-18z`} fill="#fff" {...s} />
          </g>
        ))}
        <Ground y={168} fill="#D5D9E4" /><path d="M0 200h320M0 212h320" {...line} strokeWidth={4} />
        <path d="M80 92l24-20 24 20" {...line} /><rect x={24} y={92} width={196} height={98} rx={14} fill="#E0442E" {...s} />
        {[38, 80, 122].map((x) => <rect key={x} x={x} y={106} width={34} height={32} rx={4} fill="#fff" {...s} />)}
        <path d="M168 106h36v84h-36zM186 106v84" fill="#BFD6FF" {...s} /><path d="M24 152h140" {...line} stroke="#FFD23F" strokeWidth={7} />
        <circle cx={60} cy={192} r={10} fill="#5B6B92" {...s} /><circle cx={140} cy={192} r={10} fill="#5B6B92" {...s} />
        <path d="M268 200V84" {...line} strokeWidth={7} /><circle cx={268} cy={72} r={18} fill="#FFD23F" {...s} /><path d="M260 78v-12h16v12zM262 82h12" {...line} />
        <Notice x={248} y={108} w={42} h={52} />
      </>
    ),
  },
  "train-board": {
    label: "A train in a station, under a board with train times",
    art: (
      <>
        <Back fill="#E6EBF7" /><path d="M0 26c80-30 240-30 320 0" {...line} strokeWidth={7} /><path d="M60 10v24M160 2v30M260 10v24" {...line} />
        <rect x={70} y={34} width={180} height={66} rx={6} fill="#14295E" {...s} />
        <path d="M84 50h30M84 66h30M84 82h30M130 50h70M130 66h54M130 82h62M218 50h18M218 66h18M218 82h18" {...line} stroke="#FFD23F" strokeWidth={5} />
        <Ground y={180} fill="#D5D9E4" /><path d="M0 190h320" {...line} stroke="#FFD23F" strokeWidth={6} />
        <path d="M0 116h170c34 0 62 26 74 64H0z" fill="#5E93E8" {...s} /><path d="M170 126c24 2 42 14 52 32h-52z" fill="#fff" {...s} />
        {[14, 62, 110].map((x) => <rect key={x} x={x} y={128} width={36} height={26} rx={4} fill="#fff" {...s} />)}
        <path d="M0 166h236" {...line} stroke="#FF6B1A" strokeWidth={6} />
        <path d="M270 146h34v40h-34zM278 146v-10h18v10" fill="#FF8A3D" {...s} />
      </>
    ),
  },
  "bus-front": {
    label: "A driver looking out of the front of a yellow bus",
    art: (
      <>
        <Back fill="#CFE3FF" /><Cloud x={14} y={54} /><Cloud x={246} y={44} /><Ground y={186} fill="#8E9BBB" />
        <rect x={76} y={18} width={168} height={170} rx={18} fill="#FFD23F" {...s} />
        <rect x={104} y={28} width={112} height={18} rx={4} fill="#14295E" {...s} /><path d="M116 37h20M146 37h56" {...line} stroke="#FFD23F" strokeWidth={5} />
        <rect x={90} y={54} width={140} height={72} rx={8} fill="#BFD6FF" {...s} />
        <path d="M168 126c0-22 10-28 26-28s26 6 26 28z" fill="#3D5A99" {...s} /><circle cx={194} cy={82} r={16} fill={SKIN[1]} {...s} /><path d="M176 78c0-22 36-22 36 0z" fill="#14295E" {...s} /><circle cx={189} cy={85} r={2} fill={INK} /><circle cx={199} cy={85} r={2} fill={INK} /><path d="M189 91c3 3 7 3 10 0" {...line} strokeWidth={2} />
        <path d="M172 124c6-14 38-14 44 0" {...line} strokeWidth={5} /><path d="M160 54v72" {...line} />
        <circle cx={100} cy={152} r={11} fill="#fff" {...s} /><circle cx={220} cy={152} r={11} fill="#fff" {...s} /><path d="M130 146h60M130 156h60" {...line} strokeWidth={5} />
        <path d="M92 188h28v16H92zM200 188h28v16h-28z" fill="#5B6B92" {...s} /><path d="M76 70H58v28M244 70h18v28" {...line} strokeWidth={6} />
      </>
    ),
  },
  "phone-taxi": {
    label: "A phone with a message on it, and a plane in the night sky",
    art: (
      <>
        <Back fill="#3D4C78" /><path d="M262 30a24 24 0 1 0 22 34 20 20 0 0 1-22-34z" fill="#FFD23F" {...s} />
        {[[30, 40], [80, 24], [204, 28], [224, 90], [300, 120], [24, 110]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3} fill="#FFF1B8" />)}
        <g transform="translate(236 140) rotate(-14)"><path d="M-60 6c0-12 14-14 26-14h64c22 0 34 8 34 14s-12 12-34 12h-70c-12 0-20-4-20-12z" fill="#fff" {...s} /><path d="M-6 6l-24 40h16l36-40zM-50-6l-12-22h12l20 20z" fill="#FF6B1A" {...s} />{[-16, 0, 16, 32].map((x) => <circle key={x} cx={x} cy={0} r={3} fill={INK} />)}</g>
        <rect x={64} y={30} width={94} height={166} rx={14} fill="#14295E" stroke="#fff" strokeWidth={3} /><rect x={72} y={46} width={78} height={130} rx={4} fill="#fff" {...s} />
        <path d="M80 60h56v34H92l-12 10z" fill="#BFE3C5" {...s} /><path d="M90 71h36M90 82h26" {...line} /><path d="M88 118h54v36l-10-8H88z" fill="#FFE9A8" {...s} /><path d="M98 130h32" {...line} /><circle cx={111} cy={186} r={4} fill="#fff" />
      </>
    ),
  },
  "plane-desk": {
    label: "People waiting at an airport gate, with a plane outside the window",
    art: (
      <>
        <Back fill="#FFF1B8" /><path d="M14 14h292v104H14z" fill="#CFE3FF" {...s} />
        <path d="M60 78c0-14 16-18 32-18h110c34 0 50 10 50 19s-18 17-50 17H82c-14 0-22-6-22-18z" fill="#fff" {...s} /><path d="M70 62L54 30h18l28 30z" fill="#5E93E8" {...s} /><path d="M150 82l-34 30h26l44-30z" fill="#5E93E8" {...s} />{[112, 130, 148, 166, 184, 202].map((x) => <circle key={x} cx={x} cy={72} r={4} fill={INK} />)}
        <path d="M110 14v104M210 14v104" {...line} stroke="#fff" strokeWidth={5} opacity={0.8} />
        <Ground y={196} fill="#D5D9E4" />
        <path d="M214 138h90v62h-90z" fill="#5E93E8" {...s} /><path d="M206 130h106v12H206z" fill="#fff" {...s} />
        {[[40, "#FF8A3D", 0, "#2B1B14"], [98, "#7CC48A", 2, "#2B1B14"], [156, "#FFD23F", 1, "#4A2C1A"]].map(([x, shirt, skin, hair]) => (
          <g key={x} transform={`translate(${x} 176) scale(.7)`}><path d="M-32 56v-20c0-16 12-22 32-22s32 6 32 22v20z" fill={String(shirt)} {...s} /><circle cx={0} cy={-8} r={22} fill={SKIN[Number(skin)]} {...s} /><path d="M-22-8c-4-34 48-34 44 0-12-10-32-10-44 0z" fill={String(hair)} {...s} /></g>
        ))}
      </>
    ),
  },
  "bike-hire": {
    label: "Bikes and helmets in a row outside a small shop",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={286} y={36} /><Ground y={150} />
        <path d="M30 150V56h150v94z" fill="#FFE9A8" {...s} /><path d="M22 58l14-28h138l14 28z" fill="#FF6B1A" {...s} /><path d="M124 150V88h36v62z" fill="#8FB4FF" {...s} /><path d="M44 82h62M44 82v10M75 82v10M106 82v10" {...line} />
        {[[48, "#E0442E"], [76, "#FFD23F"], [104, "#5E93E8"]].map(([x, fill]) => <path key={x} d={`M${Number(x) - 12} 108c0-20 24-20 24 0z`} fill={String(fill)} {...s} />)}
        <path d="M232 150V96" {...line} strokeWidth={6} /><Notice x={204} y={58} w={60} h={46} />
        {[[56, "#E0442E"], [152, "#3D5A99"], [248, "#2E8B57"]].map(([x, c]) => (
          <g key={x} transform={`translate(${x} 178)`}><circle cx={-24} cy={6} r={18} fill="#fff" {...s} /><circle cx={28} cy={6} r={18} fill="#fff" {...s} /><path d="M-24 6l14-28h28L4 6h-28M4 6l-14-34M28 6L16-32h12M-18-28h16" {...line} stroke={String(c)} strokeWidth={5} /></g>
        ))}
      </>
    ),
  },
  "night-kitchen": {
    label: "A kitchen at night where the pots and spoons have faces",
    art: (
      <>
        <Back fill="#5B6B92" /><rect x={206} y={18} width={90} height={74} rx={4} fill="#14295E" {...s} /><path d="M262 34a18 18 0 1 0 14 28 15 15 0 0 1-14-28z" fill="#FFD23F" /><path d="M251 18v74M206 55h90" {...line} stroke="#fff" strokeWidth={4} />
        <path d="M20 34h150" {...line} stroke="#C68A5B" strokeWidth={8} />
        {[[44, 0], [92, 1], [140, 0]].map(([x, wink]) => <g key={x}><path d={`M${x} 38v26`} {...line} strokeWidth={5} /><ellipse cx={x} cy={80} rx={13} ry={18} fill="#D5D9E4" {...s} /><circle cx={x - 5} cy={76} r={2} fill={INK} />{wink ? <path d={`M${x + 2} 76h6`} {...line} strokeWidth={2} /> : <circle cx={x + 5} cy={76} r={2} fill={INK} />}<path d={`M${x - 5} 84c3 4 7 4 10 0`} {...line} strokeWidth={2} /></g>)}
        <path d="M0 176h320v44H0z" fill="#C68A5B" {...s} />
        <path d="M34 126h96v34c0 12-8 18-18 18H52c-10 0-18-6-18-18z" fill="#E0442E" {...s} /><path d="M34 138H20M130 138h14M28 126c0-16 108-16 108 0z" fill="#E0442E" {...s} /><circle cx={82} cy={110} r={5} fill="#FFD23F" {...s} /><circle cx={68} cy={146} r={4} fill={INK} /><circle cx={96} cy={146} r={4} fill={INK} /><path d="M70 158c8 9 16 9 24 0" {...line} /><path d="M54 104c-6-8 6-12 0-20M112 104c-6-8 6-12 0-20" {...line} stroke="#fff" />
        <path d="M196 140c0-26 72-26 72 0v20c0 24-72 24-72 0z" fill="#8FD0E0" {...s} /><path d="M268 142c24-4 24 28 0 26M196 154l-26-20" {...line} strokeWidth={7} /><path d="M212 124c4-12 36-12 40 0z" fill="#FFD23F" {...s} /><circle cx={222} cy={146} r={4} fill={INK} /><circle cx={244} cy={146} r={4} fill={INK} /><circle cx={233} cy={161} r={5} fill="#fff" {...s} />
      </>
    ),
  },
  "email-desk": {
    label: "A laptop with an email on the screen, next to a cup and a photo of the sea",
    art: (
      <>
        <Back fill="#FFE3D1" /><path d="M0 170h320v50H0z" fill="#C68A5B" {...s} />
        <rect x={20} y={20} width={78} height={62} rx={4} fill="#fff" {...s} /><path d="M28 28h62v46H28z" fill="#CFE3FF" {...s} /><path d="M28 58h62v16H28z" fill="#5E93E8" {...s} /><path d="M46 58V42h14v16M60 58V48h12v10" fill="#fff" {...s} /><path d="M46 42c0-9 14-9 14 0z" fill="#3D5A99" {...s} />
        <rect x={104} y={62} width={148} height={100} rx={8} fill="#14295E" {...s} /><rect x={112} y={70} width={132} height={84} rx={3} fill="#fff" {...s} />
        <path d="M122 80h40v26h-40zM122 80l20 15 20-15" fill="#FFD23F" {...s} /><path d="M172 86h62M172 98h46M122 118h112M122 130h100M122 142h70" {...line} />
        <path d="M88 162h180l16 18H72z" fill="#D5D9E4" {...s} /><path d="M100 171h150" {...line} strokeWidth={5} strokeDasharray="1 11" />
        <path d="M26 142h34v30c0 10-34 10-34 0z" fill="#E0442E" {...s} /><path d="M60 148c14 0 14 18 0 18M38 134c-5-8 5-10 0-18" {...line} />
        <path d="M280 170h28l-4-28h-20z" fill="#FF8A3D" {...s} /><path d="M294 142c-2-30-24-34-26-20 6 12 16 14 26 20zM294 142c0-34 22-40 24-24-4 14-14 16-24 24z" fill="#7CC48A" {...s} />
      </>
    ),
  },
  "diary-stage": {
    label: "A boy on a stage, in front of red curtains",
    art: (
      <>
        <Back fill="#3D4C78" /><path d="M160 0L84 176h152z" fill="#FFF1B8" opacity={0.75} />
        <path d="M0 0h70c0 70-14 130-40 172H0zM320 0h-70c0 70 14 130 40 172h30z" fill="#E0442E" {...s} /><path d="M24 0c0 70-6 120-14 170M48 0c0 60-8 110-22 160M296 0c0 70 6 120 14 170M272 0c0 60 8 110 22 160" {...line} /><path d="M0 0h320v18c-27 18-53 18-80 0-27 18-53 18-80 0-27 18-53 18-80 0-27 18-53 18-80 0z" fill="#C2410C" {...s} />
        <Person x={160} y={90} skin={1} shirt="#7CC48A" hair="#2B1B14" style="short"><path d="M-16-22l-8-22 14 8 10-14 10 14 14-8-8 22z" fill="#FFD23F" {...s} /></Person>
        <path d="M0 168h320v52H0z" fill="#C68A5B" {...s} />
        {[30, 82, 134, 186, 238, 290].map((x, i) => <g key={x}><circle cx={x} cy={202} r={16} fill={["#2B1B14", "#4A2C1A", "#8A5A36"][i % 3]} {...s} /></g>)}
      </>
    ),
  },
  "diary-dog": {
    label: "A small brown dog running past an open garden gate",
    art: (
      <>
        <Back fill="#CFE3FF" /><Cloud x={210} y={46} /><Ground y={138} /><Tree x={286} y={132} />
        {[8, 34, 60, 86].map((x) => <path key={x} d={`M${x} 156V92l9-10 9 10v64z`} fill="#fff" {...s} />)}<path d="M4 112h104M4 140h104" {...line} strokeWidth={5} />
        <path d="M112 164V76h12v88zM206 164V76h12v88z" fill="#C68A5B" {...s} /><path d="M206 90l-32 16v62l32-12zM190 98v62" fill="#fff" {...s} />
        {[224, 250].map((x) => <path key={x} d={`M${x} 156V92l9-10 9 10v64z`} fill="#fff" {...s} />)}
        <path d="M0 176h320v44H0z" fill="#E8D3A8" {...s} />
        <path d="M96 190l-14 14M108 194l-2 16M152 190l12 16M162 188l18 10" {...line} strokeWidth={7} /><path d="M92 166c16-8 38-6 54-4l8-18 16 4 12 10-6 10-14 2c-4 18-12 22-20 22h-38c-14 0-18-14-12-26z" fill="#A66A3F" {...s} /><path d="M92 172c-14-2-20-12-18-24" {...line} stroke="#A66A3F" strokeWidth={8} /><path d="M156 146c-8 2-10 14-4 22 8-4 10-14 4-22z" fill="#8A5A36" {...s} /><circle cx={168} cy={154} r={2.6} fill={INK} /><circle cx={182} cy={158} r={3.4} fill={INK} /><path d="M148 168l10 6" {...line} stroke="#E0442E" strokeWidth={5} />
      </>
    ),
  },
  "diary-pool": {
    label: "A boy swimming in a pool",
    art: (
      <>
        <Back fill="#FFF1B8" /><path d="M20 14h80v44H20zM120 14h80v44h-80zM220 14h80v44h-80z" fill="#CFE3FF" {...s} />
        <path d="M0 78h320v142H0z" fill="#8FB4FF" {...s} /><path d="M0 72h320v14H0z" fill="#fff" {...s} />
        {[112, 200].map((y) => <g key={y}>{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={8 + i * 30} cy={y} r={7} fill={i % 2 ? "#fff" : "#E0442E"} {...s} />)}</g>)}
        <path d="M66 152c26-10 60-10 90-4" {...line} stroke={SKIN[2]} strokeWidth={20} /><path d="M150 152c14-34 42-44 62-24" {...line} stroke={INK} strokeWidth={19} /><path d="M150 152c14-34 42-44 62-24" {...line} stroke={SKIN[2]} strokeWidth={13} />
        <circle cx={178} cy={152} r={21} fill={SKIN[2]} {...s} /><path d="M157 150c-2-32 44-32 42-2z" fill="#FF6B1A" {...s} /><path d="M180 156a5 5 0 1 0 10 0a5 5 0 1 0-10 0M180 155h-18" {...line} /><path d="M182 166c4 3 8 2 10-1" {...line} strokeWidth={2.5} />
        <path d="M20 172c12-8 20-8 30 0s20 8 30 0 20-8 30 0 20 8 30 0 20-8 30 0 20 8 30 0 20-8 30 0 20 8 30 0v12H20z" fill="#8FB4FF" /><path d="M20 172c12-8 20-8 30 0s20 8 30 0 20-8 30 0 20 8 30 0 20-8 30 0 20 8 30 0 20-8 30 0 20 8 30 0" {...line} stroke="#fff" strokeWidth={4} />
        <path d="M34 146l-14-10M40 158l-20 2" {...line} stroke="#fff" strokeWidth={5} />
      </>
    ),
  },
  "party-card": {
    label: "A party invitation with balloons",
    art: (
      <>
        <Back fill="#FFE3D1" />
        {[[44, 60, "#E0442E"], [90, 36, "#5E93E8"], [262, 52, "#FFD23F"], [294, 96, "#7CC48A"]].map(([x, y, fill]) => <g key={x}><path d={`M${x} ${Number(y) + 28}c-10 30 12 50 0 ${170 - Number(y)}`} {...line} /><ellipse cx={Number(x)} cy={Number(y)} rx={22} ry={27} fill={String(fill)} {...s} /></g>)}
        <g transform="rotate(-5 172 122)"><Notice x={108} y={52} w={130} h={138} /><path d="M118 62h110v34H118z" fill="#FFD23F" {...s} /><path d="M134 88l14-18 14 18zM182 72v16M174 80h16M206 74l8 12M214 74l-8 12" {...line} stroke="#E0442E" strokeWidth={4} /></g>
        {[[20, 170], [66, 192], [84, 120], [256, 190], [240, 24], [150, 24]].map(([x, y], i) => <path key={x} d={`M${x} ${y}l10 6`} {...line} stroke={["#E0442E", "#5E93E8", "#2E8B57"][i % 3]} strokeWidth={6} />)}
      </>
    ),
  },
  "party-phone": {
    label: "A phone with a message on it, on a table with plates and cups",
    art: (
      <>
        <Back fill="#FFF1B8" />
        <path d="M0 26c80 34 240 34 320 0" {...line} />{[24, 74, 124, 174, 224, 274].map((x, i) => <path key={x} d={`M${x} ${34 + [2, 11, 15, 15, 12, 4][i]}h26l-13 26z`} fill={["#E0442E", "#5E93E8", "#7CC48A"][i % 3]} {...s} />)}
        <path d="M0 124h320v96H0z" fill="#fff" {...s} /><path d="M0 148h320M0 180h320M50 124v96M270 124v96" {...line} stroke="#FFB3A0" strokeWidth={5} />
        <g transform="rotate(8 160 140)"><rect x={122} y={66} width={78} height={138} rx={12} fill="#14295E" {...s} /><rect x={130} y={80} width={62} height={106} rx={3} fill="#CFE3FF" {...s} /><path d="M137 92h46v32h-34l-12 9z" fill="#fff" {...s} /><path d="M145 103h28M145 113h20" {...line} /><path d="M146 146h38v26h-38z" fill="#BFE3C5" {...s} /></g>
        <ellipse cx={56} cy={164} rx={42} ry={16} fill="#8FB4FF" {...s} /><ellipse cx={56} cy={162} rx={26} ry={9} fill="#fff" {...s} />
        <path d="M252 122h34l-5 46h-24z" fill="#FF8A3D" {...s} /><path d="M272 122l8-24" {...line} strokeWidth={5} />
      </>
    ),
  },
  "party-door": {
    label: "A notice on the front door of a flat",
    art: (
      <>
        <Back fill="#E6EBF7" /><Ground y={196} fill="#C68A5B" />
        <path d="M100 196V18h120v178z" fill="#5E93E8" {...s} /><path d="M112 30h96v54h-96zM112 146h96v40h-96z" {...line} /><circle cx={208} cy={128} r={6} fill="#FFD23F" {...s} />
        <g transform="rotate(-3 156 96)"><Notice x={120} y={52} w={74} h={84} fill="#FFF1B8" /><circle cx={157} cy={56} r={4} fill="#E0442E" {...s} /></g>
        <path d="M92 192h136v14H92z" fill="#8A5A36" {...s} /><path d="M244 80h22v22h-22z" fill="#fff" {...s} /><circle cx={255} cy={91} r={4} fill="#E0442E" />
        <path d="M32 196l6-44h28l6 44z" fill="#FF6B1A" {...s} /><path d="M52 152c-4-40-30-44-32-26 8 16 20 16 32 26zM52 152c0-48 30-52 32-32-6 18-20 20-32 32z" fill="#7CC48A" {...s} />
      </>
    ),
  },
  "party-calendar": {
    label: "A calendar on a wall, with one day marked",
    art: (
      <>
        <Back fill="#CFE3FF" /><rect x={72} y={24} width={176} height={168} rx={10} fill="#fff" {...s} /><path d="M72 62V34a10 10 0 0 1 10-10h156a10 10 0 0 1 10 10v28z" fill="#E0442E" {...s} /><path d="M108 14v22M212 14v22" {...line} strokeWidth={7} /><path d="M124 46h72" {...line} stroke="#fff" strokeWidth={7} />
        {Array.from({ length: 28 }, (_, i) => <rect key={i} x={84 + (i % 7) * 22} y={76 + Math.floor(i / 7) * 27} width={18} height={20} rx={3} fill={i % 7 === 6 ? "#FFE3D1" : "#EEF3FF"} stroke={INK} strokeWidth={2} />)}
        <circle cx={225} cy={140} r={17} {...line} stroke="#E0442E" strokeWidth={5} />
        <g transform="rotate(28 274 168)"><path d="M266 100h16v76l-8 18-8-18z" fill="#FFD23F" {...s} /><path d="M266 176h16" {...line} /></g>
      </>
    ),
  },
  "party-cake": {
    label: "A big birthday cake on a table in a party room",
    art: (
      <>
        <Back fill="#FFE9A8" /><path d="M0 20c54 36 106 36 160 0 54 36 106 36 160 0" {...line} stroke="#5E93E8" strokeWidth={8} />
        <path d="M0 176h320v44H0z" fill="#fff" {...s} /><path d="M0 196h320" {...line} stroke="#FFB3A0" strokeWidth={6} />
        <path d="M150 176h20v12h-20zM92 170h136v10H92z" fill="#D5D9E4" {...s} />
        <path d="M100 118h120v52H100z" fill="#A66A3F" {...s} /><path d="M100 118h120v16c-10 14-20 14-30 0-10 14-20 14-30 0-10 14-20 14-30 0-10 14-20 14-30 0z" fill="#fff" {...s} />
        <path d="M122 78h76v40h-76z" fill="#A66A3F" {...s} /><path d="M122 78h76v12c-8 12-17 12-25 0-9 12-17 12-26 0-8 12-17 12-25 0z" fill="#FFB3A0" {...s} />
        {[136, 160, 184].map((x) => <circle key={x} cx={x} cy={72} r={8} fill="#E0442E" {...s} />)}
        {[36, 284].map((x) => <g key={x}><path d={`M${x} 98c-6 30 8 50 0 78`} {...line} /><ellipse cx={x} cy={72} rx={21} ry={26} fill={x < 100 ? "#7CC48A" : "#FF8A3D"} {...s} /></g>)}
      </>
    ),
  },
  "party-gift": {
    label: "Three presents with ribbons",
    art: (
      <>
        <Back fill="#D9C8F0" /><Ground y={180} fill="#C68A5B" />
        {[[26, 108, 84, 84, "#FF8A3D", "#fff"], [118, 70, 96, 122, "#7CC48A", "#FFD23F"], [222, 124, 76, 68, "#5E93E8", "#FFE3D1"]].map(([x, y, w, h, fill, r]) => {
          const [a, b, c, d] = [Number(x), Number(y), Number(w), Number(h)];
          return <g key={x}><rect x={a} y={b} width={c} height={d} rx={4} fill={String(fill)} {...s} /><path d={`M${a + c / 2 - 7} ${b}h14v${d}h-14zM${a} ${b + d / 2 - 7}h${c}v14h-${c}z`} fill={String(r)} {...s} /><path d={`M${a + c / 2} ${b}c-34-30-40 6 0 0 34-30 40 6 0 0z`} fill={String(r)} {...s} /></g>;
        })}
      </>
    ),
  },
  "young-baker": {
    label: "A boy in a white hat selling bread from a table outside a blue house",
    art: (
      <>
        <Back fill="#FFE3D1" /><Ground y={176} fill="#D5D9E4" />
        <path d="M36 176V70h248v106z" fill="#8FB4FF" {...s} /><path d="M22 74l36-48h204l36 48z" fill="#E0442E" {...s} />
        <path d="M54 92h46v44H54zM220 92h46v44h-46z" fill="#fff" {...s} /><path d="M77 92v44M54 114h46M243 92v44M220 114h46" {...line} />
        <Person x={160} y={106} skin={0} shirt="#fff" hair="#8A5A36" style="short"><path d="M-20-14c-20-6-14-34 4-28 6-16 28-16 32 0 20-6 24 22 4 28z" fill="#fff" {...s} /></Person>
        <path d="M44 172h232v28H44z" fill="#FFE9A8" {...s} /><path d="M30 164h260v14H30z" fill="#C68A5B" {...s} /><path d="M50 178v34M270 178v34" {...line} strokeWidth={8} />
        {[[44, 156], [92, 156], [206, 156], [252, 156]].map(([x, y]) => <g key={x}><path d={`M${x} ${y + 8}c-6-28 42-28 36 0z`} fill="#E3AC7D" {...s} /><path d={`M${x + 8} ${y - 6}l6 8M${x + 18} ${y - 8}l6 8`} {...line} /></g>)}
      </>
    ),
  },
  "beach-clean": {
    label: "A girl on a beach with a bag, picking up things from the sand",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={272} y={38} /><path d="M0 82h320v44H0z" fill="#5E93E8" {...s} /><path d="M30 100h40M120 106h46M226 98h44" {...line} stroke="#fff" /><Ground y={120} fill="#FFE9A8" />
        <Person x={128} y={106} skin={1} shirt="#FF8A3D" hair="#2B1B14" style="long" />
        <path d="M158 156l36 16" {...line} stroke={INK} strokeWidth={17} /><path d="M158 156l36 16" {...line} stroke={SKIN[1]} strokeWidth={11} />
        <path d="M40 146c-14 28-12 54 4 62h40c16-8 18-34 4-62l-10-8H50z" fill="#7CC48A" {...s} /><path d="M50 138c10 6 18 6 28 0" {...line} /><path d="M100 158l-18-14" {...line} stroke={INK} strokeWidth={15} /><path d="M100 158l-18-14" {...line} stroke={SKIN[1]} strokeWidth={9} />
        <g transform="rotate(62 214 178)"><path d="M204 172h20v34h-20zM209 160h10v12h-10z" fill="#BFD6FF" {...s} /><path d="M204 186h20" {...line} stroke="#E0442E" strokeWidth={5} /></g>
        <path d="M262 186l16-4 6 18-18 4z" fill="#E0442E" {...s} /><path d="M282 148c-4 8 6 12 14 8s14 0 10-8c-6-6-20-6-24 0z" fill="#fff" {...s} />
      </>
    ),
  },
  "story-tree-1": {
    label: "Picture 1: a boy and a girl looking at rubbish on the ground near a school",
    art: (
      <>
        <Back fill="#CFE3FF" /><path d="M150 130V52h150v78z" fill="#FFE9A8" {...s} /><path d="M142 54l83-34 83 34z" fill="#FF6B1A" {...s} /><path d="M212 130V96h26v34z" fill="#8FB4FF" {...s} /><path d="M166 70h28v22h-28zM256 70h28v22h-28z" fill="#fff" {...s} /><circle cx={225} cy={42} r={7} fill="#fff" {...s} />
        <Ground y={128} />
        {[[54, 0, "#FFD23F", "#2B2233", "long"], [118, 2, "#5E93E8", "#2B1B14", "short"]].map(([x, skin, shirt, hair, style]) => <g key={x} transform={`translate(${Number(x) * 0.28} 34)`}><Person x={Number(x) * 0.72} y={84} skin={skin as 0 | 2} shirt={String(shirt)} hair={String(hair)} style={style as "long" | "short"}><path d="M-8 14h16" stroke={SKIN[Number(skin)]} strokeWidth={8} /><path d="M-7 15c4-5 10-5 14 0" {...line} strokeWidth={2.5} /></Person></g>)}
        <g transform="rotate(70 190 186)"><path d="M180 180h18v30h-18zM185 170h8v10h-8z" fill="#BFD6FF" {...s} /></g><path d="M222 150l18-6 6 20-18 4z" fill="#E0442E" {...s} /><path d="M252 194c6-12 24-14 32-4 10 0 8 14-2 14h-24c-8 0-10-6-6-10z" fill="#fff" {...s} /><path d="M274 152l16 8-6 14-18-8z" fill="#C68A5B" {...s} /><path d="M204 204l14-6 4 12h-16z" fill="#FFD23F" {...s} />
      </>
    ),
  },
  "story-tree-2": {
    label: "Picture 2: the children planting a small tree, with full bags next to them",
    art: (
      <>
        <Back fill="#CFE3FF" /><Cloud x={210} y={48} /><Cloud x={40} y={40} /><Ground y={128} />
        <Person x={84} y={98} skin={0} shirt="#FFD23F" hair="#2B2233" style="long" /><Person x={232} y={98} skin={2} shirt="#5E93E8" hair="#2B1B14" style="short" />
        <path d="M118 208c4-22 76-22 80 0z" fill="#8A5A36" {...s} /><path d="M158 194v-62" {...line} stroke="#8A5A36" strokeWidth={7} /><path d="M158 158c-22 0-26-18-22-26 14 0 22 10 22 26zM158 146c20 0 26-16 22-26-14 0-22 12-22 26zM158 134c-8-8-8-20 0-28 8 8 8 20 0 28z" fill="#7CC48A" {...s} />
        <path d="M112 152l34 22M204 152l-34 22" {...line} stroke={INK} strokeWidth={15} /><path d="M112 152l34 22" {...line} stroke={SKIN[0]} strokeWidth={9} /><path d="M204 152l-34 22" {...line} stroke={SKIN[2]} strokeWidth={9} />
        {[14, 276].map((x) => <path key={x} d={`M${x} 164c-12 20-10 38 2 44h24c12-6 14-24 2-44l-8-8h-12z`} fill="#5B6B92" {...s} />)}
      </>
    ),
  },
  "story-tree-3": {
    label: "Picture 3: a tall tree full of flowers, and people sitting on the clean grass under it",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={284} y={36} /><Ground y={140} />
        <path d="M150 168c6-30 4-50 2-70h18c-2 20-4 40 2 70z" fill="#8A5A36" {...s} /><path d="M92 92c-26-8-20-40 4-42 4-30 44-38 62-22 22-18 62-4 62 24 24 4 26 36 0 42-20 16-108 16-128-2z" fill="#7CC48A" {...s} />
        {[[104, 72], [130, 48], [158, 74], [186, 46], [212, 74], [150, 28], [188, 90], [126, 92]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r={8} fill="#FFB3A0" {...s} strokeWidth={2} /><circle cx={x} cy={y} r={2.5} fill="#FFD23F" /></g>)}
        <g transform="translate(16 62) scale(.8)"><Person x={60} y={104} skin={0} shirt="#FFD23F" hair="#2B2233" style="long" /><Person x={306} y={104} skin={2} shirt="#5E93E8" hair="#2B1B14" style="short" /></g>
        <g transform="translate(46 92) scale(.66)"><Person x={128} y={116} skin={1} shirt="#E0442E" hair="#C9CDD8" style="bun" glasses /><Person x={216} y={116} skin={0} shirt="#fff" hair="#8A5A36" style="curly" /></g>
      </>
    ),
  },
  "friends-phone": {
    label: "A phone with a message on it, in front of a cinema in the evening",
    art: (
      <>
        <Back fill="#3D4C78" /><path d="M150 196V60h156v136z" fill="#E0442E" {...s} /><path d="M140 40h176v36H140z" fill="#FFD23F" {...s} />
        {[156, 180, 204, 228, 252, 276, 300].map((x) => <circle key={x} cx={x} cy={58} r={6} fill="#fff" {...s} />)}
        <path d="M168 94h40v54h-40zM248 94h40v54h-40z" fill="#CFE3FF" {...s} /><path d="M216 196v-62h26v62z" fill="#14295E" {...s} /><path d="M180 108l16 12-16 12zM258 108h20M258 120h20M258 132h12" {...line} /><Ground y={194} fill="#8E9BBB" />
        <rect x={34} y={30} width={98} height={172} rx={14} fill="#14295E" stroke="#fff" strokeWidth={3} /><rect x={42} y={46} width={82} height={136} rx={4} fill="#fff" {...s} />
        <path d="M50 60h60v46H64l-14 11z" fill="#BFE3C5" {...s} /><path d="M60 73h40M60 84h40M60 95h24" {...line} /><path d="M62 128h54v34l-10-8H62z" fill="#FFE9A8" {...s} /><path d="M72 141h32" {...line} /><circle cx={83} cy={192} r={4} fill="#fff" />
      </>
    ),
  },
  "friends-fridge": {
    label: "A note on the door of a fridge",
    art: (
      <>
        <Back fill="#FFE3D1" /><Ground y={192} fill="#C68A5B" /><path d="M0 116h84v80H0zM250 116h70v80h-70z" fill="#8FB4FF" {...s} /><path d="M0 104h90v14H0zM244 104h76v14h-76z" fill="#fff" {...s} />
        <path d="M22 104V74h32v30zM54 82c14 0 14 16 0 16" fill="#FFD23F" {...s} /><path d="M268 104V62l8-10h14l8 10v42z" fill="#fff" {...s} /><path d="M268 78h30" {...line} stroke="#5E93E8" strokeWidth={7} />
        <rect x={98} y={12} width={138} height={188} rx={12} fill="#E6EBF7" {...s} /><path d="M98 72h138M112 34v24M112 90v40" {...line} strokeWidth={5} />
        <g transform="rotate(-4 176 120)"><Notice x={134} y={86} w={82} h={84} fill="#FFF1B8" /><circle cx={175} cy={90} r={6} fill="#E0442E" {...s} /></g>
        <path d="M150 34h18v18h-18z" fill="#7CC48A" {...s} /><circle cx={202} cy={44} r={10} fill="#FF8A3D" {...s} />
      </>
    ),
  },
  "friends-board": {
    label: "A notice board on the wall of a school canteen",
    art: (
      <>
        <Back fill="#FFF1B8" /><rect x={54} y={14} width={212} height={108} rx={6} fill="#C68A5B" {...s} />
        <Notice x={116} y={24} w={92} h={86} /><Notice x={68} y={30} w={38} h={44} fill="#BFE3C5" /><Notice x={218} y={36} w={38} h={52} fill="#FFE3D1" />
        {[162, 87, 237].map((x, i) => <circle key={x} cx={x} cy={[28, 34, 40][i]} r={4} fill="#E0442E" {...s} strokeWidth={2} />)}
        <Ground y={196} fill="#D5D9E4" /><path d="M24 150h272v14H24z" fill="#5E93E8" {...s} /><path d="M52 164v42M268 164v42" {...line} strokeWidth={8} />
        <path d="M78 150c0-22 48-22 48 0z" fill="#FFD23F" {...s} /><path d="M66 150h72" {...line} strokeWidth={5} /><path d="M176 122h20l-3 28h-14z" fill="#FF8A3D" {...s} /><path d="M222 138a11 11 0 1 0 22 0c0-12-22-12-22 0z" fill="#E0442E" {...s} /><path d="M233 129l4-9" {...line} />
        <path d="M42 206h48M136 206h48M230 206h48" {...line} strokeWidth={7} />
      </>
    ),
  },
  "friends-laptop": {
    label: "A laptop on a desk, next to an open birthday card",
    art: (
      <>
        <Back fill="#D9C8F0" /><Ground y={166} fill="#C68A5B" />
        <rect x={34} y={54} width={156} height={102} rx={8} fill="#14295E" {...s} /><rect x={42} y={62} width={140} height={86} rx={3} fill="#fff" {...s} /><path d="M54 78h60M54 94h112M54 108h96M54 122h112M54 136h40" {...line} /><path d="M18 156h188l14 18H4z" fill="#D5D9E4" {...s} /><path d="M34 165h154" {...line} strokeWidth={5} strokeDasharray="1 11" />
        <path d="M226 178V86l38 14v92z" fill="#FFB3A0" {...s} /><path d="M264 100l38-14v92l-38 14z" fill="#fff" {...s} /><path d="M274 118l18-6M274 134l18-6M274 150l12-4" {...line} /><path d="M236 146v-20l18 6v20zM240 124v-10M250 128v-10" fill="#FFD23F" {...s} />
        <circle cx={262} cy={40} r={17} fill="#FFD23F" {...s} /><path d="M262 40V28M262 40l8 5" {...line} />
      </>
    ),
  },
  "friends-group": {
    label: "Photos of four friends on a table, next to scissors",
    art: (
      <>
        <Back fill="#BFE3C5" />
        {([[16, 18, -5, "#FF8A3D", 0, "#4A2C1A", "long"], [118, 14, 4, "#5E93E8", 2, "#2B1B14", "short"], [218, 22, -3, "#FFD23F", 1, "#2B2233", "bun"], [58, 114, 5, "#E0442E", 0, "#8A5A36", "curly"]] as const).map(([x, y, turn, shirt, skin, hair, style]) => (
          <g key={x} transform={`rotate(${turn} ${x + 42} ${y + 46})`}><rect x={x} y={y} width={84} height={92} rx={3} fill="#fff" {...s} /><rect x={x + 8} y={y + 8} width={68} height={64} fill="#CFE3FF" {...s} /><g transform={`translate(${x + 42} ${y + 40}) scale(.41)`}><Person x={0} y={0} shirt={shirt} skin={skin} hair={hair} style={style} /></g></g>
        ))}
        <g transform="translate(228 168) rotate(-24)"><path d="M-10-6l64-26M-10 6l64 14" {...line} stroke="#8E9BBB" strokeWidth={8} /><circle cx={-26} cy={-14} r={13} {...line} stroke="#E0442E" strokeWidth={7} /><circle cx={-26} cy={14} r={13} {...line} stroke="#E0442E" strokeWidth={7} /><circle cx={0} cy={0} r={4} fill={INK} /></g>
      </>
    ),
  },
  "homes-country": {
    label: "Different homes in the countryside: a cottage, a farmhouse, a block of flats by the sea and a wooden house by a lake",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={294} y={24} r={12} /><path d="M0 84c40-26 100-26 160 0v28H0z" fill="#9FD3A8" {...s} /><path d="M52 98V64h56v34z" fill="#fff" {...s} /><path d="M42 68l38-34 38 34z" fill="#E0442E" {...s} /><path d="M74 98V78h14v20z" fill="#5E93E8" {...s} /><path d="M100 48V30h10v26" fill="#C68A5B" {...s} />
        <path d="M160 88h160v24H160z" fill="#7CC48A" {...s} /><path d="M184 98V50h84v48z" fill="#FFD9B8" {...s} /><path d="M176 54l18-26h64l18 26z" fill="#C2410C" {...s} /><path d="M196 62h14v14h-14zM242 62h14v14h-14zM219 98V72h14v26z" fill="#fff" {...s} /><path d="M284 98V66c0-14 24-14 24 0v32z" fill="#E0442E" {...s} />
        <path d="M0 112h160v108H0z" fill="#FFE9A8" {...s} /><path d="M0 186h160v34H0z" fill="#5E93E8" {...s} /><path d="M46 186v-62h68v62z" fill="#fff" {...s} />{[132, 150, 168].map((y) => <path key={y} d={`M54 ${y}h52v8H54z`} fill="#8FB4FF" {...s} strokeWidth={2} />)}<path d="M12 204c8-6 16-6 24 0s16 6 24 0M96 204c8-6 16-6 24 0s16 6 24 0" {...line} stroke="#fff" />
        <path d="M160 112h160v108H160z" fill="#9FD3A8" {...s} /><path d="M160 184h160v36H160z" fill="#8FB4FF" {...s} /><path d="M200 184v-34h60v34z" fill="#C68A5B" {...s} /><path d="M190 154l40-28 40 28z" fill="#8A5A36" {...s} /><path d="M200 162h60M200 173h60" {...line} strokeWidth={2} /><path d="M222 184v-22h16v22z" fill="#FFD23F" {...s} /><Tree x={294} y={182} /><path d="M176 200h40l-8 10h-24z" fill="#FF6B1A" {...s} />
        <path d="M160 0v220M0 112h320" {...line} stroke="#fff" strokeWidth={6} />
      </>
    ),
  },
  "homes-town": {
    label: "Different homes: city flats, a low house with a garden, a house on a hill and a tall stone tower",
    art: (
      <>
        <Back fill="#CFE3FF" />
        <path d="M14 110V36h38v74zM58 110V14h44v96zM108 110V48h38v62z" fill="#FFE3D1" {...s} />{[[22, 46], [36, 46], [22, 66], [36, 66], [68, 26], [84, 26], [68, 46], [84, 46], [68, 66], [84, 66], [116, 58], [130, 58], [116, 78], [130, 78]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}h8v10h-8z`} fill="#FFD23F" {...s} strokeWidth={2} />)}
        <path d="M160 88h160v24H160z" fill="#7CC48A" {...s} /><path d="M180 98V62h120v36z" fill="#fff" {...s} /><path d="M170 66l18-26h104l18 26z" fill="#5B6B92" {...s} /><path d="M228 98V70h20v28z" fill="#2E8B57" {...s} /><path d="M194 72h22v14h-22zM262 72h22v14h-22z" fill="#8FB4FF" {...s} />
        <path d="M0 220v-24c30-50 60-62 84-62s50 16 76 62v24z" fill="#7CC48A" {...s} /><path d="M56 154v-26h52v26z" fill="#FFD23F" {...s} /><path d="M48 132l34-18 34 18z" fill="#E0442E" {...s} /><path d="M76 154v-16h12v16z" fill="#fff" {...s} /><path d="M82 156c-20 18 20 26-4 62" {...line} stroke="#fff" strokeWidth={6} />
        <path d="M160 190h160v30H160z" fill="#5E93E8" {...s} /><path d="M176 220c6-26 50-34 72-34s54 8 60 34z" fill="#D5D9E4" {...s} /><path d="M222 190l6-60h32l6 60z" fill="#C9CDD8" {...s} /><path d="M218 130h52v-12h-10v6h-10v-6h-12v6h-10v-6h-10z" fill="#8E9BBB" {...s} />{[142, 158, 174].map((y) => <path key={y} d={`M240 ${y}h8v9h-8z`} fill={INK} />)}
        <path d="M160 0v220M0 112h320" {...line} stroke="#fff" strokeWidth={6} />
      </>
    ),
  },
  "old-photo": {
    label: "An old family photo: a woman with white hair in a long blue dress and a boy in a cap, both smiling, in front of a cottage. There are hills behind the house, two chickens on the left, an old bicycle by the wall on the right, and an oil lamp in the window",
    art: (
      <>
        <Back fill="#C68A5B" /><rect x={8} y={8} width={304} height={204} fill="#FFF8E7" {...s} /><rect x={18} y={18} width={284} height={184} fill="#E9E1C9" {...s} />
        <path d="M18 92c50-50 90-40 130-18 40-40 100-40 154 10v40H18z" fill="#B9C7A2" {...s} />
        <path d="M74 156V76h172v80z" fill="#FFF8E7" {...s} /><path d="M60 82l28-44h144l28 44z" fill="#B0713F" {...s} />
        <path d="M88 94h36v32H88z" fill="#CFE3FF" {...s} /><path d="M98 126v-6h16v6zM102 120c-4-16 12-16 8 0z" fill="#FFD23F" {...s} strokeWidth={2} />
        <path d="M19 152h282v49H19z" fill="#B9A97C" {...s} />
        <g transform="translate(152 104) scale(.62)"><path d="M-36 78c0-34 12-46 36-46s36 12 36 46l10 70h-92z" fill="#5E93E8" {...s} /><Person x={0} y={0} skin={0} shirt="#5E93E8" hair="#F3F3F3" style="bun" /></g>
        <g transform="translate(204 124) scale(.55)"><path d="M-22 74h18v50h-18zM4 74h18v50H4z" fill="#5B6B92" {...s} /><Person x={0} y={0} skin={0} shirt="#FFF1B8" hair="#8A5A36" style="short"><path d="M-25-6c0-26 50-26 50 0z" fill="#5B6B92" {...s} /><path d="M20-6h16" {...line} strokeWidth={6} /></Person></g>
        <g transform="translate(262 164)"><circle cx={-16} cy={8} r={16} {...line} /><circle cx={20} cy={8} r={16} {...line} /><path d="M-16 8l10-22h18L2 8h-18M2 8l-10-27M20 8L11-22h9M-14-20h12" {...line} stroke="#3B3B3B" strokeWidth={4} /></g>
        {[[44, 176, "#fff"], [82, 188, "#A66A3F"]].map(([x, y, fill]) => <g key={x} transform={`translate(${x} ${y})`}><path d="M-14-4c8 6 14 0 16-10 8-4 12 0 12 6-2 12-10 16-18 14s-10-6-10-10z" fill={String(fill)} {...s} /><path d="M8-16l2-6 4 6" fill="#E0442E" {...s} strokeWidth={2} /><path d="M14-9l6 2M-4 6v8M2 6v8" {...line} strokeWidth={2.5} /><circle cx={10} cy={-10} r={1.6} fill={INK} /></g>)}
      </>
    ),
  },
  "study-desk": {
    label: "A girl at a desk with an open book, at night",
    art: (
      <>
        <Back fill="#5B6B92" /><rect x={196} y={16} width={98} height={76} rx={4} fill="#14295E" {...s} /><path d="M262 30a17 17 0 1 0 14 26 14 14 0 0 1-14-26z" fill="#FFD23F" /><path d="M245 16v76M196 54h98" {...line} stroke="#fff" strokeWidth={4} />
        <circle cx={48} cy={44} r={26} fill="#fff" {...s} /><path d="M48 44V26M48 44l-6-14" {...line} strokeWidth={4} />
        <path d="M250 176L208 98l52-22 58 100z" fill="#FFF1B8" opacity={0.35} />
        <Person x={142} y={92} skin={2} shirt="#FFD23F" hair="#2B1B14" style="curly" />
        <path d="M0 170h320v50H0z" fill="#C68A5B" {...s} />
        <path d="M142 162c-14-9-34-9-50-3v42c16-6 36-6 50 3 14-9 34-9 50-3v-42c-16-6-36-6-50 3z" fill="#fff" {...s} /><path d="M142 162v42M102 172c10-3 20-3 30 1M102 184c10-3 20-3 30 1M152 173c10-4 20-4 30-1M152 185c10-4 20-4 30-1" {...line} strokeWidth={2.5} />
        <path d="M246 176h54v10h-54zM273 176v-52l-26-22" {...line} strokeWidth={6} /><path d="M228 108l22-26 20 18-24 24z" fill="#FF6B1A" {...s} />
        <path d="M18 172h46v-14H18zM22 158h40v-14H22zM16 144h44v-14H16z" fill="#7CC48A" {...s} /><path d="M22 158h40v-14H22z" fill="#E0442E" {...s} />
      </>
    ),
  },
  "family-table": {
    label: "A family of four talking at the dinner table",
    art: (
      <>
        <Back fill="#FFE9A8" /><path d="M160 0v18" {...line} strokeWidth={5} /><path d="M126 40c0-28 68-28 68 0z" fill="#E0442E" {...s} />
        <Person x={46} y={96} skin={1} shirt="#7CC48A" hair="#2B1B14" style="curly" /><Person x={122} y={108} skin={1} shirt="#FF8A3D" hair="#2B1B14" style="long" /><Person x={198} y={108} skin={0} shirt="#5E93E8" hair="#2B1B14" style="short" /><Person x={274} y={96} skin={0} shirt="#D9C8F0" hair="#14295E" style="bun" />
        <path d="M66 22h42v28H88l-10 10V50H66z" fill="#fff" {...s} /><path d="M212 22h42v28h-12v10l-10-10h-20z" fill="#fff" {...s} /><path d="M76 32h22M76 41h14M222 32h22M222 41h14" {...line} strokeWidth={2.5} />
        <path d="M0 162h320v58H0z" fill="#fff" {...s} /><path d="M0 182h320" {...line} stroke="#FFB3A0" strokeWidth={6} />
        <path d="M128 164h64c0 24-12 30-32 30s-32-6-32-30z" fill="#5B6B92" {...s} /><path d="M136 164c4-14 14-10 18-4 6-10 16-8 18 0 6-6 12-2 14 4z" fill="#7CC48A" {...s} />
        {[44, 98, 222, 276].map((x) => <g key={x}><ellipse cx={x} cy={196} rx={22} ry={9} fill="#CFE3FF" {...s} /><path d={`M${x - 10} 194c4-10 16-10 20 0z`} fill="#fff" {...s} strokeWidth={2} /></g>)}
      </>
    ),
  },
  "strange-house": {
    label: "A dark, empty house at night, with a small yellow light in one window",
    art: (
      <>
        <Back fill="#2C3A66" /><path d="M56 22a22 22 0 1 0 20 32 18 18 0 0 1-20-32z" fill="#FFF1B8" />{[[110, 24], [20, 80], [280, 30], [300, 84], [210, 18]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={2.5} fill="#FFF1B8" />)}
        <path d="M0 176h320v44H0z" fill="#3E6B52" {...s} /><path d="M92 182V84h136v98z" fill="#7F8BB0" {...s} /><path d="M78 88l82-58 82 58z" fill="#4A5580" {...s} /><path d="M200 60V34h16v38" fill="#4A5580" {...s} />
        <path d="M108 100h34v28h-34zM178 100h34v28h-34zM108 142h34v28h-34z" fill="#14295E" {...s} /><path d="M178 100h34v28h-34z" fill="#FFD23F" {...s} /><path d="M195 100v28M125 100v28M125 142v28" {...line} />
        <path d="M172 182v-42h26v42z" fill="#8A5A36" {...s} /><circle cx={192} cy={162} r={2.6} fill="#FFD23F" /><path d="M160 220l12-38h26l16 38z" fill="#8E9BBB" {...s} />
        <path d="M268 178v-66M268 142l26-28M268 128l-20-24M294 114l2-18M294 114l14-4M248 104l-10-4M268 112l4-20" {...line} stroke="#14295E" strokeWidth={6} />
        {[10, 34, 58].map((x) => <path key={x} d={`M${x} 196v-34l8-9 8 9v34z`} fill="#C9CDD8" {...s} />)}<path d="M4 172h76" {...line} />
      </>
    ),
  },
  "class-walk": {
    label: "Students and a teacher walking round a sports field, under the moon in a morning sky",
    art: (
      <>
        <Back fill="#CFE3FF" /><circle cx={254} cy={44} r={24} fill="#fff" {...s} /><circle cx={246} cy={38} r={4} fill="#D5D9E4" /><circle cx={262} cy={50} r={5} fill="#D5D9E4" /><Cloud x={30} y={50} />
        <Ground y={110} /><path d="M-10 216c0-70 90-90 170-90s170 20 170 90z" fill="#E08A5B" {...s} /><path d="M50 220c4-44 60-56 110-56s106 12 110 56z" fill="#7CC48A" {...s} /><path d="M20 220c4-58 70-76 140-76s136 18 140 76" {...line} stroke="#fff" />
        <path d="M14 110V74h70v36zM8 78l41-24 41 24z" fill="#FFE9A8" {...s} /><path d="M42 110V88h14v22z" fill="#5E93E8" {...s} />
        {([[78, 128, "#FF8A3D", 0, "#4A2C1A", "long"], [130, 116, "#5E93E8", 2, "#2B1B14", "short"], [184, 116, "#FFD23F", 1, "#2B2233", "bun"], [238, 128, "#E0442E", 0, "#8A5A36", "curly"]] as const).map(([x, y, shirt, skin, hair, style], i) => (
          <g key={x} transform={`translate(${x} ${y}) scale(.5)`}><path d={i % 2 ? "M-10 76l-18 48M10 76l16 44" : "M-10 76l14 48M10 76l-16 46"} {...line} strokeWidth={13} /><Person x={0} y={0} shirt={shirt} skin={skin} hair={hair} style={style} glasses={i === 2} /></g>
        ))}
      </>
    ),
  },
  "healthy-ideas": {
    label: "Five ideas: fruit in the canteen, a bike club, lessons that start later, a day without phones and a swimming lesson",
    art: (
      <>
        <Back fill="#fff" /><path d="M0 0h106v110H0z" fill="#FFE9A8" /><path d="M106 0h108v110H106z" fill="#CFE3FF" /><path d="M214 0h106v110H214z" fill="#D9C8F0" /><path d="M0 110h160v110H0z" fill="#FFE3D1" /><path d="M160 110h160v110H160z" fill="#8FB4FF" />
        <path d="M20 62h66c0 24-12 32-33 32S20 86 20 62z" fill="#5E93E8" {...s} /><circle cx={40} cy={50} r={14} fill="#E0442E" {...s} /><circle cx={66} cy={50} r={14} fill="#FF8A3D" {...s} /><path d="M40 36l4-8M28 62c20 10 44 8 58-18-10 4-26 8-34 18z" fill="#FFD23F" {...s} />
        <g transform="translate(158 66)"><circle cx={-24} cy={8} r={19} fill="#fff" {...s} /><circle cx={26} cy={8} r={19} fill="#fff" {...s} /><path d="M-24 8l14-30h28L4 8h-28M4 8l-14-36M26 8L15-34h12M-18-30h16" {...line} stroke="#E0442E" strokeWidth={5} /></g>
        <circle cx={267} cy={58} r={32} fill="#fff" {...s} /><path d="M267 58V38M267 58l16 10M244 26l-10 10M290 26l10 10" {...line} strokeWidth={5} /><path d="M284 84l12 0-12 14h12" {...line} />
        <rect x={56} y={122} width={48} height={86} rx={8} fill="#14295E" {...s} /><rect x={62} y={132} width={36} height={60} fill="#CFE3FF" {...s} /><path d="M34 200l92-70" {...line} stroke="#E0442E" strokeWidth={9} />
        <path d="M184 168c18-10 34-10 50-2" {...line} stroke={SKIN[1]} strokeWidth={15} /><path d="M232 164c8-24 26-32 42-18" {...line} stroke={SKIN[1]} strokeWidth={10} /><circle cx={250} cy={168} r={15} fill={SKIN[1]} {...s} /><path d="M235 166c0-22 30-22 30-2z" fill="#FFD23F" {...s} /><path d="M160 184c12-8 20-8 30 0s20 8 30 0 20-8 30 0 20 8 30 0 20-8 40 0v36H160z" fill="#5E93E8" {...s} /><path d="M184 204c8-6 16-6 24 0s16 6 24 0 16-6 24 0" {...line} stroke="#fff" />
        <path d="M106 0v110M214 0v110M0 110h320M160 110v110" {...line} stroke="#fff" strokeWidth={6} />
      </>
    ),
  },
  "food-events-one": {
    label: "Four food events: a night market, a table with bread, a long table under trees and a museum with chocolate",
    art: (
      <Four fills={["#2C3A66", "#FFE9A8", "#CFE3FF", "#FFE3D1"]}>
        <>
          <path d="M0 14c40 16 120 16 160 0" {...line} stroke="#FFF1B8" />{[[24, 27], [56, 33], [104, 33], [136, 27]].map(([x, y]) => <path key={x} d={`M${x - 8} ${y}h16v12h-16z`} fill="#E0442E" {...s} strokeWidth={2} />)}
          <path d="M34 62v44M126 62v44" {...line} stroke="#C68A5B" strokeWidth={5} /><Awning x={20} y={50} w={120} fill="#FF8A3D" /><path d="M24 86h112v24H24z" fill="#C68A5B" {...s} /><path d="M44 82h30l-6 10H50zM88 82h30l-6 10H94z" fill="#fff" {...s} strokeWidth={2} />
        </>
        <>
          <path d="M0 84h160v26H0z" fill="#C68A5B" {...s} /><path d="M26 80c-8-32 62-32 54 0z" fill="#D9964E" {...s} /><path d="M40 62l6 12M54 60l4 13M68 64l2 11" {...line} strokeWidth={2.5} /><path d="M92 82c-4-10 40-34 50-22 4 8-34 26-50 22z" fill="#D9964E" {...s} /><path d="M104 70l6 6M116 63l6 6" {...line} strokeWidth={2.5} /><path d="M86 28h44M94 28v20M122 28v20" {...line} stroke="#8A5A36" /><path d="M94 48h28c0 0 0 8-14 8s-14-8-14-8z" fill="#fff" {...s} strokeWidth={2} />
        </>
        <>
          <Ground y={62} /><Tree x={24} y={72} /><Tree x={138} y={72} /><path d="M34 78h94l14 14H18z" fill="#fff" {...s} /><path d="M26 92v18M134 92v18" {...line} strokeWidth={5} />{[52, 80, 108].map((x) => <path key={x} d={`M${x - 9} 80c0 10 18 10 18 0z`} fill="#FF8A3D" {...s} strokeWidth={2} />)}
        </>
        <>
          <Small id="museum" x={6} y={10} size={92} /><path d="M106 34h42v56h-42z" fill="#7A4A2B" {...s} /><path d="M127 34v56M106 52h42M106 71h42" {...line} stroke="#4A2C1A" /><path d="M102 66h50v28h-50z" fill="#D9C8F0" {...s} />
        </>
      </Four>
    ),
  },
  "food-events-two": {
    label: "Four food events: a big cake, a fish in a pan, a cooking pot and a farmer's fruit stall in the early morning",
    art: (
      <Four fills={["#D9C8F0", "#CFE3FF", "#FFE9A8", "#FFE3D1"]}>
        <>
          <path d="M42 88V62h76v26z" fill="#FFB3A0" {...s} /><path d="M54 62V42h52v20z" fill="#fff" {...s} /><path d="M42 68c8 10 12 10 19 0 8 10 12 10 19 0 8 10 12 10 19 0 8 10 12 10 19 0" {...line} stroke="#fff" /><circle cx={80} cy={34} r={8} fill="#E0442E" {...s} /><path d="M80 26c2-8 6-10 10-10" {...line} /><path d="M28 90h104" {...line} strokeWidth={7} />
        </>
        <>
          <ellipse cx={68} cy={64} rx={56} ry={30} fill="#5B6B92" {...s} /><ellipse cx={68} cy={60} rx={46} ry={22} fill="#3B4A73" {...s} /><path d="M122 62h34" {...line} strokeWidth={12} /><path d="M34 60c14-20 44-18 56 0l14-10v20l-14-10c-12 18-42 20-56 0z" fill="#8FB4FF" {...s} /><circle cx={48} cy={57} r={3} fill={INK} /><path d="M50 22c-6-8 6-10 0-18M70 22c-6-8 6-10 0-18" {...line} stroke="#fff" />
        </>
        <>
          <path d="M40 48h80v38c0 8-6 12-14 12H54c-8 0-14-4-14-12z" fill="#E0442E" {...s} /><path d="M32 48h96M26 62h14M120 62h14" {...line} strokeWidth={7} /><path d="M60 38c-6-8 6-10 0-20M80 34c-6-8 6-10 0-20M100 38c-6-8 6-10 0-20" {...line} stroke="#8E9BBB" /><path d="M54 70c10 8 42 8 52 0" {...line} stroke="#fff" />
        </>
        <>
          <Sun x={28} y={24} r={13} /><path d="M34 52v54M146 52v54" {...line} stroke="#8A5A36" strokeWidth={5} /><Awning x={30} y={36} w={120} fill="#2E8B57" /><path d="M30 82h120v28H30z" fill="#C68A5B" {...s} />{[["#E0442E", 46], ["#E0442E", 60], ["#FFD23F", 82], ["#FFD23F", 96], ["#7CC48A", 118], ["#7CC48A", 132]].map(([f, x]) => <circle key={x} cx={Number(x)} cy={76} r={8} fill={String(f)} {...s} strokeWidth={2} />)}
        </>
      </Four>
    ),
  },
  "clothes-rail": {
    label: "A girl next to a row of different clothes in a small shop",
    art: (
      <>
        <Back fill="#FFE9A8" /><path d="M0 176h320v44H0z" fill="#C68A5B" {...s} /><Person x={62} y={144} skin={1} shirt="#7CC48A" hair="#2B1B14" style="curly" />
        <path d="M122 44h184M130 44v140M298 44v140M118 184h24M286 184h24" {...line} strokeWidth={6} />
        {([["jacket-plain", 132], ["dress", 178], ["jacket-stripes", 224]] as const).map(([id, x]) => <g key={id}><path d={`M${x + 40} 44c-4 8 0 10 0 14`} {...line} /><Small id={id} x={x - 4} y={52} size={84} /></g>)}
        <Small id="boots" x={176} y={150} size={44} /><Small id="bag" x={228} y={148} size={46} />
      </>
    ),
  },
  "clothes-market": {
    label: "Two people at a clothes stall. On the left, a girl with long brown hair in an orange top is holding a blue jacket. On the right, behind a table, there is a man with glasses in a green jumper. There are hats and brown boots on the table. A red dress, a yellow shirt and a pair of jeans are hanging behind them. They are both smiling",
    art: (
      <>
        <Back fill="#CFE3FF" /><Awning x={0} y={0} w={320} fill="#E0442E" /><path d="M0 38h320" {...line} strokeWidth={5} />
        <Small id="dress" x={92} y={40} size={72} /><path d="M176 46l12-4h22l12 4 12 18-13 8-5-6v36h-34V66l-5 6-13-8z" fill="#FFD23F" {...s} /><path d="M190 42c4 10 14 10 18 0" {...line} /><g transform="translate(262 40)"><path d="M0 0h36l6 66H26l-8-40-8 40H-6z" fill="#3D5A99" {...s} /><path d="M0 9h36" {...line} strokeWidth={2} /></g>
        <Person x={238} y={112} skin={0} shirt="#2E8B57" hair="#2B2233" style="short" glasses />
        <Person x={64} y={102} skin={1} shirt="#FF8A3D" hair="#6B3F22" style="long" />
        <path d="M132 172h188v48H132z" fill="#C68A5B" {...s} /><path d="M132 186h188" {...line} strokeWidth={2} />
        <g transform="translate(156 166) scale(.8)"><path d="M-26 8c0-8 52-8 52 0z" fill="#FFF1B8" {...s} /><path d="M-14 4c0-26 28-26 28 0z" fill="#FFF1B8" {...s} /><path d="M-14 1h28" {...line} stroke="#E0442E" strokeWidth={5} /></g><Small id="cap" x={174} y={145} size={36} /><Small id="boots" x={276} y={134} size={42} />
        <g transform="translate(20.7 55) scale(.72)"><path d="M56 126h36l20 14 12 58-18 4-4-14v32H46v-32l-4 14-18-4 12-58z" fill="#5E93E8" {...s} /><path d="M56 126l18 18 18-18M74 144v76" {...line} /></g><path d="M32 150c-14 14-8 26 12 14M116 150c14 14 8 26-12 14" {...line} strokeWidth={20} /><path d="M32 150c-14 14-8 26 12 14M116 150c14 14 8 26-12 14" {...line} stroke="#FF8A3D" strokeWidth={14} /><circle cx={50} cy={160} r={9} fill={SKIN[1]} {...s} /><circle cx={98} cy={160} r={9} fill={SKIN[1]} {...s} />
      </>
    ),
  },
  "hockey-pitch": {
    label: "Two hockey players with sticks and a ball on a green pitch, with a crowd behind them",
    art: (
      <>
        <Back fill="#CFE3FF" /><path d="M0 44h320v56H0z" fill="#5B6B92" {...s} />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={10 + (i % 13) * 25} cy={i < 13 ? 60 : 82} r={8} fill={["#FFD23F", "#F7CFA8", "#E0442E", "#C68A5B", "#7CC48A"][(i * 3) % 5]} {...s} strokeWidth={2} />)}
        <Ground y={100} /><path d="M0 122h320M160 100v120" {...line} stroke="#fff" />
        {([[92, "#E0442E", 1, "#2B1B14", "long", 1], [232, "#FFD23F", 0, "#8A5A36", "bun", -1]] as const).map(([x, shirt, skin, hair, style, way]) => (
          <g key={x} transform={`translate(${x} 100) scale(${0.62 * way} .62)`}><path d="M-10 74l-14 74M10 74l22 70" {...line} stroke={SKIN[skin]} strokeWidth={13} /><path d="M-26 70h52l4 34h-60z" fill="#3D5A99" {...s} /><Person x={0} y={0} shirt={shirt} skin={skin} hair={hair} style={style} /><path d="M30 60l42 84c6 10 20 6 18-6" {...line} stroke="#8A5A36" strokeWidth={9} /><circle cx={38} cy={76} r={9} fill={SKIN[skin]} {...s} /></g>
        ))}
        <circle cx={161} cy={194} r={7} fill="#fff" {...s} />
      </>
    ),
  },
  "glass-bottles": {
    label: "Green, clear and brown bottles next to a recycling bin",
    art: (
      <>
        <Back fill="#FFE9A8" /><path d="M0 178h320v42H0z" fill="#BFE3C5" {...s} />
        <path d="M30 78h92l-10 118H40z" fill="#2E8B57" {...s} /><path d="M22 62h108v18H22z" fill="#7CC48A" {...s} /><path d="M58 122l12-18h14l8 14M96 124l6 14-8 14H78M66 152l-12-2-6-12 8-12M92 108l0 10-10 2M84 146l-8 6 8 8M50 128l8-6 6 8" {...line} stroke="#fff" />
        {([[158, "#7CC48A"], [208, "#fff"], [258, "#C68A5B"]] as const).map(([x, fill]) => <g key={x}><path d={`M${x} 196v-66c0-12 12-14 12-28V76h16v26c0 14 12 16 12 28v66z`} fill={fill} {...s} /><path d={`M${x + 9} 68h22v12h-22z`} fill="#FFD23F" {...s} /><path d={`M${x + 8} 142h24v26h-24z`} fill={fill === "#fff" ? "#CFE3FF" : "#fff"} {...s} strokeWidth={2} /></g>)}
      </>
    ),
  },
  "fix-lift": {
    label: "Closed lift doors with a notice, next to some stairs",
    art: (
      <>
        <Back fill="#FFE3D1" /><path d="M0 194h320v26H0z" fill="#8E9BBB" {...s} /><path d="M38 34h128v160H38z" fill="#5B6B92" {...s} /><path d="M50 48h104v146H50z" fill="#D5D9E4" {...s} /><path d="M102 48v146" {...line} /><Notice x={72} y={82} w={60} h={52} fill="#FFF1B8" />
        <path d="M180 94h14v30h-14z" fill="#fff" {...s} /><path d="M184 106l3-5 3 5M184 113l3 5 3-5" {...line} strokeWidth={2} /><path d="M208 194v-22h28v-26h28v-26h28V94h28v100z" fill="#C68A5B" {...s} /><path d="M208 122l84-78h28M222 158v-48M250 132V84M278 106V57" {...line} stroke="#8A5A36" strokeWidth={5} />
      </>
    ),
  },
  "fix-phone": {
    label: "A phone with a message on it, on a kitchen table",
    art: (
      <>
        <Back fill="#CFE3FF" /><path d="M0 150h320v70H0z" fill="#C68A5B" {...s} /><path d="M206 20h92v70h-92z" fill="#fff" {...s} /><path d="M252 20v70M206 55h92" {...line} />
        <g transform="translate(116 18) rotate(4)"><rect width={96} height={176} rx={14} fill="#14295E" {...s} /><rect x={8} y={14} width={80} height={144} rx={4} fill="#fff" /><path d="M16 26h56v44H28l-12 10z" fill="#BFE3C5" {...s} strokeWidth={2} /><path d="M24 38h40M24 48h32M24 58h38" {...line} strokeWidth={2.5} /><path d="M80 98H36v28h32l12 9z" fill="#CFE3FF" {...s} strokeWidth={2} /><path d="M44 107h26M44 117h18" {...line} strokeWidth={2.5} /></g>
        <path d="M34 146h48v36c0 8-48 8-48 0z" fill="#E0442E" {...s} /><path d="M82 154c18-4 18 24 0 20M48 136c-5-8 5-10 0-18M66 136c-5-8 5-10 0-18" {...line} />
      </>
    ),
  },
  "fix-bikes": {
    label: "A bicycle and some tools in front of a small workshop",
    art: (
      <>
        <Back fill="#CFE3FF" /><Ground y={172} fill="#D5D9E4" /><path d="M24 172V52h272v120z" fill="#FFF8E7" {...s} /><Awning x={20} y={34} w={280} fill="#5E93E8" /><path d="M44 82h64v90H44z" fill="#5B6B92" {...s} />
        <g transform="translate(212 150)"><circle cx={-46} cy={16} r={34} fill="#fff" {...s} /><circle cx={50} cy={16} r={34} fill="#fff" {...s} /><path d="M-46 16l24-52h52L6 16h-52M6 16l-28-52M50 16L28-46h20M-32-38h22" {...line} stroke="#E0442E" strokeWidth={7} /><circle cx={6} cy={16} r={8} fill="#FFD23F" {...s} /></g>
        <path d="M34 184h70v26H34zM54 184v-10h30v10" fill="#E0442E" {...s} /><path d="M34 196h70" {...line} /><g transform="translate(76 112) rotate(30)"><path d="M-5-14c-12-4-12-20-2-24v12h14v-12c10 4 10 20-2 24v44h-10z" fill="#C9CDD8" {...s} /></g>
      </>
    ),
  },
  "fix-parcel": {
    label: "A delivery van in front of a house, with a card on the door",
    art: (
      <>
        <Back fill="#CFE3FF" /><Cloud x={210} y={44} /><Ground y={150} /><path d="M20 158V74h116v84z" fill="#FFE9A8" {...s} /><path d="M8 80l70-54 70 54z" fill="#C2410C" {...s} /><path d="M34 92h28v26H34z" fill="#8FB4FF" {...s} /><path d="M84 158V96h34v62z" fill="#2E8B57" {...s} /><path d="M92 108h18v14H92z" fill="#fff" {...s} strokeWidth={2} />
        <path d="M0 178h320v42H0z" fill="#8E9BBB" {...s} /><path d="M154 188v-86h96v86z" fill="#fff" {...s} /><path d="M250 122h34l24 30v36h-58z" fill="#FF8A3D" {...s} /><path d="M260 132h20l14 20h-34z" fill="#CFE3FF" {...s} /><path d="M184 124h36v34h-36zM202 124v34M184 136h36" fill="#C68A5B" {...s} />{[184, 280].map((x) => <g key={x}><circle cx={x} cy={190} r={17} fill="#3B3B3B" {...s} /><circle cx={x} cy={190} r={7} fill="#fff" /></g>)}
      </>
    ),
  },
  "fix-tap": {
    label: "A note on a wall next to a bathroom tap and a sink",
    art: (
      <>
        <Back fill="#CFE3FF" /><path d="M0 40h320M0 80h320M0 120h320M54 0v40M160 0v40M266 0v40M106 40v40M214 40v40M54 80v40M160 80v40M266 80v40" {...line} stroke="#fff" />
        <path d="M40 132h140c0 40-20 58-70 58s-70-18-70-58z" fill="#fff" {...s} /><path d="M30 124h160v14H30z" fill="#fff" {...s} /><path d="M92 190h36v30H92z" fill="#D5D9E4" {...s} />
        <path d="M98 124V84c0-30 46-30 46 0v6h-16v-6c0-8-14-8-14 0v40z" fill="#C9CDD8" {...s} /><path d="M80 96h18v12H80zM68 88h12v28H68z" fill="#C9CDD8" {...s} /><path d="M136 98c-8 12 8 12 0 0z" fill="#5E93E8" {...s} strokeWidth={2} />
        <g transform="rotate(4 252 90)"><Notice x={212} y={42} w={82} h={100} fill="#FFF1B8" /></g><path d="M246 30h18v18h-18z" fill="#E0442E" {...s} />
      </>
    ),
  },
  "shops-one": {
    label: "Four shops: books, musical instruments, sports shoes and presents",
    art: (
      <Four fills={["#FFE9A8", "#CFE3FF", "#D9C8F0", "#BFE3C5"]}>
        <>
          <path d="M14 36h132M14 72h132M14 108h132M14 10v98M146 10v98" {...line} stroke="#8A5A36" strokeWidth={6} />{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${20 + (i % 9) * 13} ${i < 9 ? 69 : 105}v-${22 + ((i * 7) % 9)}h11v${22 + ((i * 7) % 9)}z`} fill={["#E0442E", "#5E93E8", "#FFD23F", "#7CC48A", "#fff"][(i * 2) % 5]} {...s} strokeWidth={2} />)}<Small id="book" x={58} y={2} size={36} />
        </>
        <>
          <Small id="guitar" x={4} y={8} size={94} /><ellipse cx={122} cy={62} rx={26} ry={9} fill="#fff" {...s} /><path d="M96 62v28c0 12 52 12 52 0V62c0 12-52 12-52 0z" fill="#E0442E" {...s} /><path d="M108 44l22 14M140 36l-16 22" {...line} stroke="#8A5A36" strokeWidth={5} />
        </>
        <>
          <path d="M12 56h136M12 104h136" {...line} strokeWidth={6} /><Small id="trainers" x={18} y={4} size={56} /><Small id="trainers" x={88} y={4} size={56} /><Small id="trainers" x={52} y={52} size={56} />
        </>
        <>
          <path d="M22 50h52v48H22z" fill="#E0442E" {...s} /><path d="M16 40h64v14H16zM48 40v58M48 40c-24-4-14-24 0 0 14-24 24-4 0 0" fill="#FFD23F" {...s} /><path d="M96 76h40l-6 24h-28z" fill="#C68A5B" {...s} /><Flower x={106} y={48} fill="#FF8A3D" stem={28} /><Flower x={126} y={40} fill="#D9C8F0" stem={36} />
        </>
      </Four>
    ),
  },
  "shops-two": {
    label: "Four more shops: phones and laptops, a food market, paints and pens, and used sports things",
    art: (
      <Four fills={["#CFE3FF", "#FFE3D1", "#FFE9A8", "#BFE3C5"]}>
        <>
          <path d="M18 78V32h72v46z" fill="#5B6B92" {...s} /><path d="M26 40h56v30H26z" fill="#fff" {...s} strokeWidth={2} /><path d="M8 78h92l6 12H2z" fill="#D5D9E4" {...s} /><rect x={114} y={24} width={34} height={66} rx={6} fill="#14295E" {...s} /><path d="M119 32h24v46h-24z" fill="#CFE3FF" {...s} strokeWidth={2} />
        </>
        <>
          <path d="M24 40v66M136 40v66" {...line} stroke="#8A5A36" strokeWidth={5} /><Awning x={20} y={16} w={120} fill="#E0442E" /><path d="M20 78h120v32H20z" fill="#C68A5B" {...s} /><path d="M32 78l8-24 8 24zM50 78l8-24 8 24z" fill="#FF8A3D" {...s} /><path d="M40 54l-5-8M40 54l5-8M58 54l-5-8M58 54l5-8" {...line} stroke="#2E8B57" />{[82, 100, 118].map((x) => <circle key={x} cx={x + 2} cy={70} r={9} fill="#E0442E" {...s} />)}
        </>
        <>
          <path d="M82 60c0-48-70-44-70 4 0 34 34 40 40 28 4-10-6-16 6-20 12-2 24 4 24-12z" fill="#C68A5B" {...s} />{[["#E0442E", 28, 48], ["#5E93E8", 44, 34], ["#FFD23F", 64, 40], ["#7CC48A", 26, 70]].map(([f, x, y]) => <circle key={x} cx={Number(x)} cy={Number(y)} r={7} fill={String(f)} {...s} strokeWidth={2} />)}{[["#E0442E", 100], ["#5E93E8", 118], ["#2E8B57", 136]].map(([f, x]) => <path key={x} d={`M${x} 96V36l6-14 6 14v60z`} fill={String(f)} {...s} />)}
        </>
        <>
          <ellipse cx={42} cy={38} rx={22} ry={27} fill="#fff" {...s} /><path d="M34 14v48M42 12v52M50 14v48M22 30h40M20 40h44M24 50h36" {...line} strokeWidth={1.5} /><path d="M42 65v36" {...line} stroke="#E0442E" strokeWidth={8} /><Small id="ball" x={76} y={56} size={52} /><Small id="bike" x={84} y={0} size={62} />
        </>
      </Four>
    ),
  },
  "present-ideas": {
    label: "Five ideas for a present: flowers, a cake, a book, a watch and a photo album",
    art: (
      <>
        <Back fill="#fff" /><path d="M0 0h106v110H0z" fill="#BFE3C5" /><path d="M106 0h108v110H106z" fill="#D9C8F0" /><path d="M214 0h106v110H214z" fill="#FFE9A8" /><path d="M0 110h160v110H0z" fill="#CFE3FF" /><path d="M160 110h160v110H160z" fill="#FFE3D1" />
        <Flower x={32} y={36} fill="#E0442E" stem={32} /><Flower x={54} y={24} fill="#FF8A3D" stem={44} /><Flower x={76} y={36} fill="#D9C8F0" stem={32} /><path d="M26 62h56l-16 40H42z" fill="#fff" {...s} /><path d="M40 84h28" {...line} stroke="#E0442E" strokeWidth={5} />
        <path d="M130 88V56h60v32z" fill="#FFB3A0" {...s} /><path d="M130 62c6 9 9 9 15 0 6 9 9 9 15 0 6 9 9 9 15 0 6 9 9 9 15 0" {...line} stroke="#fff" /><path d="M146 56V40M160 56V40M174 56V40" {...line} stroke="#5E93E8" strokeWidth={5} />{[146, 160, 174].map((x) => <circle key={x} cx={x} cy={32} r={4} fill="#FFD23F" {...s} strokeWidth={2} />)}<path d="M120 90h80" {...line} strokeWidth={6} />
        <path d="M240 20h54v70h-54c-8 0-8-70 0-70z" fill="#3D5A99" {...s} /><path d="M240 90c-6 0-6-12 0-12h54v12z" fill="#fff" {...s} /><path d="M252 36h30M252 46h20" {...line} stroke="#FFD23F" />
        <path d="M66 118h28v94H66z" fill="#A66A3F" {...s} /><circle cx={80} cy={165} r={28} fill="#FFD23F" {...s} /><circle cx={80} cy={165} r={20} fill="#fff" {...s} /><path d="M80 165v-12M80 165l9 5" {...line} />
        <path d="M240 134c-18-8-42-8-58-2v66c16-6 40-6 58 2 18-8 42-8 58-2v-66c-16-6-40-6-58 2z" fill="#E0442E" {...s} /><path d="M240 138c-16-7-36-7-50-3v56c14-4 34-4 50 3 16-7 36-7 50-3v-56c-14-4-34-4-50 3zM240 138v56" fill="#fff" {...s} strokeWidth={2} />{[[198, 144, "#8FB4FF"], [214, 168, "#BFE3C5"], [252, 144, "#FFD23F"], [262, 168, "#D9C8F0"]].map(([x, y, f]) => <g key={x}><path d={`M${x} ${y}h20v16h-20z`} fill={String(f)} {...s} strokeWidth={2} /><circle cx={Number(x) + 10} cy={Number(y) + 8} r={4} fill={SKIN[1]} {...s} strokeWidth={1.5} /></g>)}
        <path d="M106 0v110M214 0v110M0 110h320M160 110v110" {...line} stroke="#fff" strokeWidth={6} />
      </>
    ),
  },
  "trips-one": {
    label: "Four trips: a train in the mountains, a city museum, tents on an island and a small boat on a river",
    art: (
      <Four fills={["#CFE3FF", "#FFE9A8", "#CFE3FF", "#BFE3C5"]}>
        <>
          <path d="M0 80L44 18l30 40 30-46 56 68z" fill="#8E9BBB" {...s} /><path d="M32 36l12-18 12 17-8 5-6-5zM92 30l12-18 14 17-9 5-7-6z" fill="#fff" {...s} strokeWidth={2} /><path d="M0 78h160v32H0z" fill="#7CC48A" {...s} /><path d="M14 92V70h96c18 0 28 10 30 22z" fill="#E0442E" {...s} /><path d="M24 75h18v9H24zM50 75h18v9H50zM76 75h18v9H76z" fill="#CFE3FF" {...s} strokeWidth={2} /><path d="M0 98h160" {...line} strokeWidth={5} />
        </>
        <>
          <Small id="museum" x={34} y={8} size={94} /><path d="M10 104h140" {...line} />
        </>
        <>
          <Sun x={136} y={22} r={11} /><path d="M0 74h160v36H0z" fill="#5E93E8" {...s} /><path d="M10 92c8-30 40-34 70-34s56 8 66 34c-30 14-106 14-136 0z" fill="#FFE9A8" {...s} /><path d="M30 86l20-32 20 32z" fill="#FF8A3D" {...s} /><path d="M44 86l6-14 6 14z" fill="#5B6B92" {...s} strokeWidth={2} /><path d="M80 88l16-26 16 26z" fill="#E0442E" {...s} /><path d="M91 88l5-11 5 11z" fill="#5B6B92" {...s} strokeWidth={2} /><path d="M128 84c-2-16 0-26 4-36" {...line} stroke="#8A5A36" strokeWidth={5} /><path d="M132 48c-14-8-22 0-24 6M132 48c-2-14-14-16-20-12M132 48c8-10 18-6 20 0M132 48c12-2 18 6 16 12" {...line} stroke="#2E8B57" strokeWidth={5} />
        </>
        <>
          <Tree x={22} y={58} /><Tree x={132} y={58} /><path d="M0 60h160v50H0z" fill="#8FB4FF" {...s} /><path d="M46 70V48h60v22z" fill="#FFD23F" {...s} /><path d="M40 46h72" {...line} strokeWidth={5} /><path d="M54 54h12v9H54zM74 54h12v9H74z" fill="#fff" {...s} strokeWidth={2} /><path d="M26 70h108l-12 18H38z" fill="#C2410C" {...s} /><path d="M14 98c8-6 16-6 24 0s16 6 24 0 16-6 24 0 16 6 24 0 16-6 24 0" {...line} stroke="#fff" />
        </>
      </Four>
    ),
  },
  "trips-two": {
    label: "Four more trips: an elephant and a giraffe, skiing in the snow, a farm and a beach with a pool",
    art: (
      <Four fills={["#FFE3D1", "#CFE3FF", "#FFE9A8", "#CFE3FF"]}>
        <>
          <Sun x={82} y={22} r={11} /><path d="M0 88h160v22H0z" fill="#E8C26A" {...s} /><path d="M22 94V62c0-22 52-24 60 0v32H68V80H38v14z" fill="#8E9BBB" {...s} /><path d="M20 78c-14-2-10-34 6-32 20 0 20 32 4 34" {...line} strokeWidth={6} /><path d="M12 68c-8 6-2 18-6 26" {...line} strokeWidth={11} /><path d="M12 68c-8 6-2 18-6 26" {...line} stroke="#8E9BBB" strokeWidth={6} /><path d="M20 76c-14-2-10-32 6-30 18 0 18 30 4 32z" fill="#A9B4CF" {...s} /><circle cx={18} cy={58} r={2} fill={INK} />
          <path d="M108 96V60h32v36h-8V74h-16v22zM132 62l4-44 12-2 6 8-10 6-2 32z" fill="#FFD23F" {...s} /><path d="M138 16V8M146 15V8" {...line} /><circle cx={120} cy={66} r={2.6} fill="#A66A3F" /><circle cx={130} cy={68} r={2.6} fill="#A66A3F" /><circle cx={138} cy={42} r={2.4} fill="#A66A3F" />
        </>
        <>
          <path d="M0 46l70 20 90 36v8H0z" fill="#fff" {...s} /><path d="M112 66l14-28 14 28zM108 84l18-30 18 30z" fill="#2E8B57" {...s} /><g transform="translate(62 32) rotate(18)"><path d="M-26 40h64c6 0 8-4 8-6" {...line} stroke="#E0442E" strokeWidth={5} /><path d="M0 2l-8 18 10 6-4 13" {...line} stroke="#3D5A99" strokeWidth={9} /><path d="M2 0l18 8M20 8l-6 30" {...line} strokeWidth={4} /><circle cx={4} cy={-10} r={9} fill={SKIN[0]} {...s} /><path d="M-6-11c0-14 20-14 20 0z" fill="#FF8A3D" {...s} /></g>
        </>
        <>
          <Small id="farm" x={2} y={6} size={98} /><path d="M104 98V80c0-12 34-12 34 0v18h-7V88h-20v10z" fill="#fff" {...s} /><path d="M134 72h16l4 10-10 6-10-4z" fill="#fff" {...s} /><path d="M112 78h10v6h-10z" fill={INK} /><circle cx={143} cy={78} r={1.8} fill={INK} />
        </>
        <>
          <Sun x={26} y={20} r={11} /><path d="M0 46h160v26H0z" fill="#5E93E8" {...s} /><path d="M0 68h160v42H0z" fill="#FFE9A8" {...s} /><ellipse cx={108} cy={90} rx={42} ry={13} fill="#8FB4FF" {...s} /><path d="M42 98V44" {...line} strokeWidth={5} /><path d="M10 52c4-30 60-30 64 0z" fill="#E0442E" {...s} /><path d="M32 52c0-18 4-22 10-22s10 4 10 22z" fill="#fff" {...s} /><path d="M20 100h40l12-12" {...line} stroke="#2E8B57" strokeWidth={7} />
        </>
      </Four>
    ),
  },
  "car-free-street": {
    label: "A street with trees, seats and a café in the middle of the road, and children on bikes. There are no cars",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={286} y={30} r={15} /><Shops />
        <path d="M0 124h320v96H0z" fill="#E9E1C9" {...s} /><path d="M0 170h320" {...line} stroke="#fff" strokeDasharray="22 16" />
        <Tree x={44} y={176} /><Tree x={284} y={176} /><path d="M66 168h54M74 168v16M112 168v16M66 156h54" {...line} stroke="#8A5A36" strokeWidth={6} />
        <path d="M220 128v52M206 180h28" {...line} strokeWidth={4} /><path d="M184 132c8-26 64-26 72 0z" fill="#E0442E" {...s} /><path d="M200 156h40" {...line} strokeWidth={6} />
        <Rider x={132} y={178} shirt="#FFD23F" skin={1} hair="#2B1B14" style="short" /><Rider x={214} y={196} shirt="#7CC48A" skin={0} hair="#8A5A36" style="long" />
      </>
    ),
  },
  "street-busy": {
    label: "A grey street with an old clock tower in the middle. The road is full of cars in a line, with a bus behind them, and there is smoke in the air. Nobody is walking",
    art: (
      <>
        <Back fill="#C9CDD8" /><Cloud x={18} y={36} fill="#8E9BBB" /><Cloud x={236} y={44} fill="#8E9BBB" /><Shops /><ClockTower />
        <path d="M0 124h320v96H0z" fill="#7F8BB0" {...s} /><path d="M0 172h320" {...line} stroke="#fff" strokeDasharray="22 16" />
        <path d="M6 160v-44c0-6 4-8 8-8h92c6 0 8 4 8 8v44z" fill="#E0442E" {...s} /><path d="M14 118h20v18H14zM40 118h20v18H40zM66 118h20v18H66zM92 118h22v26H92z" fill="#CFE3FF" {...s} strokeWidth={2} />{[30, 92].map((x) => <circle key={x} cx={x} cy={162} r={9} fill="#3B3B3B" {...s} />)}
        <Car x={124} y={164} fill="#FFD23F" /><Car x={188} y={164} fill="#5E93E8" /><Car x={252} y={164} fill="#fff" />
        <Car x={8} y={212} fill="#7CC48A" /><Car x={74} y={212} fill="#fff" /><Car x={140} y={212} fill="#FF8A3D" /><Car x={206} y={212} fill="#5B6B92" /><Car x={270} y={212} fill="#E0442E" />
        <path d="M120 152c-8-4-4-12-10-16M184 152c-8-4-4-12-10-16" {...line} stroke="#5B6B92" />
      </>
    ),
  },
  "street-calm": {
    label: "The same street with the clock tower, but without any cars. The sky is blue. There are trees along the road, a girl is riding a bike, and a man and a woman are walking and talking",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={36} y={30} r={15} /><Cloud x={242} y={40} /><Shops /><ClockTower />
        <path d="M0 124h320v96H0z" fill="#E9E1C9" {...s} /><path d="M0 206h320v14H0z" fill="#7CC48A" {...s} />
        <Tree x={28} y={150} /><Tree x={104} y={150} /><Tree x={228} y={150} /><Tree x={296} y={150} />
        <Rider x={92} y={186} shirt="#FF8A3D" skin={1} hair="#2B1B14" style="long" />
        <Walker x={202} y={132} shirt="#5E93E8" skin={2} hair="#2B1B14" style="short" /><Walker x={240} y={134} shirt="#D9C8F0" skin={0} hair="#8A5A36" style="bun" />
      </>
    ),
  },
  "forest-night": {
    label: "A line of people walking through a dark forest at night. The guide at the front has a torch",
    art: (
      <>
        <Back fill="#22305C" /><circle cx={270} cy={36} r={18} fill="#FFF1B8" {...s} />{[[40, 26], [120, 18], [196, 34]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={2.5} fill="#FFF1B8" />)}
        {[[20, 34], [92, 26], [160, 30], [300, 32]].map(([x, w]) => <path key={x} d={`M${x - w / 3} 190C${x - 4} 130 ${x - w / 3} 60 ${x - w / 2} 0h${w}c-8 60 -6 130 ${w / 6} 190z`} fill="#4A3A3A" {...s} />)}
        <path d="M0 0h230c-6 24-28 14-36 28-14-10-26 6-40 0-12 14-30 4-42 12-16-12-34 8-50-2C46 48 18 34 0 44z" fill="#2E6B4B" {...s} />
        <path d="M0 176c80-14 240-14 320 0v44H0z" fill="#3E6B52" {...s} /><path d="M0 206c90-22 220-22 320-10v24H0z" fill="#8A6B4A" {...s} />
        <path d="M254 158l66-26v66z" fill="#FFF1B8" opacity={0.55} />
        <Walker x={226} y={116} shirt="#2E8B57" skin={2} hair="#2B1B14" style="short" /><path d="M236 152l16 6" {...line} strokeWidth={8} />
        <Walker x={176} y={118} shirt="#FF8A3D" skin={0} hair="#8A5A36" style="long" /><Walker x={130} y={118} shirt="#5E93E8" skin={1} hair="#2B2233" style="short" /><Walker x={84} y={118} shirt="#FFD23F" skin={0} hair="#6B3F22" style="curly" />
        <path d="M0 220c4-36 14-44 30-54-4 20 0 34 8 54zM286 220c-2-26 6-40 22-52 2 20 8 34 12 52z" fill="#2E8B57" {...s} />
      </>
    ),
  },
  "valley-walk": {
    label: "A valley in the mountains on a sunny day. At the back, there are high mountains with snow on top, and a big waterfall runs into a river. At the front, two walkers are on a path. On the left, a girl in a yellow jacket is pointing across the river. Next to her, a boy with a red backpack is looking at a map. On the other side of the river, there is a brown deer with long horns",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={36} y={32} r={15} />
        <path d="M0 124L62 34l54 60 24-20 24 20 60-76 96 106z" fill="#8E9BBB" {...s} /><path d="M44 60l18-26 24 27-10 6-12-8-10 8zM202 46l22-28 26 29-12 7-12-9-12 9z" fill="#fff" {...s} />
        <path d="M0 118h320v102H0z" fill="#7CC48A" {...s} /><path d="M128 82h26v52h-26z" fill="#5E93E8" {...s} /><path d="M135 90v36M146 88v38" {...line} stroke="#fff" />
        <path d="M118 134c10-8 38-8 46 0 30 10 90 12 156 16v32c-80 0-170-8-196-28-8-8-10-14-6-20z" fill="#5E93E8" {...s} /><path d="M126 134c8 6 24 6 32 0M196 160h26M254 168h28" {...line} stroke="#fff" />
        <g transform="translate(262 132)"><path d="M-22 14V-6c0-8 34-8 38-2l8-16c2-6 14-4 16 0l4 6-12 6-6 14-6 4v16M-14 0v14M8 0v14M14-2v16" {...line} strokeWidth={4} /><path d="M-24 2c-2-14 32-14 40-10l8-16c4-6 12-4 14 0l6 6-12 6-8 14c-6 8-44 10-48 0z" fill="#A66A3F" {...s} /><path d="M26-26l-4-16M22-34l-8-6M34-26l6-16M38-34l8-4" {...line} /><circle cx={34} cy={-20} r={1.8} fill={INK} /></g>
        <path d="M0 196c90-14 200-10 320 4v20H0z" fill="#E8C26A" {...s} />
        <Walker x={72} y={122} shirt="#FFD23F" skin={0} hair="#6B3F22" style="long" /><path d="M84 156l34-14" {...line} strokeWidth={13} /><path d="M84 156l34-14" {...line} stroke="#FFD23F" strokeWidth={8} /><circle cx={121} cy={141} r={5} fill={SKIN[0]} {...s} strokeWidth={2} />
        <path d="M144 146h18c6 0 8 4 8 10v20c0 6-4 8-8 8h-18z" fill="#E0442E" {...s} transform="translate(30 -2)" /><Walker x={170} y={124} shirt="#2E8B57" skin={2} hair="#2B1B14" style="short" /><path d="M142 158l14 4 14-4v20l-14 4-14-4z" fill="#fff" {...s} /><path d="M156 162v20M146 166l6 4M160 172l6-4" {...line} stroke="#E0442E" strokeWidth={2} />
      </>
    ),
  },
  "harbour-storm": {
    label: "A ferry at a harbour under a black sky, with lightning and big waves",
    art: (
      <>
        <Back fill="#4A5580" /><Cloud x={14} y={48} fill="#2C3A66" /><Cloud x={84} y={38} fill="#2C3A66" /><Cloud x={168} y={50} fill="#2C3A66" /><Cloud x={246} y={40} fill="#2C3A66" />
        <path d="M206 52l-18 34h14l-10 32 32-42h-16l12-24z" fill="#FFD23F" {...s} />
        <Rain x={6} y={66} w={312} h={60} />
        <g transform="rotate(-6 100 140)"><path d="M34 138h140l-16 36H52z" fill="#E0442E" {...s} /><path d="M56 138v-24h92v24z" fill="#fff" {...s} /><path d="M66 120h14v10H66zM90 120h14v10H90zM114 120h14v10h-14z" fill="#8FB4FF" {...s} strokeWidth={2} /><path d="M112 114V96h18v18z" fill="#FFD23F" {...s} /></g>
        <path d="M0 172c14-22 34-22 44-4 12-22 34-22 46 0 12-22 34-22 46 0 12-22 34-22 46 0 10-18 24-20 34-10v62H0z" fill="#3D5A99" {...s} /><path d="M12 196c10-10 22-10 32 0M84 198c10-10 22-10 32 0M150 196c10-10 22-10 32 0" {...line} stroke="#fff" />
        <path d="M214 158h106v62H214z" fill="#8E9BBB" {...s} /><path d="M250 158v-52h64v52z" fill="#FFE9A8" {...s} /><path d="M242 108l40-26 42 26z" fill="#C2410C" {...s} /><path d="M260 120h20v18h-20z" fill="#FFD23F" {...s} /><path d="M290 158v-34h16v34z" fill="#8A5A36" {...s} />
      </>
    ),
  },
  "storm-window": {
    label: "Picture 1: a boy and a girl at a window. Outside, there is a storm, and the trees are blowing",
    art: (
      <>
        <Back fill="#FFE9A8" /><path d="M60 18h200v124H60z" fill="#4A5580" {...s} /><Cloud x={84} y={56} fill="#2C3A66" /><Cloud x={176} y={52} fill="#2C3A66" /><Rain x={70} y={64} w={184} h={76} />
        <path d="M156 142c2-26 10-40 26-52" {...line} stroke="#8A5A36" strokeWidth={8} /><path d="M168 96c-6-26 34-36 52-20 18 0 20 18 6 22-14 10-42 14-58-2z" fill="#2E8B57" {...s} />
        <path d="M160 18v124M60 80h200" {...line} stroke="#fff" strokeWidth={5} /><path d="M52 142h216v10H52z" fill="#fff" {...s} /><path d="M30 10h36v146H38zM254 10h36l-8 146h-28z" fill="#E0442E" {...s} />
        <Person x={108} y={150} skin={1} shirt="#FFD23F" hair="#2B1B14" style="short" /><Person x={212} y={150} skin={1} shirt="#7CC48A" hair="#2B1B14" style="long" />
      </>
    ),
  },
  "storm-kitten": {
    label: "Picture 2: a man in the rain is running to a small wet kitten under a tree",
    art: (
      <>
        <Back fill="#5B6B92" /><Cloud x={24} y={44} fill="#2C3A66" /><Cloud x={110} y={36} fill="#2C3A66" /><Ground y={164} fill="#3E8B60" />
        <path d="M250 184v-70" {...line} strokeWidth={24} /><path d="M250 184v-70" {...line} stroke="#8A5A36" strokeWidth={18} /><path d="M186 98c-14-40 34-66 66-54 40-14 72 24 54 56-24 20-100 20-120-2z" fill="#2E8B57" {...s} />
        <Rain x={4} y={56} w={186} h={130} />
        <g transform="translate(96 92) scale(.72) rotate(8)"><path d="M-10 74l-30 34-18-8M10 74l12 32 24 14" {...line} stroke="#14295E" strokeWidth={15} /><Person x={0} y={0} skin={1} shirt="#FF8A3D" hair="#2B1B14" style="short" glasses /><path d="M28 48l38 12" {...line} strokeWidth={17} /><path d="M28 48l38 12" {...line} stroke="#FF8A3D" strokeWidth={11} /></g>
        <Kitten x={206} y={184} />
      </>
    ),
  },
  "storm-towel": {
    label: "Picture 3: at home, the girl and the boy are smiling. The kitten is dry and is sitting on a towel between them",
    art: (
      <>
        <Back fill="#FFE3D1" /><path d="M112 16h96v64h-96z" fill="#2C3A66" {...s} /><path d="M160 16v64M112 48h96" {...line} stroke="#fff" strokeWidth={4} /><path d="M192 22a11 11 0 1 0 8 16 9 9 0 0 1-8-16z" fill="#FFF1B8" />
        <Person x={62} y={104} skin={1} shirt="#7CC48A" hair="#2B1B14" style="long" /><Person x={258} y={104} skin={1} shirt="#FFD23F" hair="#2B1B14" style="short" />
        <path d="M0 176h320v44H0z" fill="#C68A5B" {...s} /><path d="M98 170h124l12 24H86z" fill="#8FB4FF" {...s} /><path d="M96 184h128" {...line} stroke="#fff" /><g transform="translate(160 176) scale(1.5)"><Kitten x={0} y={0} /></g>
      </>
    ),
  },
  "school-garden": {
    label: "Two students with a watering can in a vegetable garden next to a school",
    art: (
      <>
        <Back fill="#CFE3FF" /><Cloud x={226} y={44} /><path d="M24 120V52h170v68z" fill="#FFE9A8" {...s} /><path d="M14 54h190L184 32H34z" fill="#C2410C" {...s} /><path d="M38 68h26v22H38zM76 68h26v22H76zM154 68h26v22h-26z" fill="#8FB4FF" {...s} /><path d="M114 120V74h28v46z" fill="#5B6B92" {...s} />
        <Ground y={118} />{[150, 176, 202].map((y) => <path key={y} d={`M126 ${y}h186v14H126z`} fill="#8A5A36" {...s} />)}
        {[142, 170, 198, 226, 254, 282, 302].map((x) => <g key={x}><path d={`M${x} 152v-10M${x} 146c-8-2-8-8-8-8s8 0 8 8c0-8 8-8 8-8s0 6-8 8`} {...line} stroke="#2E8B57" /><circle cx={x} cy={176} r={6} fill="#E0442E" {...s} strokeWidth={2} /><path d={`M${x - 8} 204c0-12 16-12 16 0z`} fill="#BFE3C5" {...s} strokeWidth={2} /></g>)}
        <Walker x={40} y={126} shirt="#E0442E" skin={2} hair="#2B1B14" style="curly" /><Walker x={88} y={126} shirt="#5E93E8" skin={0} hair="#8A5A36" style="long" />
        <path d="M100 160h22v18h-22zM122 170l12-12M104 160c0-10 14-10 14 0" fill="#C9CDD8" {...s} />
      </>
    ),
  },
  "green-ideas": {
    label: "Five ideas: cleaning a beach, planting a tree, a sale of used clothes, cycling to school and turning off the lights",
    art: (
      <>
        <path d="M0 0h106v110H0z" fill="#CFE3FF" /><path d="M106 0h108v110H106z" fill="#BFE3C5" /><path d="M214 0h106v110H214z" fill="#FFE3D1" /><path d="M0 110h160v110H0z" fill="#FFE9A8" /><path d="M160 110h160v110H160z" fill="#5B6B92" />
        <path d="M0 40h106v26H0z" fill="#5E93E8" {...s} /><path d="M0 62h106v48H0z" fill="#FFE9A8" {...s} /><path d="M52 62h34l-4 38H56z" fill="#5B6B92" {...s} /><path d="M48 62h42" {...line} strokeWidth={5} /><path d="M20 92l16-10 6 8-16 10z" fill="#7CC48A" {...s} /><path d="M12 76h12v8H12z" fill="#E0442E" {...s} strokeWidth={2} />
        <path d="M106 86h108v24H106z" fill="#8A5A36" {...s} /><path d="M150 88V52" {...line} stroke="#8A5A36" strokeWidth={6} /><circle cx={150} cy={40} r={21} fill="#7CC48A" {...s} /><path d="M192 30v44M184 28h16" {...line} strokeWidth={5} /><path d="M182 70h20v16l-10 10-10-10z" fill="#C9CDD8" {...s} />
        <path d="M224 24h86M232 24v76M302 24v76" {...line} strokeWidth={5} /><Small id="dress" x={228} y={24} size={52} /><Small id="jacket-plain" x={262} y={24} size={48} />
        <g transform="translate(78 172)"><circle cx={-30} cy={8} r={23} fill="#fff" {...s} /><circle cx={34} cy={8} r={23} fill="#fff" {...s} /><path d="M-30 8l18-36h34L4 8h-34M4 8l-18-44M34 8L20-42h14M-22-37h18" {...line} stroke="#2E8B57" strokeWidth={5} /></g>
        <path d="M236 110v14" {...line} strokeWidth={4} /><path d="M224 136c-22-22 46-22 24 0-6 6-4 12-4 16h-16c0-4 2-10-4-16z" fill="#D5D9E4" {...s} transform="translate(0 4)" /><path d="M228 156h16v8h-16z" fill="#8E9BBB" {...s} /><path d="M276 146h26v44h-26z" fill="#fff" {...s} /><path d="M284 166h10v16h-10z" fill="#C9CDD8" {...s} strokeWidth={2} /><path d="M206 200c18-4 36-6 54-22" {...line} strokeWidth={15} /><path d="M206 200c18-4 36-6 54-22" {...line} stroke={SKIN[1]} strokeWidth={9} /><path d="M258 180l18-8" {...line} strokeWidth={10} /><path d="M258 180l18-8" {...line} stroke={SKIN[1]} strokeWidth={5} />
        <path d="M106 0v110M214 0v110M0 110h320M160 110v110" {...line} stroke="#fff" strokeWidth={6} />
      </>
    ),
  },
  "young-reporter": {
    label: "A teenage boy with a notebook is talking to an older woman outside a café",
    art: (
      <>
        <Back fill="#CFE3FF" /><path d="M96 170V44h204v126z" fill="#FFF8E7" {...s} /><Awning x={98} y={42} w={200} fill="#2E8B57" /><path d="M114 80h76v56h-76z" fill="#8FB4FF" {...s} /><path d="M242 170V80h42v90z" fill="#8A5A36" {...s} /><path d="M136 18h120v24H136z" fill="#FFD23F" {...s} /><path d="M176 24h22c0 14-22 14-22 0zM198 26c8 0 8 8-1 8M212 30h30" {...line} strokeWidth={2.5} />
        <path d="M0 168h320v52H0z" fill="#D5D9E4" {...s} />
        <Person x={78} y={128} skin={2} shirt="#FF8A3D" hair="#2B1B14" style="short" /><Person x={216} y={128} skin={0} shirt="#D9C8F0" hair="#F3F3F3" style="bun" glasses />
        <path d="M104 174h36l4 38h-36z" fill="#fff" {...s} /><path d="M110 184h22M112 194h24M114 203h14" {...line} strokeWidth={2} /><path d="M146 168l-14 24" {...line} strokeWidth={6} /><path d="M146 168l-14 24" {...line} stroke="#FFD23F" strokeWidth={3} /><circle cx={106} cy={194} r={9} fill={SKIN[2]} {...s} /><circle cx={146} cy={176} r={8} fill={SKIN[2]} {...s} />
      </>
    ),
  },
  "team-phones": {
    label: "Four students, each with a phone, sending messages to each other",
    art: (
      <Four fills={["#FFE9A8", "#CFE3FF", "#D9C8F0", "#BFE3C5"]}>
        {([["#E0442E", 1, "#2B1B14", "long"], ["#7CC48A", 0, "#8A5A36", "short"], ["#FFD23F", 2, "#2B1B14", "bun"], ["#FF8A3D", 1, "#2B2233", "curly"]] as const).map(([shirt, skin, hair, style], i) => (
          <g key={shirt}><Person x={54} y={54} shirt={shirt} skin={skin} hair={hair} style={style} glasses={i === 3} /><rect x={74} y={68} width={20} height={34} rx={4} fill="#14295E" {...s} /><path d="M78 73h12v20H78z" fill="#fff" /><path d="M66 100c0-10 6-14 14-12" {...line} strokeWidth={12} /><path d="M66 100c0-10 6-14 14-12" {...line} stroke={SKIN[skin]} strokeWidth={7} /><path d="M98 18h48v30h-34l-12 10z" fill="#fff" {...s} /><path d="M108 29h28M108 38h16" {...line} strokeWidth={2.5} /></g>
        )) as [ReactNode, ReactNode, ReactNode, ReactNode]}
      </Four>
    ),
  },
  "teacher-email": {
    label: "A teacher at a desk, writing on a laptop. There is another laptop on the desk next to her",
    art: (
      <>
        <Back fill="#BFE3C5" /><path d="M20 20h112v72H20z" fill="#2E6B4B" {...s} /><path d="M34 38h58M34 54h76M34 70h40" {...line} stroke="#fff" /><path d="M224 26h76M224 66h76" {...line} stroke="#8A5A36" strokeWidth={6} />{[232, 246, 260, 280].map((x, i) => <path key={x} d={`M${x} 63V${36 + i * 3}h11v${27 - i * 3}z`} fill={["#E0442E", "#5E93E8", "#FFD23F", "#fff"][i]} {...s} strokeWidth={2} />)}
        <Person x={164} y={98} skin={1} shirt="#5E93E8" hair="#2B1B14" style="bun" glasses />
        <path d="M0 172h320v48H0z" fill="#C68A5B" {...s} /><path d="M124 134h80v46h-80z" fill="#5B6B92" {...s} /><path d="M116 180h96v9h-96z" fill="#D5D9E4" {...s} /><circle cx={164} cy={157} r={5} fill="#fff" />
        <path d="M238 184h62v8h-62zM238 176h62v8h-62z" fill="#8E9BBB" {...s} /><path d="M40 184v-26h28v26zM68 164c14-2 14 14 0 12" fill="#E0442E" {...s} />
      </>
    ),
  },
  "window-cleaner": {
    label: "A woman on ropes is cleaning the windows of a very tall building, high above the city",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={40} y={36} r={16} /><Cloud x={70} y={74} />
        <path d="M0 220v-44h22v-20h26v28h20v-38h24v28h22v46z" fill="#8E9BBB" {...s} /><path d="M120 0h200v220H120z" fill="#5B6B92" {...s} />
        {[-24, 36, 96, 156].map((y) => [132, 196, 260].map((x) => <path key={`${x}-${y}`} d={`M${x} ${y}h52v48h-52z`} fill="#8FB4FF" {...s} />))}{[[142, 80, 14], [270, 24, 14], [270, 144, 14]].map(([x, y, d]) => <path key={x + y} d={`M${x} ${y}l${d}-${d}`} {...line} stroke="#fff" />)}
        <path d="M206 0v106M236 0v106" {...line} stroke="#FFD23F" strokeWidth={4} />
        <g transform="translate(221 86) scale(.82)"><path d="M-12 74l-6 40M12 74l8 38" {...line} strokeWidth={18} /><path d="M-12 74l-6 40M12 74l8 38" {...line} stroke="#14295E" strokeWidth={13} /><path d="M26 46l34-22" {...line} strokeWidth={17} /><path d="M26 46l34-22" {...line} stroke="#E0442E" strokeWidth={11} /><Person x={0} y={0} skin={2} shirt="#E0442E" hair="#2B1B14" style="long"><path d="M-26-4c0-32 52-32 52 0z" fill="#FFD23F" {...s} /></Person><path d="M-28 68h56" {...line} strokeWidth={6} /><circle cx={62} cy={23} r={8} fill={SKIN[2]} {...s} /><path d="M46 12l34-6" {...line} strokeWidth={9} /></g>
        <path d="M146 146h20v18h-20zM148 146c0-14 16-14 16 0M156 134V0" fill="none" {...s} /><path d="M146 146h20v18h-20z" fill="#FF8A3D" {...s} />
      </>
    ),
  },
  "five-jobs": {
    label: "Five people at work: a chef, a doctor, a farmer, a pilot and a photographer",
    art: (
      <>
        <path d="M0 0h106v110H0z" fill="#FFE3D1" /><path d="M106 0h108v110H106z" fill="#CFE3FF" /><path d="M214 0h106v110H214z" fill="#BFE3C5" /><path d="M0 110h160v110H0z" fill="#8FB4FF" /><path d="M160 110h160v110H160z" fill="#FFE9A8" />
        <svg width={106} height={110}><Person x={46} y={58} skin={0} shirt="#fff" hair="#8A5A36" style="short"><path d="M-22-12v-12c-16-4-8-24 6-18 4-10 28-10 32 0 14-6 22 14 6 18v12z" fill="#fff" {...s} /></Person><path d="M70 96h28M84 96V74" {...line} strokeWidth={5} /></svg>
        <svg x={106} width={108} height={110}><Person x={54} y={48} skin={2} shirt="#fff" hair="#2B1B14" style="long" /><path d="M38 80c0 22 30 22 30 0M53 97v8" {...line} stroke="#14295E" strokeWidth={4} /></svg>
        <svg x={214} width={106} height={110}><Person x={48} y={54} skin={1} shirt="#5E93E8" hair="#2B2233" style="short"><path d="M-36-12h72M-20-14c0-22 40-22 40 0z" fill="#FFD23F" {...s} strokeWidth={4} /></Person><path d="M92 110V50M82 34v16h20V34M92 50V32" {...line} stroke="#8A5A36" strokeWidth={4} /></svg>
        <svg y={110} width={160} height={110}><Person x={50} y={56} skin={0} shirt="#14295E" hair="#6B3F22" style="bun"><path d="M-26-10c-4-18 56-18 52 0z" fill="#14295E" {...s} /><path d="M-24-9h48" {...line} stroke="#FFD23F" strokeWidth={4} /></Person><path d="M50 90v18M44 90l6 6 6-6" {...line} stroke="#fff" /><Small id="plane" x={88} y={16} size={66} /></svg>
        <svg x={160} y={110} width={160} height={110}><Person x={64} y={50} skin={1} shirt="#7CC48A" hair="#2B1B14" style="curly" /><Small id="camera" x={36} y={52} size={58} /><path d="M112 92c0-18 16-22 26-12l12-2-8 8c0 12-22 16-30 6z" fill="#E0442E" {...s} /><circle cx={136} cy={83} r={1.8} fill={INK} /><path d="M122 98v10M130 98v10M104 108h48" {...line} /></svg>
        <path d="M106 0v110M214 0v110M0 110h320M160 110v110" {...line} stroke="#fff" strokeWidth={6} />
      </>
    ),
  },
  "teen-cook": {
    label: "A teenage boy is frying rice at the cooker, and his older sister is showing him how",
    art: (
      <>
        <Back fill="#FFE3D1" /><path d="M0 0h320v96H0z" fill="#FFF1B8" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${i * 40} 96v46M0 119h320`} {...line} stroke="#fff" />)}
        <path d="M18 14h84v46H18z" fill="#7CC48A" {...s} /><path d="M60 14v46M54 34v8M66 34v8" {...line} /><path d="M206 30h100M206 30v-6M306 30v-6" {...line} strokeWidth={5} />
        <path d="M218 30v-16h14v16zM240 30V10h12v20zM262 30V16h16v14zM286 30V12h12v18z" fill="#FF8A3D" {...s} />
        <Person x={118} y={92} skin={1} shirt="#5E93E8" hair="#2B1B14" style="short" /><Person x={216} y={88} skin={1} shirt="#D9C8F0" hair="#2B1B14" style="long" />
        <path d="M0 162h320v58H0z" fill="#D5D9E4" {...s} /><path d="M112 176h112v44H112z" fill="#5B6B92" {...s} />{[130, 150, 186, 206].map((x) => <circle key={x} cx={x} cy={188} r={4.5} fill="#fff" />)}<path d="M126 198h84v22h-84z" fill="#FFD23F" {...s} />
        <path d="M130 150h78c-2 20-14 25-39 25s-37-5-39-25z" fill="#14295E" {...s} /><path d="M132 153L92 144" {...line} strokeWidth={9} />
        <path d="M136 150c4-10 14-10 19-4 6-8 18-8 24-1 6-6 18-4 22 5z" fill="#FFF8E7" {...s} />{[[150, 146], [172, 144], [190, 147]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={3} fill={["#7CC48A", "#E0442E", "#FFD23F"][i]} />)}
        <path d="M158 134c-5-8 5-10 0-18M178 134c-5-8 5-10 0-18" {...line} stroke="#8E9BBB" />
        <path d="M242 162c0-16 42-16 42 0zM242 162h42l-6 18h-30z" fill="#fff" {...s} /><ellipse cx={40} cy={176} rx={12} ry={9} fill="#FFF8E7" {...s} /><ellipse cx={64} cy={180} rx={12} ry={9} fill="#FFE3D1" {...s} />
      </>
    ),
  },
  "many-hobbies": {
    label: "A girl is thinking about many different things: swimming, a cake, money, first aid and a dictionary",
    art: (
      <>
        <Back fill="#CFE3FF" />
        {([[56, 48], [160, 36], [264, 48], [44, 128], [276, 128]] as const).map(([x, y], i) => <g key={x}><ellipse cx={x} cy={y} rx={42} ry={32} fill="#fff" {...s} /><circle cx={x + [30, 0, -30, 48, -48][i]} cy={y + [36, 40, 36, 16, 16][i]} r={5} fill="#fff" {...s} strokeWidth={2.5} /></g>)}
        <circle cx={48} cy={40} r={8} fill={SKIN[1]} {...s} strokeWidth={2} /><path d="M56 48l20-8M30 60c6-6 12-6 18 0s12 6 18 0 12-6 16 0" {...line} stroke="#3D5A99" strokeWidth={4} />
        <path d="M140 50V34h40v16z" fill="#FFB3A0" {...s} /><path d="M140 36c0-10 40-10 40 0-5 7-10 5-13 0-4 7-9 7-13 0-4 6-9 6-14 0z" fill="#fff" {...s} strokeWidth={2} /><circle cx={160} cy={22} r={4.5} fill="#E0442E" {...s} strokeWidth={2} />
        {[62, 54, 46].map((y) => <ellipse key={y} cx={256} cy={y} rx={14} ry={6} fill="#FFD23F" {...s} strokeWidth={2} />)}<ellipse cx={282} cy={60} rx={11} ry={6} fill="#FFD23F" {...s} strokeWidth={2} />
        <path d="M22 114h44v30H22zM36 114v-7h16v7" fill="#E0442E" {...s} /><path d="M44 120v18M35 129h18" {...line} stroke="#fff" strokeWidth={5} />
        <path d="M256 112h40v34h-40z" fill="#2E8B57" {...s} /><path d="M262 112v34" {...line} strokeWidth={2} /><text x={279} y={134} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff">A–Z</text>
        <Person x={160} y={138} skin={0} shirt="#FF8A3D" hair="#8A5A36" style="long" />
      </>
    ),
  },
  "late-homework": {
    label: "A student is doing homework at a desk at night, next to a tall pile of books. A basketball is on the floor",
    art: (
      <>
        <Back fill="#5B6B92" /><path d="M196 16h100v86H196z" fill="#14295E" {...s} stroke="#fff" /><path d="M246 16v86" {...line} stroke="#fff" /><path d="M276 34a14 14 0 1 0 8 22 12 12 0 0 1-8-22z" fill="#FFD23F" />{[[214, 34], [228, 60], [210, 82], [262, 86]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={2} fill="#fff" />)}
        <circle cx={34} cy={42} r={20} fill="#fff" {...s} /><path d="M34 42V29M34 42l-9-5" {...line} />
        <path d="M64 158l28-78 62 78z" fill="#FFE9A8" opacity={0.55} />
        <Person x={146} y={100} skin={2} shirt="#7CC48A" hair="#2B1B14" style="curly" />
        <path d="M0 162h320v16H0z" fill="#C68A5B" {...s} /><path d="M18 178v42M302 178v42" {...line} stroke="#8A5A36" strokeWidth={10} />
        <path d="M58 162v-6h34v6zM75 156V96" {...line} strokeWidth={5} /><path d="M58 98l12-22h20l12 22z" fill="#FF6B1A" {...s} />
        <path d="M118 162l8-14h44l8 14z" fill="#fff" {...s} /><path d="M134 154h26" {...line} strokeWidth={2} /><path d="M180 142l-12 14" {...line} strokeWidth={6} /><path d="M180 142l-12 14" {...line} stroke="#FFD23F" strokeWidth={3} />
        {[[214, 148, "#E0442E"], [220, 134, "#FFD23F"], [212, 120, "#8FB4FF"], [218, 106, "#BFE3C5"]].map(([x, y, f]) => <path key={y} d={`M${x} ${y}h66v14h-66z`} fill={String(f)} {...s} />)}
        <circle cx={250} cy={202} r={15} fill="#FF8A3D" {...s} /><path d="M235 202h30M250 187v30M240 191c7 7 7 15 0 22M260 191c-7 7-7 15 0 22" {...line} strokeWidth={2} />
      </>
    ),
  },
  "busy-library": {
    label: "Teenagers are reading and talking on sofas in a library full of books",
    art: (
      <>
        <Back fill="#FFF1B8" />
        {[0, 1].map((r) => <g key={r}><path d={`M14 ${14 + r * 44}h292v40H14z`} fill="#C68A5B" {...s} />{Array.from({ length: 23 }, (_, i) => <path key={i} d={`M${20 + i * 12} ${52 + r * 44}v-${24 + ((i * 7 + r * 5) % 4) * 3}h9v${24 + ((i * 7 + r * 5) % 4) * 3}z`} fill={["#E0442E", "#5E93E8", "#7CC48A", "#FFD23F", "#D9C8F0"][(i * 3 + r) % 5]} {...s} strokeWidth={1.8} />)}</g>)}
        <Ground y={186} fill="#D9C8F0" />
        <path d="M18 190v-54c0-14 20-14 20 0v14h96v-14c0-14 20-14 20 0v54z" fill="#FF8A3D" {...s} /><path d="M172 190v-54c0-14 20-14 20 0v14h90v-14c0-14 20-14 20 0v54z" fill="#5E93E8" {...s} />
        <g transform="translate(64 128) scale(.72)"><Person x={0} y={0} skin={0} shirt="#7CC48A" hair="#2B1B14" style="bun" /></g><g transform="translate(112 128) scale(.72)"><Person x={0} y={0} skin={2} shirt="#FFD23F" hair="#2B1B14" style="curly" /></g><g transform="translate(236 126) scale(.76)"><Person x={0} y={0} skin={1} shirt="#fff" hair="#6B3F22" style="short" glasses /></g>
        <path d="M212 176l24 6 24-6v-22l-24 6-24-6z" fill="#E0442E" {...s} /><path d="M236 160v22" {...line} strokeWidth={2} />
        <path d="M34 182h108v10H34z" fill="#FF8A3D" {...s} /><path d="M188 182h98v10h-98z" fill="#5E93E8" {...s} />
      </>
    ),
  },
  "bike-path": {
    label: "Students are riding bikes and walking to school on a green path, away from the road",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={40} y={34} /><Cloud x={84} y={48} />
        <path d="M196 112V46h112v66z" fill="#FFE3D1" {...s} /><path d="M188 48l64-32 64 32z" fill="#E0442E" {...s} />{[208, 274].map((x) => <path key={x} d={`M${x} 60h22v20h-22z`} fill="#8FB4FF" {...s} />)}<path d="M240 112V74h24v38z" fill="#8A5A36" {...s} /><path d="M252 16V4h16v8h-16" fill="#FFD23F" {...s} />
        <Ground y={108} /><path d="M0 116h320v22H0z" fill="#8E9BBB" {...s} /><path d="M10 127h30M70 127h30M130 127h30M190 127h30M250 127h30" {...line} stroke="#fff" />
        <Tree x={30} y={150} /><Tree x={170} y={146} />
        <path d="M0 160h320v44H0z" fill="#FFF1B8" {...s} />
        <Rider x={92} y={176} skin={1} shirt="#FF6B1A" hair="#2B1B14" style="short" /><Rider x={214} y={176} skin={2} shirt="#D9C8F0" hair="#2B1B14" style="bun" />
        <g transform="translate(130 26) scale(.9)"><Walker x={172} y={112} skin={0} shirt="#5E93E8" hair="#8A5A36" style="long" /></g>
      </>
    ),
  },
  "grass-bridge": {
    label: "People are walking on a long rope bridge made of grass, high above a river in the mountains",
    art: (
      <>
        <Back fill="#CFE3FF" /><Sun x={270} y={34} /><Cloud x={40} y={48} />
        <path d="M0 220V84l52-34 48 62 24 108zM320 220V70l-46-22-50 60-30 112z" fill="#C68A5B" {...s} /><path d="M52 50l-18 12 12 8 10-6 12 8zM274 48l-14 16 14 2 8-6 14 2z" fill="#fff" {...s} strokeWidth={2} />
        <path d="M112 220c10-24 78-24 90 0z" fill="#5E93E8" {...s} /><path d="M134 212h16M160 208h18" {...line} stroke="#fff" />
        <path d="M66 92c50 62 140 62 186 0" {...line} strokeWidth={9} /><path d="M66 92c50 62 140 62 186 0" {...line} stroke="#D9B23A" strokeWidth={5} />
        <path d="M66 120c50 62 140 62 186 0" {...line} strokeWidth={15} /><path d="M66 120c50 62 140 62 186 0" {...line} stroke="#D9B23A" strokeWidth={10} />
        {[[82, 107, 134], [102, 122, 149], [124, 132, 159], [148, 137, 164], [172, 137, 164], [196, 131, 158], [216, 121, 148], [236, 107, 133]].map(([x, a, b]) => <path key={x} d={`M${x} ${a}v${b - a}`} {...line} stroke="#D9B23A" strokeWidth={3} />)}
        <g transform="translate(136 108) scale(.62)"><Walker x={0} y={0} skin={2} shirt="#E0442E" hair="#2B1B14" style="long" /></g><g transform="translate(186 108) scale(.62)"><Walker x={0} y={0} skin={2} shirt="#7CC48A" hair="#2B1B14" style="short" /></g>
      </>
    ),
  },
  octopus: {
    label: "An orange octopus at the bottom of the sea, next to a coconut shell and some fish",
    art: (
      <>
        <Back fill="#5E93E8" /><path d="M0 0h320v40c-40 14-60-8-100 4s-70-10-110 0-70 6-110-6z" fill="#8FB4FF" /><Ground y={184} fill="#FFE9A8" />
        <path d="M24 186c-10-20 10-26 0-48M40 186c10-18-8-26 4-40M296 186c10-20-10-28 0-52" {...line} stroke="#2E8B57" strokeWidth={6} />
        {["M124 128c-22 6-30 36-58 26", "M130 136c-12 20-20 46-48 46", "M144 142c-2 22-6 44-24 50", "M156 144c-2 20 0 40-6 52", "M170 144c4 20 4 40 14 50", "M182 142c6 22 16 44 34 46", "M194 136c12 18 26 36 48 28", "M198 126c22 4 36 26 56 8"].map((p) => <g key={p}><path d={p} {...line} strokeWidth={19} /><path d={p} {...line} stroke="#FF8A3D" strokeWidth={13} /></g>)}
        <path d="M118 120c-12-84 98-84 86 0 4 34-90 34-86 0z" fill="#FF8A3D" {...s} /><path d="M128 126h66v12h-66z" fill="#FF8A3D" />
        <circle cx={144} cy={108} r={12} fill="#fff" {...s} /><circle cx={180} cy={108} r={12} fill="#fff" {...s} /><circle cx={146} cy={110} r={5} fill={INK} /><circle cx={178} cy={110} r={5} fill={INK} /><path d="M152 128c6 6 14 6 20 0" {...line} />
        <path d="M242 196c0-26 48-26 48 0z" fill="#8A5A36" {...s} /><path d="M254 188c4-6 8-8 12-8" {...line} stroke="#C68A5B" />
        {[[52, 84, "#FFD23F"], [262, 72, "#D9C8F0"], [236, 40, "#FFD23F"]].map(([x, y, f]) => <g key={x} transform={`translate(${x} ${y})`}><path d="M-16 0c8-14 24-14 32 0-8 14-24 14-32 0zM16 0l12-9v18z" fill={String(f)} {...s} strokeWidth={2.5} /><circle cx={-6} cy={-2} r={2} fill={INK} /></g>)}
        {[[100, 60], [108, 42], [216, 82]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={5} fill="none" stroke="#fff" strokeWidth={2.5} />)}
      </>
    ),
  },
  "taking-notes": {
    label: "A student is listening and writing short notes. A picture of an elephant is on the screen",
    art: (
      <>
        <Back fill="#FFF1B8" /><path d="M150 18h150v104H150z" fill="#fff" {...s} /><path d="M225 122v18" {...line} strokeWidth={6} />
        <path d="M184 98V74c0-24 52-24 56 0v24h-12V86h-26v12z" fill="#8E9BBB" {...s} /><path d="M238 66c10-10 30-6 30 12v18c0 8 10 8 10 0" {...line} strokeWidth={13} /><path d="M238 66c10-10 30-6 30 12v18c0 8 10 8 10 0" {...line} stroke="#8E9BBB" strokeWidth={8} /><circle cx={252} cy={64} r={15} fill="#8E9BBB" {...s} /><path d="M240 56c-14-8-20 18-4 22 8 0 10-14 4-22z" fill="#D5D9E4" {...s} /><circle cx={257} cy={62} r={2.4} fill={INK} />
        <Person x={76} y={96} skin={1} shirt="#7CC48A" hair="#2B1B14" style="long" />
        <path d="M0 168h320v52H0z" fill="#C68A5B" {...s} /><path d="M62 178h92l10 36H52z" fill="#fff" {...s} />
        {[186, 195, 204].map((y, i) => <g key={y}><circle cx={74 - i * 2} cy={y} r={2.5} fill="#E0442E" /><path d={`M${82 - i * 2} ${y}h${[34, 22, 40][i]}`} {...line} strokeWidth={2.5} /></g>)}
        <path d="M136 164l-12 22" {...line} strokeWidth={7} /><path d="M136 164l-12 22" {...line} stroke="#FFD23F" strokeWidth={4} />
      </>
    ),
  },
  "messy-notes": {
    label: "A student is writing very fast. The page is completely full of words",
    art: (
      <>
        <Back fill="#FFE3D1" /><circle cx={262} cy={52} r={26} fill="#fff" {...s} /><path d="M262 52V34M262 52l12 8" {...line} strokeWidth={4} />
        <Person x={160} y={82} skin={0} shirt="#5E93E8" hair="#8A5A36" style="curly"><path d="M-15-8l8-3M15-8l-8-3" {...line} strokeWidth={2.5} /></Person><path d="M196 52c6 6 6 12 0 14-6-2-6-8 0-14z" fill="#8FB4FF" {...s} strokeWidth={2} /><path d="M120 50c5 5 5 10 0 12-5-2-5-7 0-12z" fill="#8FB4FF" {...s} strokeWidth={2} />
        <path d="M0 156h320v64H0z" fill="#C68A5B" {...s} /><path d="M94 148h132l16 66H78z" fill="#fff" {...s} />
        {[156, 163, 170, 177, 184, 191, 198, 205].map((y, i) => <path key={y} d={`M${100 - i * 1.6} ${y}q4-4 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0`} {...line} strokeWidth={1.8} />)}
        <path d="M212 152l-16 26" {...line} strokeWidth={7} /><path d="M212 152l-16 26" {...line} stroke="#E0442E" strokeWidth={4} /><path d="M218 176l10 3M216 184l8 6" {...line} strokeWidth={2.5} />
      </>
    ),
  },
  "sixty-seconds": {
    label: "A brother and sister are washing the dishes together, and he is talking",
    art: (
      <>
        <Back fill="#BFE3C5" /><path d="M116 14h88v62h-88z" fill="#14295E" {...s} /><path d="M160 14v62M116 46h88" {...line} stroke="#fff" /><circle cx={184} cy={30} r={7} fill="#FFD23F" />
        <path d="M16 20h84v40l-14 0-8 12-2-12H16z" fill="#fff" {...s} /><path d="M26 32h62M26 44h40" {...line} />
        <Person x={98} y={104} skin={0} shirt="#FF8A3D" hair="#6B3F22" style="short" /><Person x={226} y={102} skin={0} shirt="#D9C8F0" hair="#6B3F22" style="long" />
        <path d="M0 166h320v54H0z" fill="#D5D9E4" {...s} /><path d="M118 172h92v34h-92z" fill="#8FB4FF" {...s} />{[[130, 172, 9], [146, 168, 12], [166, 170, 10], [184, 167, 12], [200, 172, 8]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#fff" {...s} strokeWidth={2} />)}
        <path d="M164 160v-26c0-14 22-14 22 0v6" {...line} strokeWidth={8} /><path d="M164 160v-26c0-14 22-14 22 0v6" {...line} stroke="#D5D9E4" strokeWidth={4} />
        <circle cx={116} cy={158} r={20} fill="#fff" {...s} /><circle cx={116} cy={158} r={11} fill="#CFE3FF" {...s} strokeWidth={2} />
        {[246, 260, 274, 288].map((x) => <ellipse key={x} cx={x} cy={164} rx={6} ry={20} fill="#fff" {...s} />)}<path d="M232 184h70v8h-70z" fill="#8A5A36" {...s} />
      </>
    ),
  },
  "unforgettable-day": {
    label: "Four ideas for a day to remember: a birthday, a camping trip, a concert and a boat trip",
    art: (
      <Four fills={["#FFE3D1", "#5B6B92", "#D9C8F0", "#CFE3FF"]}>
        <g><path d="M46 88V58h68v30z" fill="#FFB3A0" {...s} /><path d="M46 62c0-12 68-12 68 0-8 12-14 9-20 0-6 12-14 12-20 0-8 10-18 10-28 0z" fill="#fff" {...s} />{[62, 80, 98].map((x) => <g key={x}><path d={`M${x} 52V36`} {...line} stroke="#E0442E" strokeWidth={5} /><path d={`M${x} 32c-5-6 0-10 0-13 0 3 5 7 0 13z`} fill="#FFD23F" {...s} strokeWidth={2} /></g>)}<path d="M32 90h96" {...line} strokeWidth={6} /></g>
        <g><path d="M0 84h160v26H0z" fill="#2E8B57" {...s} /><Small id="tent" x={34} y={20} size={82} />{[[20, 20], [136, 16], [122, 40], [28, 48], [80, 12]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={2.5} fill="#FFD23F" />)}</g>
        <g><path d="M0 84h160v26H0z" fill="#14295E" {...s} /><path d="M10 0l34 84H0V30zM150 0l-34 84h44V30z" fill="#FFD23F" opacity={0.5} /><Small id="guitar" x={42} y={6} size={78} /></g>
        <g><Sun x={132} y={22} r={12} /><path d="M0 72c20-10 34 6 54-2s36 6 54-2 34 6 52-2v44H0z" fill="#5E93E8" {...s} /><path d="M40 62h76l-14 24H54z" fill="#E0442E" {...s} /><path d="M76 62V16l32 40H76" fill="#fff" {...s} /></g>
      </Four>
    ),
  },
};

export const hasScene = (id: string) => id in SCENES;

export function Scene({ id }: { id: string }) {
  const scene = SCENES[id];
  return scene ? <svg className="scene" viewBox="0 0 320 220" role="img" aria-label={scene.label}>{scene.art}</svg> : null;
}
