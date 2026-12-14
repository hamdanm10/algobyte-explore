import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

// Vignette berwarna yang bisa dianimasikan. Taruh di atas peta, di bawah kartu dan caption.
// x, y = pusat bagian yang jernih (px layar); clear = besar bagian jernih (0-100); strength = kepekatan tepi (0-1).
export const Vignette: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly clear: number;
  readonly strength: number;
  readonly color: string;
}> = ({ x, y, clear, strength, color }) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      opacity: strength,
      background: `radial-gradient(ellipse 68% 74% at ${x}px ${y}px, transparent ${clear}%, ${color} ${clear + 68}%)`,
    }}
  />
);

// Denyut 0 -> 1 -> 0: naik `attack` frame mulai `at`, tahan `hold`, turun `release`.
export const usePulse = (times: readonly number[], attack = 7, hold = 10, release = 24): number => {
  const frame = useCurrentFrame();
  return Math.max(
    0,
    ...times.map((at) =>
      interpolate(frame, [at, at + attack, at + attack + hold, at + attack + hold + release], [0, 1, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );
};
