---
name: recipe-short
description: >-
  Resep aktif Shorts: pengaturan, gaya referensi, antrian eksperimen, aturan keputusan. Baca sebelum merancang Short atau saat analisis.
---

# Resep aktif SHORTS (titik awal setiap Short baru)

**Satu-satunya tempat angka Shorts** (tempo, kata, durasi, jeda, volume, SFX, ritme adegan, model voice). File lain hanya merujuk ke sini. Setelah mengubah angka, jalankan `node scripts/check-rules.mjs`.

Dibaca oleh `/create-short-video` SEBELUM merancang video; diperbarui oleh `/analyze-video` dan oleh masukan user.
**Khusus Shorts (9:16).** Video panjang memakai `skills/workflow/recipe-long/SKILL.md`; resep di file ini tidak berlaku untuk video panjang.
Produksi: **batch 2 video per hari**, tayang **18.45 dan 20.45 WIB**. Setiap video = resep ini + perubahan yang sedang diuji oleh **kelompok eksperimen** (bagian 4).
Topik dan tema: `topics/TOPICS.md`.
Data mentah per video: `records/production-log.jsonl` (satu baris JSON per video, pengaturan + ciri konten; Shorts = `"format": "short"`; metrik di `data/youtube.db`, dibaca lewat `scripts/yt-report.mjs`). Cerita/diagnosis: `records/PERFORMANCE.md`.

Label asal tiap pengaturan:
- **[user]** = keputusan/preferensi user, langsung berlaku tanpa menunggu data. Hanya diubah bila user minta.
- **[terbukti N]** = didukung data di N video (aturan keputusan di bawah).
- **[hipotesis]** = pilihan sementara, belum ada data cukup.

## 1. Identitas tetap (tidak diuji, tidak diubah tanpa izin user)
- Watermark `<Watermark />` kiri atas, opacity 0,4 **[user]**. Thumbnail tanpa watermark **[user]**.
- Bahasa Indonesia, nada narator penasaran dan santai, angka resmi diverifikasi, **sumber data tampil di akhir** **[user]**.
- Struktur: hook pertanyaan/kontras di detik pertama, isi, penutup ajakan komentar **[hipotesis]**.
- 1080x1920, 30 fps, di bawah 60 detik.

## 2. Pengaturan yang dioptimalkan oleh data
Baris berlabel [hipotesis] adalah titik awal untuk video eksploitasi. Video eksplorasi boleh menyimpang di topik dan format isi; variabel kelompok eksperimen (bagian 4) mengalahkan baris [hipotesis] di tabel ini, tidak mengalahkan baris [user].
| Dimensi | Nilai aktif | Asal | Diganti terakhir |
|---|---|---|---|
| Tempo voice | **2,85 kata/dtk** setelah dirapatkan (`tighten-voice.mjs` default), jeda antar segmen 0,05 dtk, jeda dalam segmen dipotong dengan `--max-pause=0.15` (terukur masih sekitar 0,27 dtk; sudah termasuk di contoh yang user setujui). Hindari atempo di atas sekitar 1,2 (suara terdengar terjepit) | **[user]** 2026-12-07, dipilih dari contoh dengar 2,55 / 2,70 / 2,85 | 016 |
| Voice | ElevenLabs `eleven_v4`, voice W8aRyPTvOnlcvcu0uYX3, `speed` 1,15, lalu dirapatkan gratis dengan `tighten-voice.mjs` (potong jeda + `atempo` dihitung dari target tempo). Model, voice, dan `speed` dipakai juga video panjang; temponya diatur di resep video panjang | **[user]** 2026-12-08 (ElevenLabs saja) | 005 |
| Durasi | 33-37 dtk, 94-104 kata (pada 2,85 kata/dtk), 5 segmen | [hipotesis] (K1: % ditonton median 90% vs K0 74%) | 006 |
| Hook | visual langsung; angka pembuka boleh sudah dijawab di frame 0, tetapi sisakan jawaban/kejutan lain untuk tengah video | [hipotesis] (005) | 018 |
| Frame pertama dan detik pertama | **Frame 0 sudah menampilkan angka AKHIR** (bukan hitungan dari nol atau "?"), tanpa fade-in termasuk watermark (`fadeInSeconds={0}`). **Di detik pertama ada hentakan zoom kamera + satu gerak objek** yang jelas | **[user]** 2026-12-09 | 018 |
| Teks di layar | **sedikit dan besar**, satu fokus per adegan; jangan menumpuk beberapa panel data sekaligus (catatan sumber/metode boleh kecil) | **[user]** 2026-12-09 | 018 |
| Penutup | **pendek**: satu pertanyaan singkat untuk komentar ("barat atau timur?"), tanpa embel-embel ajakan; kalimatnya utuh (tidak menggantung) walau menyambung ke pembuka | **[user]** 2026-12-09 (pendek); isi pertanyaan [hipotesis] | setelah 019 |
| Format isi | perbandingan yang terasa dekat (overlay/penggaris, kontras angka) | [hipotesis] H2 | 005 |
| Topik | data wilayah/penduduk Indonesia | [hipotesis] H1 (2 video lama) | - |
| Tema | **latar selalu terang/cerah**, juga untuk video eksplorasi dan topik malam; tanpa latar gelap | **[user]** 2026-12-09 | setelah 017 |
| Jenis peta | bebas (2D datar, 3D miring, globe). Video eksplorasi tidak boleh sama dengan Short sebelumnya; video eksploitasi mengikuti keluarga gaya referensi, jadi boleh sama | belum diuji | - |
| Tata letak peta | **peta penuh satu layar** + animasi melayang di atas peta (bukan jendela kotak/panel terpisah) | **[user]** 2026-12-07 (tetap, bukan eksperimen lagi) | 012 |
| Gerak kamera | **tiap adegan berbeda** agar penonton tidak jenuh, tetap map animation: menukik/zoom in, geser menyusuri pulau, putar, miring 3D, mundur memperlihatkan luas, dsb. Pilihan gerak bebas ditentukan Claude; dua adegan berurutan tidak memakai gerak yang sama. **Pergantian adegan tiap 4-5 dtk**: naskah tetap 5 segmen, satu segmen boleh berisi beberapa adegan | **[user]** 2026-12-07 (disetujui dari demo "100 orang") | 016 |
| Caption | per kata, tengah bawah (y sekitar 1400), putih stroke gelap, sorot kuning | [hipotesis] (002-005) | 002 |
| Musik | `calm-explainer-01`, **volume 0,20** (tulis `volume={0.2}` di `<Music>`; 0,10 pernah dicoba dan hampir tidak terdengar di HP). Voice tetap harus jelas di atas musik: cek dengar di HP/speaker kecil | **[user]** 2026-11-27 | 008 |
| SFX | 12-18 cue (mengikuti adegan tiap 4-5 dtk): whoosh tiap pindah kamera, pop untuk label, impact di hentakan pembuka atau klimaks, sting di penutup | [hipotesis] | 005 |
| Judul | pertanyaan/klaim + angka atau tempat yang dikenal, maks sekitar 60 karakter | [hipotesis] | 005 |
| Jadwal upload | **2 video/hari, 18.45 dan 20.45 WIB, tayang HARI ITU JUGA** (batch dibuat dan tayang di hari `/create-short-video` dijalankan, user 2026-11-28) (dijadwalkan di YouTube Studio; tanggal+jam ditulis di `metadata.md`); slot dicatat di log (`uploadSlot`) | **[user]** 2026-12-07; Claude boleh mengusulkan jam lain dari data, user yang memutuskan | - |
| Ekspor | `.mp4`, `.srt` (bahasa Indonesia), `thumbnail.png`, `metadata.md` ke `D:\Hamdan\Contents\algobyte-explore\videos\short\NNN-nama\` | **[user]** 2026-11-27 | - |

## 3. Gaya visual: referensi dari data + variasi
- **Selalu map animation** (peta sebagai visual utama; boleh dicampur grafik lain). Di dalam itu, gaya yang benar-benar baru selalu boleh **[user]**.
- **Tiga lapis gaya** (dicatat terpisah di log `visual`):
  - **Keluarga gaya** = jenis peta, tema, cara reveal. Gerak kamera TIDAK termasuk: bebas dan berbeda tiap adegan [user], juga di video eksploitasi.
  - **Tata letak** (`visual.layout`) = susunan layar: susunan di atas peta penuh layar: letak dan bentuk judul, panel/kartu angka, label, papan, caption. Peta sendiri selalu penuh satu layar.
  - **Kulit** = palet + pasangan font + elemen khas (dekorasi).
- **Pembagian per batch [user 2026-11-27]**, sejalan dengan topik di `topics/TOPICS.md` bagian 3:
  - **Video eksploitasi** mengikuti data: memakai **keluarga gaya dari gaya referensi** terbaik (tabel di bawah; tata letak tetap peta penuh layar). Selama tabel masih kosong, ambil dari Short dengan `idx` d3 tertinggi sejauh ini (`node scripts/yt-report.mjs --table --format=short`) dan tulis "gaya referensi sementara: NNN" di GATE 1.
  - **Video eksplorasi** bereksperimen dengan gaya: **keluarga gaya ATAU tata letak baru** yang belum pernah dipakai (tetap map animation).
- **Semua Short memakai peta penuh layar [user 2026-12-07]**, mengalahkan tata letak gaya referensi (jendela kotak di tabel tidak dipakai lagi). Aturan variasi tata letak di bawah dinilai dari susunan di atas peta (judul, panel, kartu, caption).
- **Gaya referensi:** video yang views/retensinya jauh di atas median (aturan bagian 5) masuk tabel di bawah. Video eksperimen gaya yang menang (eksplorasi) juga bisa naik jadi gaya referensi.
- **Variasi tata letak [user 2026-11-27]:** tata letak 2 video dalam satu batch wajib berbeda, dan video eksplorasi tidak boleh memakai tata letak yang sama dengan Short mana pun dalam 10 video terakhir. Catatan tata letak di `skills/animation/video-build/SKILL.md` adalah contoh teknik, BUKAN template untuk disalin. Batasan tetap yang berlaku untuk semua tata letak: area watermark kiri atas, sekitar 15-20% bawah layar dan sisi kanan tertutup UI Shorts (jangan taruh teks penting di sana), caption tidak menimpa teks lain.
- **Kulit visual wajib beda dari 10 Short terakhir**, termasuk video eksploitasi yang meniru gaya referensi: kombinasi palet + pasangan font + elemen khas tidak boleh sama dengan salah satu dari 10 Short terakhir (`node scripts/recent-styles.mjs`). Dalam satu batch harian, 2 video berbeda kulitnya.

| Gaya referensi | Dari video | Alasan (angka) | Dipakai lagi di |
|---|---|---|---|
| Jendela peta kotak tengah (1000x580) + panel bawah, peta 2D terang | 007 | `idx` d3 10,45, engagedPct 54,7% (median 52,2%), % ditonton 92,5% | 008, 010 |
| Jendela globe tengah + grafik batang header, terang | 005 | `idx` d3 2,58, engagedPct 54,6%, % ditonton 96,2% | - |

## 4. Antrian eksperimen (per KELOMPOK, bukan per video)
Dengan 2 video/hari, hasil hari ke-3 sebuah video baru ada setelah sekitar 6 video berikutnya dibuat. Karena itu satu eksperimen = **1-2 variabel yang sama untuk satu kelompok 6-8 video (3-4 hari)**, dibandingkan dengan kelompok sebelumnya; diputuskan di analisis mingguan.
Topik/pilar boleh berbeda di dalam kelompok (dicatat di log), tetapi variabel yang diuji harus konsisten di seluruh kelompok.

| Kelompok | Video | Yang diuji | Pembanding | Metrik utama | Status |
|---|---|---|---|---|---|
| K0 | 001-005 | campuran (variabel bercampur; tempo cepat mulai 005) | - | baseline | d3 lengkap 4 video (001, 002, 004, 005; 2026-12-07): median engaged views 1.103, engagedPct 54,2%, % ditonton 74%, sub/1k 0,46; 003 belum terlihat di API |
| K1 | 006-013 (mulai 2026-11-27, produksi selesai 2026-11-30) | durasi pendek: target 33-37 dtk (80-85 kata, 5 segmen), hasil sejauh ini sekitar 31 dtk karena tempo cepat; vs 42-55 dtk | K0 | % rata-rata ditonton, engagedPct | produksi selesai (006-013); 012-013 juga eksperimen layar penuh [user]; dinilai 2026-12-07 (8 d3): % ditonton 90% vs 74%, engaged views 1.909 vs 1.103, engagedPct 51% vs 54%, `idx` K0 tidak ada; tetap [hipotesis] |
| K2 | 014-015 (disetujui user 2026-11-30) | **pembuka frame-0 + penutup loop**: (1) frame 0 sudah "jadi": teks besar 3-6 kata + peta sudah bergerak, TANPA fade-in; kalimat pertama = kontras/klaim ("Papua: 326 bahasa. Jawa Tengah: 2."), pengantar pindah ke detik ke-2; (2) kalimat penutup menyambung ke kalimat pembuka (loop). Tetap: durasi 33-37 dtk, tempo 2,4 [user], peta layar penuh + animasi melayang [user] | K1 (006-013) | engagedPct (target 60%+) dan earlyRetention; % ditonton (loop: target 100%+); `idx` d3 | **ditutup di 015 tanpa kesimpulan** [user 2026-12-07]: d3 engagedPct 52/47%, % ditonton 55/75%, `idx` 0,59/0,43; n=2 |
| K3 | 016-023 (disetujui user 2026-12-07) | **paket baru**: pembuka frame-0 (frame 0 sudah jadi: teks besar 3-6 kata + peta sudah bergerak, tanpa fade-in termasuk watermark `fadeInSeconds={0}`; kalimat pertama = kontras/klaim) + penutup loop (kalimat penutup menyambung ke pembuka), tempo 2,85, peta penuh layar, adegan berganti tiap 4-5 dtk, SFX 12-18. Tetap: durasi 33-37 dtk | K1 (006-013) | Viewed vs Swiped Away (patokan selisih di bagian 5); % ditonton (loop: target 100%+); `idx` d3 | dinilai 2026-12-15 (6 d3: 016-021): **lebih buruk dari K1** (`idx` 0,96 vs 1,65; % ditonton 80 vs 90%; sub/1k 0,73 vs 0,35); pembuka belum bisa dinilai. 022-023 menyusul (dinilai 2026-12-21: K3 8 video, median `idx` 1,2 vs K1 1,65; % ditonton 80%; tetap di bawah K1); 018+ memakai aturan pembuka [user] 2026-12-09 |
| K4 | 024- (disetujui user 2026-12-15) | kalimat kedua langsung fakta/taruhan baru; jawaban terkuat ditahan sampai 5 dtk terakhir | K3 (016-023) dan K1 | turun detik 3-10 (di bawah 30 poin), % ditonton (88%+), `idx` d3, Viewed vs Swiped Away | berjalan (024-025 diproduksi 2026-12-15, d3 2026-12-21: `idx` 0,84 dan 2,01, % ditonton 85% dan 97%; 026-027 diproduksi 2026-12-17; 028-029 2026-12-20; 030-031 dibuat 2026-12-21, tayang 2026-12-22). Belum ada 5 d3, jadi tetap hipotesis |
Keputusan K3 (2026-12-15): **penutup loop dan kalimat pertama kontras tidak lagi diwajibkan**. Tempo, peta, adegan tiap 4-5 dtk, latar, dan aturan pembuka tetap (semua [user]); SFX 12-18 tetap karena mengikuti ritme adegan itu.
Kelompok berikutnya (**K4, disetujui user 2026-12-15**): (1) kalimat kedua langsung fakta/taruhan baru, (2) jawaban terkuat ditahan sampai 5 dtk terakhir. Metrik: turun detik 3-10 di bawah 30 poin (K3 33, K1 29), % ditonton 88%+, `idx` d3, Viewed vs Swiped Away.
Catatan K3: berbeda dari K1 di banyak hal sekaligus (melebihi aturan 1-2 variabel), jadi dinilai sebagai **satu paket**; pengaruh tiap bagian tidak bisa dipisahkan. Selama K3 berjalan, Claude tidak mengubah isi paket; perubahan hanya atas keputusan user. Sejak 018 ada latar terang dan aturan pembuka [user] 2026-12-09 (bagian 2), jadi saat menilai K3 **pisahkan 016-017 dari 018-023**. Penutup `kamu-di-mana` (H6) dipakai untuk topik per provinsi; tema per provinsi dikemas sebagai **seri bernama tetap** (mis. "Provinsimu Ternyata...") untuk sub per 1.000 views (H5).
Usulan di luar produksi (dikerjakan user saat upload, disetujui 2026-11-30): pasang **"video terkait"** di tiap Short (Short sejenis dalam seri atau L001); **balas komentar dengan Short** (stiker komentar) untuk pertanyaan penonton yang bisa dijadikan video; unggah ulang paket yang sama ke **TikTok dan Instagram Reels**.
Ide kelompok berikutnya: judul pertanyaan vs judul angka; slot jam (otomatis terukur dari `uploadSlot`).

## 5. Aturan keputusan (dijalankan oleh `/analyze-video`)
**Metrik utama Shorts [2026-11-28]: engaged views d3 sebagai `idx`** (dibagi median 20 Short sebelumnya di jendela yang sama, `skills/analyze/data/SKILL.md` bagian 3), pengaman: subscriber per 1.000 views. Metrik diagnosis (menjelaskan sebab): **pembuka** = Viewed vs Swiped Away dari Studio, selalu diminta saat menilai pembuka [user 2026-12-09]; `engagedPct` bukan penggantinya, `earlyRetention` (retensi di 10% durasi) hanya petunjuk tambahan; **isi** = % rata-rata ditonton + `dropSec`; sumber trafik, komentar. Bandingkan antar kelompok dengan metrik pembuka yang SAMA jenisnya. Data: `node scripts/yt-report.mjs --due` / `--table`.
- Bandingkan **median kelompok** dengan median kelompok sebelumnya (minimal 5 video berdata per kelompok; kurang dari itu tetap [hipotesis]).
- Kelompok yang diuji **lebih baik** bila median `idx` d3 naik 0,25 atau lebih dibanding kelompok pembanding DAN subscriber per 1.000 views tidak turun. Metrik diagnosis menjelaskan sebabnya (patokan selisih berarti: metrik pembuka +5 poin, % ditonton +8 poin); diagnosis yang membaik tanpa `idx` naik tetap [hipotesis]. Bila lebih baik: label naik ke [terbukti 1]. Bila terulang di kelompok lain: [terbukti 2] dan **masuk resep tetap**.
- **Gaya referensi / sekuel topik:** video dengan `idx` d3 2,0 atau lebih DAN Viewed vs Swiped Away tidak di bawah median video yang angkanya tersimpan (belum ada angkanya: minta dulu). Lonjakan di hari 0-7 (`yt-report.mjs` status) cukup untuk sekuel topik, belum untuk gaya referensi.
- **Slot jam:** setelah minimal 2 minggu, bandingkan median `idx` d3 per slot (18.45/20.45; data slot 19.45 sampai video 015 tidak digabung dengan 20.45); usulkan jam lain ke user hanya bila selisihnya konsisten.
- **Lebih buruk** dengan selisih yang sama: kembalikan ke nilai sebelumnya, catat di "Riwayat" sebagai "sudah dicoba, kurang".
- Selisih kecil: tetap [hipotesis], boleh diuji lagi dengan topik lain.
- Masukan user selalu menang atas data; data hanya mengusulkan perubahan, user memutuskan di GATE 1.
- Bandingkan di umur yang sama (d3 dengan d3, d28 dengan d28). Video dalam satu hari saling berebut penonton: bandingkan per kelompok, bukan video satu lawan satu.

## 6. Riwayat perubahan resep (terbaru di atas)
- 2026-12-21: K3 lengkap 8 d3 (016-023): median `idx` 1,2 (K1 1,65), % ditonton 80%, engagedPct 52%, sub/1k 0,54; keputusan 2026-12-15 tidak berubah. K4 baru 2 d3 (024: 0,84, 025: 2,01 = 2,2x median video muda, topik pemekaran): tetap hipotesis, tidak ada perubahan resep. Slot 20.45 lebih tinggi dari 18.45 pada 2 hari (bercampur topik): usulan untuk user, jadwal [user] tidak diubah.
- 2026-12-15: **K3 dinilai, sudah dicoba, kurang** (6 d3 vs 8 d3 K1): median `idx` 0,96 vs 1,65, engaged views 1.053 vs 1.909, % ditonton 80 vs 90%, sub/1k 0,73 vs 0,35. Penutup loop dan kontras kalimat pertama dicabut dari kewajiban. Batas: K1 berisi dua lonjakan topik (006, 007) dan `idx`-nya dibanding baseline K0 yang rendah, jadi selisih `idx` sebagian besar soal topik; turunnya % ditonton tetap ada tanpa keduanya (88 vs 80%). Gaya referensi tidak bertambah (019 `idx` 2,37 menunggu Viewed vs Swiped Away).
- 2026-12-09: **aturan pembuka dan penutup** [user], setelah melihat 018-019: angka akhir di frame 0, hentakan zoom + gerak objek di detik pertama, teks sedikit dan besar, penutup pendek. Dasar: Viewed vs Swiped Away 007 77,5% vs 008 55,4% dan 014 56,5%; **belum diuji hasilnya** (018-019 belum tayang saat diputuskan). Teks penutup 019 yang panjang dibuat sebelum aturan ini. Kontras di kalimat pertama sudah bagian K3; pemilihan topik baru dan kalimat kedua tetap uji coba, belum jadi aturan.
- 2026-12-09: **latar Shorts selalu terang** [user]: menurut user video berlatar gelap di-swipe. Data: Short gelap (001, 004, 015, 016) tidak ada yang melewati 2 ribu views; Viewed vs Swiped Away hanya ada untuk 016 (63,1%, awal), jadi hubungan dengan swipe belum terbukti. Berlaku mulai Short setelah 017; bukan bagian paket K3.
- 2026-12-07: slot kedua Shorts pindah dari 19.45 ke **20.45 WIB** [user], agar dua video tidak terlalu berdekatan. Berlaku mulai 017.
- 2026-12-07: **K2 ditutup di 015, K3 mulai 016** [user]: tempo dan gerak kamera berubah, jadi 014-015 tidak bisa digabung dengan video berikutnya. SFX naik dari 8-14 ke 12-18 cue mengikuti adegan tiap 4-5 dtk.
- 2026-12-07: **peta penuh satu layar jadi aturan tetap** dan **gerak kamera berbeda tiap adegan** [user], setelah melihat demo 30 dtk "Indonesia cuma 100 orang". Diputuskan walau data awal layar penuh lebih lemah (H7, bercampur topik). Layar penuh bukan lagi variabel K2; gerak per adegan berlaku mulai 016.
- 2026-12-07: tempo voice Shorts menjadi **2,85 kata/dtk** [user], dipilih setelah mendengar contoh (ElevenLabs `speed` 1,15 + `atempo` 1,137); jumlah kata menjadi 94-104 agar durasi tetap 33-37 dtk. Menggantikan 2,55 sebelum sempat dipakai di video. Saat menilai K2, pisahkan 014-015 (2,4) dari 016+.
- 2026-12-07: dua aturan yang bentrok diselaraskan [user]: selama K2 peta layar penuh mengalahkan tata letak gaya referensi; jumlah kata 80-85 menjadi 85-92 agar durasi 33-37 dtk tercapai pada 2,55 kata/dtk.
- 2026-12-07: tempo voice Shorts naik dari 2,4 ke **2,55 kata/dtk**, jeda antar segmen 0,12 ke 0,05 dtk, jeda dalam segmen 0,25 ke 0,15 dtk [user]: terlalu banyak jeda, penonton bisa kabur. Mulai 016, di tengah K2: saat menilai K2, pisahkan 014-015 (2,4) dari 016+.
- 2026-12-07: analisis mingguan kedua (d3 005-015). Durasi aktif jadi 33-37 dtk [hipotesis] (% ditonton +16 poin; belum [terbukti] karena K0 hanya 4 video tanpa `idx`). Gaya referensi pertama: 007 dan 005. K2 diteruskan (baru 2 video). Peta layar penuh [user] menunjukkan sinyal lebih lemah (H7), menunggu keputusan user; tidak diubah.
- 2026-11-30: **K2 disetujui user** (views tertahan di ribuan): pembuka frame-0 tanpa fade-in + kalimat kontras di awal, penutup loop, seri "provinsimu". Dasar data: engagedPct K0/K1 sekitar 51-58% (hampir separuh penonton feed swipe di awal) sementara % ditonton K1 89-95%, jadi yang bocor adalah pembuka, bukan isi; 96% trafik dari feed Shorts.
- 2026-11-30: **eksperimen [user] tata letak peta layar penuh + animasi melayang di atas peta** (kartu/rambu menempel ke peta, negara tetangga + graticule mengisi layar) di 012 dan 013, menggantikan jendela peta kotak. Alasan user: channel map animation umumnya memakai peta penuh layar. Belum masuk resep tetap: diusulkan jadi variabel K2 (semua video layar penuh vs K1 yang kebanyakan kotak), dinilai dengan engagedPct/earlyRetention dan `idx` d3. Teknik: `skills/animation/video-build/SKILL.md` "Peta layar penuh + kartu melayang".
- 2026-11-30: analisis mingguan pertama (d3 001, 002, 004). Tidak ada perubahan label: K0 adalah baseline dan K1 belum punya 5 d3 lengkap; `idx` belum bisa dihitung (baseline n<5). Gaya referensi belum diisi; 007 tetap gaya referensi sementara. Keputusan K1 di analisis berikutnya (sekitar 2026-12-04, saat 005-009 lengkap).
- 2026-11-29: tempo voice Shorts turun dari 2,6-3,0 (target rapat 2,65) ke **2,4 kata/dtk** [user]: 010-011 versi 2,65 terasa terlalu cepat (010 butuh atempo 1,25, total sekitar 1,44x dari suara asli). Durasi jadi 34-35 dtk, pas dengan target K1. Mulai 010; bandingkan 010+ dengan 006-009 saat analisis K1 (tempo ikut berubah di tengah kelompok).
- 2026-11-28: batch Short tayang di hari command dijalankan, bukan besok [user]; video panjang dibuat Jumat, tayang Sabtu [user]. Voice dirapatkan dengan `scripts/tighten-voice.mjs` (gratis).
- 2026-11-27: gaya dibagi 3 lapis (keluarga, tata letak, kulit) [user]; video eksploitasi mengikuti gaya referensi dari data, video eksplorasi bereksperimen gaya/tata letak; tata letak wajib bervariasi (006-007 dan sebelumnya hampir sama: peta di jendela kotak di tengah).
- 2026-11-27: volume musik Shorts naik dari 0,10 ke 0,20 [user]: musik 006-007 hampir tidak terdengar di HP.
- 2026-11-27: Shorts jadi 2 video/hari (18.45, 19.45 WIB; slot 20.45 dihapus) karena mulai ada 1 video panjang per minggu (`skills/workflow/recipe-long/SKILL.md`) [user]; batch = 1 eksploitasi + 1 eksplorasi; kelompok eksperimen 6-8 video; ekspor ke `videos\short\`.
- 2026-11-26: jadwal 3 video/hari (18.45, 19.45, 20.45 WIB) dan ekspor .srt [user]; eksperimen dinilai per kelompok mingguan; gaya visual boleh mengikuti gaya referensi dari data, kulit wajib beda dari 10 video terakhir; aturan "jeda 2-3 hari" dihapus.
- 2026-11-26 (005): tempo dipercepat dan jeda dipangkas atas permintaan user; resep pertama ditulis dari catatan 001-005.
