# Performa video dan pelajaran

Diisi oleh `/analyze-video` (mingguan). `/create-short-video` dan `/create-long-video` tahap 1 membaca bagian "Pelajaran aktif" sebagai hipotesis. Pelajaran berlaku untuk Shorts kecuali ditandai "(panjang)". Keputusan resep ada di `skills/workflow/recipe-short/SKILL.md` (Shorts) dan `skills/workflow/recipe-long/SKILL.md` (video panjang), skor topik di `topics/TOPICS.md`, pengaturan + ciri konten per video di `records/production-log.jsonl`, angka per video di `data/youtube.db`.
Data (publik + privat) disinkronkan otomatis ke `data/youtube.db` oleh `scripts/yt-sync.mjs`; ringkasan lewat `scripts/yt-report.mjs` (`skills/analyze/data/SKILL.md`). Viewed vs Swiped Away dan CTR thumbnail ditempel user bila diminta (Viewed vs Swiped Away: setiap menilai pembuka).

## Pelajaran aktif
Aturan: maksimal 10 butir; perbarui atau hapus yang usang. Tiap butir diberi tingkat keyakinan dan jumlah video yang mendukungnya.
**Status data (2026-12-07): d3 lengkap 14 Short baru (001, 002, 004-015) + 2 video lama; video panjang baru 1. Pelajaran HIPOTESIS kecuali disebut lain.** Jangan menyimpulkan dari kurang dari 5 video.

- H1 (rendah, `idx` d3): topik yang meledak = pemekaran provinsi (007: 10,5; sekuel 025: 2,0), globe "kalau" (023: 2,0), "Jawa jadi negara" (006: 5,1), IKN di tengah? (011: 2,9), skala Sabang-Merauke (005: 2,6), gunung api (019: 2,4). Pilar saja tidak menjelaskan: sekuel di pilar yang sama bisa jatuh (008: 0,6; 014: 0,6).
- H2 (sedang, 14 video): **durasi 31-36 dtk menaikkan % rata-rata ditonton** (K1 median 90% vs K0 74%), pengaruhnya ke pembuka belum diketahui (angka Studio belum ada untuk K0). Durasi bukan satu-satunya: K3 berdurasi sama tetapi median 80%.
- H3 (sedang, 14 video): d3 ditentukan feed Shorts (92-96% trafik); pencarian 2-6% (ekor panjang, nilai di d28). Video lama terlaris 70% dari pencarian, jadi judul berfrasa pencarian tetap dipakai.
- H4 (sedang untuk proksi, rendah untuk polanya; 3 video matang): **pembuka membedakan** hit dan mentok. Viewed vs Swiped Away (Studio, 2026-12-09): 007 77,5% vs 008 55,4% dan 014 56,5%, padahal engagedPct ketiganya 50-55%, jadi engagedPct BUKAN proksi pembuka yang bisa dipercaya (minta angka Studio saat menilai pembuka). Angka awal K3 (umur 1 hari): 016 63,1%, 017 67,3%.
- H5 (rendah): sub per 1.000 views rendah (median K0 0,46, K1 0,35); lebih tinggi di 010, 014, 015 (1,4-1,8) tetapi hanya 2-6 subscriber per video.
- H6 (sedang, 3 video: 007, 010, 013): penutup yang meminta penonton menyebut daerahnya memicu komentar terbanyak (0,1-0,5% views). Pakai untuk topik per provinsi/kabupaten.
- H7 (rendah, bercampur topik dan tanggal): peta layar penuh (009, 012-015) `idx` median 0,43 vs jendela kotak (006-008, 010) 3,49; % ditonton 84% vs 91%. Perlu diuji bersih sebelum disimpulkan. 2026-12-07: user memutuskan peta penuh layar tetap dipakai.
- H8 (panjang, rendah, 2 video): sekitar separuh penonton pergi di menit pertama (L001 dan L002, retensi detik ke-60 sekitar 50%; keduanya jatuh di detik ke-22), setelahnya turun pelan. L002 d7: 45,4% ditonton, 2:31, 33 ribu views dari beranda/browse (63%) dan disarankan (36%). Dugaan sebab: pembuka yang membicarakan video dan awal bab berisi tanggal/daftar nama.
- H9 (sedang, 13 video d3: 001-015 tanpa 003 dan 012): yang memisahkan Short mentok 1-2 ribu dari yang tembus 3 ribu+ adalah % rata-rata ditonton (6 video 3 ribu+: 90-98%; 7 video di bawah 2,2 ribu: 55-84%) (engagedPct tidak membedakan, tetapi lihat H4). Korelasi, bercampur topik dan durasi.
- H10 (sedang, kurva retensi d3): Short lemah 008, 009, 014, 015 kehilangan 36-46 poin antara detik 3 dan 10; yang 3 ribu+ (005-007, 010, 011, 013) hanya 20-30 (pengecualian: 001, lemah dengan 28). Dugaan sebab dari menonton ulang: detik awal diisi pengantar atau layar yang nyaris tidak berubah (014: sapaan ke komentar; 015: tampilan sama). K3 (016-021): median 33 poin walau adegan sudah berganti tiap 4-5 dtk, jadi gerak saja belum cukup.

## Analisis mingguan (terbaru di atas)
Jadwal: sekali seminggu, mencakup jendela yang sudah lengkap di data Analytics dan `analyzed`-nya kosong (Shorts d3/d28, video panjang d7/d28; `node scripts/yt-report.mjs --due`). Karena data Analytics tertinggal 2-3 hari, d3 sebuah Short siap sekitar hari ke-5/6. Analisis pertama: sekitar **2026-11-29/30** (001, 002, 004, lalu 005).

### 2026-12-21
- **Shorts**, d3 baru: 022, 023 (K3), 024, 025 (K4). K3 lengkap 8 video (016-023); K4 baru 2 video.
  - Median K3 (8): `idx` 1,2 (K1 1,65); % ditonton 80% (K1 90%); engagedPct 52%; sub/1k 0,54; views d3 2.468. K4 (2): `idx` 0,84 dan 2,01; % ditonton 85% dan 97%; sub/1k 0,83 dan 0,57.
  - 025 (pemekaran, eksploitasi) 5.295 views, 2,2x median video muda; 023 (globe "kalau", eksplorasi) 4.808 views. 022 (1,3) dan 024 (Nataru, 0,84) biasa. Slot 20.45 lebih tinggi dari 18.45 dua hari berturut-turut (4,8/5,3 ribu vs 2,6/2,4 ribu) tetapi bercampur topik; belum bisa dipisahkan.
  - Viewed vs Swiped Away 022-025: belum ada, pembuka belum bisa dinilai (diminta ke user).
- **Video panjang**: L002 d7 (557 dtk): 33.185 views, sekitar 1.390 jam tonton, 45,4% ditonton, rata-rata 2:31, ret30s 0,77, `dropSec` 22, sub/1k 0,93; trafik beranda/browse 63% + disarankan 36%, pencarian sangat kecil. L001 d7: 217 views, 29%, 1:08. Kenaikan terutama dari distribusi (beranda/browse), bukan dari pencarian.
  - Retensi masih jatuh di detik ke-22 (sama dengan L001): masalah pembuka belum terpecahkan di L002; L003 dan L004 sudah memakai daftar bab + jawaban awal sebelum detik 15.
  - Syarat naik durasi ke 10-14 menit: % ditonton 45%+ terpenuhi (45,4%), rata-rata di atas 3 menit tidak (2:31). Keputusan: durasi tetap 8-10 menit. `idx` L002 belum ada (n=1); L003 d7 belum lengkap.

### 2026-12-15
- **Shorts**, d3 baru: 020, 021. K3 jadi 6 video berdata (016-021), dinilai.
  - Median K3 vs K1: `idx` 0,96 vs 1,65; engaged views 1.053 vs 1.909; % ditonton 80 vs 90%; engagedPct 49 vs 51%; sub/1k 0,73 vs 0,35; turun detik 3-10: 33 vs 29 poin; sisa penonton di akhir 54 vs 65%.
  - Diagnosis: penonton lebih banyak pergi setelah pembuka (sasaran di bawah 30 poin tidak tercapai); 020 (0,46) dan 021 (0,82) di bawah kebiasaan. Selisih `idx` sebagian karena dua lonjakan topik di K1.
  - 016-017 vs 018-021 (aturan pembuka baru, n=2/4): % ditonton 90 vs 78%; terlalu sedikit untuk disimpulkan. Viewed vs Swiped Away 018-021 belum ada: pembuka belum bisa dinilai.
  - Keputusan: penutup loop + kontras kalimat pertama tidak diwajibkan lagi; usulan K4 di resep (menunggu user).
- **Video panjang**: tidak ada jendela baru (L002 d7 belum lengkap; data s.d. 2026-12-12).

### 2026-12-14 (khusus L002, sementara: d7 belum lengkap)
- Publik 27.665 views; Analytics 2026-12-08..11: 7.718 views, sekitar 176 jam tonton, 35,7% ditonton (82 dtk; per hari naik 27% ke 40%), sub/1k 0,5. Trafik: beranda/browse 92%, disarankan 7% (ditonton 307 dtk), pencarian 10 views.
- Retensi: 10 dtk 94%, 20 dtk 76%, 30 dtk 66%, 45 dtk 55%, 60 dtk 51%, 120 dtk 45%, 240 dtk 38%, 420 dtk 28%, 540 dtk 19%. Menit pertama hampir sama dengan L001; yang membaik bagian tengah dan akhir. Tidak ada jurang di pergantian bab.
- Turun tajam detik 15-20 (narator membicarakan isi video) dan 25-45 (awal bab 1: tanggal dan daftar nama). CTR belum ditempel.

### 2026-12-14
- **Shorts**, d3 baru: 016-019 (4, K3). 020-023 belum lengkap (data Analytics s.d. 2026-12-11).
  - Median 016-019 vs K1: % ditonton 90 vs 90%, engagedPct 52 vs 51%, sub/1k 0,54 vs 0,35, `idx` 1,35 vs 1,65.
  - 019 (gunung api) lonjakan: `idx` 2,37, % ditonton 106%, engagedPct 42% (bukan ukuran pembuka, H4).
  - Keputusan: K3 baru 4 video berdata (< 5): tidak ada perubahan label. Viewed vs Swiped Away 018 dan 019 belum ditempel: pembuka belum bisa dinilai.
- **Video panjang**: L002 d3: 3.321 views, 30,2% ditonton (rata-rata 53 dtk), beranda/browse (`SUBSCRIBER`) 96%. Publik 2026-12-14: 27.642 views. d7 belum lengkap (sementara 35,7%, 82 dtk), jadi durasi tetap di rentang L002 dan LK1 belum dinilai.

### 2026-12-07
- **Shorts**, d3 baru: 005-015 (11). 003 belum terlihat di API.
  - Median K0 / K1 / K2 (n=4 / 8 / 2): engaged views 1.103 / 1.909 / 652; engagedPct 54,2 / 51,2 / 49,7%; % ditonton 74 / 90 / 65%; sub/1k 0,46 / 0,35 / 1,56; `idx` d3 - (hanya 005: 2,58) / 1,65 / 0,51.
  - Diagnosis: pembuka tetap titik bocor (engagedPct tidak bergerak). K1 menang di isi (% ditonton +16 poin). K2 awalnya lebih lemah (jatuh di detik 5-8, loop tidak terjadi), baru 2 video.
  - Anomali 012: 26 views, hanya 12% dari feed Shorts (praktis tidak didistribusikan); sebab tidak diketahui.
  - Keputusan: K1 tetap [hipotesis] (K0 baru 4 video, `idx` K0 tidak ada), durasi 33-37 dtk jadi nilai aktif. K2 lanjut sampai 5+ video (kemudian ditutup di 015 pada hari yang sama atas keputusan user; K3 mulai 016). Gaya referensi: 007 dan 005.
- **Video panjang**: L001 d7: 217 views, sekitar 4,1 jam tonton, 29% ditonton, retention30s 0,71, `dropSec` 22, trafik sub 72% / disarankan 21% / pencarian 4%, 0 subscriber. `idx` kosong (n=1). LK1 belum mulai (L002 belum dibuat).

### 2026-11-30 (analisis pertama)
- **Shorts**, d3 lengkap: 001, 002, 004 (K0). Belum lengkap: 005-011 (7 jendela; data Analytics s.d. 2026-11-27). 003 belum terlihat di API.
  - K0 median d3: views 1.825, engaged views 954, engagedPct 53,7%, % ditonton 72,9%, earlyRetention 1,17, sub/1k 0,47, trafik feed Shorts 96% / pencarian 3%. `idx` kosong (baseline n<5).
  - Diagnosis: K0 di bawah ambang promosi (% ditonton 70%+ hanya tipis); pembuka rata (engagedPct 52-58%). Lonjakan sebenarnya ada di K1: 007 (23.811 views, 13x median hari ke-2) dan 006 (11.027, 6x), keduanya 31-32 dtk dengan % ditonton 89-95% (data d3 belum lengkap).
  - Keputusan: tidak ada perubahan label resep (K0 = baseline, K1 belum 5 d3). Gaya referensi belum diisi (butuh `idx`); 007 tetap "gaya referensi sementara" untuk eksploitasi. searchDemand 001/002/004 = rendah.
- **Video panjang**: L001 d7 belum lengkap (lengkap setelah data 2026-12-04); 116 views di hari ke-2.

## Jadwal awal K0 (sebelum sistem mingguan)
**Arsip, sudah digantikan** (2026-11-28): jadwal analisis sekarang otomatis dari `node scripts/yt-report.mjs` (jendela lengkap di data Analytics, sekitar hari ke-5/6 untuk d3). "Viewed vs Swiped Away" di catatan per video di bawah sekarang opsional; proksinya `engagedPct` + `earlyRetention`.
| Video | Upload | Analisis 1 (hari ke-3/4: Shorts bisa naik sampai hari ke-4) | Analisis 2 (sekitar hari ke-28: dorongan algoritma meluruh sekitar 28-30 hari) |
|---|---|---|---|
| 001 Top 5 Provinsi Penduduk Terbanyak [zDx3ss62WdE] | 2026-11-25 | 2026-11-28/29 | sekitar 2026-12-23 |
| 002 Kepadatan Provinsi [CVpQYLpZKEQ] | 2026-11-25 | 2026-11-28/29 | sekitar 2026-12-23 |
| 003 Jawa Muat Berapa Kali | belum terlihat di API per 2026-11-26 (isi tanggal saat tayang) | hari ke-3/4 setelah tayang | sekitar hari ke-28 |
| 004 Total Bobotoh Persib [ecypH7HcFM8] | 2026-11-25 | 2026-11-28/29 | sekitar 2026-12-23 |
| 005 Sabang–Merauke di Eropa | belum diupload (isi tanggal saat upload) | hari ke-3/4 setelah upload | sekitar hari ke-28 |

Catatan 2026-11-26: `/analyze-video` dijalankan saat umur 0,8-0,9 hari, ditunda atas keputusan user. Angka API hari ke-1 (hanya acuan, belum dianalisis): 001 1.308 views (like 1,1%), 002 1.607 views (like 1,1%), 004 1.379 views (like 1,7%, komentar 0,29%). Subscriber 99 ke 101. Ketiganya tayang di hari yang sama, jadi saling bersaing di feed penonton yang sama; perhitungkan saat membandingkan.

## Video panjang (terbaru di atas)
Satu blok singkat per video panjang (`L00N`, tiap 3 hari): Short sumber, yang diuji (kelompok LKn), yang dilihat di d7/d28.

### L004 Berapa Juta Orang Tinggal di Kaki Gunung Api Indonesia? (8:22)
- Tayang: Senin 2026-12-21 19.00 WIB (terlambat dari jadwal 2026-12-18). Short sumber: 019.
- Diuji (LK1, paket L003 dilanjutkan): daftar bab + transisi + baris terkunci + 2 tebakan + vignette; selingan non-peta sekitar 25%; topik data resmi baru (Smithsonian GVP, NOAA).
- Yang dilihat d7/d28: retensi detik 20/45/60, % ditonton dan rata-rata durasi (bandingkan L002 dan L003), retensi di tiap pergantian bab, bertahan sampai rahasia dibuka, CTR thumbnail A, trafik pencarian (topik gunung api).

### L003 Kalau Tiap Pulau Indonesia Jadi Negara, Siapa Paling Kuat? (8:12)
- Tayang: Selasa 2026-12-15 19.00 WIB. Short sumber: 006.
- Diuji (LK1 + tambahan dari user): daftar bab selesai sebelum detik 45 dengan jawaban mengejutkan di awal, transisi bab, baris rahasia terkunci, tebakan per bab, tampilan cerah + vignette. Selingan non-peta sekitar 16% (sasaran resep sekitar 25%).
- Yang dilihat d7/d28: retensi detik 20/45/60 (L002: 76%, 55%, 51%), % ditonton dan rata-rata durasi (L002 sementara: 35,7%, 82 dtk), retensi di tiap pergantian bab, bertahan sampai rahasia dibuka, CTR thumbnail A.

### L002 Dari 8 Jadi 38 Provinsi: Apakah Pemekaran Bikin Daerah Maju? (9:17)
- Tayang: Selasa 2026-12-08 19.00 WIB (dimajukan user dari 2026-12-12). Short sumber: 007 (idx d3 10,45).
- Diuji (LK1, sebagai satu paket vs L001): adegan + kamera seperti Shorts (129 adegan), 259 SFX + ambience, selingan non-peta 19,9% (sasaran resep sekitar 25%), pertanyaan-jawaban per bab, voice ElevenLabs tempo campur (rata-rata 2,52 kata/dtk).
- Yang dilihat d7/d28: % ditonton (syarat 45%+ untuk durasi 10-14 menit) dan rata-rata durasi ditonton (di atas 3 menit), retention30s, `dropSec` (L001: 22), sumber trafik (pencarian "pemekaran provinsi"/"38 provinsi"), komentar "daerahmu", sub/1k.

### L001 Kenapa Lebih dari Separuh Orang Indonesia Tinggal di Pulau Jawa? (7:20)
- Tayang: Sabtu 2026-11-28 19.00 WIB (dijadwalkan manual; diubah user dari 2026-12-05). Sehari setelah Short 006 (Jawa jadi negara, topik dekat) dan 007 tayang 2026-11-27: lihat apakah 006 mengalirkan penonton ke L001. Short sumber: video lama Q_wNa5JrUEk "Jumlah Penduduk Tiap Pulau" (19.300 views, 70% dari pencarian).
- Diuji (LK0, baseline): resep video panjang pertama: hook 28 dtk + 5 bab + penutup, voice AI Studio (gemini-3.8-flash-tts, Charon), tempo 2,21 kata/dtk setelah hening dirapatkan, caption per frasa di layar [user], 2 trek musik berganti, sekitar 15 SFX, judul frasa pencarian.
- Yang dilihat d7/d28: CTR impresi (thumbnail B, peta titik + "Kenapa semua di Jawa?"), rata-rata durasi ditonton dan % ditonton, retensi detik ke-30 (hook), titik jatuh retensi per bab (chapter), sumber trafik (pencarian "kenapa pulau jawa padat" vs disarankan), subscriber per 1.000 views, komentar "Jawa atau luar Jawa / pindah ke mana".

## Catatan per batch Shorts (terbaru di atas)
Shorts. Mulai video 006: satu blok singkat per batch harian (2 video: tanggal tayang, video + slot 18.45/20.45 (sampai batch 2026-12-01: 18.45/19.45), kelompok, yang diuji). Blok per video di bawah = kelompok K0 (001-005).

### Batch 2026-12-22: 030 (18.45, eksploitasi) + 031 (20.45, eksplorasi), kelompok K4
- 030 Sabang-Merauke Lebih Lebar dari Seluruh Amerika Serikat (36,1 dtk, indonesia-vs-dunia/perbandingan-dekat, sekuel 005, globe + tiket jarak); 031 Khatulistiwa 40 Ribu Km, Cuma 1.450 Km di Daratan Indonesia (34,9 dtk, wilayah/mitos-vs-data, pita meteran baru). Dibuat 2026-12-21 malam (slot hari itu sudah lewat), tayang besok. Diuji: K4 (kalimat kedua fakta baru, jawaban terkuat di akhir). Voice tidak melewati GATE 2 dan GATE 3 (user minta jalan sampai beres); tempo 031 2,75 karena atempo mentok 1,2.

### Batch 2026-12-20: 028 (18.45, eksplorasi) + 029 (20.45, eksploitasi), kelompok K4
- 028 Kabupaten Terjauh dari Ibu Kota Provinsi (37,2 dtk, wilayah/kamu-di-mana, tata letak rambu + meteran baru); 029 Provinsi Ini Seluas Negara Tunisia dan Nepal (36,7 dtk, indonesia-vs-dunia/perbandingan-dekat, globe, sekuel 005). Diuji: K4 (kalimat kedua fakta baru, jawaban terkuat di akhir). Voice tidak melewati GATE 2 (user minta jalan sampai beres); tempo 029 2,59 karena atempo mentok 1,2.

### Batch 2026-12-17: 026 (18.45, eksploitasi) + 027 (20.45, eksplorasi), kelompok K4
- 026 Gali Lurus dari Kotamu (34,2 dtk, indonesia-vs-dunia/kamu-di-mana, sekuel 023 `idx` 2,04 dengan kota dari komentar, globe 3D); 027 Bogor Bukan Juara Hujan (35,8 dtk, wilayah/mitos-vs-data, topik iklim baru, momen musim hujan, tabung penakar).
- Diuji (K4): kalimat kedua langsung fakta baru + jawaban terkuat ditahan sampai akhir. Naskah disetujui user; voice (Whisper + QA, belum didengar manusia) dan tampilan diputuskan Claude [user: "selesaikan sampai beres"]. Tempo 2,80 dan 2,76 (atempo mentok 1,2). Kata "Luwu" di 027 terdengar "Lumu" oleh Whisper setelah dibuat ulang.
- Yang dilihat: penonton hilang detik 3-10 (sasaran di bawah 30), % ditonton 88%+, `idx` d3, Viewed vs Swiped Away; komentar nama kota (026) dan daerah (027).

### Batch 2026-12-15: 024 (18.45, eksplorasi) + 025 (20.45, eksploitasi), kelompok K4 (disetujui user)
- 024 Provinsi Paling Diserbu Libur Nataru (35,1 dtk, wilayah/mitos-vs-data, survei Kemenhub 127,78 juta orang, momen Nataru, keluarga gaya baru pin orang); 025 46 Usulan Provinsi Baru (35,2 dtk, sejarah/peringkat, 375 usulan DOB per 1 Juni 2026 Wamendagri, sekuel pemekaran 007 dan L002 yang 32 ribu views).
- Diuji (K4): kalimat kedua langsung fakta/taruhan baru + jawaban terkuat ditahan sampai akhir (024: "Jawa Tengah"; 025: "84 provinsi"), di atas aturan pembuka [user] 2026-12-09. Dibuat tanpa persetujuan per tahap [user, "lanjut hingga beres"]: voice dicek Whisper + QA, belum didengar manusia (nama "Luwu" dibuat ulang dengan ejaan "Lu-wu"). Kredit batch sekitar 573; sisa 7.845 per 2026-12-15 (reset 2027-01-02).
- Yang dilihat: penonton hilang detik 3-10 (K3 median 33, K1 29; sasaran di bawah 30), % ditonton 88%+, `idx` d3 vs K3/K1, Viewed vs Swiped Away; komentar "mudik ke ..." (024) dan nama daerah (025). Catatan: angka 84 provinsi hanya andaian; nama usulan dari berita, bukan daftar Kemendagri.

### Batch 2026-12-12: 022 (18.45, eksploitasi) + 023 (20.45, eksplorasi), kelompok K3 (batch terakhir)
- 022 Gunung Api Terdekat dari Kotamu (34,0 dtk, wilayah/peringkat, sekuel lonjakan 019: 6.718 views di hari ke-2, 3,4x median); 023 Gali Lurus dari Jakarta (34,2 dtk, indonesia-vs-dunia/kalau, hitungan antipode sendiri, globe 3D).
- Dibuat tanpa persetujuan per tahap [user, sedang sibuk]: naskah, voice (dicek Whisper + QA, belum didengar manusia), dan gaya diputuskan Claude. 023 tempo 2,80 (atempo mentok 1,2).
- Yang dilihat: apakah sekuel 022 mengulang lonjakan 019; apakah globe + "kalau" (023) menyaingi peta datar; Viewed vs Swiped Away; komentar nama kota/gunung.

### Batch 2026-12-10: 020 (18.45, eksplorasi) + 021 (20.45, eksploitasi), kelompok K3
- 020 Bencana Musim Hujan 2026 (35,8 dtk, wilayah/peringkat, data semua jenis bencana BNPB per 1 Des, bukan khusus banjir; topik baru); 021 IKN Seluas Apa (36,5 dtk, wilayah/mitos-vs-data, lanjutan 011 dengan "ikn" istilah pencarian terbesar; topik diganti user dari luas provinsi vs negara karena dinilai kurang diminati).
- Diuji selain paket K3: aturan pembuka dan penutup [user] 2026-12-09 (angka akhir di frame 0, hentakan zoom + gerak objek, teks besar, penutup pendek), topik momen (bencana) dan twist "kawasan kota lebih kecil dari Jakarta". Yang dilihat: Viewed vs Swiped Away (pembanding 007 77,5%, 016 63,1%, 017 67,3%, 008 55,4%), turun detik 3-10 di bawah 30 poin, % ditonton 90%+, `idx` d3 vs K1; komentar "provinsiku ... bencana" dan IKN (nada: hanya soal luas). 021: tempo 2,57 (atempo mentok 1,2) jadi tidak sama dengan 016-020 (2,8). Data 020 dari kutipan media (Dataloka.id); kata "bencana" dipakai, bukan "banjir".

### Batch 2026-12-09: 018 (18.45, eksploitasi) + 019 (20.45, eksplorasi), kelompok K3
- 018 Penduduk Paling Meledak sejak 1971 (34,7 dtk, penduduk/peringkat); 019 Gunung Api per Pulau (34,0 dtk, wilayah/mitos-vs-data). Latar terang [user].
- Diuji selain paket K3 (belum masuk resep): kontras di kalimat pertama, angka akhir di frame 0, hentakan zoom + gerak objek di detik pertama, teks besar. Yang dilihat: Viewed vs Swiped Away (pembanding: 007 77,5%, 016 63,1%, 017 67,3%, 008 55,4%), turun detik 3-10 di bawah 30 poin, % ditonton 90%+. Penutup 019 panjang dibiarkan [user].

### Batch 2026-12-08: 016 (18.45, eksplorasi) + 017 (20.45, eksploitasi), kelompok K3 (paket baru)
- 016 Penduduk Disebar Rata (33,7 dtk, penduduk/kalau pertama kali, BPS proyeksi 2026, titik penduduk berpindah, tema gelap); 017 Provinsi Pulau Terbanyak (33,7 dtk, wilayah/mitos-vs-data pola 011, seri "Provinsimu Ternyata...", 1 titik = 1 pulau).
- Diuji (K3): pembuka frame-0 + penutup loop, tempo 2,85 (017 mentok atempo 1,2 = 2,80), adegan tiap 4-5 dtk, 16-17 SFX, peta penuh layar. Yang dilihat: engagedPct (target 60%+), earlyRetention, % ditonton, `idx` d3 vs K1; komentar "pindah ke ..." dan "provinsiku ... pulau"; sub/1k dari seri.

### Batch 2026-12-01: 014 (18.45, eksploitasi) + 015 (19.45, eksplorasi), kelompok K2 (pembuka)
- 014 Provinsimu Jadi Negara bag. 2 (33,2 dtk, penduduk/perbandingan-dekat, menjawab komentar 010 "Banten/Riau/NTB/Sumut/Kepri mana?", peta dunia layar penuh + cap visa); 015 Merauke Pagi, Sabang Gelap (35,2 dtk, wilayah/perbandingan-dekat, hitungan sendiri NOAA, garis siang-malam + jam 3 zona + pita waktu, tema gelap ke terang).
- Diuji (K2): pembuka frame-0 tanpa fade-in dengan kalimat klaim/kontras + penutup loop, peta layar penuh [user]. Yang dilihat: engagedPct (target 60%+) dan earlyRetention vs K1 dan 012-013; % ditonton (loop: 100%+); komentar daerah ("provinsiku...", "di kotaku terbit jam..."). Slot dirotasi (eksploitasi di 18.45).

### Batch 2026-11-30: 012 (18.45, eksplorasi) + 013 (19.45, eksploitasi), kelompok K1 (penutup)
- 012 Satu Provinsi Punya 326 Bahasa (34,4 dtk, budaya-komunitas/peringkat, Badan Bahasa); 013 Kabupaten/Kota Terbanyak (32,8 dtk, wilayah/peringkat, pola 007 + komentar "kamu dari mana", Kepmendagri 2025).
- Diuji: K1 durasi pendek + tempo 2,4; **eksperimen [user]: peta layar penuh + animasi melayang di atas peta** (negara tetangga + graticule, kartu/rambu menempel ke peta), menggantikan jendela peta kotak 1000x580 di kedua video (013 menyimpang dari tata letak gaya referensi 007). Yang dilihat: engagedPct/earlyRetention 012-013 vs Short kotak (006-008, 010) dan % ditonton; komentar "bahasaku..." dan "kabupatenku...". Penilaian per kelompok: bila diteruskan, layar penuh jadi variabel K2.

### Batch 2026-11-29: 010 (18.45, eksploitasi) + 011 (19.45, eksplorasi), kelompok K1
- 010 Kalau Provinsimu Jadi Negara (34,5 dtk, penduduk/perbandingan-dekat, sekuel gabungan lonjakan 006 + pola komentar 007 "aku lahir di...", gaya referensi sementara 007, boarding pass + peta dunia); 011 Benarkah IKN di Tengah Indonesia? (35,3 dtk, wilayah/mitos-vs-data pertama, hitungan sendiri, tata letak baru lensa bundar).
- Diuji (K1): durasi pendek, sekarang 34-35 dtk; **tempo turun ke 2,4 kata/dtk [user]** mulai batch ini (006-009 sekitar 2,65), jadi K1 terbagi dua sub-kelompok tempo. Yang dilihat: apakah 010 mengulang lonjakan 006/007 (komentar "provinsiku setara..."), apakah IKN + mitos-vs-data dicari orang (searchDemand tinggi), retensi vs 006-009 dengan tempo lebih lambat. Slot dirotasi (eksploitasi di 18.45).

### Batch 2026-11-28: 009 (18.45, eksplorasi) + 008 (19.45, eksploitasi), kelompok K1
- 009 UMP 2027 Jakarta vs NTT (34,6 dtk, pilar ekonomi, perbandingan-dekat, momen penetapan UMP; menguji ulang H1 "ekonomi kalah laku"; tata letak baru peta layar penuh + slip gaji); 008 Provinsi Termuda (33,2 dtk, sekuel lonjakan 007: sejarah/peringkat, gaya referensi sementara 007, frasa pencarian "provinsi termuda di indonesia").
- Diuji (K1): durasi pendek sekitar 33-35 dtk vs K0 42-55 dtk. Yang dilihat: apakah sekuel 008 mengulang lonjakan 007; apakah ekonomi + momen (009) menyaingi pilar penduduk/sejarah; pencarian "ump 2027"; komentar "provinsiku lahir..." dan "UMP provinsiku naik...". Slot dirotasi dari 2026-11-27 (eksplorasi di 18.45). Tayang di hari yang sama dengan L001 (19.00).

### Batch 2026-11-27: 006 (18.45, eksploitasi) + 007 (19.45, eksplorasi), kelompok K1 (dimajukan user dari 2026-11-28)
- 006 Kalau Pulau Jawa Jadi Negara (31,1 dtk, penduduk/perbandingan-dekat, mirip video terlaris "penduduk tiap pulau"); 007 Dari 8 Jadi 38 Provinsi (31,6 dtk, pilar sejarah pertama, peringkat).
- Diuji (K1): durasi pendek sekitar 31 dtk (target 33-37, tempo cepat membuatnya lebih pendek) vs K0 42-55 dtk. Yang dilihat: % rata-rata ditonton (harapan di atas K0, ada loop?), engagedPct, views d3 eksploitasi vs eksplorasi, komentar tebakan Sumatera (006) dan "provinsiku pecahan dari..." (007), sumber trafik pencarian (judul memakai frasa "penduduk pulau jawa", "pemekaran provinsi").

### 005 Sabang–Merauke di Eropa (42,5 dtk)
- Status: tayang 2026-11-26 [TBPLxGGxUeo], 1.490 views di umur 0,7 hari (laju tercepat sejauh ini), belum dianalisis.
- Hal yang diuji: topik wilayah/geografi (H1) dengan format **overlay skala/penggaris** antarbenua, bukan peringkat (H2 tidak dipakai, jadi pembanding); pembuka visual langsung (globe Eropa + penggaris berhenti di "?") dengan pertanyaan "sampai mana?"; **voice tempo cepat** (speed 1,15 + atempo 1,1, jeda antar segmen 0,12 dtk; preferensi user) dibanding 001-004 yang lebih lambat; durasi lebih pendek (42,5 dtk); penutup ajakan komentar "barat atau timur?"; gaya terang atlas + globe 3D berputar.
- Yang dilihat nanti: Viewed vs Swiped Away dibanding 001-004 (apakah pembuka visual + tempo cepat menahan lebih banyak), % rata-rata ditonton (durasi pendek + tempo cepat: harapan di atas 80%, cek ada loop), titik jatuh retensi (saat globe pindah ke AS/Australia?), jumlah komentar dan isinya (kota asal/barat-timur), sumber trafik, subscriber didapat.

### 004 Total Bobotoh Persib (52,6 dtk)
- Status: tayang 2026-11-25 [ecypH7HcFM8], d3 dianalisis 2026-11-30 (lihat "Analisis mingguan").
- Hal yang diuji: topik olahraga/komunitas (bukan data wilayah murni) untuk H1; format perbandingan klaim vs data BPS (H2, bukan peringkat); pembuka tanpa angka ("tidak ada yang tahu pasti") dan penutup ajakan komentar; judul berformat klaim ("Klaimnya 22 Juta") dengan catatan jujur klaim klub bukan survei; voice ElevenLabs eleven_v4; gaya papan skor LED gelap.
- Yang dilihat nanti: Viewed vs Swiped Away dibanding 001-003, % rata-rata ditonton, titik jatuh retensi (sebelum atau sesudah stempel "klaim klub"), jumlah komentar (ajakan komentar) dan isinya (angka tandingan, sumber lain, protes soal "klaim"), sumber trafik (apakah komunitas Bobotoh/Persib membagikan), subscriber didapat.

### 003 Pulau Jawa Muat Berapa Kali (44,7 dtk)
- Status: dikemas ke D:, menunggu upload.
- Hal yang diuji: topik wilayah/pulau di luar tema penduduk (H1) dengan format hitung mundur perbandingan (H2, ketiga kalinya setelah 001 dan 002); pembuka pernyataan mengejutkan ("satu provinsi lebih luas dari seluruh Jawa") + kontras dengan 56% penduduk; voice laki-laki ElevenLabs Putra (001 dan 002 memakai Kore perempuan, jadi suara berbeda); durasi lebih pendek (44,7 dtk vs 48,6 dan 55); gaya cetak biru.
- Yang dilihat nanti: Viewed vs Swiped Away dibanding 001 dan 002, % rata-rata ditonton, titik jatuh retensi (apakah bertahan sampai Kalimantan nomor 1), sumber trafik, subscriber didapat, komentar soal "luas wilayah vs daratan" atau pertanyaan kenapa Papua tidak nomor satu.

### 002 5 Provinsi Terpadat (kepadatan per km2) (48,6 dtk)
- Status: tayang 2026-11-25 [CVpQYLpZKEQ], judul "5 Provinsi Terpadat di Indonesia (Jakarta Jauh di Atas Semuanya!)", d3 dianalisis 2026-11-30 (lihat "Analisis mingguan").
- Hal yang diuji: pembuka kontras angka (16.165 vs 5) langsung di detik pertama (001: pembuka pelan), format hitung mundur peringkat (H2) dengan topik berbeda, caption per kata dan musik tipis (001 tanpa keduanya, jadi variabel bercampur), gaya terang 2D vs gelap 3D.
- Yang dilihat nanti: Viewed vs Swiped Away dibanding 001, % rata-rata ditonton, titik jatuh retensi (apakah penonton bertahan sampai nomor 1), sumber trafik, subscriber didapat, komentar soal "kepadatan vs jumlah penduduk".

### 001 Top 5 Provinsi Penduduk Terbanyak (55 dtk)
- Status: tayang 2026-11-25 [zDx3ss62WdE], d3 dianalisis 2026-11-30 (lihat "Analisis mingguan").
- Hal yang diuji: pembuka 4 dtk pelan ("280+ juta" + peta melayang), sorotan peta 3D "kertas bertumpuk", tanpa caption dan tanpa musik, ada 6 SFX. Judul upload "penduduk terbanyak" sedangkan overlay/narasi memakai kata "terpadat".
- Yang dilihat nanti: Viewed vs Swiped Away (di bawah 60% = hook lemah), % rata-rata ditonton (70%+ = promosi agresif), titik jatuh di grafik retensi, sumber trafik, subscriber yang didapat.

### Baseline video lama (dibuat manual, data API 2026-11-25)
- Q_wNa5JrUEk "Ternyata Segini Jumlah Penduduk Tiap Pulau di Indonesia!" 1:18, 19.228 views, like 2,4%, komentar 0,17%, sekitar 45 views/hari rata-rata sejak tayang (2025-09-27).
- JfyOhgREXSk "5 Kota dengan UMK Tertinggi di Indonesia!" 0:53, 3.354 views, like 2,7%, komentar 0,24%, sekitar 8 views/hari (2025-10-19).
- Total channel: 99 subscriber, 22.576 views, 2 video. Tidak ada upload selama sekitar 13 bulan sebelum 001.
