// Negara tetangga di sekitar Indonesia (Natural Earth, src/shared/data/world-countries.json) dalam koordinat peta
// yang SAMA dengan src/shared/lib/map.ts (Mercator MAP_W 2400). Dipakai agar peta Indonesia bisa "penuh layar"
// (daratan Asia di atas, Australia di bawah) tanpa ruang kosong.
// Pakai: NEIGHBORS.map((n) => <path d={n.d} .../>) di dalam <g transform={camTransform(...)}>.
import { geoPath, geoTransform } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import world from "../data/world-countries.json";
import { projectLonLat } from "./map";

const fc = world as unknown as FeatureCollection<Geometry, { name: string; iso: string }>;

const toMap = geoTransform({
  point(lon: number, lat: number) {
    const [x, y] = projectLonLat(lon, lat);
    this.stream.point(x, y);
  },
});
const path = geoPath(toMap);

// Kotak bujur/lintang yang dianggap "sekitar Indonesia"
export const NEIGHBORS: { name: string; iso: string; d: string }[] = fc.features
  .filter((f) => {
    if (f.properties.iso === "IDN") return false;
    // kotak dari koordinat mentah (geoBounds keliru untuk ring yang arahnya dibalik di world-countries.json)
    const pts = JSON.stringify(f.geometry).match(/-?\d+(\.\d+)?,-?\d+(\.\d+)?/g) ?? [];
    const lons = pts.map((p) => Number(p.split(",")[0]));
    const lats = pts.map((p) => Number(p.split(",")[1]));
    const lon0 = Math.min(...lons), lon1 = Math.max(...lons), lat0 = Math.min(...lats), lat1 = Math.max(...lats);
    if (lon1 - lon0 > 180) return false;
    return lon1 > 80 && lon0 < 170 && lat1 > -50 && lat0 < 32;
  })
  .map((f) => ({ name: f.properties.name, iso: f.properties.iso, d: path(f) ?? "" }));

// Garis lintang/bujur tiap `step` derajat (koordinat peta) untuk kesan peta di laut
export const graticule = (step = 5, lon0 = 85, lon1 = 165, lat0 = -45, lat1 = 30): string => {
  const parts: string[] = [];
  for (let lon = Math.ceil(lon0 / step) * step; lon <= lon1; lon += step) {
    const [x, ya] = projectLonLat(lon, lat1);
    const [, yb] = projectLonLat(lon, lat0);
    parts.push(`M${x},${ya}L${x},${yb}`);
  }
  for (let lat = Math.ceil(lat0 / step) * step; lat <= lat1; lat += step) {
    const [xa, y] = projectLonLat(lon0, lat);
    const [xb] = projectLonLat(lon1, lat);
    parts.push(`M${xa},${y}L${xb},${y}`);
  }
  return parts.join("");
};
