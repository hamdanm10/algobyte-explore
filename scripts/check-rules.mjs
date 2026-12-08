// Usage: node scripts/check-rules.mjs
// Menjaga aturan tetap satu sumber (resep Shorts dan video panjang). Gagal (kode 1) bila:
//   1. default di skrip atau katalog musik tidak sama dengan resep,
//   2. angka aktif disalin ke file aturan lain,
//   3. rujukan "bagian N" menunjuk bagian yang tidak ada, atau
//   4. file aturan menyebut skrip/kode bersama yang sudah tidak ada.
// Bentrok antar KALIMAT aturan tidak terdeteksi: tetap harus dibaca.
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

// 3. video panjang: angka resep, checker, dan jumlah kata saling cocok
const LONG = "skills/workflow/recipe-long/SKILL.md";
const long = read(LONG);
const [min0, min1] = pick("durasi panjang", /\| Durasi \| \*\*bertahap: L002 (\d+)-(\d+) menit/, long, LONG);
const [, max1] = pick("durasi panjang lanjutan", /naik ke (\d+)-(\d+) menit/, long, LONG);
const [lw0, lw1] = pick("kata video panjang", /naskah sekitar ([\d.]+)-([\d.]+) kata/, long, LONG);
const [longTempo] = pick("tempo rata-rata panjang", /Rata-rata video sekitar \*\*([\d,]+) kata\/dtk/, long, LONG);
for (const pace of ["cepat", "sedang", "pelan"]) {
  const [factor, pause] = pick(`tempo ${pace}`, new RegExp(`\\*\\*${pace}\\*\\* \`atempo\` ([\\d,]+)[^·]*?jeda[^·]*?maks ([\\d,]+) dtk`), long, LONG);
  const [t, p] = pick(`PACE ${pace}`, new RegExp(`${pace}: \\{ tempo: ([\\d.]+), pause: ([\\d.]+)`), read("scripts/tighten-voice.mjs"), "scripts/tighten-voice.mjs");
  if (factor !== undefined && t !== undefined && (num(factor) !== num(t) || num(pause) !== num(p))) errors.push(`tighten-voice.mjs: PACE ${pace} (${t}/${p}) beda dengan resep (${factor}/${pause})`);
}
const [longVolume] = pick("volume musik panjang", /volume sekitar ([\d,]+)/, long, LONG);
same(check, "durasi panjang minimum", /long: \{[^}]*seconds: \[(\d+),/, min0 * 60);
same(check, "durasi panjang maksimum", /long: \{[^}]*seconds: \[\d+, (\d+)\]/, max1 * 60);
for (const [label, written, minutes] of [["kata minimum panjang", lw0, min0], ["kata maksimum panjang", lw1, min1]]) {
  const expected = minutes * 60 * num(longTempo);
  const value = Number(String(written).replace(/\./g, ""));
  if (Math.abs(value - expected) > expected * 0.02) errors.push(`${LONG}: ${label} ${written}, tidak cocok dengan tempo rata-rata video panjang (${Math.round(expected)})`);
}
for (const file of others.filter((f) => f !== LONG)) {
  read(file)
    .split("\n")
    .forEach((line, i) => {
      for (const [label, source] of [["jumlah kata panjang", `${lw0}-${lw1}`.replace(/\./g, "\\.")], ["durasi panjang", `${min0}-${min1} menit`], ["volume musik panjang", `volume[ ={sekitar]*${longVolume}(?!\\d)`]])
        if (new RegExp(source).test(line)) errors.push(`${file}:${i + 1}: ${label} disalin dari resep`);
    });
}

// katalog musik (default komponen <Music>) dan skripnya harus sama dengan resep
const catalog = JSON.parse(read("public/music/music-detail.json")).items;
for (const [id, item] of Object.entries(catalog)) {
  const expected = id.startsWith("calm") ? volume : longVolume;
  if (item.volume !== num(expected)) errors.push(`music-detail.json: volume ${id} ${item.volume}, resep ${expected}`);
  if (/0,\d/.test(item.note ?? "")) errors.push(`music-detail.json: catatan ${id} memuat angka volume`);
  same("scripts/gen-music.mjs", `volume ${id}`, new RegExp(`id: "${id}"[\\s\\S]*?volume: ([\\d.]+)`), expected);
}

// 4. rujukan "bagian N" dan path kode di file aturan harus ada
const ruleFiles = [...others, RECIPE, "topics/TOPICS.md", ...walk("scripts").filter((f) => f.endsWith(".mjs"))];
const allDocs = [...walk("skills"), "topics/TOPICS.md"];
for (const file of ruleFiles) {
  read(file)
    .split("\n")
    .forEach((line, i) => {
      for (const m of line.matchAll(/((?:[\w-]+\/)+[\w-]+\.md)[`)]* bagian (\d+)/g)) {
        const target = allDocs.find((d) => d.endsWith(m[1]));
        if (!target) errors.push(`${file}:${i + 1}: file rujukan ${m[1]} tidak ada`);
        else if (!new RegExp(`^## ${m[2]}\\.`, "m").test(read(target))) errors.push(`${file}:${i + 1}: ${m[1]} tidak punya bagian ${m[2]}`);
      }
      for (const m of line.matchAll(/`((?:scripts|src\/shared)\/[\w./-]+\.(?:mjs|tsx?|json))`/g))
        if (!fs.existsSync(m[1])) errors.push(`${file}:${i + 1}: ${m[1]} tidak ada`);
    });
}

for (const e of errors) console.log(`GAGAL  ${e}`);
console.log(errors.length ? `Cek aturan: ${errors.length} masalah` : `Cek aturan: LOLOS (${ruleFiles.length} file diperiksa)`);
process.exit(errors.length ? 1 : 0);
