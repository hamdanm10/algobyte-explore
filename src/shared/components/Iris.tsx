import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

// Pergantian peta <-> animasi lain (video panjang): lingkaran membuka dari satu titik, lalu menutup kembali ke peta.
// Isi dirender hanya di antara from dan to (frame komposisi).
export const Iris: React.FC<{
  readonly from: number;
  readonly to: number;
  readonly x?: number;
  readonly y?: number;
  readonly children: React.ReactNode;
}> = ({ from, to, x = 960, y = 520, children }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const ease = (a: number, b: number) =>
    interpolate(frame, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const radius = Math.min(ease(from, from + 14), 1 - ease(to - 12, to)) * 2300;
  return <div style={{ position: "absolute", inset: 0, clipPath: `circle(${radius}px at ${x}px ${y}px)` }}>{children}</div>;
};
