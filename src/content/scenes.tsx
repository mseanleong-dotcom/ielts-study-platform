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
};

export const hasScene = (id: string) => id in SCENES;

export function Scene({ id }: { id: string }) {
  const scene = SCENES[id];
  return scene ? <svg className="scene" viewBox="0 0 320 220" role="img" aria-label={scene.label}>{scene.art}</svg> : null;
}
