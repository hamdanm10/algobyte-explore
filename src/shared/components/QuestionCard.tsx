import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

// Kartu pertanyaan bab (video panjang 16:9): melayang di atas gambar selagi narasi berjalan, tanpa jeda khusus.
// from 0 = sudah utuh di frame 0. Warna dan font mengikuti kulit video.
export const QuestionCard: React.FC<{
  readonly from: number;
  readonly to: number;
  readonly tag: string;
  readonly text: string;
  readonly accent: string;
  readonly background: string;
  readonly color: string;
  readonly tagFont: string;
  readonly textFont: string;
}> = ({ from, to, tag, text, accent, background, color, tagFont, textFont }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const pop =
    from === 0
      ? 1
      : interpolate(frame, [from, from + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.6)) });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 96, display: "flex", flexDirection: "column", alignItems: "center", scale: String(pop) }}>
      <div style={{ background: accent, color: background, fontFamily: tagFont, fontWeight: 800, fontSize: 30, padding: "6px 24px", borderRadius: "14px 14px 0 0" }}>{tag}</div>
      <div style={{ background, color, fontFamily: textFont, fontWeight: 700, fontSize: 78, padding: "10px 46px", borderRadius: 20, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};
