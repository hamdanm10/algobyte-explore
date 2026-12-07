// Kamera peta layar penuh dengan putaran dan kemiringan, untuk variasi gerak per adegan.
// Pelengkap camera.ts (x, y, s saja). Pola pemakaian: skills/animation/video-build/SKILL.md "Gerak kamera per adegan".
import { Easing } from "remotion";

export type Cam3d = { x: number; y: number; s: number; rot: number; tilt: number };
// linear = true untuk gerak lanjutan di dalam adegan (tidak melambat di ujung); tanpa itu = perpindahan adegan (ease inOut).
export type Cam3dStop = Cam3d & { f: number; linear?: boolean };

export const PERSPECTIVE = 1600;

// Stop harus urut menurut f.
export const camera3dAt = (frame: number, stops: readonly Cam3dStop[]): Cam3d => {
  const i = stops.findIndex((k) => k.f > frame);
  if (i === 0) return stops[0];
  if (i < 0) return stops[stops.length - 1];
  const a = stops[i - 1];
  const b = stops[i];
  const raw = (frame - a.f) / (b.f - a.f);
  const t = b.linear ? raw : Easing.inOut(Easing.cubic)(raw);
  const mix = (k: keyof Cam3d) => a[k] + (b[k] - a[k]) * t;
  return { x: mix("x"), y: mix("y"), s: Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * t), rot: mix("rot"), tilt: mix("tilt") };
};

// Titik peta -> [x layar, y layar, faktor perspektif]. (ax, ay) = titik layar tempat (cam.x, cam.y) jatuh.
// Cocok dengan lapisan peta: div ber-transform `perspective(PERSPECTIVE px) rotateX(tilt)` dengan transformOrigin (ax, ay),
// berisi <g transform="translate(pusat) rotate(rot) scale(s) translate(-x,-y)">.
export const toScreen3d = (c: Cam3d, x: number, y: number, ax: number, ay: number): [number, number, number] => {
  const r = (c.rot * Math.PI) / 180;
  const t = (c.tilt * Math.PI) / 180;
  const dx = (x - c.x) * c.s;
  const dy = (y - c.y) * c.s;
  const rx = dx * Math.cos(r) - dy * Math.sin(r);
  const ry = dx * Math.sin(r) + dy * Math.cos(r);
  const k = PERSPECTIVE / (PERSPECTIVE - ry * Math.sin(t));
  return [ax + rx * k, ay + ry * Math.cos(t) * k, k];
};
