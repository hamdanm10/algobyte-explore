// Posisi matahari + garis siang-malam (algoritma NOAA, sama dengan hitungan naskah 015).
// u = jam UTC relatif ke 00.00 UTC hari ke-`dayOfYear` (negatif = hari sebelumnya). WIB = u + 7.
// alt -0,833 = terbit/terbenam (refraksi + jari-jari matahari); -6 / -12 = senja sipil / nautika.
import { projectLonLat } from "./map";

const rad = Math.PI / 180;

export const sunAt = (dayOfYear: number, u: number) => {
  const g = ((2 * Math.PI) / 365) * (dayOfYear - 1 + (u - 12) / 24);
  const eqt =
    229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const dec =
    0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) -
    0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  return { eqt, dec };
};

// Bujur garis terbit (pagi) di lintang lat. Barat dari garis ini = matahari belum terbit.
export const morningTerminatorLon = (dayOfYear: number, u: number, lat: number, alt = -0.833): number => {
  const { eqt, dec } = sunAt(dayOfYear, u);
  const c = (Math.sin(alt * rad) - Math.sin(lat * rad) * Math.sin(dec)) / (Math.cos(lat * rad) * Math.cos(dec));
  const h0 = Math.acos(Math.max(-1, Math.min(1, c))) / rad;
  return 180 - h0 - eqt / 4 - 15 * u;
};

// Poligon "malam" (barat garis terbit) di koordinat peta map.ts, untuk lintang lat1..lat0 dan mulai bujur lon0.
// Tumpuk beberapa alt (-0,833, -3, -6, -9, -12) dengan fillOpacity sekitar 0,25 agar senja bergradasi.
export const nightPath = (dayOfYear: number, u: number, alt: number, lon0 = 60, lat1 = 32, lat0 = -48): string => {
  let d = `M${projectLonLat(lon0, lat1).join(",")}`;
  for (let lat = lat1; lat >= lat0; lat -= 1) {
    const lon = Math.max(lon0, morningTerminatorLon(dayOfYear, u, lat, alt));
    d += `L${projectLonLat(lon, lat).map((v) => v.toFixed(1)).join(",")}`;
  }
  return `${d}L${projectLonLat(lon0, lat0).join(",")}Z`;
};
