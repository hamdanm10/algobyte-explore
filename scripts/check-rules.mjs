// Usage: node scripts/check-rules.mjs
// Menjaga angka Shorts tetap satu sumber (skills/workflow/recipe-short/SKILL.md). Gagal (kode 1) bila:
//   1. default di skrip tidak sama dengan resep, atau
//   2. angka aktif disalin ke file aturan lain.
// Hanya memeriksa angka di bawah ini; bentrok antar kalimat aturan tetap harus dibaca manusia.
import fs from "node:fs";
import path from "node:path";

const RECIPE = "skills/workflow/recipe-short/SKILL.md";
const read = (f) => fs.readFileSync(f, "utf8");
const recipe = read(RECIPE);
const errors = [];

const pick = (label, regex, text = recipe, file = RECIPE) => {
  const m = text.match(regex);
  if (!m) errors.push(`${label} tidak ditemukan di ${file}`);
  return m ? m.slice(1) : [];
};
const num = (s) => Number(String(s).replace(",", "."));

const [tempo] = pick("tempo", /\| Tempo voice \| \*\*([\d,]+) kata\/dtk/);
const [gap] = pick("jeda antar segmen", /jeda antar segmen ([\d,]+) dtk/);
const [pause] = pick("max-pause", /--max-pause=([\d.]+)/);
const [atempo] = pick("batas atempo", /atempo di atas sekitar ([\d,]+)/);
const [sec0, sec1, word0, word1, segments] = pick("durasi", /\| Durasi \| (\d+)-(\d+) dtk, (\d+)-(\d+) kata[^|]*?, (\d+) segmen/);
const [volume] = pick("volume musik", /\*\*volume ([\d,]+)\*\*/);
const [sfx0, sfx1] = pick("SFX", /\| SFX \| (\d+)-(\d+) cue/);
const [scene0, scene1] = pick("ritme adegan", /Pergantian adegan tiap (\d+)-(\d+) dtk/);

// 1. skrip harus sama dengan resep
const same = (file, label, regex, expected) => {
  const [found] = pick(label, regex, read(file), file);
  if (found !== undefined && num(found) !== num(expected)) errors.push(`${file}: ${label} ${found}, resep ${expected}`);
};
same("scripts/tighten-voice.mjs", "target tempo", /arg\("target", ([\d.]+)\)/, tempo);
same("scripts/tighten-voice.mjs", "batas atempo", /arg\("max", ([\d.]+)\)/, atempo);
same("scripts/tighten-voice.mjs", "max-pause", /arg\("max-pause", ([\d.]+)\)/, pause);
same("src/shared/lib/timeline.ts", "jeda", /gapSeconds \?\? ([\d.]+)/, gap);
same("scripts/gen-srt.mjs", "jeda", /gapSeconds = ([\d.]+)/, gap);
const check = "scripts/lib/check.mjs";
same(check, "kata minimum", /words: \[(\d+),/, word0);
same(check, "kata maksimum", /words: \[\d+, (\d+)\]/, word1);
same(check, "jumlah segmen", /segments: (\d+)/, segments);
same(check, "durasi minimum", /short: \{[^}]*seconds: \[(\d+),/, sec0);
same(check, "durasi maksimum", /short: \{[^}]*seconds: \[\d+, (\d+)\]/, sec1);

// 2. angka aktif tidak boleh disalin ke file aturan lain
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : path.join(dir, e.name)));
const others = ["CLAUDE.md", "CHANNEL.md", "README.md", ...walk(".claude/commands"), ...walk("skills")].filter(
  (f) => f.endsWith(".md") && f !== RECIPE,
);
const copies = [
  ["tempo", `${tempo} kata`],
  ["jumlah kata", `${word0}-${word1} kata`],
  ["durasi", `${sec0}-${sec1} (dtk|detik)`],
  ["SFX", `${sfx0}-${sfx1} cue`],
  ["ritme adegan", `tiap ${scene0}-${scene1} dtk`],
  ["volume musik", `volume[ ={]*(${volume}|${num(volume)}0?)(?!\\d)`],
];
for (const file of others) {
  read(file)
    .split("\n")
    .forEach((line, i) => {
      for (const [label, source] of copies)
        if (new RegExp(source).test(line)) errors.push(`${file}:${i + 1}: ${label} disalin dari resep`);
    });
}

for (const e of errors) console.log(`GAGAL  ${e}`);
console.log(errors.length ? `Cek aturan: ${errors.length} masalah` : `Cek aturan: LOLOS (${others.length} file, ${copies.length} angka)`);
process.exit(errors.length ? 1 : 0);
