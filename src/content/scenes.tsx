import type { ReactNode } from "react";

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
};

export const hasScene = (id: string) => id in SCENES;

export function Scene({ id }: { id: string }) {
  const scene = SCENES[id];
  return scene ? <svg className="scene" viewBox="0 0 320 220" role="img" aria-label={scene.label}>{scene.art}</svg> : null;
}
