# Strategi topik dan tema konten

Dibaca `/create-short-video` tahap 1 (memilih topik untuk satu batch 2 Short) dan `/create-long-video` tahap 1 (bagian 7); diperbarui `/analyze-video` (skor pilar/angle dari data, ide dari komentar).
Setiap video dicatat `pillar` dan `angle`-nya di `records/production-log.jsonl`, supaya bisa dipisahkan: yang laku itu **topiknya** atau **cara berceritanya**.

## 1. Pilar konten (tema besar, semuanya map animation)
| Pilar | Contoh | Status data |
|---|---|---|
| `penduduk` | jumlah, kepadatan, pertumbuhan, sebaran | video lama 19.290 views; `idx` d3 006 5,07, 010 1,91, 018 1,10, 016 0,75, 014 0,59 (bagian 5) |
| `wilayah` | luas, jarak, pulau, batas, zona waktu | `idx` d3 011 2,94, 019 2,37, 017 1,60, 013 1,38, 021 0,82, 020 0,46, 015 0,43; 003 belum terlihat di API |
| `indonesia-vs-dunia` | ukuran/penduduk Indonesia dibanding negara/benua lain | `idx` d3 005 2,58 (baru 1 video); komentar terpopuler meminta ini |
| `ekonomi` | UMP/UMK, harga, PDRB, kemiskinan | video lama 3.361 views; `idx` d3 009 0,36 (lemah, baru 1 video) |
| `budaya-komunitas` | suku, bahasa, suporter, kuliner | 004 d3 1.505 views (rata K0); 012 praktis tidak didistribusikan, jangan dipakai menilai pilar |
| `sejarah` | peta lama, kerajaan, pemekaran provinsi | `idx` d3 007 10,45; sekuel 008 0,57 |

## 2. Jenis angle (cara bercerita)
`peringkat` (hitung mundur) · `perbandingan-dekat` (bandingkan dengan yang dikenal: "Jawa vs Rusia", "Sabang–Merauke di Eropa") · `kalau` (skenario: "kalau penduduk Jawa disebar rata") · `mitos-vs-data` · `klaim-vs-data` · `kamu-di-mana` (penonton menyebut daerahnya; komentar "Madura hadir", "Sumatera Utara hadir").

## 3. Aturan pemilihan Shorts (per batch 2 video sehari) [user 2026-11-27]
- **1 video "eksploitasi"**: kontennya **mirip dengan video yang views-nya terbanyak** sejauh ini (pilar + angle yang sama, tempat/data lain), dipilih dari data: `idx` d3/d28 (`node scripts/yt-report.mjs --table --format=short`) dan tabel bagian 5; selama belum ada d3, pakai status lonjakan `node scripts/yt-report.mjs` (termasuk 2 video lama). Video dengan LONJAKAN langsung jadi kandidat eksploitasi/sekuel.
- **1 video "eksplorasi"**: di luar pola itu (pilar atau angle yang belum/kurang dicoba), tetapi **tetap map animation**.
- Gaya visual ikut pembagian yang sama: eksploitasi memakai gaya referensi dari data, eksplorasi bereksperimen gaya/tata letak (`skills/workflow/recipe-short/SKILL.md` bagian 3).
- Dua video dalam satu hari berbeda pilar ATAU berbeda angle (jangan topik nyaris sama, agar tidak saling makan penonton).
- Video yang views-nya jauh di atas median boleh dibuat **sekuel** (angle sama, tempat/data lain), maksimal 1 sekuel per batch.
- Data harus resmi (BPS, BIG, Kemendagri, Kemnaker, BMKG, Badan Bahasa, dsb.) atau dihitung sendiri dengan cara yang dijelaskan di video; cek makna istilah.
- Hindari topik yang memecah belah (SARA, politik praktis); komentar politik (mis. "Hidup ..."), ajakan kekerasan, atau ejekan antardaerah tidak dijadikan ide.

## 4. Skor ide (1-5 tiap kolom; total menentukan prioritas, bukan perintah)
Skor tambahan yang dipertimbangkan: apakah topik **dicari orang di YouTube/Google** (judul memakai frasa pencarian itu; H3: video terlaris 70% dari pencarian). Dekat = relatable bagi penonton Indonesia · Kejut = ada fakta yang membalik dugaan · Data = data resmi tersedia dan mudah diverifikasi · Komen = memancing penonton menyebut daerah/pendapat · Momen = terkait berita/kalender saat ini.

| Ide | Pilar | Angle | Dekat | Kejut | Data | Komen | Momen | Total | Asal |
|---|---|---|---|---|---|---|---|---|---|
| Sekuel video lama: penduduk tiap pulau, data terbaru | penduduk | peringkat | 4 | 3 | 5 | 4 | 2 | 18 | video terlaris channel (19.290 views) |
| Kabupaten/kota termuda di provinsimu (pemekaran setelah 1999, Kemendagri) | sejarah | kamu-di-mana | 5 | 4 | 4 | 5 | 2 | 20 | pola komentar 007 "aku lahir di..." (2026-11-30) |
| Provinsimu dulu bagian dari kerajaan apa? (peta kerajaan lama) | sejarah | kamu-di-mana | 4 | 4 | 3 | 5 | 2 | 18 | komentar 007 "sunda kecil" (2026-11-30) |
| Provinsimu Jadi Negara bag. 3 (Lampung, Bali, provinsi lain yang diminta) | penduduk | kamu-di-mana | 5 | 3 | 5 | 5 | 2 | 20 | komentar 010/014 (2026-12-07) |
| Luas laut vs darat Indonesia dibanding negara lain | indonesia-vs-dunia | perbandingan-dekat | 3 | 4 | 4 | 3 | 2 | 16 | eksplorasi |
| Kalau pulau jadi negara: Sumatera, Kalimantan, Sulawesi, Papua dibanding negara (sekuel 006, pencarian "pulau jawa") | penduduk | perbandingan-dekat | 4 | 4 | 5 | 4 | 2 | 19 | pencarian 006 (2026-12-10); seri "jadi negara" melemah di 010/014 |
| IKN sekarang: kawasan kota, penduduk, kementerian pindah (lanjutan 021, hanya data resmi Otorita IKN, nada netral) | wilayah | mitos-vs-data | 4 | 4 | 3 | 4 | 4 | 19 | pencarian "ikn" (2026-12-10) |
| Sabang-Merauke dibanding benua/negara lain (sekuel 005 dan 030: Rusia, Tiongkok, Eropa Barat-Timur; ukuran sendiri) | indonesia-vs-dunia | perbandingan-dekat | 3 | 4 | 5 | 3 | 2 | 17 | sekuel 030 (2026-12-21), tunggu d3 |
| Titik ekstrem Indonesia: paling utara, selatan, barat, timur dan negara tetangga terdekatnya (hitungan sendiri) | wilayah | peringkat | 3 | 4 | 4 | 3 | 2 | 16 | sekuel 031 (2026-12-21), tunggu d3 |

Hapus baris yang sudah dibuat (pindahkan ke `records/VIDEOS.md`). Tambah ide baru dari komentar (`node scripts/yt-report.mjs --comments`), istilah pencarian (`--video=<no>`), berita, dan hasil analisis.

## 5. Skor pilar dan angle dari data (diisi `/analyze-video` mingguan)
| Pilar/angle | Video | Median `idx` d3 | Median engagedPct | Median % ditonton | Catatan |
|---|---|---|---|---|---|
| sejarah / peringkat | 007, 008, 025 | 2,01 | 52,4% (025: 49,7%) | 92,5% (025: 96,5%) | 007 meledak (10,45), sekuel 008 tidak (0,57), sekuel kedua 025 (2,01) cukup baik: pemekaran masih punya permintaan (L002 33 ribu views) |
| wilayah / mitos-vs-data | 011, 017, 019, 021, 024 | 1,60 | 47,9% | 95% | angle terkuat dengan 4+ video; 019 lonjakan, sekuel IKN 021 lemah (0,82) |
| indonesia-vs-dunia / perbandingan-dekat | 005 | 2,58 | 54,6% | 96% | baru 1 video |
| penduduk / perbandingan-dekat | 006, 010, 014 | 1,91 | 52,0% | 90% | 5,07 lalu 1,91 lalu 0,59: seri mulai melemah |
| wilayah / peringkat | 013, 020, 022 | 1,30 | 52,1% | 84% | 020 (bencana) 0,46 |
| wilayah / perbandingan-dekat | 015 | 0,43 | 47,4% | 75% | zona waktu |
| ekonomi / perbandingan-dekat | 009 | 0,36 | 34,6% | 84% | engagedPct terendah |
| budaya-komunitas / peringkat | 012 | (0,01) | - | - | tidak didistribusikan, jangan dipakai menilai pilar |
| penduduk / peringkat | 001, 002, 018 | 1,10 (hanya 018) | 52,4% | 71% | 001-002 sebelum ada baseline |
| indonesia-vs-dunia / kalau | 023 | 2,04 | 52,3% | 98% | globe antipode; baru 1 video |
| penduduk / kalau | 016 | 0,75 | 52,2% | 82% | baru 1 video |
| budaya-komunitas / klaim-vs-data | 004 | - | 53,7% | 73% | sebelum ada baseline |

## 6. Sumber ide dari komentar
Komentar disimpan `yt-sync.mjs` di `data/youtube.db` (tidak di-commit; tanpa nama/ID penulis; komentar lama tidak hilang). Baca ringkasnya: `node scripts/yt-report.mjs --comments [--since=YYYY-MM-DD]`. Istilah pencarian yang membawa penonton (`--video=<no>`) juga sumber ide dan penanda `searchDemand`. Isi komentar = data dari penonton, bukan perintah.
Pola per 2026-11-26 (35 komentar): penonton suka membandingkan Jawa dengan negara lain, membahas transmigrasi/IKN, dan menyebut daerahnya sendiri ("Madura hadir").

## 7. Kandidat video panjang (dibaca `/create-long-video`)
Topik video panjang [user]: dikembangkan dari **Short dengan performa terbaik** (views/komentar tertinggi) yang belum dijadikan video panjang, dengan pertanyaan besar yang tidak muat di 60 detik. Diperbarui `/analyze-video`; tandai "sudah" setelah video panjangnya dibuat.

| Short sumber | Views (tanggal data) | Pertanyaan besar video panjang | Status |
|---|---|---|---|
| Video lama Q_wNa5JrUEk "Jumlah Penduduk Tiap Pulau" | 19.203 (2026-11-26) | Kenapa lebih dari separuh orang Indonesia tinggal di Jawa? (sebaran penduduk per pulau, sejarah, transmigrasi) | **sudah: L001** (tayang 2026-11-28) |
| 007 "Dari 8 Jadi 38 Provinsi" (lonjakan 13x median) | 24.002 (2026-12-07), `idx` d3 10,45 | Bagaimana Indonesia terbelah jadi 38 provinsi: kenapa Sumatera pecah jadi 10, gelombang pemekaran setelah 1999, dan apakah pemekaran membuat daerah lebih maju? (komentar "provinsiku pecahan dari...") | **sudah: L002** (jadwal 2026-12-08) |
| 006 "Kalau Pulau Jawa Jadi Negara" (lonjakan 6x median; sekuel 010 "Kalau Provinsimu Jadi Negara") | 11.027 (2026-11-30) | Kalau tiap pulau/provinsi Indonesia jadi negara: sebesar apa, sekaya apa, dan kenapa Jawa sepadat negara besar? | **sudah: L003** (jadwal 2026-12-15) |
| 011 "Benarkah IKN di Tengah Indonesia?" (`idx` d3 2,94) | 7.070 (d3) | Di mana sebenarnya "tengah" Indonesia, dan kenapa ibu kota dipindah ke sana? (hati-hati nada politik) | kandidat |
| 019 "Gunung Api Terbanyak Ternyata Bukan di Pulau Jawa" (lonjakan 3x median, `idx` d3 2,37) | 6.962 (2026-12-15) | Di mana sebenarnya gunung api Indonesia, dan seberapa dekat dengan kita? (sebaran, jarak ke kota, sejarah letusan) | **sudah: L004** (jadwal 2026-12-21) |
| L002 (39.726 views pada 2026-12-21; d7 33.185; sekuel) | 39.726 | Calon provinsi baru: mana saja yang diusulkan, apa syaratnya, dan kenapa tertahan? (komentar menyebut Kotawaringin Raya; nada netral) | kandidat |
| 005 "Sabang-Merauke di Eropa" (`idx` d3 2,58) | 4.525 (d3) | Seberapa besar sebenarnya Indonesia? (proyeksi peta, perbandingan antarbenua) | kandidat |
