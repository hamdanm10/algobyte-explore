// Usage: node scripts/build-prov38.mjs <folder berisi wilayah_boundaries_prov_*.sql>
// Sumber: github.com/cahyadsn/wilayah_boundaries (MIT), batas 38 provinsi. Koordinat sumber [lat, lon].
// Menyederhanakan garis, membuang pulau sangat kecil, menulis src/shared/data/idn-prov38.json.
import fs from "node:fs";
import path from "node:path";
import simplify from "@turf/simplify";

const dir = process.argv[2];
const out = {};
const area = (r) => Math.abs(r.reduce((a, [x, y], i) => { const [x2, y2] = r[(i + 1) % r.length]; return a + x * y2 - x2 * y; }, 0)) / 2;
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".sql"))) {
  const sql = fs.readFileSync(path.join(dir, f), "utf8");
  for (const m of sql.matchAll(/\('(\d{2})',\s*'([^']+)',\s*(-?[\d.]+),\s*(-?[\d.]+),\s*'(\[[^']*\])'/g)) {
    const [, code, name, lat, lon, json] = m;
    const geo = JSON.parse(json);
    // kumpulkan semua ring (Polygon atau MultiPolygon)
    const rings = [];
    const walk = (a) => (typeof a[0][0] === "number" ? rings.push(a.map(([la, lo]) => [lo, la])) : a.forEach(walk));
    walk(geo);
    const biggest = Math.max(...rings.map(area));
    const kept = rings
      .filter((r) => area(r) >= 0.004 || area(r) === biggest)
      .map((r) => {
        const closed = String(r[0]) === String(r.at(-1)) ? r : [...r, r[0]];
        const s = simplify({ type: "Polygon", coordinates: [closed] }, { tolerance: 0.015, highQuality: false });
        return s.coordinates[0].map(([x, y]) => [Math.round(x * 1000) / 1000, Math.round(y * 1000) / 1000]);
      })
      .filter((r) => r.length >= 4);
    out[code] = { name, at: [Math.round(lon * 1000) / 1000, Math.round(lat * 1000) / 1000], rings: kept };
  }
}
fs.writeFileSync("src/shared/data/idn-prov38.json", JSON.stringify(out));
console.log(Object.keys(out).length, "provinsi |", Object.entries(out).map(([k, v]) => `${k}:${v.name}`).join(", "));
console.log("bytes:", fs.statSync("src/shared/data/idn-prov38.json").size);
