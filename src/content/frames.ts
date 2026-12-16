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

export type PhotoFrame = {
  /** Lowercase letters, digits and dashes; saved with the student's profile. */
  id: string;
  name: string;
  image: string;
  shape: FrameShape;
  /** The photo's box inside the frame, in percent: left, top, width, height. */
  window: { x: number; y: number; w: number; h: number };
};

export const FRAMES: PhotoFrame[] = [
  { id: "ring", name: "Blue ring", image: "/frames/ring.svg", shape: "circle", window: { x: 6, y: 6, w: 88, h: 88 } },
  { id: "gold", name: "Gold stars", image: "/frames/gold.svg", shape: "circle", window: { x: 7, y: 7, w: 86, h: 86 } },
  { id: "polaroid", name: "Snapshot", image: "/frames/polaroid.svg", shape: "square", window: { x: 15, y: 8, w: 70, h: 68 } },
  { id: "badge", name: "Green badge", image: "/frames/badge.svg", shape: "rounded", window: { x: 8, y: 8, w: 84, h: 84 } },
];

export const DEFAULT_FRAME = FRAMES[0];

export function getFrame(id: string | undefined): PhotoFrame {
  return FRAMES.find((f) => f.id === id) ?? DEFAULT_FRAME;
}
