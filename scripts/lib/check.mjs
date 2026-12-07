// Pemeriksaan otomatis naskah (sebelum voice) dan hasil render (sebelum dikemas).
// Dipakai oleh check-video.mjs, gen-voice.mjs, dan package-video.mjs.
// Angka di LIMITS mengikuti resep (skills/workflow/recipe-short|recipe-long/SKILL.md): bila resep berubah, ubah di sini juga.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const LIMITS = {
  short: { words: [94, 104], segments: 5, size: [1080, 1920], thumb: [1080, 1920], seconds: [33, 37], hardMaxSeconds: 60 },
  long: { size: [1920, 1080], thumb: [1280, 720], seconds: [480, 840] },
};

export const readScript = (dir) => JSON.parse(fs.readFileSync(path.join(dir, "voice-script.json"), "utf8"));

const checkSources = (sources, errors) => {
  if (!Array.isArray(sources) || !sources.length) {
    errors.push('voice-script.json belum punya "sources": [{ "name", "url" atau "method", "accessed": "YYYY-MM-DD" }]');
    return;
  }
  sources.forEach((s, i) => {
    if (!s?.name || !(s.url || s.method) || !/^\d{4}-\d{2}-\d{2}$/.test(s.accessed ?? ""))
      errors.push(`sources[${i}] harus punya name, url atau method, dan accessed (YYYY-MM-DD)`);
  });
};

export const checkScript = (dir) => {
  const cfg = readScript(dir);
  const errors = [];
  const warnings = [];
  const segments = cfg.segments ?? [];
  if (!segments.length) errors.push("tidak ada segmen");
  const ids = segments.map((s) => s.id);
  if (new Set(ids).size !== ids.length) errors.push("id segmen ganda");
  let words = 0;
  for (const { id, text = "" } of segments) {
    words += text.split(/\s+/).filter(Boolean).length;
    if (/\d/.test(text)) errors.push(`[${id}] ada angka berupa digit; tulis dengan kata`);
    if (/\.\.\.|…/.test(text)) errors.push(`[${id}] ada elipsis (menjadi jeda panjang)`);
    if (/<[^>]+>/.test(text)) errors.push(`[${id}] ada tag ekspresi`);
  }
  if (cfg.format !== "long") {
    const { words: [min, max], segments: n } = LIMITS.short;
    if (words < min || words > max) errors.push(`jumlah kata ${words}, resep ${min}-${max}`);
    if (segments.length !== n) warnings.push(`${segments.length} segmen, resep ${n}`);
  }
  checkSources(cfg.sources, errors);
  return { errors, warnings, summary: `${words} kata, ${segments.length} segmen` };
};

const probe = (file) =>
  JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", file]).toString());

// slug = nama folder di out/ (NNN-slug atau long-NNN-slug); naskah dibaca dari src/videos/<slug>/
export const checkRender = (slug) => {
  const kind = slug.startsWith("long-") ? "long" : "short";
  const limit = LIMITS[kind];
  const dir = path.join("out", slug);
  const errors = [];
  const warnings = [];
  let summary = "";
  if (!fs.existsSync(dir)) return { errors: [`folder tidak ada: ${dir}`], warnings, summary };
  const only = (ext) => {
    const found = fs.readdirSync(dir).filter((f) => f.endsWith(ext));
    if (found.length !== 1) errors.push(`harus tepat 1 file ${ext} di ${dir}, ditemukan ${found.length}`);
    return found.length === 1 ? path.join(dir, found[0]) : null;
  };
  const mp4 = only(".mp4");
  only(".srt");
  if (!fs.existsSync(path.join(dir, "metadata.md"))) errors.push("metadata.md tidak ada");

  const thumb = path.join(dir, "thumbnail.png");
  if (!fs.existsSync(thumb)) errors.push("thumbnail.png tidak ada");
  else {
    const t = probe(thumb).streams[0];
    if (t.width !== limit.thumb[0] || t.height !== limit.thumb[1])
      errors.push(`thumbnail ${t.width}x${t.height}, harus ${limit.thumb.join("x")}`);
  }

  if (mp4) {
    const info = probe(mp4);
    const video = info.streams.find((s) => s.codec_type === "video");
    const audio = info.streams.find((s) => s.codec_type === "audio");
    const seconds = parseFloat(info.format.duration);
    if (!video) errors.push("tidak ada stream video");
    else {
      if (video.width !== limit.size[0] || video.height !== limit.size[1])
        errors.push(`resolusi ${video.width}x${video.height}, harus ${limit.size.join("x")}`);
      if (video.codec_name !== "h264") errors.push(`codec video ${video.codec_name}, harus h264`);
      if (video.r_frame_rate !== "30/1") errors.push(`frame rate ${video.r_frame_rate}, harus 30`);
    }
    if (limit.hardMaxSeconds && seconds >= limit.hardMaxSeconds) errors.push(`durasi ${seconds.toFixed(1)} dtk, Short harus di bawah ${limit.hardMaxSeconds}`);
    else if (seconds < limit.seconds[0] || seconds > limit.seconds[1])
      warnings.push(`durasi ${seconds.toFixed(1)} dtk di luar resep ${limit.seconds.join("-")}`);
    let peak = NaN;
    if (!audio) errors.push("tidak ada stream audio");
    else {
      const out = spawnSync("ffmpeg", ["-hide_banner", "-i", mp4, "-vn", "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" }).stderr;
      peak = parseFloat(out.match(/max_volume: (-?[\d.]+) dB/)?.[1]);
      if (Number.isNaN(peak)) errors.push("volume puncak tidak terbaca");
      else if (peak >= 0) errors.push("puncak audio 0 dB; pasang limiter (skills/workflow/project-rules/SKILL.md)");
    }
    summary = `${seconds.toFixed(1)} dtk, puncak ${peak} dB`;
  }

  const src = path.join("src", "videos", slug);
  if (!fs.existsSync(path.join(src, "voice-script.json"))) errors.push(`${src}/voice-script.json tidak ada (sumber data tidak bisa dicatat)`);
  else checkSources(readScript(src).sources, errors);
  return { errors, warnings, summary };
};

// Mencetak hasil; mengembalikan true bila tidak ada error.
export const report = (label, { errors, warnings, summary }) => {
  for (const w of warnings) console.log(`(!)    ${w}`);
  for (const e of errors) console.log(`GAGAL  ${e}`);
  console.log(`${label}: ${errors.length ? `${errors.length} masalah` : "LOLOS"}${summary ? ` (${summary})` : ""}`);
  return errors.length === 0;
};
