---
name: video-build
description: >-
  Pola membangun komposisi video (peta, tata letak, watermark, video panjang, mengambil data resmi). Baca saat tahap visual.
---

# Pola membangun komposisi video

Dibaca saat tahap Visual di `/create-short-video` dan `/create-long-video`. Folder video dihapus setelah dikemas ke D:, jadi pola reusable ada di sini dan di `src/shared/`.
**Koordinat dan tata letak di bagian gaya per video (002, 003, 004, 005, 006, 007) adalah CONTOH teknik, bukan template:** tata letak wajib divariasikan (`skills/workflow/recipe-short/SKILL.md` bagian 3). Video 002-007 hampir semuanya memakai susunan yang sama (judul atas, peta di jendela kotak tengah, panel angka, caption): jangan diulang. Semua Short sekarang memakai peta penuh satu layar [user], termasuk video eksploitasi.
Bagian di bawah ditulis untuk **Shorts 1080x1920** (koordinat, area aman, watermark). Untuk video panjang 1920x1080, bagian "Video panjang (16:9)" menimpa aturan tata letak Shorts (bagian gaya per video sesudahnya kembali tentang Shorts, kecuali yang bertanda L00N); teknik peta/kamera/gaya tetap bisa dipakai.

## Struktur folder video `src/videos/NNN-slug/`
`voice-script.json`, `voice.json` + `voice/*.wav` (dari gen-voice), `captions.json` (dari gen-captions), `data.ts` (timeline + data), `index.tsx` (komposisi),
komponen visual khusus video (peta, overlay), `Thumbnail.tsx`, `README.md` (status selama dikerjakan). Daftarkan 2 `<Composition>` di `src/Root.tsx`: video dan `NNN-thumbnail`.
ID komposisi hanya boleh huruf, angka, strip (tanpa garis bawah).

## Timeline dari voice (`src/shared/lib/timeline.ts`)
```ts
import voice from "./voice.json";
import { buildTimeline } from "../../shared/lib/timeline";
const ORDER = ["hook", "r1", "r2", "outro"] as const;           // sama dengan id di voice-script.json
export const T = buildTimeline(voice, ORDER);                    // T.segStart / T.segLen / T.total / T.fps / T.voiceLead
```
Default `buildTimeline` = resep aktif. Bila video memakai nilai lain, tulis `"timeline": { "gapSeconds": ..., "voiceLead": ... }` di `voice-script.json` dan teruskan ke `buildTimeline` (import JSON-nya), supaya `.srt` tetap sinkron.
Impor wav langsung (`import hookWav from "./voice/hook.wav"`, tipe di `src/assets.d.ts`). Durasi `<Composition durationInFrames={T.total}>`.
Titik "angka disebut" / "fakta disebut" diambil dari kata di `captions.json` (`cueFrame`, `src/shared/lib/cue.ts`); `pauses` di `voice.json` sering kosong di ElevenLabs. Bila voice dibuat ulang, ukur ulang (`gen-voice.mjs <folder> --measure-only`) dan jalankan lagi `gen-captions.mjs`.

## Susunan layer di `index.tsx`
1. Latar + visual utama (peta/grafik), memakai `useCurrentFrame()` di komponen terkecil.
2. Overlay teks per segmen, tiap segmen dalam `<Sequence name from={T.segStart[id]} durationInFrames={T.segLen[id]}>`.
3. Voice: `<Sequence from={T.segStart[id] + T.voiceLead} layout="none"><Audio src={wav} /></Sequence>` (`Audio` dari `@remotion/media`).
4. Caption: `<Captions captions={captions[id]} startFrame={T.voiceLead} .../>` DI DALAM Sequence segmen yang sama. Kotak caption harus tidak menimpa teks lain (atur `style.top/left`, `fontSize`).
5. SFX: `<Sfx id="whoosh-camera" from={frame} />` (id dari `sfx-index.json`; volume dari katalog).
6. Musik: `<Music id={...} volume={...} />` dengan trek dan volume dari resep (baris Musik di `recipe-short` / `recipe-long`; jangan pakai volume katalog; fade in/out otomatis; loop).
7. **Watermark (wajib, elemen TERAKHIR = paling atas):** `<Watermark />` (opacity 0,4, kiri atas x 44 y 130, lebar 300, fade in 0,6 dtk; Shorts: `fadeInSeconds={0}` karena frame 0 harus sudah jadi). Area kiri atas (x di bawah 400, y 120-200) dicadangkan: letakkan judul di bawah y 210 atau geser ke kanan. Latar terang: `tone="dark"` (logo dibalik jadi hitam). Aset: `public/brand/watermark.png` (684x103, putih transparan; asli di `D:\Hamdan\Contents\algobyte-explore\assets\images\`, di sana juga ada `logo.png` dan `banner.png`).
   Thumbnail tidak memakai watermark kecuali diminta.

## Peta (`src/shared/lib/map.ts`)
Proyeksi Mercator dari `src/shared/data/idn-provinces.json` (Natural Earth, 33 provinsi lama). `PROVINCES[i] = {name, d, cx, cy, box}`; `findProvince(name)`.
Bila perlu data wilayah lain (negara, pulau, kota), unduh Natural Earth lalu buat skrip serupa `scripts/build-geo.mjs`.

## Teknik 3D "kertas bertumpuk" (dipakai video 001, boleh diubah/dilewati demi variasi gaya)
Container `perspective` + `transformStyle: preserve-3d`, `transform: rotateX(tilt) rotateZ(yaw) scale3d(s,s,s) translate(-x,-y)` (pakai `scale3d`, bukan `scale`).
Tiap provinsi = N lapisan `<svg>` dengan `translateZ(h * i/N)`; warna dinding digradasi. **Potong tiap lapisan ke bbox provinsi** (`box`): lapisan seukuran seluruh peta yang diperbesar membuat Chrome timeout.
Kamera = daftar "stop" `{f, x, y, s, tilt, yaw, ease}` dan interpolasi per segmen. 16 lapisan sudah cukup halus.

## Subtitle .srt (wajib di paket D:)
Setelah caption final: `node scripts/gen-srt.mjs src/videos/NNN-slug out/NNN-slug/subtitle.srt` (frasa pendek dari `captions.json`, waktu = rumus `buildTimeline`).
`package-video.mjs` mewajibkan tepat satu `.srt` di `out/NNN-slug/` dan menyalinnya sebagai `<nama-paket>.srt` (dicek SHA-256). Upload di YouTube Studio > Subtitle > Bahasa Indonesia > Upload file (dengan waktu).

## Thumbnail
Komposisi `NNN-thumbnail` dengan durasi sama; render satu frame yang memperlihatkan hasil akhir:
`npx remotion still NNN-thumbnail out/NNN-slug/thumbnail.png --frame=<frame>`. Teks harus muat satu baris (`whiteSpace: nowrap`) dan tidak menimpa visual utama.

## Render dan audio
`npx remotion render NNN-slug out/NNN-slug/<nama>.mp4 --timeout=120000`. Setelah render: `volumedetect`; bila puncak 0 dB pasang limiter (lihat `skills/workflow/project-rules/SKILL.md`).

## Peta titik "1 titik = orang" (video 002, 2D datar, kamera lurus)
Komponen reusable: `src/shared/components/DotMap.tsx` (`DotMap`, `DENSITY` = kepadatan BPS 2024 per poligon lama). Satu `<svg>` dengan `<g transform=translate scale>`; titik = grid ber-jitter di bbox provinsi dipotong `clipPath` poligon,
jumlah per piksel peta = kepadatan / 20000, radius titik konstan di layar (`dotRadius / s`), provinsi di luar layar dilewati. Warna isi, outline, dan `dotProgress(nama)` lewat props.
Kamera = daftar stop `{f, cam:{x,y,s}}`, x/y linear dan skala di ruang logaritma, ease inOut cubic. Waktu kejadian sekarang diambil dari `cueFrame` (bagian "Timeline dari voice"), bukan dari jeda suara.
Catatan: peta 33 provinsi lama; provinsi baru (Papua Selatan dst.) tidak punya poligon, tandai dengan titik/label. Kontak sheet cek: `remotion still` beberapa frame lalu `ffmpeg hstack`.
Video yang berumur 48,6 dtk dengan 1458 frame dirender sekitar 1 menit (titik sekitar 9 ribu lingkaran masih ringan).

## Gaya cetak biru + "kotak ukur" (video 003, 2D, peta digeser kamera)
Latar biru cyanotype (`#12469c` ke `#061b44`), grid dalam koordinat peta (garis tiap 100 km, tebal tiap 500 km, minor memudar saat zoom out), bingkai ganda, Barlow Condensed + Space Mono, penanda kuning `#ffd60a`.
- Skala peta: 0,46957 px per km (`MAP_W` 2400). Luas pulau = jumlah luas provinsi (BPS) dari poligon lama: Jawa 6, Sulawesi 6, Papua 2 (Papua+Papua Barat lama = seluruh sisi Indonesia), Sumatera 10, Kalimantan 4 (Kaltim lama sudah memuat Kaltara).
- "Kotak ukur" = persegi seluas satuan pembanding (sisi = sqrt(luas) x px/km), disusun per pulau (`cols`, `rot`, pusat) dan kotak terakhir dipotong sebagian sesuai pecahan. Siluet asli satuan yang panjang/tipis (Jawa) tidak muat di bentuk pulau, jadi tidak dipakai untuk menyusun. Pecahan di bawah 0,05 dibulatkan (kalau tidak muncul garis tipis).
- Kamera = daftar stop `{f, cam:{x,y,s}}` (x,y linear, s logaritmik, ease inOut) dengan titik layar tetap (540, 800). Garis dan font di dalam SVG diberi ukuran `px / s` supaya konstan di layar (jangan pakai `vectorEffect` pada garis putus-putus `pathLength`).
- Sorot provinsi digambar dengan `pathLength=1` + `strokeDashoffset`. Panel gelap bergradasi di bawah peta (mulai y 1050) menutupi peta di belakang angka dan caption; bingkai digambar SETELAH panel.
- Area aman: judul mulai y 215 (watermark y 130-175), peta y 500-1050, angka y 1090-1330, caption y 1385; UI Shorts menutupi bawah.

## Gaya papan skor stadion + peta titik LED (video 004, 2D, kamera zoom per segmen)
Latar #03060f ke #0a1636, dua sorot cahaya `conic-gradient` dari sudut atas, grid titik CSS; biru #2f6bff + amber #ffb020; Doto (angka LED) + Anton + Manrope (`@remotion/google-fonts`).
- Peta titik LED: satu `<svg>` 1080x580 di y 470; provinsi diisi `<pattern>` titik dengan jarak `13 / s` (konstan di layar saat zoom); sorot provinsi = isi warna + pola titik putih. Titik lokasi dari `projectLonLat(lon, lat)` di `src/shared/lib/map.ts` (Bandung 107.6191, -6.9175). Cincin "sorak" = lingkaran stroke yang melebar, radius `px / s`.
- Papan skor (header, y 215-440): glyph "?" di Doto mirip angka 7 dan titik ribuan terbaca "+": gambar per karakter (digit Doto, "?" Anton, pemisah = lingkaran CSS). Angka berputar naik dengan ease out quad.
- Caption dengan stroke tebal memakan spasi antar kata ("sebenarnyaBobotoh"): beri `wordSpacing: 14` lewat `style`.
- Lencana teks (Anton 84) harus `whiteSpace: nowrap` dan lebar 800, kalau tidak membungkus dan menimpa caption. Jakarta di peta lama sangat kecil: zoom s=8 pun hanya sekitar 40 px.
- Klaim tanpa survei: stempel amber miring "KLAIM KLUB", angka diredupkan, lalu angka kembali ke "?" di penutup (hook dan penutup berpasangan).
- ElevenLabs `eleven_v4` tersedia (id didukung). Tidak mendukung tag SSML `<break>`; jeda lewat tanda baca. `gen-voice.mjs` mengirim `previous_text`/`next_text` per segmen dan `seed` (opsional di voice-script.json). `/v1/models` butuh izin `models_read` yang tidak dimiliki API key ini.

## Gaya atlas sekolah + globe berputar (video 005, globe ortografis 3D)
Kertas biru keabuan `#e6edf0` bergrid halus, jendela peta 1000x900 di y 480 (sudut 30, bingkai tinta), laut `#b7d8e6`, negara pastel per `MAPCOLOR7`, Indonesia merah bata `#cf3f2a`; DM Serif Display + Work Sans.
- Data dunia: `src/shared/data/world-countries.json` (`scripts/build-world.mjs` dari Natural Earth 50m admin 0; properti `name`, `iso`, `c`=MAPCOLOR7). **d3-geo butuh arah putaran terbalik dari RFC 7946**: skrip membalik ring yang `geoArea > 2π`, kalau tidak seluruh globe terisi warna satu negara.
- Proyeksi: `geoOrthographic().scale(r).rotate([-lon,-lat]).clipAngle(90)`, 241 negara digambar ulang tiap frame masih cepat (1275 frame sekitar 1 menit). Kamera = stop `{f, center, r}`; pusat diinterpolasi dengan `slerpLonLat`, r logaritmik, dan sedikit zoom out di tengah perpindahan agar terasa berputar. r 1100-1150 = sekitar 5.000 km memenuhi lebar 1000 px.
- **Perbandingan jarak/ukuran yang jujur:** `src/shared/lib/sphere.ts` → `rigidMover(from, fromDir, to, toDir)` = rotasi kaku di bola (kuaternion, t 0..1) yang memindahkan garis/siluet tanpa mengubah panjang/bentuk; `arcFrom(a, b, km)` = titik lingkaran besar sepanjang km; `distKm` haversine. Label disembunyikan bila titik di balik globe (dot product dengan pusat kamera).
- Label pin dekat tepi jendela terpotong: atur `anchor`/`dx`, dan geser pusat kamera bila ujung penggaris keluar jendela.

## Mengambil data resmi (BPS, PBB) tanpa API key
- **Tabel BPS** (`bps.go.id/id/statistics-table/2/<id>/...`) tidak lagi memuat angka di HTML biasa: ambil dengan header React Server Components, `curl -sL -A "Mozilla/5.0" -H "RSC: 1" "<url tabel>"`, lalu cari `"datacontent":{...}`. Kunci = kode wilayah (4 digit, `3200` Jabar, `9999` Indonesia) + kode var + kode turvar (`585` = jumlah) + kode tahun (`120` = 2020) + `0`. Nama wilayah ada di `"vervar":[...]`. Hanya tahun default tabel yang ikut; id tabel = base64 dari `"<var>#2"` (mis. var 2131 = hasil SP2020 per provinsi, `MjEzMSMy`; var 1886 = proyeksi per provinsi). Parameter tahun di URL tidak berpengaruh.
- **PBB World Population Prospects 2024:** CSV resmi `https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/WPP2024_TotalPopulationBySex.csv.gz` (17 MB; filter `Variant=Medium`, `LocTypeName=Country/Area`, kolom `PopTotal` dalam ribu). API data portal butuh token (401).
- Bandingkan angka di tahun yang SAMA (mis. Sensus 2020 vs PBB 2020) dan tulis "tanpa Indonesia" bila bagian Indonesia diperingkatkan dengan negara.

## Gaya kertas krem + gelembung penduduk (video 006, peta dunia 2D Equal Earth)
Krem `#f4eee3`, arang `#1f2a2e`, koral `#e4572e` (Jawa), teal `#2a9d8f` (negara lain); Archivo Black + IBM Plex Sans.
- Peta dunia `geoEqualEarth().center([lon,lat]).scale(s).translate([MW/2,MH/2])` digambar ulang tiap frame (241 negara, 933 frame sekitar 1 menit render). Kamera = stop `{f, lon, lat, s}`, s logaritmik. s 178 = seluruh dunia di jendela 1000x580; s 2500-2900 = Pulau Jawa memenuhi jendela.
- Pulau = gabungan poligon `idn-provinces.json` diproyeksikan dengan proyeksi dunia yang sama (Jawa = 6 provinsi, Sumatera = 10). Centroid negara besar (AS, Rusia) diganti titik manual agar gelembung tidak jatuh di laut/ujung.
- Gelembung luas sebanding nilai: radius = k x sqrt(nilai). Panel duel di bawah peta (y 1100-1330) memakai k 9 (150 juta = radius 110). Ukuran teks di dalam gelembung diskalakan dengan radius (`min(46, r*0.42)`), kalau tidak meluber di gelembung kecil.
- Papan peringkat menggantikan peta di jendela yang sama; baris muncul berurutan, baris yang disorot masuk terakhir.

## Gaya arsip sepia + stempel (video 007, peta Indonesia 2D, kelompok per provinsi induk)
Kertas `#efe3c8` + vignette radial, laut bergaris tipis, arsiran 45 derajat di atas daratan (`<pattern>`), tinta `#3a2a1a`, stempel merah `#b3261e` (`mixBlendMode: multiply`, border + outline ganda); Libre Caslon Text + Courier Prime.
- Mewarnai 33 poligon lama per **induk 1945** (map nama provinsi -> kelompok) dengan `stroke` = warna isi, sehingga batas antar provinsi hilang; batas sekarang muncul sebagai lapisan garis terpisah dengan `strokeOpacity` dianimasikan.
- Provinsi yang tidak punya poligon di data lama (Kaltara, 4 provinsi baru Papua) ditampilkan sebagai titik + label dari `projectLonLat`.
- Kamera peta Indonesia penuh: `s = MW / MAP_W * 0.96` (jangan `min` lebar/tinggi: jendela 1000x580 dibatasi lebar). Zoom per wilayah: kotak poligon + titik label, `pad` 0,62.
- Label muncul bertahap: jeda per label `min(7, 36 / jumlah)` frame agar semua tampil sebelum kamera pindah.
- Thumbnail memakai komponen peta video pada frame tertentu: bungkus dengan `<Sequence from={-frame} layout="none">`.

## Alat bersama sejak 008-009
- `src/shared/lib/camera.ts`: `cameraAt(frame, stops)` (x,y linear, s logaritmik, ease inOut), `camTransform(cam, layarX, layarY)`, `fitBox(box, W, H, pad)`, `unionBox`. Dipakai ulang, jangan menulis interpolasi kamera sendiri (untuk putar/miring pakai `camera3d.ts`).
- `src/shared/lib/cue.ts`: `cueFrame(captions, seg, "frasa")` = frame saat frasa diucapkan (dari `captions.json`; angka ditulis seperti caption, mis. "61juta" untuk "6,1 juta"). Di `data.ts`: `cue = (seg, frasa) => T.segStart[seg] + cueFrame(...)`. Frasa yang tidak ketemu melempar error.
- Thumbnail dari komponen peta video: ekspor komponennya dan bungkus `<Sequence from={-frame} layout="none">`.
- `scripts/tighten-voice.mjs`: merapatkan voice ElevenLabs ke tempo resep tanpa kredit (riwayat tempo ada di resep Shorts bagian 6).

## Gaya akta kelahiran + lilin umur (video 008, peta Indonesia 2D, tata letak gaya referensi 007)
Mint pucat `#e6f2ec` + konfeti tipis, ungu tua `#5b2a86`/`#2e1a47`, kuning lilin `#f4b400`; Young Serif + Outfit. Jendela peta 1000x600 di y 400, panel kartu y 1040-1340, caption y 1395.
- Provinsi tanpa poligon lama: Kaltara = poligon Kaltim dipotong `clipPath` di atas lintang 2,1 (perkiraan batas); 4 provinsi baru Papua = titik di ibu kota + label ukuran tetap layar.
- Hook: 12 provinsi muda menyala berurutan menurut tahun, penghitung angka besar di panel. Kartu "AKTA KELAHIRAN · NO. n" + lilin angka umur (api radial-gradient berkedip dengan sin).
- Provinsi induk: garis putus-putus kuning lilin.

## Gaya slip gaji + peta choropleth layar penuh (video 009, tata letak baru)
Peta Indonesia TANPA bingkai mengisi layar (laut bergaris diagonal), titik fokus kamera (540, 770); slip kertas miring -1,5 derajat di y 1010 dengan tepi bawah sobek (`clip-path` polygon: titik zigzag ditulis dari KANAN ke kiri setelah `100% 0`, kalau tidak potongannya diagonal). Hijau uang `#1f7a4d`, merah `#d7263d`, kertas `#fbfaf4`; Bebas Neue + JetBrains Mono, baris struk "label ..... nilai" (border dotted flex).
- Choropleth: kuning pucat ke hijau (2,6-4,7 juta), di atas 5 juta hijau tua; provinsi tanpa data = arsir abu (`<pattern>`), disebut di kartu sumber.
- Pin label melayang (kotak warna + garis ke titik provinsi) dihitung di koordinat layar dari kamera.
- Isi slip berganti per segmen (angka berputar, batang 3 bulan terisi 2,36, daftar 5 terendah + lencana JAWA, catatan UMP vs UMK).

## Gerak kamera per adegan (Shorts, [user] 2026-12-07)
Adegan berganti menurut ritme di resep Shorts (baris Gerak kamera), masing-masing dengan gerak kamera sendiri; satu segmen voice boleh berisi beberapa adegan (waktu pindah dari `cueFrame`, [user] 2026-12-07). Pakai `src/shared/lib/camera3d.ts` (`camera3dAt`, `toScreen3d`: x, y, skala, putaran, kemiringan).
- Dua stop per adegan: tiba (sekitar 18 frame setelah adegan mulai, ease) lalu gerak lanjutan sampai akhir adegan (`linear: true`), sehingga kamera tidak pernah diam.
- Contoh yang disetujui: menukik lalu geser ke kanan menyusuri Jawa; putar 43 derajat agar Sumatera berdiri tegak lalu meluncur; masuk sambil berputar (Sulawesi); mundur memperlihatkan luas (Kalimantan); miring 46 derajat sambil terbang ke timur (Bali-Nusa Tenggara); dari dekat lalu melebar (Papua); seluruh Indonesia di penutup. Ini contoh, variasikan antar video.
- Lapisan peta dibuat jauh lebih besar dari layar (ukuran default `MapStage3d`) agar tepi tidak terlihat saat miring/berputar. Label dan ikon digambar di ruang layar dengan `toScreen3d`.
- Penghitung besar menampilkan "?" sampai angkanya diucapkan, bukan "0" (kecuali pembuka Shorts: frame 0 memuat angka akhir, resep Shorts bagian 2).
- Kelemahan yang terlihat di demo: angka besar di atas menutupi ujung pulau yang tegak (Sumatera), dan pulau tipis (Nusa Tenggara) membuat layar terasa kosong.

## Lapisan peta miring/berputar siap pakai + titik berpindah (video 016-017)
- `src/shared/components/MapStage3d.tsx`: `<MapStage3d cam sea>` (isi = SVG koordinat `map.ts`), `at(frame, lon, lat, s, rot, tilt, linear)` untuk stop `camera3dAt`, `screenOf(cam, lon, lat)` untuk label di ruang layar. Lapisan miring tanpa pembungkus yang meratakan (`filter`, `isolation`) bisa **menembus dan menutupi overlay** (judul terpotong hitam di still); sudah ditangani di komponen.
- Titik penduduk berpindah (016, 287 titik): titik per pulau diacak dengan jarak minimum di dalam poligon; tiap titik punya `depart`/`arrive` (dari cue) dan lintasan lengkung. Waktu berangkat ikut kalimat asal, waktu tiba ikut kalimat yang menyebut tujuan.
- 17 ribu pulau (017): `src/shared/data/idn-pulau.json` (kode provinsi -> [lon, lat]; Gazeter 2024 lewat dataset MIT cahyadsn/wilayah `db/wilayah_pulau.sql`; Papua Barat Daya = kode `96`, Papua Barat = `92`). Digambar satu `<path>` per provinsi (`M x,y h0` + `strokeLinecap="round"`), jauh lebih ringan daripada lingkaran. Total 17.369 titik; angka di layar pakai tabel BPS (17.380).
- Loop: isi penutup dihilangkan lebih dulu (6 frame), baru kartu pembuka muncul, agar teks tidak bertumpuk.
- Font lebar (Syne): kartu teks diberi `whiteSpace: nowrap` dan ukuran dicek di still.
- Data penduduk terbaru per provinsi: tabel BPS tipe 3 "Penduduk, laju pertumbuhan, ... menurut provinsi" (`?year=2026`, proyeksi); luas + jumlah pulau: tabel "Luas Daerah dan Jumlah Pulau" (`?year=2025`). Keduanya bisa diambil dengan `curl` + `RSC: 1`, nilai ada di `"label_raw"` + `"variables"`.

## Pembuka bergerak, penduduk dulu vs sekarang, gunung api (video 018-019)
- Pembuka: frame 0 memuat angka akhir; stop kamera di frame 0 dan 3 sama, lalu "hentakan" zoom (skala naik sekitar 1,35x, tiba di frame 19). Di detik pertama tambah satu gerak objek: salinan garis provinsi membesar lalu memudar, atau penanda membesar beruntun barat ke timur.
- Banding antar tahun dengan batas provinsi lama: gambar `PROV38` dikelompokkan ke kode induk; garis tebal digambar dulu lalu isi, sehingga hanya tepi luar kelompok yang terlihat. Penduduk 1971 per provinsi: tabel statis BPS `statistics-table/1/MTI2NyMx` (HTML di respons `RSC: 1`); SP2020 menulis "KEP. RIAU" dan "KEP. BANGKA BELITUNG".
- `src/shared/data/idn-gunung-api-dipantau.json`: 69 gunung api yang dipantau PVMBG (MAGMA Indonesia, 9 Des 2026), koordinat dari Smithsonian GVP; `g` = kelompok pulau. Sebut "yang dipantau", bukan seluruh gunung aktif.

## Riak per provinsi dan persegi luas-setara (video 020-021)
- **Choropleth + riak (020):** `PROV38` diisi dengan ramp warna berdasarkan akar kuadrat nilai/nilai maks (`mix` dua warna hex). Riak = 3 lingkaran per provinsi di `projectLonLat(lon, lat)` (titik `at` di `idn-prov38.json`), radius `R * (0.15 + 0.85 * p)`, `p = (f/54 + k/3 + x*0.013) % 1`, opacity `(1-p)*0.85`, `vectorEffect="non-scaling-stroke"` agar garis tidak ikut membesar saat zoom. `R = 3.1 * sqrt(nilai)` (px peta). Peta statis dibungkus `React.memo` agar tidak digambar ulang tiap frame.
- **Kartu angka menempel ke provinsi:** `screenOf(camera3dAt(f, STOPS), lon, lat)` memberi posisi layar tiap frame; ikuti dengan `dx`/`dy`, jepit (`clamp`) ke area aman (x 180-900, y 380-1230). Kartu yang jendelanya mulai di frame 0 tidak boleh pop-in (frame 0 harus sudah jadi).
- **Persegi luas-setara (021):** tanpa poligon asli (mis. IKN), pakai persegi seluas wilayah. Skala: `px peta per km = (projectLonLat(lon+1, lat)[0] - projectLonLat(lon, lat)[0]) / (111.195 * cos(lat))` (Mercator konformal). Sisi persegi = `sqrt(luas km2) * px/km`. Persegi pembanding konsentris di titik yang sama; sel satuan (Jakarta) disusun 2 kolom, baris terakhir dipotong sesuai pecahan. Arsir lewat `<pattern>` dengan `patternUnits="userSpaceOnUse"` dalam satuan px peta. Wajib beri catatan di layar "persegi = luas setara, bukan bentuk asli".
- **Jadwal kamera dari cue:** hitung semua frame stop di `data.ts` dari `cue(seg, frasa)`, lalu lempar error bila `STOPS` tidak menaik (kata yang diucapkan berdekatan, mis. "Luksemburg" lalu "3,5", membuat dua stop jatuh di frame yang sama). Jendela kartu boleh meluber ke segmen berikutnya bila kata terakhir segmen diucapkan di ujungnya.
- **Perbaikan caption Whisper:** token angka terpecah ("2" + ".527", "1" + ",5") digabung, dan ejaan diganti manual ("Extreme" ke "ekstrem", "Luxembourg" ke "Luksemburg", "ikhain" ke "IKN"). "IKN" di akhir kalimat sering salah didengar Whisper ("ikan"), padahal suaranya terbaca huruf per huruf (durasi sama dengan versi dieja).
- **Render:** jangan menjalankan `remotion still` bersamaan dengan `remotion render` (cache bundler rspack bentrok dan render abort); jalankan berurutan. `Root.tsx` memuat `data.ts` semua video terdaftar, jadi galat di satu video (mis. stop kamera tidak urut) menggagalkan render video lain.
- **Data bencana (BNPB):** `gis.bnpb.go.id/server/rest/services/Kejadian_Bencana_Mingguan/FeatureServer/25` hanya memuat satu minggu terakhir (bukan kumulatif); DIBI (`dibi.bnpb.go.id`) adalah Superset yang butuh login. Angka kumulatif per provinsi 2026 diambil dari tabel BNPB yang dikutip media (Dataloka.id, semua jenis bencana). Buku Data Bencana tahunan BNPB (PDF) punya tabel banjir per provinsi (L4) tetapi tahun lalu; teks PDF diekstrak dengan `pypdf` di venv sementara (`pdftotext` tidak ada di mesin ini).
- **Luas wilayah:** BPS "Luas Daerah dan Jumlah Pulau Menurut Provinsi" (`?year=2025`, kode `xbfn1vtg1a` di respons RSC) dan World Bank `AG.LND.TOTL.K2` (`api.worldbank.org/v2/country/all/indicator/AG.LND.TOTL.K2?format=json&per_page=400&mrnev=1`, `mrnev=1` = nilai non-kosong terbaru). Luas BPS dan luas daratan World Bank beda definisi; selisih sekitar 2% atau kurang dibaca "hampir sama".

## Globe terbang ke antipode dan tabung penakar (video 026-027)
- **Globe jarak jauh:** stop `{f, lon, lat, r, roll}`, bujur ditulis tak terbungkus (-75 ke 101,4), `r` logaritmik; bila beda bujur di atas 90 derajat, kalikan `r` dengan `1 - 0,3 sin(pi t)` agar terasa terbang. `r` 2300-4000 = tingkat provinsi/negara, garis negara Natural Earth 50m masih cukup. Kota terdekat dari titik mana pun: Natural Earth `ne_10m_populated_places_simple` (unduh ke scratchpad).
- **Kartu pos berganti:** `repeating-linear-gradient` 135 derajat (tepi airmail), balik dengan `scale 1 {flip}`.
- **Peta di bawah papan peringkat:** geser titik fokus `MapStage3d` lewat `ax`/`ay` (dekat: kanan bawah papan; jauh: tengah), jangan biarkan default 860 bila kiri atas terisi papan. Tabung penakar digambar di ruang layar (`screenOf` dengan `ax`/`ay` yang sama), diurutkan menurut y.
- **Data curah hujan:** peringkat stasiun BMKG nasional ada di BPS Statistik Indonesia; tabel BPS-nya tidak ketemu lewat `curl`, angka 2024 diambil dari infografis Indonesia Baik (Komdigi). Publikasi BPS lain (Statistik Lingkungan Hidup) memberi angka berbeda: tulis publikasi dan tahunnya.

## Video panjang (16:9, `/create-long-video`)
- **Nama:** folder `src/videos/long-NNN-slug/` dan `out/long-NNN-slug/`; komposisi `long-NNN-slug` (1920x1080, 30 fps) dan `long-NNN-thumbnail` (1280x720, durasi 1 frame cukup). Awalan `long-` wajib: `package-video.mjs` memakai awalan ini untuk mengemas ke `videos\long\`.
- **Voice:** ElevenLabs (`skills/audio/voiceover/SKILL.md`). `voice-script.json` memuat `"format": "long"` dan `"timeline"` (jeda dari resep, `voiceLead` 1); teruskan nilai yang sama ke `buildTimeline` agar `.srt` dan chapters sinkron.
- **Struktur:** satu komponen per bab (`Hook.tsx`, `B1.tsx`, ...), masing-masing di `<Sequence name="b1" from={T.segStart.b1} durationInFrames={T.segLen.b1}>`, sehingga tiap bab bisa dicek terpisah dengan `remotion still --frame=<T.segStart.b1 + n>`. Daftar bab dan transisi bab: aturan di resep video panjang (baris Daftar bab di pembuka dan Transisi antar bab). Satu daftar `{nomor, judul, lon, lat}` di `data.ts` dipakai untuk pembuka, transisi, dan chapters di deskripsi. Animasi transisi berupa overlay di luar `<Sequence>` bab, melintasi batas `T.segStart.<id>`, jadi tidak perlu jeda tambahan. Komponennya: `src/shared/components/ChapterRoadmap.tsx` (`<ChapterList>` di pembuka, `<ChapterTransition>` per pergantian bab; baris rahasia lewat prop `locked`). `<ChapterList>` harus hilang sebelum transisi pertama masuk, kalau tidak dua daftar bertumpuk.
- **Tebakan dan vignette** (aturan di resep video panjang): `src/shared/components/GuessCard.tsx` (frame pilihan dan jawaban dari `cue`; angka yang sama muncul dua kali di caption, jadi waktu jawaban diambil dari kata pembukanya, mis. "ternyata") dan `src/shared/components/Vignette.tsx` (`<Vignette>` + `usePulse`). Tint oranye di atas laut biru terlihat kusam; biru, toska, ungu, dan merah muda tetap bersih.
- **Waktu reveal:** dari kata di `captions.json` (Whisper, `cueFrame`).
- **Pelajaran L003 (2026-12-14):** Whisper bisa memecah angka jadi token terpisah (`7` `.500`, `30` `%`) sehingga baris caption diawali ".500" atau "%"; gabungkan token yang diawali `%` atau `.`+digit ke token sebelumnya sebelum render. Frasa `cue` jangan memakai angka (Whisper menulis digit). Regenerasi satu segmen atau menjalankan ulang `tighten-voice` mengembalikan audio dari `voice-orig/`, jadi perbaiki urutan naskah sebelum voice dibuat.
- **Tata letak 16:9:** area aman judul/teks di tengah 1700x900; jangan taruh teks penting di 120 px bawah (bilah progres pemutar). Watermark: `<Watermark width={260} marginX={48} marginY={40} />` (kiri atas), cadangkan x di bawah 340, y di bawah 100. **Caption wajib tampil** [user 2026-11-27]: `<PhraseCaptions>` (`src/shared/components/PhraseCaptions.tsx`; BUKAN `<Captions>` gaya Shorts yang memotong di tengah kalimat) di dalam Sequence tiap segmen dengan `pauses={voice[id].pauses}` (frasa dipotong di jeda asli audio, maks 7 kata, potongan 1 kata digabung), `startFrame={T.voiceLead}`, `fontSize` 46, `maxWidth` 1400, `style={{ position: "absolute", left: 260, top: 888 }}` (bawah kotak sekitar y 950, di atas 120 px bilah progres). Area y sekitar 880-960 dicadangkan untuk caption: angka, batang, garis waktu, legenda ditaruh di atas y 860; keterangan sumber kecil tampil di akhir video, di atas area caption.
- **Chapters:** `00:00` = awal hook; bab berikutnya = `T.segStart.<id> / 30` dibulatkan ke bawah ke detik, ditulis `m:ss`. Minimal 3 chapter dan masing-masing minimal 10 dtk (aturan YouTube).
- **Thumbnail 1280x720:** peta + 1 angka/kontras besar, maks 4 kata, teks besar terbaca di ukuran kecil, tanpa watermark. Render opsi dengan `npx remotion still long-NNN-thumbnail out/long-NNN-slug/thumbnail-a.png`.
- **Musik:** `<Music>` per babak di dalam `<Sequence>` berbeda (2-3 trek) agar tidak satu loop 60 dtk selama 10 menit.
- **Render:** sekitar 18.000 frame untuk 10 menit; jalankan di background, cek dulu tiap bab dengan still. Bila peta berat (3D/titik banyak), uji render satu bab dengan `--frames=<awal>-<akhir>` sebelum render penuh.
- **Pelajaran L004 (2026-12-21, gunung api):**
  - Data reusable: `src/shared/data/idn-gvp-volcanoes.json` (101 gunung api Holosen Indonesia dari Smithsonian GVP WFS `E3WebApp_HoloceneVolcanoes`: `p10/p30/p100` = penduduk dalam radius, LandScan 2008; `e` = meletus sejak 2000 dari layer `Smithsonian_VOTW_Holocene_Eruptions`; `m` = dipantau PVMBG) dan `src/shared/data/idn-kota-jarak-gunung.json` (98 kota + 38 ibu kota provinsi dengan jarak garis lurus ke gunung api terdekat). Korban jiwa letusan: NOAA NCEI HazEL `https://www.ngdc.noaa.gov/hazel/hazard-service/api/v1/volcanoes?minDeaths=1000` (maks `itemsPerPage` 200). Radius GVP bukan zona bahaya; selalu sebut itu.
  - Cincin radius km di peta: px per km = (x(lon+0,1)-x(lon)) / (11,132 cos lat) dari `projectLonLat`; skala peta sekitar 0,47 px/km, jadi cincin 30 km butuh `s` 10-20.
  - Urutan adegan harus mengikuti urutan KATA di naskah (bukan urutan penulisan di kode); urutkan `Scene` menurut `f`, dan adegan yang jaraknya di bawah 40 frame digabung atau dibuang (`buildStops` melempar error). Kalimat yang diucapkan di akhir segmen (mis. "terkunci") tidak cukup waktu untuk adegan baru.
  - Frasa `cue` setelah Whisper memakai digit ("100 km", "5 bab"): jalankan skrip uji semua `cu(id, "...")` terhadap `captions.json` sebelum still. Koreksi caption manual: "tiga B" -> "tipe B", "Mexico" -> "Meksiko", "meneuaskan" -> "menewaskan", "1.5" -> "1,5".
  - Verifikasi Whisper + caption 8 menit memakan sekitar 25 menit masing-masing; jalankan di background per bab dengan `nice`, dan jangan menunggu dengan `sleep` panjang di satu perintah (sesi bisa terpotong).
  - Render penuh 15.076 frame lewat `render-long.sh` sekitar 25 menit di mesin ini.
- **Pelajaran L001 (2026-11-27):**
  - **Whisper lokal berat untuk video panjang.** `@remotion/whisper-webgpu` di WSL ini praktis jalan di CPU (sekitar 680% CPU, 2,8 GB RAM) walau `canUseWhisperWebGpu()` = supported. Satu file 7,5 menit sekaligus membuat PC macet. Yang aman: `gen-captions.mjs --only=<id>` **satu bab per proses, berurutan**, `nice -n 10`, `timeout 300` per bab, di background (L001: sekitar 2,4x durasi audio, total sekitar 23 menit untuk 7,2 menit narasi). Jangan pakai `taskset` 4 core (terlalu lambat, sempat di-kill sistem).
  - **Waktu reveal dari caption:** cari frasa di teks caption yang digabung tanpa spasi/tanda baca (tahan token gabungan seperti "Di tingkat"); angka ditulis seperti caption (digit: "2024", "52,7"), bukan seperti naskah. Uji semua frasa sebelum still (skrip kecil yang membaca `cue("id", "...")` dari file .tsx).
  - Koreksi caption manual setelah `gen-captions` (ejaan sudah di-snap ke naskah, sisanya ganti/gabung token tanpa mengubah waktu): mis. "betah"->"peta", "2,3"->"dua pertiga", "132,000"->"132.000", "kotanusantara"->"Kota Nusantara".
  - `mix()` di `src/shared/lib/color.ts` hanya menerima hex: hasil `mix()` (string `rgb(...)`) yang dicampur lagi menjadi hitam. Simpan warna antara sebagai hex.
  - Kartu judul bab diberi `zIndex` agar tidak tertutup peta yang digambar setelahnya.
  - Render panjang: `nice -n 10 npx remotion render ... --concurrency=4` di background agar PC tetap bisa dipakai. Cek still lewat satu bundle (`npx remotion bundle --out-dir=<dir>` lalu `npx remotion still <dir> <id> ...`) dan lembar kontak 2x2 dengan ffmpeg `hstack/vstack`.

### Peta penuh layar 16:9 dengan kamera per adegan (video uji 2026-12-08, disetujui user)
- `<MapStage3d ax={960} ay={520} layerWidth={5200} layerHeight={5600}>`; label memakai `screenOf(cam, lon, lat, 960, 520)`. Skala seluruh Indonesia sekitar `s` 0,8-0,9; satu pulau 2,4-3,3; satu kota 8-10.
- Gerak yang dipakai: zoom out, geser cepat + miring, menukik berputar, mundur, menyusuri pulau, terbang berputar, zoom in ke kota, lompat, orbit miring, mundur penuh. Adegan yang menempel pada satu kata pendek terlalu singkat: beri minimal sekitar 2,5 dtk.
- Perbandingan luas: siluet satu pulau terbang menimpa wilayah lain; "muat berapa kali" = grid persegi seluas wilayah pembanding di dalam poligon.
- Kartu angka besar di sisi kiri/kanan atas, judul adegan di tengah atas, sumber di atas area caption.

### Selingan non-peta (video uji gabungan 2026-12-08, disetujui user)
- `<Iris from to x y>` (`src/shared/components/Iris.tsx`) membuka selingan dari titik di peta; peta tetap dirender di bawahnya, jadi kamera sudah di posisi berikutnya saat lingkaran menutup. `<QuestionCard>` untuk pertanyaan bab.
- Selingan punya kamera sendiri (`translate/scale` pada `<g>`): dekat ke satu bagian, geser, mundur. Tanpa itu terasa seperti slide diam.
- Infografis "isi 1 km2": dua kotak, 1 ikon = 1 orang (1.200 ikon SVG masih ringan). Sisakan area caption: angka di bawah kotak harus di atas y 860.
- Ilustrasi sebab (potongan tanah gambut): lapisan muncul dari partikel gugur, air naik, tanaman membungkuk; beri keterangan "ilustrasi skematis, bukan skala".
- Selesaikan animasi penting sebelum lingkaran menutup (12 frame terakhir selingan sudah tertutup sebagian).

### Peta yang berubah menurut tahun (L002)
- `src/shared/lib/prov38.ts` (`PROV38`: 38 provinsi, koordinat sama dengan `map.ts`; data `scripts/build-prov38.mjs`, MIT) + `src/shared/lib/lineage.ts` (`groupAt(kode, tahun)`, `countAt`): warna per induk pada tahun tertentu, garis potong putus-putus pada yang baru berubah. Cek silang: 8 (1945), 27 (1976), 38 (2022).
- Pola mesin bab: satu spesifikasi per bab (adegan kamera, tahun, label, kartu, panel batang, selingan) dengan semua waktu dari `cue`; SFX diturunkan otomatis dari spesifikasi lalu dibuang yang berjarak di bawah 12 frame.
- **Urutkan adegan menurut frame** sebelum dibuat stop kamera: adegan yang disisipkan di tengah daftar merusak gerak kamera.
- Uji semua frasa `cue` sekaligus sebelum still. Jebakan: frasa pendek cocok di tempat yang salah ("menarik" kena "Menariknya", "8" kena "38", "Selama" kena kalimat lain). Caption Whisper bisa mengulang satu kalimat (hapus token ganda).
- Selingan jangan dibuka lebih awal dari isi pertamanya (layar hanya berjudul = layar menunggu), dan "kamera" selingan cukup 0,95-1,1 agar tidak memotong isi.
- **Render:** RAM 7,4 GB tidak cukup untuk render penuh 16.700 frame sekaligus (macet di frame 10.531, concurrency 4). Pakai `bash scripts/render-long.sh <id> <out.mp4>` (bertahap + audio terpisah + limiter; sekitar 60 menit).

## Gaya atlas topografi malam (L001; gelap, jadi tidak dipakai lagi untuk video panjang, lihat resep bagian 3)
Reusable dari L001: `src/shared/lib/islands.ts` (`ISLAND_OF` kelompok pulau BPS, `POP_PCT`, `POP_DOTS` 1 titik = 100 ribu orang, `islandBox`), `src/shared/data/idn-volcanoes.json` (GVP, field `java`), `src/shared/components/PhraseCaptions.tsx`.
Hijau-hitam `#0b1512`/`#0f1a17`, kontur topografi prosedural yang bergeser pelan di latar (elips bergelombang per "bukit", setiap garis ke-4 lebih tebal), oranye lava `#ff7a3d` (Jawa, gunung api), emas padi `#e9c46a` (pangan, ekonomi), Instrument Serif + Geist. Kartu bab "▲ BAB n" seperti penanda ketinggian.
- Satu `MapView` (33 poligon, kamera `{x,y,s}` di koordinat `MAP_W` 2400) dipakai semua bab; isi tiap bab digambar sebagai children dengan ukuran garis `/ cam.s`.
- Peta titik penduduk: 1 titik = 100 ribu orang, disebar seragam per luas di dalam kelompok pulau (`geoContains` + RNG deterministik), jadi kerapatan titik = kepadatan.
- Perbandingan siluet dua pulau (Jawa vs Honshu): `geoAzimuthalEqualArea` dengan `rotate` ke pusat masing-masing dan skala yang sama (luas jujur).
- Gunung api: Smithsonian GVP (WFS GeoServer, GeoJSON Holocene volcanoes) difilter `Country` Indonesia; segitiga ukuran konstan di layar.
- "Berat ekonomi": kolom vertikal di centroid provinsi, tinggi sebanding persen PDRB.
- Grafik garis porsi Jawa (sensus garis penuh + proyeksi putus-putus) dipakai ulang di bab transmigrasi dan penutup; label titik dipindah atas/bawah agar tidak bertumpuk.
- (Tidak dipakai lagi) L001 memberi ekor beberapa detik tanpa narasi untuk kartu sumber. Sekarang sumber tampil selagi narasi penutup berjalan; tidak ada layar menunggu (`skills/workflow/recipe-long/SKILL.md` baris Kerapatan animasi).

## Gaya boarding pass + lengkung penerbangan (video 010, peta dunia 2D Equal Earth, tata letak gaya referensi 007)
Langit pucat `#eaf4fb`, oranye maskapai `#ff7a1a`, biru tinta `#13315c`; Unbounded + Space Grotesk. Jendela peta 1000x580 di y 380, boarding pass y 1010-1340 (header biru, perforasi, barcode di kanan), caption y 1395.
- Peta dunia dihitung SEKALI (`geoEqualEarth().rotate([-15,0]).fitExtent`, Antartika dibuang) lalu kamera lewat `transform` + `cameraAt` (lebih ringan daripada memproyeksikan ulang tiap frame seperti 006). Provinsi `idn-provinces.json` diproyeksikan dengan proyeksi yang sama.
- Lengkung penerbangan digambar di **ruang layar** (titik peta dikali kamera dulu), bezier kuadrat dengan titik kontrol naik 0,32 x jarak; pesawat SVG kecil mengikuti ujung garis (sudut dari selisih dua titik). Menghindari `strokeDasharray` + `non-scaling-stroke` di dalam grup yang diskala.
- Siluet provinsi/negara di panel: `geoMercator().fitExtent` per fitur. Kaltara = poligon Kaltim dengan `clipExtent` di utara lintang 2,1 (hitung ulang `yCut` setelah proyeksi di-fit ulang).
- Data: BPS SP2020 per provinsi (var 2131, `MjEzMSMy`, berisi 38 provinsi tetapi 4 provinsi baru Papua kosong) vs WPP 2024 tahun 2020; cari negara terdekat dengan skrip kecil (selisih absolut).
- **Caption dengan font lebar + stroke tebal (Unbounded, Big Shoulders): spasi antar kata hilang secara visual.** Tambahkan `wordSpacing: "0.3em"` di `style` `<Captions>`.

## Gaya kartu laut + lensa bundar (video 011, peta Indonesia Mercator di dalam lingkaran)
Kertas biru keabuan `#e4ecef` + grid, laut `#cddde4` bergelombang (`<pattern>`), darat pasir `#efe0b0`, magenta peta laut `#c2185b`, navy `#1b2f4a`; Big Shoulders (`@remotion/google-fonts/BigShoulders`) + Inter Tight. Tata letak baru: lensa r 420 di (540, 760) dengan `clipPath` lingkaran + cincin derajat (72 tick) di luar, papan skor 2 kolom (IKN vs Jakarta) y 1236, caption y 1422, judul satu baris y 214.
- Semua titik/garis/label digambar di ruang layar dari `projectLonLat` x kamera; skala km ke px peta `map.ts` sekitar 0,4696 px/km (cincin jarak 500 km).
- Hitungan sendiri: titik tengah kotak ujung wilayah (Sabang 95,32 BT, batas timur 141,02 BT, Miangas 5,57 LU, Ndana/Rote 11,0 LS) = (118,17; -2,715); rata-rata jarak haversine ke 38 ibu kota provinsi (IKN 1.256 km, Jakarta 1.431 km); pusat penduduk = rata-rata vektor 3D koordinat ibu kota berbobot penduduk SP2020 = (110,17; -4,83).
- Label penutup yang saling menimpa: sembunyikan label km di peta saat papan skor sudah menampilkannya.

## Peta layar penuh + kartu melayang (aturan tetap [user] 2026-12-07; pertama dipakai 012-013)
- **Peta penuh layar:** gambar negara tetangga dari `src/shared/lib/neighbors.ts` (`NEIGHBORS`, koordinat sama dengan `map.ts`) + `graticule(5)` putus-putus di laut, supaya tidak ada ruang kosong di atas/bawah Indonesia (Asia di atas, Australia di bawah). Zoom kamera lebih rapat (peta boleh terpotong di sisi layar). Kotak kamera dari `fitBox`, lalu kalikan `s` (mis. 1,45) untuk memenuhi tinggi.
- **Animasi lain di atas peta, bukan panel terpisah:** kartu angka yang menempel ke titik peta dan ikut kamera (posisi layar = `AX + (x - cam.x) * cam.s`), garis penunjuk + titik; papan/rambu melayang di laut di bawah daratan (y sekitar 1035-1340, di atas caption 1390).
- `Freeze` tidak bekerja di komposisi thumbnail 1 frame: buat komposisi thumbnail sepanjang video (`durationInFrames={T.total}`) dan render still di frame pilihan. Teks thumbnail di atas peta gelap perlu kartu latar.
- `geoBounds` keliru untuk `world-countries.json` (ring dibalik): hitung kotak dari koordinat mentah (lihat `neighbors.ts`).
- Data reusable: `src/shared/data/idn-kabkota.json` (514 kabupaten/kota, kode provinsi `p`, `kota`, lat/lon ibu kota; kode wilayah Kepmendagri 300.2.2-2138/2025 lewat dataset MIT cahyadsn/wilayah, `wilayah_level_1_2.sql` juga punya batas poligon kabupaten) dan `src/shared/data/idn-bahasa-daerah.json` (jumlah bahasa per provinsi lama, Badan Bahasa; ambil dengan `curl` halaman `provinsi.php?idp=<nama>`, angka di `bold;">N Bahasa`).
- Overpass Mono membuat koma desimal renggang ("1 , 8"): pakai font sans untuk angka desimal.

## Gaya halaman visa paspor + cap negara (video 014, peta dunia Equal Earth layar penuh, sekuel 010)
Hijau visa `#e4efe3` + garis guilloche (gelombang sinus berlapis, statis di layar), marun sampul `#7a1f2b`, emas `#c9a227`, cap biru/ungu/hijau/oranye; Alfa Slab One + Sora.
- Proyeksi dunia sekali (`geoEqualEarth().rotate([-40,0]).fitWidth(2400, Sphere)`, Antartika dibuang), kamera transform; kotak kamera per pasangan dari dua titik (`fitPts`, s minimal 0,4). Di 9:16, dunia penuh (Bolivia–Indonesia) tetap mengisi layar karena area bawah tertutup UI/caption.
- Cap visa (border ganda `outline` + `outlineOffset`, miring ±6 derajat, masuk dengan skala 1,8 ke 1) menempel ke negara lewat garis putus-putus, posisi di-clamp ke y 400-1250. Cap yang muncul bersamaan (Slovenia/Latvia/Estonia) butuh offset manual atau cap lama dipudarkan.
- Pembuka frame-0 (K2): kartu marun "BANTEN > BELGIA" langsung tampil (lengkung sudah 45%), pudar saat kalimat kedua; di 10 frame terakhir kartu + kamera kembali ke frame 0 (loop). `<Watermark fadeInSeconds={0} />` agar watermark tampil di frame 0.
- Emoji (💬) tidak ada di font render (kotak kosong): jangan pakai emoji di teks video.

## Gaya fajar + garis siang-malam (video 015, peta Indonesia layar penuh, tata letak baru)
Indigo malam `#141a3d`, laut peach `#f3d2b8`, darat krem `#fff1dc` diberi tint zona waktu (WIB oranye, WITA kuning, WIT ungu, opacity 0,22), emas matahari `#ffc23d`; Instrument Serif + Rubik.
- `src/shared/lib/sun.ts`: `nightPath(hari, jamUTC, alt)` = poligon malam di koordinat `map.ts`; 5 lapis alt (-0,833 … -12) fillOpacity 0,24-0,3 memberi senja bergradasi + garis emas di `morningTerminatorLon`. Desember garisnya sangat miring di Mercator (deklinasi -22): itu benar, bukan bug.
- "Jam simulasi" WIB per frame = keyframe (frame, jam) dengan ease; ikon matahari kota muncul tepat saat jam simulasi melewati waktu terbitnya (konsisten dengan garis).
- Tata letak: 3 jam analog (WIB/WITA/WIT) di panel atas y 214-450, pita waktu 03.00-07.00 WIB di y 1090-1320 (matahari kota jatuh di sumbu, kurung selisih "3 jam 24 menit"), label kota di-clamp ke layar dan dipindah ke atas titik bila y > 850. Label kota diberi `zIndex` agar tidak tertimpa ikon kota berikutnya.
- Data: waktu terbit dihitung sendiri (NOAA, cek wajar Jakarta 05.28 WIB awal Desember); zona waktu Keppres 41/1987.

## Globe antipode dan garis jarak (video 022-023)
- **Bayangan antipode (023):** petakan tiap titik ke `[lon - 180, -lat]` lalu BALIK urutan ring (pencerminan membalik arah, d3-geo akan mengisi seluruh globe bila tidak dibalik). Gambar di `geoOrthographic` yang sama.
- **Putar setengah bumi:** jangan slerp antara titik yang hampir antipode (jalurnya tak tentu); interpolasi bujur tak terbungkus (mis. 107 ke 287) dan lintang secara linear. `rotate([-lon,-lat,roll])`, roll memberi variasi gerak antar adegan.
- **Cue pendek bisa kena kata lain:** "dan" cocok di dalam "Medan"; pakai frasa yang unik.
- **Jarak kota ke titik (022):** pusat ibu kota dari `idn-kabkota.json` (pakai entri "Kota ...", bukan "Kabupaten ..." yang namanya mirip; Sofifi tidak ada, koordinatnya diisi manual 0,737; 127,56), haversine ke `idn-gunung-api-dipantau.json`. Sebut "garis lurus" dan "yang dipantau".

## Pin orang di provinsi, kartu berkas, kotak provinsi (video 024-025)
- `src/shared/lib/pins.ts` `pinsIn(kode, n, seed)`: n titik acak (deterministik, jarak dijaga) di dalam provinsi `idn-prov38.json`, dalam koordinat peta. Pin = penanda jumlah (mis. 1 pin = 500 ribu orang), BUKAN lokasi asli: jangan menggambar garis asal-tujuan bila datanya tidak ada. Jatuh: geser y `-(1-t) * 70 / s` + opacity; radius `px / cam.s` agar ukuran layar tetap.
- **Papan/kartu atas berganti isi (flip):** daftar `{at, ...}` per cue; saat berganti, `rotateX` 0 ke 80 derajat lalu -80 ke 0 selama 10-12 frame, teks lama ditukar di tengah. Baris frame 0 tanpa flip (frame 0 harus jadi).
- **Lingkaran "usulan" (lokasi perkiraan):** lingkaran putus-putus + titik + denyut di `projectLonLat(lon, lat)`, radius `px / cam.s`; wajib catatan "lokasi di peta = perkiraan, bukan batas wilayah". Label kartu pada `screenOf(...)` dijepit ke area aman dan hanya tampil dari cue namanya sampai cue nama berikutnya (label menumpuk bila dibiarkan).
- **Kotak 1 kotak = 1 provinsi:** 14 x 6 sel (56 px, jarak 8) di y 930-1314, di atas caption (1400); sel asli solid, sel andaian putus-putus bertahap menurut cue.
- Daftar cue yang diucapkan dalam satu detik (nama-nama berurutan) butuh adegan kamera yang meliputi dua nama sekaligus; adegan terakhir sebelum segmen berikutnya jangan dipotong oleh stop kamera segmen baru (periksa urutan frame; stop yang tidak menaik melempar error saat bundel).
- Whisper memecah "Luwu" menjadi "Lu": tulis di naskah "Lu-wu" bila suara menghilangkan suku kata (diperiksa lewat `verify-voice`), lalu perbaiki ejaan di `captions.json` ("Luwu Raya"). Token "21" + ".5" digabung jadi "21,5".

## Globe layar penuh dengan garis ukur dan khatulistiwa (video 030-031)
- `src/shared/lib/globe.tsx`: `<Globe cam sea land graticuleColor>{(proj) => ...}</Globe>` (SVG 1080x1920, `geoOrthographic` dari `world-countries.json`), `globeCamAt(frame, stops)` (stop `{f, lon, lat, r, roll, linear}`, bujur tak terbungkus, `r` logaritmik, zoom out kecil saat terbang jauh), `makeProj` (`proj.pt(lon, lat)` = null bila di balik globe; `proj.line(pts)` memotong bagian yang tak terlihat). `r` 1150 = Indonesia memenuhi lebar; 1700-2150 = satu pulau besar sampai Sumatera-Kalimantan; 3000-4200 = satu pulau; 500 = globe utuh.
- **Garis ukur jujur:** `arcFrom(a, b, km)` dari `sphere.ts` menghasilkan lingkaran besar sepanjang km (boleh melewati b). Menempelkan panjang Sabang-Merauke di Washington -> Maine = garis yang sama panjang (arah mengikuti sumbu barat-timur AS); beri catatan itu di metadata.
- **Garis lintang 0 / garis panjang di globe:** sampel tiap 0,5 derajat; tiap 2 derajat terlihat patah di zoom besar. Panjang garis lintang 0 di daratan dihitung dengan memotong ring `idn-prov38.json` pada y=0 (pasangan perpotongan terurut = ruas daratan, 1 derajat = 111,195 km): hasil 1.450 km (3,6%), tidak ada daftar resmi provinsi yang dilewati, jadi jangan menyebut jumlah provinsi.
- **Caption font lebar + stroke tebal:** beri `wordSpacing: 16` di `style` `<Captions>`, kalau tidak "New York yang" tampak "NewYorkyang". Token Whisper angka perlu dikoreksi: "5248" -> "5.248", "40" + ".075" digabung (tambahkan spasi di depan token gabungan), "3" + ",6" + "%" digabung.
- **Kartu atas yang berganti (tiket, pita meteran):** `perspective(900px) rotateX` 0 -> 85 -> 0 tanpa flip di frame 0; kartu atas jangan menutupi pin: jepit y pin minimal 480.
- Thumbnail dari komposisi video: `<Sequence from={-frame} layout="none"><Scene /></Sequence>` lalu `remotion still <id>-thumbnail --frame=0`; pilih frame setelah flip kartu selesai (14 frame) dan pil sudah penuh.
