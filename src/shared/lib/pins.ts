// Titik acak (deterministik) di DALAM sebuah provinsi dari `idn-prov38.json`, untuk "1 titik = N orang" tanpa menyiratkan lokasi asli.
// pinsIn("33", 46, 7) = 46 posisi [x, y] di koordinat peta (map.ts), jarak antar titik dijaga agar tidak menumpuk.
import raw from "../data/idn-prov38.json";
import { projectLonLat } from "./map";

type Raw = Record<string, { name: string; at: number[]; rings: number[][][] }>;
const data = raw as Raw;

const inside = (rings: number[][][], lon: number, lat: number): boolean => {
  let c = false; // evenodd lintas semua ring
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i];
      const [xj, yj] = ring[j];
      if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
    }
  }
  return c;
};

const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const pinsIn = (code: string, n: number, seed = 1): [number, number][] => {
  const p = data[code];
  if (!p) throw new Error(`provinsi ${code} tidak ada`);
  const lons = p.rings.flat().map((q) => q[0]);
  const lats = p.rings.flat().map((q) => q[1]);
  const [x0, x1, y0, y1] = [Math.min(...lons), Math.max(...lons), Math.min(...lats), Math.max(...lats)];
  const rand = rng(seed + Number(code));
  const out: [number, number][] = [];
  let minD = Math.sqrt(((x1 - x0) * (y1 - y0)) / n) * 0.62;
  for (let tries = 0; out.length < n && tries < 40000; tries++) {
    if (tries % 4000 === 3999) minD *= 0.85;
    const lon = x0 + rand() * (x1 - x0);
    const lat = y0 + rand() * (y1 - y0);
    if (!inside(p.rings, lon, lat)) continue;
    if (out.some(([a, b]) => Math.hypot(a - lon, b - lat) < minD)) continue;
    out.push([lon, lat]);
  }
  return out.map(([lon, lat]) => projectLonLat(lon, lat));
};
