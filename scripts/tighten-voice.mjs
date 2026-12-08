// Usage: node scripts/tighten-voice.mjs <folder-video> [--target=2.85] [--max-pause=0.15] [--min=1.0] [--max=1.2]
// Merapatkan voice TANPA kredit (skills/audio/voiceover/SKILL.md bagian 2, resep Shorts "jeda dalam segmen maks 0,15 dtk"):
//   1. hening di dalam segmen yang lebih panjang dari --max-pause dipotong menjadi --max-pause (silenceremove, -40 dB);
//   2. satu faktor atempo untuk SEMUA segmen agar rata-rata tempo = --target kata/dtk (dibatasi --min..--max).
// Tempo campur (video panjang, "format": "long"): voice-script.json memuat "tempo": { "<id>": [["<awal kalimat>", "cepat|sedang|pelan"], ...] }.
// Tiap entri berlaku dari kalimat itu sampai entri berikutnya. Batas kalimat dicari di hening rekaman asli, tiap blok dirapatkan
// dan dipercepat sendiri (PACE), lalu disambung. Titik potong dicetak dan ditulis ke voice-orig/cuts.json untuk diperiksa.
// File asli disalin sekali ke <folder>/voice-orig/ (dijalankan ulang selalu mulai dari file asli).
// Setelah ini: node --env-file=.env scripts/gen-voice.mjs <folder> --measure-only  (ukur ulang dur + pauses di voice.json).
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const dir = process.argv[2];
if (!dir || dir.startsWith("--")) throw new Error("Pakai: node scripts/tighten-voice.mjs <folder-video> [--target=2.85]");
const arg = (name, def) => parseFloat(process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1] ?? def);
const target = arg("target", 2.85);
const maxPause = arg("max-pause", 0.15);
const minF = arg("min", 1.0);
const maxF = arg("max", 1.2);

const cfg = JSON.parse(fs.readFileSync(path.join(dir, "voice-script.json"), "utf8"));
const voiceDir = path.join(dir, "voice");
const origDir = path.join(dir, "voice-orig");
fs.mkdirSync(origDir, { recursive: true });
const dur = (f) => parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());
const ff = (inp, af, out) => execFileSync("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", inp, "-af", af, "-c:a", "pcm_s16le", out]);
const cut = `silenceremove=stop_periods=-1:stop_duration=${maxPause}:stop_threshold=-40dB:stop_silence=${maxPause}`;

// Angka = baris Tempo di skills/workflow/recipe-long/SKILL.md (dijaga check-rules.mjs)
const PACE = { cepat: { tempo: 1.2, pause: 0.15 }, sedang: { tempo: 1.1, pause: 0.25 }, pelan: { tempo: 1.0, pause: 0.35 } };

const silences = (f) => {
  const err = spawnSync("ffmpeg", ["-hide_banner", "-i", f, "-af", "silencedetect=noise=-40dB:d=0.1", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  const starts = [...err.matchAll(/silence_start: ([\d.]+)/g)].map((m) => Number(m[1]));
  const ends = [...err.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
  return starts.slice(0, ends.length).map((a, i) => ({ mid: (a + ends[i]) / 2, len: ends[i] - a }));
};

// Waktu (detik) tiap batas kalimat: dipilih dari daftar hening, berurutan, dengan jarak antar batas
// sedekat mungkin dengan panjang kalimatnya (karakter x laju rata-rata) dan mengutamakan hening panjang.
const sentenceCuts = (sentences, pauses, total) => {
  const rate = total / sentences.join(" ").length;
  const lens = sentences.map((t) => (t.length + 1) * rate);
  let prev = [{ cost: 0, t: 0, path: [] }];
  for (let i = 0; i < sentences.length - 1; i++) {
    prev = pauses.map((p) => {
      let best = { cost: Infinity, t: p.mid, path: [] };
      for (const q of prev) {
        if (q.t >= p.mid || !Number.isFinite(q.cost)) continue;
        const cost = q.cost + Math.abs(p.mid - q.t - lens[i]) - 2.5 * p.len;
        if (cost < best.cost) best = { cost, t: p.mid, path: [...q.path, p.mid] };
      }
      return best;
    });
  }
  const end = prev.reduce((a, q) => (q.cost + Math.abs(total - q.t - lens.at(-1)) < a.score ? { score: q.cost + Math.abs(total - q.t - lens.at(-1)), path: q.path } : a), { score: Infinity, path: null });
  if (!end.path) throw new Error("batas kalimat tidak bisa dicocokkan dengan hening rekaman");
  return end.path;
};

const mixed = (seg, orig, out, cutsLog) => {
  const sentences = seg.text.match(/[^.?!]+[.?!]+/g).map((t) => t.trim());
  const marks = (cfg.tempo[seg.id] ?? []).map(([start, pace]) => {
    const i = sentences.findIndex((t) => t.startsWith(start));
    if (i < 0) throw new Error(`[${seg.id}] tidak ada kalimat yang diawali "${start}"`);
    if (!PACE[pace]) throw new Error(`[${seg.id}] tempo "${pace}" tidak dikenal`);
    return { i, pace, start };
  });
  if (marks[0]?.i !== 0) throw new Error(`[${seg.id}] entri tempo pertama harus kalimat pertama`);
  const total = dur(orig);
  const cuts = sentenceCuts(sentences, silences(orig), total);
  const parts = marks.map((m, k) => {
    const from = m.i === 0 ? 0 : cuts[m.i - 1];
    const to = marks[k + 1] ? cuts[marks[k + 1].i - 1] : total;
    const { tempo, pause } = PACE[m.pace];
    const file = `${out}.${k}.wav`;
    ff(orig, `atrim=${from.toFixed(3)}:${to.toFixed(3)},asetpts=PTS-STARTPTS,${k ? "silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.05," : ""}silenceremove=stop_periods=-1:stop_duration=${pause}:stop_threshold=-40dB:stop_silence=${pause},atempo=${tempo}`, file);
    const words = sentences.slice(m.i, marks[k + 1]?.i).join(" ").split(/\s+/).length;
    cutsLog.push({ id: seg.id, pace: m.pace, at: from, start: m.start, words, dur: dur(file) });
    return file;
  });
  execFileSync("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", ...parts.flatMap((f) => ["-i", f]), "-filter_complex", `${parts.map((_, k) => `[${k}:a]`).join("")}concat=n=${parts.length}:v=0:a=1`, "-c:a", "pcm_s16le", out]);
  parts.forEach((f) => fs.unlinkSync(f));
};

if (cfg.tempo) {
  const log = [];
  let total = 0;
  for (const seg of cfg.segments) {
    const wav = path.join(voiceDir, `${seg.id}.wav`);
    const orig = path.join(origDir, `${seg.id}.wav`);
    if (!fs.existsSync(orig)) fs.copyFileSync(wav, orig);
    mixed(seg, orig, wav, log);
    total += dur(wav);
  }
  fs.writeFileSync(path.join(origDir, "cuts.json"), JSON.stringify(log, null, 2) + "\n");
  for (const b of log) console.log(`${b.id.padEnd(6)} ${b.pace.padEnd(6)} potong asli ${b.at.toFixed(2).padStart(6)}s  ${b.dur.toFixed(1).padStart(5)}s  ${(b.words / b.dur).toFixed(2)} kata/dtk  "${b.start}"`);
  const share = (p) => Math.round((log.filter((b) => b.pace === p).reduce((a, b) => a + b.dur, 0) / total) * 100);
  const words = log.reduce((a, b) => a + b.words, 0);
  console.log(`total ${total.toFixed(1)} dtk, ${(words / total).toFixed(2)} kata/dtk; cepat ${share("cepat")}%, sedang ${share("sedang")}%, pelan ${share("pelan")}%`);
  console.log(`Lanjut: node --env-file=.env scripts/gen-voice.mjs ${dir} --measure-only`);
  process.exit(0);
}
if (cfg.format === "long") throw new Error('video panjang wajib punya "tempo" di voice-script.json (resep video panjang, baris Tempo)');

let words = 0;
let cutTotal = 0;
const tmp = {};
for (const seg of cfg.segments) {
  const wav = path.join(voiceDir, `${seg.id}.wav`);
  const orig = path.join(origDir, `${seg.id}.wav`);
  if (!fs.existsSync(orig)) fs.copyFileSync(wav, orig);
  tmp[seg.id] = path.join(origDir, `${seg.id}.cut.wav`);
  ff(orig, cut, tmp[seg.id]);
  words += seg.text.split(/\s+/).filter(Boolean).length;
  cutTotal += dur(tmp[seg.id]);
}
const factor = Math.min(maxF, Math.max(minF, (target * cutTotal) / words));
let total = 0;
for (const seg of cfg.segments) {
  const wav = path.join(voiceDir, `${seg.id}.wav`);
  ff(tmp[seg.id], `atempo=${factor.toFixed(3)}`, wav);
  fs.unlinkSync(tmp[seg.id]);
  const d = dur(wav);
  total += d;
  console.log(`${seg.id.padEnd(8)} ${d.toFixed(2)}s`);
}
console.log(`hening dipotong ke ${maxPause} dtk, atempo ${factor.toFixed(3)}; tempo ${(words / total).toFixed(2)} kata/dtk, total ${total.toFixed(1)} dtk`);
if (factor === maxF && (target * cutTotal) / words > maxF) console.log(`(!) atempo mentok di ${maxF}: tempo di bawah target. Sebut ke user di GATE 2 (naikkan speed atau pangkas naskah).`);
console.log(`Lanjut: node --env-file=.env scripts/gen-voice.mjs ${dir} --measure-only`);
