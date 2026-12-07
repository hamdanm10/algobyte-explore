// Usage:
//   node scripts/check-video.mjs script src/videos/NNN-slug   (naskah + sumber data, SEBELUM voice dibuat)
//   node scripts/check-video.mjs render NNN-slug              (hasil di out/NNN-slug, SEBELUM dikemas)
// Keluar dengan kode 1 bila ada yang gagal.
import { checkScript, checkRender, report } from "./lib/check.mjs";

const [mode, target] = process.argv.slice(2);
const run = { script: checkScript, render: checkRender }[mode];
if (!run || !target) throw new Error("Pakai: node scripts/check-video.mjs script <folder-video> | render <folder-di-out>");
process.exit(report(`Cek ${mode} ${target}`, run(target)) ? 0 : 1);
