---
name: recipe-long
description: >-
  Resep aktif video panjang: pengaturan, antrian eksperimen, aturan keputusan. Baca sebelum merancang video panjang atau saat analisis.
---

# Resep aktif VIDEO PANJANG (titik awal setiap video panjang baru)

**Satu-satunya tempat angka video panjang** (tempo, kata, durasi, jeda, volume, SFX, ritme visual, model voice). File lain hanya merujuk ke sini. Setelah mengubah angka, jalankan `node scripts/check-rules.mjs`.

Dibaca oleh `/create-long-video` SEBELUM merancang video; diperbarui oleh `/analyze-video` dan oleh masukan user.
**Khusus video panjang (16:9).** Resep Shorts (`skills/workflow/recipe-short/SKILL.md`) hanya berlaku di sini untuk yang dirujuk tabel bagian 2: **voice, jeda antar segmen, adegan, dan gerak kamera** (tempo video panjang punya aturan sendiri); identitas channel ada di bagian 1. Selebihnya TIDAK berlaku.
Produksi: **1 video panjang tiap 3 hari** [user] (baris Jadwal upload di bagian 2). Shorts tetap jalan terpisah (2 per hari, `/create-short-video`); kedua alur tidak saling membuat konten secara otomatis.
Data mentah: `records/production-log.jsonl` (baris dengan `"format": "long"`). Cerita/diagnosis: `records/PERFORMANCE.md` bagian "Video panjang".

Label asal: **[user]** = keputusan user (hanya diubah bila user minta) · **[terbukti N]** = didukung data N video · **[hipotesis]** = sementara.

## 1. Identitas tetap (sama dengan Shorts, tidak diuji)
- Watermark `<Watermark />` kiri atas, opacity 0,4, layer paling atas **[user]**; posisi 16:9 di `skills/animation/video-build/SKILL.md` bagian "Video panjang". Thumbnail tanpa watermark **[user]**.
- Bahasa Indonesia, nada narator penasaran dan santai, angka resmi diverifikasi, **sumber data tampil di akhir** **[user]**.
- Selalu **map animation** sebagai visual utama; boleh dicampur grafik, garis waktu, foto/arsip berlisensi bebas **[user]**.
- 1920x1080, 30 fps.

## 2. Pengaturan yang dioptimalkan oleh data
| Dimensi | Nilai aktif | Asal |
|---|---|---|
| Topik | dikembangkan dari **Short dengan performa terbaik** (`idx` d3/d28 dan subscriber per 1.000 views tertinggi di `yt-report.mjs --table --format=short`, atau Short dengan LONJAKAN) yang belum pernah dijadikan video panjang; video panjang dari topik baru baru dicoba setelah ada beberapa video panjang berdata | **[user]** 2026-11-27 |
| Voice | **ElevenLabs, dibuat Claude**, model + voice + `speed` **sama dengan resep Shorts** (baris Voice di `skills/workflow/recipe-short/SKILL.md`); user mendengar pratinjau sebelum visual dibuat. Cek saldo dulu: satu video 8-10 menit sekitar 3.100-4.000 kredit | **[user]** 2026-12-08 |
| Durasi | **bertahap: L002 8-10 menit** (naskah sekitar 1.220-1.530 kata); naik ke 10-14 menit hanya setelah data d7 L002 ada (sebelum itu tetap 8-10) dan bila L002 mencapai % ditonton 45%+ dan rata-rata tonton di atas 3 menit (L001: 7:21, rata-rata 1:44 = 37,5%, data awal n=50). Durasi tidak boleh diisi bahan tambalan | **[user]** 2026-12-01 |
| Tempo | **campur mengikuti isi**, penempatannya ditentukan Claude; **hook WAJIB cepat** [user]. Tiga tingkat, diolah gratis dari satu rekaman asli: **cepat** `atempo` 1,20 (rata-rata sekitar 2,75 kata/dtk), jeda dalam segmen maks 0,15 dtk: hook, kronologi/daftar beruntun (kecuali daftar bab), pancingan ke bab berikutnya · **sedang** `atempo` 1,10 (sekitar 2,55), jeda maks 0,25 dtk: cerita dan penjelasan sebab (default), daftar bab di pembuka · **pelan** `atempo` 1,00 (sekitar 2,30), jeda maks 0,35 dtk: angka penting dan perbandingan, jawaban di akhir bab, kesimpulan, pertanyaan komentar. Tempo hanya berganti di batas kalimat; satu blok minimal sekitar 8 dtk (kecuali pancingan satu-dua kalimat di akhir bab); pelan paling banyak sekitar seperempat durasi. Rata-rata video sekitar **2,55 kata/dtk**. Jeda antar bab sama dengan Shorts (ditulis di `timeline.gapSeconds` `voice-script.json`). Tanpa hening panjang. Peta tempo disebut ke user saat pratinjau voice | **[user]** 2026-12-08 |
| Struktur | **cerita yang membuat penonton menunggu jawaban** **[user]** 2026-12-08: hook 20-30 dtk (pertanyaan besar + janji jawaban + cuplikan visual terbaik), dengan **satu potongan jawaban sebelum detik ke-20** (L001 mulai turun di detik ke-22) · **lalu daftar bab** (baris Daftar bab), baru masuk isi · 4-6 bab, **tiap bab dibuka dengan pertanyaan, jawabannya baru muncul di akhir bab, dan ditutup dengan memancing pertanyaan bab berikutnya** (kartu pertanyaan di layar) · penutup: ringkasan, pertanyaan komentar, sumber data. Sebab yang hanya sebagian disebut sebagai sebagian | **[user]** 2026-12-08 |
| Daftar bab di pembuka | **wajib, sebelum isi** (L002 membingungkan): di menit pertama, langsung sesudah hook, narator menyebut semua bab yang akan dibahas berurutan; **sekitar 10-12 dtk**, selesai paling lambat di detik ke-45. **Jawaban mengejutkan pertama harus keluar sebelum detik ke-15, sebelum daftar bab**, dan narator tidak membicarakan videonya lebih dari yang perlu, masih di segmen `hook`. Tiap bab = nomor + judul pendek + letaknya di peta, muncul saat disebut; yang disebut pertanyaannya, bukan jawabannya. Judulnya sama dengan yang tampil di transisi dan di chapters | **[user]** 2026-12-14 |
| Pembuka tiap bab | dibuka dengan **perbandingan atau fakta yang mencolok**, bukan tanggal atau deretan nama | **[user]** 2026-12-14 |
| Transisi antar bab | **setiap pergantian bab wajib bertransisi**, tidak boleh langsung potong: (1) satu kalimat jembatan di narasi (menutup bab lama, membuka bab baru); (2) animasi sekitar 1,5-2,5 dtk yang menampilkan daftar bab lagi, bab selesai ditandai dan penanda pindah ke bab berikutnya (nomor + judul), lalu kamera masuk ke adegan pertamanya; (3) whoosh + sting, musik boleh berganti dengan crossfade. Narasi tetap jalan selama animasi (tanpa hening). Juga berlaku dari pembuka ke bab 1 dan dari bab terakhir ke penutup | **[user]** 2026-12-14 |
| Baris rahasia terkunci | di daftar bab ada satu baris tambahan bergembok: satu pertanyaan yang jawabannya baru dibuka di penutup. Disebut di pembuka, gemboknya tetap terpasang di tiap transisi, dan terbuka saat penanda sampai di penutup. Jawabannya harus benar-benar layak ditunggu (angka atau fakta berdata), bukan ringkasan ulang | **[user]** 2026-12-14 |
| Ajakan menebak | **maks 1 kali per bab**, hanya untuk angka yang menarik ditebak: pertanyaan + 3 pilihan muncul saat disebut, garis hitung mundur, lalu jawaban benar menyala. **Posisi jawaban benar diacak** antar tebakan. Narasi tetap jalan selama hitung mundur (tanpa hening), dan angkanya tidak boleh sudah disebut atau tampil sebelumnya | **[user]** 2026-12-14 |
| Vignette | di atas peta, di bawah kartu dan caption: **berwarna terang dari palet video, bukan hitam**; warna boleh berganti per bab, bagian jernih mengikuti objek utama, merapat sebentar di angka penting dan di pergantian bab. Halus, jangan sampai menutupi peta atau terasa kusam di atas warna laut | **[user]** 2026-12-14 |
| Campuran visual | **peta tetap dominan, sekitar 75% durasi; sekitar 25% animasi lain**: infografis bergerak (membandingkan angka), ilustrasi sebab (potongan melintang, proses), garis waktu (sejarah). Karakter kartun, adegan 3D, foto/arsip berlisensi bebas boleh dicoba belakangan. Selingan 10-20 dtk, kira-kira tiap 60-90 dtk, hanya bila peta tidak bisa menjelaskan (peta menjawab "di mana", selingan "kenapa/seberapa"). Pembuka selalu peta; pindah lewat transisi dari peta; satu palet dan font | **[user]** 2026-12-08 (video uji gabungan disetujui) |
| Segmen audio | **satu file per bab** (`hook`, `b1`...`bN`, `outro`), maksimal sekitar 2 menit per file supaya mudah diulang bila ada salah baca | [hipotesis] |
| Caption | **caption WAJIB tampil di video** (`<PhraseCaptions>`: frasa dipotong di jeda asli audio, maks 7 kata, dari `captions.json`; kata yang diucapkan disorot; di bawah tepat di atas zona bilah progres: kotak bawah sekitar y 950) **+ `.srt` wajib**; elemen lain jangan memakai area caption (y sekitar 880-960) | **[user]** 2026-11-27 |
| Musik | 2-3 trek katalog berganti per babak (bukan satu trek 60 dtk diulang 10 menit), volume sekitar 0,15 (video uji 2026-12-08); voice tetap paling jelas | [hipotesis] |
| SFX | **mengikuti adegan**, sekitar 20-30 cue per menit (kepadatan video uji yang disetujui): whoosh tiap pindah kamera, pop tiap label/kartu muncul, tick saat angka berputar, impact di fakta besar, sting di kartu bab; ditambah suara latar halus per babak (ambience) di bawah musik (`ambience-archive`, `ambience-coast` di katalog). SFX di bawah voice | **[user]** 2026-12-08 |
| Adegan dan kamera | **sama dengan Shorts** (baris Tata letak peta dan Gerak kamera di `skills/workflow/recipe-short/SKILL.md`): di bagian peta, peta penuh satu layar dengan grafik/kartu melayang di atasnya (selingan non-peta: baris Campuran visual, tetap berganti adegan dengan ritme yang sama); tiap adegan gerak kamera berbeda (zoom in, zoom out, geser, putar, miring 3D, dsb.) dengan ritme pergantian adegan yang sama; dua adegan berurutan tidak memakai gerak yang sama | **[user]** 2026-12-08 |
| Kerapatan animasi | **apa pun yang bisa membuat penonton kabur dihindari** [user]: tidak ada frame diam, tidak ada hening atau layar menunggu (kartu judul bab tampil SELAGI narasi berjalan), reveal mengikuti KATA yang diucapkan (`captions.json`, `cue()`). Cek di tahap visual: lembar kontak still tiap beberapa detik per bab, dua still berurutan tidak boleh identik | **[user]** 2026-12-08 |
| Judul | frasa yang dicari orang + janji jawaban, maks sekitar 70 karakter (H3: pencarian menggerakkan video terlaris) | [hipotesis] |
| Thumbnail | 1280x720, peta + 1 angka/kontras besar, maks 4 kata, tanpa watermark; buat 2-3 opsi untuk dipilih user | [hipotesis] |
| Chapters | wajib di deskripsi: `00:00` pertama, minimal 3 bab, tiap bab minimal 10 dtk (aturan YouTube), dihitung dari `buildTimeline` | **[user]** 2026-11-27 (rancangan disetujui) |
| Jadwal upload | **1 video panjang tiap 3 hari, tayang 19.00 WIB di hari dibuat** [user]. Tanggal tayang berikutnya = 3 hari setelah video panjang terakhir (`scheduledAt` di log); bila command dijalankan sesudah tanggal itu, tayang hari itu juga (sudah lewat 19.00: tanyakan jamnya di GATE 1). Upload manual di YouTube Studio; tanggal+jam di `metadata.md` | **[user]** 2026-12-08 |
| Ekspor | `.mp4`, `.srt`, `thumbnail.png`, `metadata.md` ke `D:\Hamdan\Contents\algobyte-explore\videos\long\NNN-nama\` | **[user]** 2026-11-27 |

## 3. Gaya visual
- **Peta dan seluruh tampilan WAJIB cerah** **[user]** 2026-12-14: laut, daratan, kartu, overlay transisi, dan thumbnail berwarna terang dan segar. Latar gelap membuat mengantuk, jadi jangan dipakai, termasuk saat meredupkan peta di transisi (pakai lapisan putih, bukan hitam). Teks gelap di atas latar terang; watermark `tone="dark"`. Variasi antar video dicari di antara palet cerah.
- Kulit visual (palet + pasangan font + elemen khas) wajib beda dari **5 video panjang terakhir** dan dari Short yang tayang dalam 7 hari terakhir.
- Variasi DI DALAM video: jenis peta boleh berganti per bab (2D, globe, peta titik) ditambah selingan non-peta (bagian 2, baris Campuran visual); palet dan font tetap satu.
- Teknik yang bisa dipakai ulang ada di `skills/animation/video-build/SKILL.md`.

## 4. Antrian eksperimen
Satu kelompok = **1 variabel untuk 3-4 video panjang (sekitar 9-12 hari)**, dibandingkan dengan kelompok sebelumnya. Keputusan baru diambil setelah data d7 kelompok itu ada.

| Kelompok | Video | Yang diuji | Pembanding | Metrik utama | Status |
|---|---|---|---|---|---|
| LK0 | L001 | baseline (resep awal: animasi jarang, SFX 2-4/menit, 7:21) | - | baseline | d7 dianalisis 2026-12-07: 217 views, 4,1 jam tonton, 29% ditonton (68 dtk), retention30s 0,71, `dropSec` 22, sub/1k 0 |
| LK1 | L002-L004 (mulai L002) | **visual hidup** [user]: adegan + kamera seperti Shorts, voice ElevenLabs bertempo campur (hook cepat) tanpa hening panjang, SFX mengikuti adegan, campuran peta + animasi lain, pertanyaan-jawaban per bab, durasi 8-10 menit (L003+ boleh 10-14 bila syarat durasi terpenuhi) | LK0 (L001) | % ditonton, rata-rata durasi ditonton, retention30s, `dropSec`; jam tonton d7/d28 | d7 dianalisis 2026-12-21: L002 33.185 views, sekitar 1.390 jam tonton, 45,4% ditonton (2:31), ret30s 0,77, `dropSec` 22, sub/1k 0,93 (trafik beranda/browse 63%, disarankan 36%); L002 tayang 2026-12-08; L003 tayang 2026-12-15; L004 dijadwalkan 2026-12-21. Mulai L003 ditambah daftar bab + transisi bab, baris rahasia terkunci, ajakan menebak, vignette, dan tampilan cerah [user] |
Catatan LK1: menguji adegan, voice/tempo, SFX, campuran visual, struktur cerita, dan durasi sekaligus [user], menyimpang dari aturan 1 variabel. Hasilnya dinilai sebagai satu paket; pengaruh tiap variabel tidak bisa dipisahkan.
Ide berikutnya: durasi 8-10 vs 10-14 menit (setelah LK1, dengan syarat di tabel bagian 2); hook dengan cuplikan hasil akhir vs pertanyaan saja; satu voice vs voice lain.

## 5. Aturan keputusan (dijalankan oleh `/analyze-video`)
**Metrik utama video panjang [2026-11-28]: jam tonton d7 (awal) dan d28 (utama) sebagai `idx`** terhadap median video panjang sebelumnya (`skills/analyze/data/SKILL.md` bagian 3; `idx` baru terisi setelah 5 video panjang), pengaman: subscriber per 1.000 views. Diagnosis: **klik** = CTR impresi thumbnail (hanya dari YouTube Studio, ditempel user bila diminta, disimpan dengan `scripts/yt-manual.mjs`) dan **isi** = rata-rata durasi ditonton + % ditonton + `retention30s` + `dropSec`; sumber trafik (pencarian vs disarankan vs Shorts), istilah pencarian, komentar. Data: `node scripts/yt-report.mjs --due --format=long` dan `--video=L00N`.
- Dinilai di **d7** (hari ke-7) dan **d28**, bukan d3: video panjang tumbuh lebih lambat dari Shorts.
- Kurang dari 3 video panjang berdata: semua tetap [hipotesis]. Bandingkan median kelompok; selisih kecil tetap [hipotesis].
- Jangan bandingkan angka video panjang dengan Shorts (views, % ditonton) secara langsung; yang boleh dibandingkan lintas format hanya subscriber per 1.000 views.
- Masukan user selalu menang atas data.

## 6. Riwayat perubahan resep (terbaru di atas)
- 2026-12-21: L002 d7 dianalisis (n=1, label tidak berubah). Syarat naik durasi tidak terpenuhi (45,4% ya, rata-rata 2:31 bukan di atas 3 menit): durasi tetap 8-10 menit untuk L004 dan seterusnya. `dropSec` L002 tetap 22: pembuka baru (daftar bab + jawaban sebelum detik 15) baru bisa dinilai dari d7 L003 (menunggu data) dan L004. Hipotesis dari 2 video.
- 2026-12-14: [user] setelah analisis L002 (separuh penonton pergi di menit pertama): daftar bab dipendekkan jadi 10-12 dtk, jawaban pertama sebelum detik ke-15, tiap bab dibuka dengan perbandingan mencolok. Hipotesis dari 2 video.
- 2026-12-14: [user] setelah video uji: ditambah **baris rahasia terkunci, ajakan menebak, dan vignette berwarna** (bagian 2). Belum terbukti oleh data retensi.
- 2026-12-14: [user] setelah menonton video uji bertema gelap: video panjang **harus cerah** (bagian 3).
- 2026-12-14: [user] L002 membingungkan dan pergantian bab kaku: aturan baru **daftar bab di menit pertama** sebelum isi dan **transisi di setiap pergantian bab** (bagian 2).
- 2026-12-08: [user] video panjang jadi **tiap 3 hari**, tayang di hari dibuat (L002 diupload hari ini, bukan Sabtu 12 Desember). Menggantikan jadwal mingguan Jumat/Sabtu di catatan di bawah.
- 2026-12-08: [user] voice L002 bertempo Shorts terasa terlalu cepat untuk video panjang: tempo jadi **campur** (cepat/sedang/pelan, penempatan oleh Claude, hook wajib cepat). Menggantikan "tempo disamakan dengan Shorts" di catatan di bawah; jumlah kata dan perkiraan kredit ikut disesuaikan.
- 2026-12-08: [user] menyetujui video uji gabungan 53 dtk: peta sekitar 75% + animasi lain 25%, dan pola pertanyaan-jawaban per bab. Menggantikan "peta penuh layar sepanjang video" yang disetujui di hari yang sama.
- 2026-12-08: [user] setelah menyetujui video uji 30 dtk: aturan adegan, gerak kamera, peta penuh layar, dan tempo **disamakan dengan Shorts**; tanpa jeda di gambar maupun suara; voice pindah dari Google AI Studio (Gemini, dibuat user) ke **ElevenLabs** dibuat Claude, dan Gemini dihapus dari project. Catatan di bawah yang menyebut AI Studio sudah tidak berlaku.
- 2026-12-07: L001 d7 dianalisis (1 video, tidak ada perubahan label). Catatan untuk hook L002 [hipotesis]: retensi jatuh di detik ke-22, jadi beri potongan jawaban pertama sebelum detik ke-20. Syarat naik durasi di L003 tidak berubah.
- 2026-12-01: [user] video panjang L001 terasa kaku/banyak scene diam: aturan **kerapatan animasi** baru (tak ada frame diam, perubahan tiap 3-5 dtk, ganti scene tiap 15-25 dtk, reveal per kata) dan SFX naik dari 2-4 ke 6-10 cue/menit + ambience. Durasi bertahap: L002 8-10 menit, 10-14 menit di L003 bila % ditonton 45%+ dan rata-rata tonton di atas 3 menit (L001: 37,5%, 1:44).
- 2026-11-27: caption wajib tampil di video panjang [user] (sebelumnya [hipotesis] tanpa caption di layar, hanya .srt); L001 dirender ulang dengan caption.
- 2026-11-27: tag ekspresi DIHAPUS dari naskah video panjang [user: hasilnya jelek]; sempat diwajibkan di hari yang sama. Audio wajib per bab.
- 2026-11-27: model + voice AI Studio dikunci: gemini-3.8-flash-tts + Charon [user, disetujui di GATE 1 L001].
- 2026-11-28: video panjang dibuat hari Jumat lalu diupload/tayang Sabtu 19.00 WIB [user].
- 2026-11-27: resep video panjang pertama ditulis [user]: 1 per minggu Sabtu 19.00 WIB, topik dari Short terbaik, voice dibuat user di Google AI Studio, ekspor ke `videos\long\`.
