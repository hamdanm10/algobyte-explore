// Usage: node scripts/package-video.mjs <folder-video-di-out> <nama-paket> [--skip-check]
// Sebelum menyalin, hasil diperiksa (scripts/lib/check.mjs); setelah checksum cocok, sumber data video dicatat ke records/sources.jsonl.
// Contoh Short:  node scripts/package-video.mjs 006-slug 006-nama-video          -> videos/short/006-nama-video/
// Contoh panjang: node scripts/package-video.mjs long-001-slug 001-nama-video    -> videos/long/001-nama-video/
// Jenis video ditentukan dari folder sumber: diawali "long-" = video panjang, selain itu = Short.
//
// Menyalin dari out/<folder-video-di-out>/ ke <EXPORT_DIR>/<nama-paket>/ :
//   *.mp4 (satu-satunya) -> <nama-paket>.mp4 ; *.srt (satu-satunya, dari scripts/gen-srt.mjs) -> <nama-paket>.srt ; thumbnail.png ; metadata.md
// lalu memverifikasi SHA-256 tiap file. TIDAK menghapus apa pun. Penghapusan folder project dilakukan terpisah
// (setelah user bilang tidak ada revisi) dan hanya bila skrip ini mencetak "SEMUA CHECKSUM COCOK".
// Tujuan default: /mnt/d/Hamdan/Contents/algobyte-explore/videos/{short|long}  (= D:\Hamdan\Contents\algobyte-explore\videos\{short|long})
// EXPORT_DIR (opsional) menimpa folder tujuan lengkap.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { checkRender, readScript, report } from "./lib/check.mjs";

const [src, name] = process.argv.slice(2);
if (!src || !name) throw new Error("Pakai: node scripts/package-video.mjs <folder-video-di-out> <nama-paket>");
if (!/^\d{3}-[a-z0-9-]+$/.test(name)) throw new Error(`Nama paket harus berformat 001-nama-video (huruf kecil, angka, strip): "${name}"`);

const kind = src.startsWith("long-") ? "long" : "short";
if (kind === "short" && !/^\d{3}-/.test(src)) throw new Error(`Folder sumber harus NNN-slug (Short) atau long-NNN-slug (video panjang): "${src}"`);
const exportRoot = process.env.EXPORT_DIR ?? `/mnt/d/Hamdan/Contents/algobyte-explore/videos/${kind}`;
console.log(`Jenis: ${kind === "long" ? "video panjang" : "Short"} -> ${exportRoot}`);
const from = path.join("out", src);
const to = path.join(exportRoot, name);
if (!fs.existsSync(exportRoot)) throw new Error(`Folder tujuan tidak ada: ${exportRoot}`);
if (!fs.existsSync(from)) throw new Error(`Folder sumber tidak ada: ${from}`);
if (fs.existsSync(to) && fs.readdirSync(to).length > 0) throw new Error(`Folder tujuan sudah berisi file, tidak ditimpa: ${to}`);

const mp4s = fs.readdirSync(from).filter((f) => f.endsWith(".mp4"));
if (mp4s.length !== 1) throw new Error(`Harus ada tepat 1 file .mp4 di ${from}, ditemukan ${mp4s.length}`);
const srts = fs.readdirSync(from).filter((f) => f.endsWith(".srt"));
if (srts.length !== 1) throw new Error(`Harus ada tepat 1 file .srt di ${from} (buat dengan scripts/gen-srt.mjs), ditemukan ${srts.length}`);
const files = [
  [mp4s[0], `${name}.mp4`],
  [srts[0], `${name}.srt`],
  ["thumbnail.png", "thumbnail.png"],
  ["metadata.md", "metadata.md"],
];
for (const [s] of files) {
  if (!fs.existsSync(path.join(from, s))) throw new Error(`File wajib tidak ada: ${path.join(from, s)}`);
}

const skipCheck = process.argv.includes("--skip-check");
if (!skipCheck && !report("Cek render", checkRender(src))) process.exit(1);

const sha = (p) => crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
fs.mkdirSync(to, { recursive: true });
let ok = true;
for (const [s, d] of files) {
  fs.copyFileSync(path.join(from, s), path.join(to, d));
  const a = sha(path.join(from, s));
  const b = sha(path.join(to, d));
  const size = (fs.statSync(path.join(to, d)).size / 1e6).toFixed(2);
  console.log(`${a === b ? "OK   " : "BEDA "} ${d} (${size} MB) sha256 ${b.slice(0, 12)}`);
  if (a !== b) ok = false;
}
if (ok) {
  const script = path.join("src", "videos", src);
  const sources = fs.existsSync(path.join(script, "voice-script.json")) ? (readScript(script).sources ?? []) : [];
  fs.mkdirSync("records", { recursive: true });
  const row = { slug: src, package: name, format: kind, packagedAt: new Date().toLocaleDateString("sv-SE"), sources };
  fs.appendFileSync(path.join("records", "sources.jsonl"), JSON.stringify(row) + "\n");
  console.log(`${sources.length} sumber data dicatat ke records/sources.jsonl`);
}
console.log(ok ? `SEMUA CHECKSUM COCOK -> ${to}` : "ADA CHECKSUM YANG TIDAK COCOK: JANGAN HAPUS APA PUN");
process.exit(ok ? 0 : 1);
