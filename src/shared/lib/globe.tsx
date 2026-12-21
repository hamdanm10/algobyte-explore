// Globe ortografis layar penuh untuk Shorts 1080x1920 (dipakai 030-031): kamera {lon, lat, r, roll} + proyeksi titik/garis.
// Negara: src/shared/data/world-countries.json (ring sudah dibalik oleh scripts/build-world.mjs, jadi aman untuk d3-geo).
import React, { useMemo } from "react";
import { Easing } from "remotion";
import { geoDistance, geoOrthographic, geoPath } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import world from "../data/world-countries.json";

export const FC = world as unknown as FeatureCollection<Geometry, { name: string; iso: string; c?: number }>;

export type GCam = { lon: number; lat: number; r: number; roll: number };
export type GStop = GCam & { f: number; linear?: boolean };

// Stop urut menurut f. Bujur ditulis tak terbungkus (mis. -75 ke 101). r logaritmik; perpindahan jauh diberi sedikit zoom out.
export const globeCamAt = (frame: number, stops: readonly GStop[]): GCam => {
  const i = stops.findIndex((k) => k.f > frame);
  if (i === 0) return stops[0];
  if (i < 0) return stops[stops.length - 1];
  const a = stops[i - 1];
  const b = stops[i];
  const raw = (frame - a.f) / (b.f - a.f);
  const t = b.linear ? raw : Easing.inOut(Easing.cubic)(raw);
  const far = Math.min(1, Math.hypot(b.lon - a.lon, b.lat - a.lat) / 120);
  const dip = b.linear ? 1 : 1 - 0.28 * far * Math.sin(Math.PI * raw);
  const lerp = (x: number, y: number) => x + (y - x) * t;
  return {
    lon: lerp(a.lon, b.lon),
    lat: lerp(a.lat, b.lat),
    r: Math.exp(lerp(Math.log(a.r), Math.log(b.r))) * dip,
    roll: lerp(a.roll, b.roll),
  };
};

export type Proj = {
  // [x, y] layar, atau null bila titik di balik globe
  readonly pt: (lon: number, lat: number) => [number, number] | null;
  // path SVG polyline dari titik-titik lon/lat (bagian di balik globe dipotong)
  readonly line: (pts: readonly (readonly [number, number])[]) => string;
  readonly r: number;
};

export const makeProj = (cam: GCam, cx: number, cy: number): Proj => {
  const p = geoOrthographic().scale(cam.r).translate([cx, cy]).rotate([-cam.lon, -cam.lat, cam.roll]).clipAngle(90);
  const center: [number, number] = [cam.lon, cam.lat];
  const pt = (lon: number, lat: number) => (geoDistance([lon, lat], center) > Math.PI / 2 - 0.01 ? null : (p([lon, lat]) as [number, number]));
  const line = (pts: readonly (readonly [number, number])[]) => {
    let d = "";
    let pen = false;
    for (const [lon, lat] of pts) {
      const q = pt(lon, lat);
      if (!q) {
        pen = false;
        continue;
      }
      d += `${pen ? "L" : "M"}${q[0].toFixed(1)},${q[1].toFixed(1)}`;
      pen = true;
    }
    return d;
  };
  return { pt, line, r: cam.r };
};

type Props = {
  readonly cam: GCam;
  readonly cx?: number;
  readonly cy?: number;
  readonly sea: string;
  readonly seaEdge?: string;
  readonly land: (iso: string, name: string) => { fill: string; stroke: string };
  readonly graticuleStep?: number;
  readonly graticuleColor?: string;
  readonly children?: (proj: Proj) => React.ReactNode;
};

// Garis lintang/bujur (derajat) sebagai GeoJSON MultiLineString
const gratGeo = (step: number) => {
  const lines: [number, number][][] = [];
  for (let lon = -180; lon < 180; lon += step) {
    const l: [number, number][] = [];
    for (let lat = -90; lat <= 90; lat += 3) l.push([lon, lat]);
    lines.push(l);
  }
  for (let lat = -90 + step; lat < 90; lat += step) {
    const l: [number, number][] = [];
    for (let lon = -180; lon <= 180; lon += 3) l.push([lon, lat]);
    lines.push(l);
  }
  return { type: "MultiLineString", coordinates: lines } as const;
};

export const Globe: React.FC<Props> = ({ cam, cx = 540, cy = 860, sea, seaEdge, land, graticuleStep = 10, graticuleColor, children }) => {
  const projection = geoOrthographic().scale(cam.r).translate([cx, cy]).rotate([-cam.lon, -cam.lat, cam.roll]).clipAngle(90);
  const path = geoPath(projection);
  const grat = useMemo(() => gratGeo(graticuleStep), [graticuleStep]);
  const proj = makeProj(cam, cx, cy);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <circle cx={cx} cy={cy} r={cam.r} fill={sea} stroke={seaEdge} strokeWidth={seaEdge ? 4 : 0} />
      {graticuleColor ? <path d={path(grat) ?? ""} fill="none" stroke={graticuleColor} strokeWidth={1.4} /> : null}
      {FC.features.map((f) => {
        const st = land(f.properties.iso, f.properties.name);
        return <path key={f.properties.iso + f.properties.name} d={path(f) ?? ""} fill={st.fill} stroke={st.stroke} strokeWidth={1.6} strokeLinejoin="round" />;
      })}
      {children ? children(proj) : null}
    </svg>
  );
};
