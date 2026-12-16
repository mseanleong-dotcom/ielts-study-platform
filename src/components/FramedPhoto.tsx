/* eslint-disable @next/next/no-img-element -- local data URLs and small static frame files */
import { getFrame } from "@/content/frames";

/** A profile photo inside one of the site's frames. Without a photo, the student's initial stands in. */
export function FramedPhoto({ photo, frameId, name, size = 160 }: { photo?: string; frameId?: string; name?: string; size?: number }) {
  const frame = getFrame(frameId);
  const { x, y, w, h } = frame.window;
  const initial = (name?.trim()[0] ?? "?").toUpperCase();
  return (
    <span className={`framed ${frame.shape}`} style={{ width: size, height: size }} role="img" aria-label={name ? `${name}'s photo` : "Profile photo"}>
      <span className="win" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}>
        {photo ? <img src={photo} alt="" /> : <span className="initial" style={{ fontSize: size * 0.34 }}>{initial}</span>}
      </span>
      <img className="frame" src={frame.image} alt="" />
    </span>
  );
}
