import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

// Daftar bab (video panjang 16:9): dibacakan di pembuka, lalu muncul lagi di tiap pergantian bab.
// Aturan: resep video panjang, baris "Daftar bab di pembuka" dan "Transisi antar bab". Warna dan font mengikuti kulit video.
export type ChapterSkin = {
  readonly accent: string;
  readonly done: string;
  readonly background: string;
  readonly color: string;
  readonly font: string;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ROW = 112;
const GAP = 18;

const Lock: React.FC<{ color: string }> = ({ color }) => (
  <svg width={40} height={40} viewBox="0 0 24 24">
    <path d="M7 11V7.5a5 5 0 0 1 10 0V11" fill="none" stroke={color} strokeWidth={2.6} />
    <rect x={4} y={10.5} width={16} height={11} rx={2.5} fill={color} />
  </svg>
);

const Row: React.FC<{ n: number; title: string; state: "next" | "active" | "done"; skin: ChapterSkin; width: number; locked?: boolean }> = ({
  n,
  title,
  state,
  skin,
  width,
  locked = false,
}) => {
  const active = state === "active";
  const badge = active ? skin.background : state === "done" ? skin.done : skin.accent;
  return (
    <div
      style={{
        width,
        height: ROW,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 26,
        padding: "0 26px",
        borderRadius: 24,
        background: active ? skin.accent : skin.background,
        color: active ? skin.background : skin.color,
        fontFamily: skin.font,
        fontWeight: 800,
        fontSize: 44,
        whiteSpace: "nowrap",
        opacity: state === "done" ? 0.7 : 1,
      }}
    >
      <div
        style={{
          width: 68,
          height: 68,
          flexShrink: 0,
          borderRadius: 34,
          background: badge,
          color: active ? skin.accent : skin.background,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 40,
        }}
      >
        {locked ? <Lock color={active ? skin.accent : skin.background} /> : state === "done" ? "✓" : n}
      </div>
      {title}
    </div>
  );
};

// Daftar di pembuka: tiap baris masuk saat bab itu disebut (shownAt = frame per bab).
export const ChapterList: React.FC<{
  readonly titles: readonly string[];
  readonly shownAt: readonly number[];
  readonly skin: ChapterSkin;
  readonly left: number;
  readonly top: number;
  readonly width?: number;
  // Indeks baris rahasia yang masih terkunci
  readonly locked?: number;
}> = ({ titles, shownAt, skin, left, top, width = 700, locked }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left, top, display: "flex", flexDirection: "column", gap: GAP }}>
      {titles.map((title, i) => {
        const t = interpolate(frame, [shownAt[i], shownAt[i] + 9], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
        return (
          <div key={title} style={{ opacity: Math.min(1, t * 1.5), translate: `${(t - 1) * 90}px 0px` }}>
            <Row n={i + 1} title={title} state="next" skin={skin} width={width} locked={i === locked} />
          </div>
        );
      })}
    </div>
  );
};

// Transisi antar bab: overlay di luar <Sequence> bab, melintasi batas segmen, narasi tetap jalan.
// `at` = frame awal bab `to` (0 = bab pertama). Bab sebelum `to` diberi centang, penanda pindah ke `to`.
export const ChapterTransition: React.FC<{
  readonly titles: readonly string[];
  readonly to: number;
  readonly at: number;
  readonly skin: ChapterSkin;
  readonly scrim: string;
  readonly lead?: number;
  readonly tail?: number;
  // Indeks baris rahasia: terkunci sampai penanda sampai di baris itu
  readonly locked?: number;
}> = ({ titles, to, at, skin, scrim, lead = 14, tail = 42, locked }) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < -lead || t >= tail) return null;
  const width = 820;
  const enter = interpolate(t, [-lead, -lead + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const exit = interpolate(t, [tail - 10, tail], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  // Penanda berpindah dari baris lama ke baris baru
  const move = interpolate(t, [0, 12], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const from = Math.max(0, to - 1);
  const y = (from + (to - from) * move) * (ROW + GAP);
  const arrived = move > 0.5;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: enter * (1 - exit), background: scrim }}>
      <div
        style={{
          position: "absolute",
          left: (1920 - width) / 2,
          top: 450 - (titles.length * (ROW + GAP)) / 2,
          scale: String(0.92 + 0.08 * enter + 0.18 * exit),
        }}
      >
        <div style={{ position: "absolute", left: -16, top: y - 12, width: width + 32, height: ROW + 24, borderRadius: 34, border: `6px solid ${skin.accent}` }} />
        <div style={{ display: "flex", flexDirection: "column", gap: GAP }}>
          {titles.map((title, i) => (
            <Row
              key={title}
              n={i + 1}
              title={title}
              width={width}
              skin={skin}
              locked={i === locked && (i !== to || t < 18)}
              state={i < from || (i === from && to > from && arrived) ? "done" : i === to && (arrived || from === to) ? "active" : "next"}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
