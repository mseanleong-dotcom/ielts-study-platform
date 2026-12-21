/**
 * The photo frames students can choose from. Only these frames are offered, and every
 * profile photo is shown inside one of them.
 *
 * To swap in your own designs:
 * 1. Put each frame image in `public/frames/` (SVG, or PNG with a transparent window
 *    where the photo shows through). Make it square.
 * 2. Edit the list below: `image` is its path, and `window` is where the photo sits,
 *    in percent of the frame's width and height. `shape` clips the photo to match.
 * The first frame is the default. Removing a frame moves students who chose it to the default.
 */

export type FrameShape = "circle" | "rounded" | "square";

/** Frames are shown in these groups, in this order. Any student can pick from any group. */
export const FRAME_GROUPS = ["Classic", "Bold", "Sweet", "Snapshot"] as const;
export type FrameGroup = (typeof FRAME_GROUPS)[number];

export type PhotoFrame = {
  /** Lowercase letters, digits and dashes; saved with the student's profile. */
  id: string;
  name: string;
  group: FrameGroup;
  image: string;
  shape: FrameShape;
  /** The photo's box inside the frame, in percent: left, top, width, height. */
  window: { x: number; y: number; w: number; h: number };
};

export const FRAMES: PhotoFrame[] = [
  { id: "ring", name: "Blue ring", group: "Classic", image: "/frames/ring.svg", shape: "circle", window: { x: 6, y: 6, w: 88, h: 88 } },
  { id: "gold", name: "Gold stars", group: "Classic", image: "/frames/gold.svg", shape: "circle", window: { x: 7, y: 7, w: 86, h: 86 } },
  { id: "badge", name: "Green badge", group: "Classic", image: "/frames/badge.svg", shape: "rounded", window: { x: 8, y: 8, w: 84, h: 84 } },
  { id: "lightning", name: "Lightning", group: "Bold", image: "/frames/lightning.svg", shape: "circle", window: { x: 6, y: 6, w: 88, h: 88 } },
  { id: "pixel", name: "Pixel", group: "Bold", image: "/frames/pixel.svg", shape: "square", window: { x: 10, y: 10, w: 80, h: 80 } },
  { id: "rocket", name: "Rocket", group: "Bold", image: "/frames/rocket.svg", shape: "circle", window: { x: 7, y: 7, w: 86, h: 86 } },
  { id: "levelup", name: "Level up", group: "Bold", image: "/frames/levelup.svg", shape: "rounded", window: { x: 8, y: 8, w: 84, h: 84 } },
  { id: "flowers", name: "Flowers", group: "Sweet", image: "/frames/flowers.svg", shape: "circle", window: { x: 7, y: 7, w: 86, h: 86 } },
  { id: "hearts", name: "Hearts", group: "Sweet", image: "/frames/hearts.svg", shape: "rounded", window: { x: 11, y: 11, w: 78, h: 78 } },
  { id: "bow", name: "Ribbon bow", group: "Sweet", image: "/frames/bow.svg", shape: "circle", window: { x: 7, y: 7, w: 86, h: 86 } },
  { id: "polaroid", name: "Snapshot", group: "Snapshot", image: "/frames/polaroid.svg", shape: "square", window: { x: 15, y: 8, w: 70, h: 68 } },
  { id: "snap-tape", name: "Taped", group: "Snapshot", image: "/frames/snap-tape.svg", shape: "square", window: { x: 15, y: 8, w: 70, h: 68 } },
  { id: "snap-sky", name: "Sky", group: "Snapshot", image: "/frames/snap-sky.svg", shape: "square", window: { x: 15, y: 8, w: 70, h: 68 } },
  { id: "snap-film", name: "Film", group: "Snapshot", image: "/frames/snap-film.svg", shape: "square", window: { x: 15, y: 15, w: 70, h: 70 } },
];

export const DEFAULT_FRAME = FRAMES[0];

export function getFrame(id: string | undefined): PhotoFrame {
  return FRAMES.find((f) => f.id === id) ?? DEFAULT_FRAME;
}
