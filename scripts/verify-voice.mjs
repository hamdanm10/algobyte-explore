// Usage: node scripts/verify-voice.mjs <folder-video> [--only=id1,id2] [--model=small]
// Transkripsi tiap voice/<id>.wav dengan Whisper lokal (gratis, tanpa API key) lalu tampilkan di samping naskah,
// untuk memastikan TTS tidak salah baca. Angka biasanya tertulis sebagai digit. Whisper bisa salah dengar:
// bila hasilnya meragukan, ulangi dengan --only atau minta user mendengar bagian itu.
// Video panjang: jalankan per bab (--only=<id>, dengan nice + timeout) agar PC tidak macet.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { canUseWhisperWebGpu, downloadWhisperModel, loadWhisperModel, transcribe } from "@remotion/whisper-webgpu";

const dir = process.argv[2];
if (!dir || dir.startsWith("--")) throw new Error("Pakai: node scripts/verify-voice.mjs <folder-video>");
const model = process.argv.find((a) => a.startsWith("--model="))?.slice(8) ?? "small";
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");

const support = await canUseWhisperWebGpu();
if (!support.supported) throw new Error(`WebGPU tidak didukung: ${support.detailedReason ?? "?"}`);
const cfg = JSON.parse(fs.readFileSync(path.join(dir, "voice-script.json"), "utf8"));

// wav -> float32 mono 16 kHz lewat ffmpeg
const waveform = (wav) => {
  const buf = execFileSync("ffmpeg", ["-v", "error", "-i", wav, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], {
    maxBuffer: 1 << 28,
  });
  return new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4).slice();
};
const words = (t) => t.split(/\s+/).filter(Boolean).length;

await downloadWhisperModel({ model });
await using handle = await loadWhisperModel({ model });
for (const seg of cfg.segments) {
  if (only && !only.includes(seg.id)) continue;
  const result = await transcribe({ channelWaveform: waveform(path.join(dir, "voice", `${seg.id}.wav`)), model, language: "indonesian" });
  const heard = result.text.trim();
  console.log(`\n[${seg.id}] naskah ${words(seg.text)} kata, terdengar ${words(heard)} kata`);
  console.log(`  naskah : ${seg.text}`);
  console.log(`  dengar : ${heard}`);
}
