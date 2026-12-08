import React from "react";
import { AbsoluteFill } from "remotion";
import { PERSPECTIVE, toScreen3d, type Cam3d } from "../lib/camera3d";
import { projectLonLat } from "../lib/map";

// Lapisan peta layar penuh untuk camera3d: jauh lebih besar dari layar agar tepi tidak terlihat saat miring/berputar.
// Isi (children) = elemen SVG di koordinat peta (map.ts). Label/ikon digambar di luar lapisan ini dengan screenOf().
export const ANCHOR_X = 540;
export const ANCHOR_Y = 860;

export const screenOf = (cam: Cam3d, lon: number, lat: number, ax = ANCHOR_X, ay = ANCHOR_Y) => {
  const [x, y] = projectLonLat(lon, lat);
  const [sx, sy] = toScreen3d(cam, x, y, ax, ay);
  return { x: sx, y: sy };
};

// Stop kamera dari bujur/lintang
export const at = (f: number, lon: number, lat: number, s: number, rot = 0, tilt = 0, linear = false) => {
  const [x, y] = projectLonLat(lon, lat);
  return { f, x, y, s, rot, tilt, linear };
};

export const MapStage3d: React.FC<{
  readonly cam: Cam3d;
  readonly sea: string;
  readonly children: React.ReactNode;
  // Titik layar tempat (cam.x, cam.y) jatuh dan ukuran lapisan. Default = Shorts 9:16; 16:9 memakai lapisan yang lebih lebar.
  readonly ax?: number;
  readonly ay?: number;
  readonly layerWidth?: number;
  readonly layerHeight?: number;
}> = ({ cam, sea, children, ax = ANCHOR_X, ay = ANCHOR_Y, layerWidth: W = 2600, layerHeight: H = 6400 }) => (
  <AbsoluteFill style={{ background: sea, overflow: "hidden", isolation: "isolate", zIndex: 0, filter: "opacity(1)" }}>
    <div
      style={{
        position: "absolute",
        left: ax - W / 2,
        top: ay - H / 2,
        width: W,
        height: H,
        transformOrigin: `${W / 2}px ${H / 2}px`,
        transform: `perspective(${PERSPECTIVE}px) rotateX(${cam.tilt}deg)`,
      }}
    >
      <svg width={W} height={H}>
        <g transform={`translate(${W / 2} ${H / 2}) rotate(${cam.rot}) scale(${cam.s}) translate(${-cam.x} ${-cam.y})`}>{children}</g>
      </svg>
    </div>
  </AbsoluteFill>
);
