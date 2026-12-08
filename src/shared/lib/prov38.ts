// 38 provinsi (kode Kemendagri) dalam koordinat peta yang SAMA dengan map.ts, jadi bisa dipakai di MapStage3d.
// Data: scripts/build-prov38.mjs (cahyadsn/wilayah_boundaries, MIT). Gambar dengan fillRule="evenodd".
import raw from "../data/idn-prov38.json";
import { projectLonLat } from "./map";

type Raw = Record<string, { name: string; at: number[]; rings: number[][][] }>;

export type Prov38 = { code: string; name: string; d: string; lon: number; lat: number };

export const PROV38: readonly Prov38[] = Object.entries(raw as Raw).map(([code, p]) => ({
  code,
  name: p.name,
  lon: p.at[0],
  lat: p.at[1],
  d: p.rings
    .map((ring) => "M" + ring.map(([lon, lat]) => projectLonLat(lon, lat).map((v) => v.toFixed(1)).join(",")).join("L") + "Z")
    .join(""),
}));
