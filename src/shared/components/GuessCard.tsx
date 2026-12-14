import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

// Kartu tebakan: pertanyaan + pilihan muncul saat disebut, garis hitung mundur, lalu jawaban benar menyala.
export type GuessSkin = {
  readonly accent: string;
  readonly right: string;
  readonly background: string;
  readonly color: string;
  readonly font: string;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (frame: number, at: number) => interpolate(frame, [at, at + 9], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });

export const GuessCard: React.FC<{
  readonly from: number;
  readonly to: number;
  readonly question: string;
  readonly options: readonly string[];
  // Frame tiap pilihan disebut
  readonly shownAt: readonly number[];
  readonly revealAt: number;
  readonly answer: number;
  readonly note: string;
  readonly skin: GuessSkin;
  // Untuk pilihan berupa kata: lebarkan kotak dan kecilkan huruf
  readonly optionWidth?: number;
  readonly fontSize?: number;
  readonly top?: number;
}> = ({ from, to, question, options, shownAt, revealAt, answer, note, skin, optionWidth = 260, fontSize = 82, top = 500 }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const revealed = frame >= revealAt;
  const countFrom = shownAt[shownAt.length - 1];
  const left = interpolate(frame, [countFrom, revealAt], [100, 0], clamp);
  const out = interpolate(frame, [to - 7, to], [1, 0], clamp);
  const box: React.CSSProperties = { background: skin.background, color: skin.color, boxShadow: "0 10px 28px rgba(20,60,100,0.25)", fontFamily: skin.font, fontWeight: 800 };
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: out }}>
      <div style={{ ...box, fontSize: 52, padding: "14px 40px", borderRadius: 22, scale: String(pop(frame, from)) }}>{revealed ? note : question}</div>
      <div style={{ display: "flex", gap: 34 }}>
        {options.map((option, i) => {
          const right = revealed && i === answer;
          return (
            <div
              key={option}
              style={{
                ...box,
                width: optionWidth,
                whiteSpace: "nowrap",
                textAlign: "center",
                fontSize,
                padding: "14px 0",
                borderRadius: 26,
                background: right ? skin.right : skin.background,
                color: right ? skin.background : skin.accent,
                opacity: revealed && !right ? 0.45 : 1,
                scale: String(pop(frame, shownAt[i]) * (right ? 1 + 0.18 * pop(frame, revealAt) : 1)),
              }}
            >
              {option}
            </div>
          );
        })}
      </div>
      <div style={{ width: 620, height: 20, borderRadius: 10, background: skin.background, opacity: frame >= countFrom && !revealed ? 1 : 0 }}>
        <div style={{ width: `${left}%`, height: "100%", borderRadius: 10, background: skin.accent }} />
      </div>
    </div>
  );
};
