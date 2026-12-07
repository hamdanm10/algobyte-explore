---
name: recipe-long
description: >-
  Resep aktif video panjang: pengaturan, antrian eksperimen, aturan keputusan. Baca sebelum merancang video panjang atau saat analisis.
---

# Resep aktif VIDEO PANJANG (titik awal setiap video panjang baru)

**Satu-satunya tempat angka video panjang** (tempo, kata, durasi, jeda, volume, SFX, ritme visual, model voice). File lain hanya merujuk ke sini.

Dibaca oleh `/create-long-video` SEBELUM merancang video; diperbarui oleh `/analyze-video` dan oleh masukan user.
**Khusus video panjang (16:9).** Resep Shorts ada di `skills/workflow/recipe-short/SKILL.md` dan TIDAK berlaku di sini, kecuali identitas channel yang disebut di bagian 1.
Produksi: **1 video panjang per minggu**, tayang **Sabtu 19.00 WIB** [user]. Shorts tetap jalan terpisah (2 per hari, `/create-short-video`); kedua alur tidak saling membuat konten secara otomatis.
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
| Voice | **dibuat user sendiri di Google AI Studio** (Gemini TTS, gratis): Claude menyerahkan naskah siap tempel, user menyimpan audio di project, Claude memprosesnya (`scripts/import-voice.mjs`). Tidak memakai ElevenLabs | **[user]** 2026-11-27 |
| Model + voice AI Studio | **`gemini-3.8-flash-tts` + Charon** ("Informative"), sama untuk semua bab dan semua video; style instruction: "Narrate in Indonesian like a curious, relaxed documentary storyteller: warm and clear, moderately brisk pace, short natural pauses only between sentences." | **[user]** 2026-11-27 (GATE 1 L001) |
| Ekspresi voice | **tanpa tag ekspresi** (`<laugh>`, `<breath>`, dsb.) di naskah video panjang: hasilnya jelek menurut user. Naskah AI Studio = teks bersih; ekspresi hanya dari style instruction + tanda baca. Satu file audio per bab (jangan satu audio penuh) | **[user]** 2026-11-27 |
| Durasi | **bertahap: L002 8-10 menit** (naskah sekitar 1.150-1.450 kata); naik ke 10-14 menit di L003 hanya bila L002 mencapai % ditonton 45%+ dan rata-rata tonton di atas 3 menit (L001: 7:21, rata-rata 1:44 = 37,5%, data awal n=50). Durasi tidak boleh diisi bahan tambalan | **[user]** 2026-12-01 |
| Tempo | 2,2-2,6 kata/dtk, bercerita (lebih santai dari Shorts); jeda antar bab 0,6 dtk (`timeline.gapSeconds` di `voice-script.json`) | [hipotesis] |
| Struktur | hook 20-30 dtk (pertanyaan besar + janji jawaban + cuplikan visual terbaik) · 4-6 bab, tiap bab dibuka pertanyaan baru dan ada "hal baru" (fakta/scene) tiap 15-25 dtk (lihat "Kerapatan animasi") · penutup: ringkasan, pertanyaan komentar, sumber data | [hipotesis] |
| Segmen audio | **satu file per bab** (`hook`, `b1`...`bN`, `outro`), maksimal sekitar 2 menit per file supaya mudah diulang bila ada salah baca | [hipotesis] |
| Caption | **caption WAJIB tampil di video** (`<PhraseCaptions>`: frasa dipotong di jeda asli audio, maks 7 kata, dari `captions.json`; kata yang diucapkan disorot; di bawah tepat di atas zona bilah progres: kotak bawah sekitar y 950) **+ `.srt` wajib**; elemen lain jangan memakai area caption (y sekitar 880-960) | **[user]** 2026-11-27 |
| Musik | 2-3 trek katalog berganti per babak (bukan satu trek 60 dtk diulang 10 menit), volume sekitar 0,08, diredam saat narasi padat | [hipotesis] |
| SFX | **sekitar 6-10 cue per menit** [user 2026-12-01: video panjang terasa kaku]: whoosh tiap kamera/scene pindah, pop tiap label/kartu muncul, tick saat angka berputar, impact di fakta besar, sting di kartu bab; ditambah suara latar halus per babak (ambience) di bawah musik (belum ada di katalog per 2026-12-07: buat dulu sebelum L002). Voice tetap paling jelas: SFX di bawah voice, tidak bertumpuk di kata penting | **[user]** 2026-12-01 |
| Kerapatan animasi | **tidak ada frame yang benar-benar diam** [user 2026-12-01: L001 "tidak hidup, banyak scene diam"]: (1) kamera peta selalu bergerak pelan (geser/zoom drift, Ken Burns) dan latar punya gerak halus; (2) **perubahan visual tiap 3-5 dtk** (label muncul, angka berputar, sorot wilayah, panah/garis tergambar, grafik tumbuh, ikon); (3) **ganti scene tiap 15-25 dtk** (wilayah lain atau jenis visual lain: peta, grafik, siluet, garis waktu, kartu perbandingan); (4) reveal mengikuti KATA yang diucapkan (waktu dari `captions.json`, `cue()`), bukan per kalimat; (5) kartu judul bab beranimasi + ringkasan singkat di akhir bab. Cek di tahap visual: lembar kontak still tiap 5 dtk per bab, dua still berurutan tidak boleh identik | **[user]** 2026-12-01 |
| Judul | frasa yang dicari orang + janji jawaban, maks sekitar 70 karakter (H3: pencarian menggerakkan video terlaris) | [hipotesis] |
| Thumbnail | 1280x720, peta + 1 angka/kontras besar, maks 4 kata, tanpa watermark; buat 2-3 opsi untuk dipilih user | [hipotesis] |
| Chapters | wajib di deskripsi: `00:00` pertama, minimal 3 bab, tiap bab minimal 10 dtk (aturan YouTube), dihitung dari `buildTimeline` | **[user]** 2026-11-27 (rancangan disetujui) |
| Jadwal upload | **dibuat Jumat, tayang Sabtu 19.00 WIB** [user 2026-11-28], 1 per minggu (dijadwalkan manual di YouTube Studio; tanggal+jam di `metadata.md`) | **[user]** 2026-11-27 |
| Ekspor | `.mp4`, `.srt`, `thumbnail.png`, `metadata.md` ke `D:\Hamdan\Contents\algobyte-explore\videos\long\NNN-nama\` | **[user]** 2026-11-27 |

## 3. Gaya visual
- Kulit visual (palet + pasangan font + elemen khas) wajib beda dari **5 video panjang terakhir** dan dari Short yang tayang di minggu yang sama.
- Variasi DI DALAM video: tiap bab boleh ganti jenis visual (peta 2D, globe, peta titik, grafik, garis waktu) agar 10 menit tidak monoton; palet dan font tetap satu.
- Teknik yang bisa dipakai ulang ada di `skills/animation/video-build/SKILL.md`.

## 4. Antrian eksperimen
Satu video per minggu, jadi satu kelompok = **1 variabel untuk 3-4 video panjang (3-4 minggu)**, dibandingkan dengan kelompok sebelumnya.

| Kelompok | Video | Yang diuji | Pembanding | Metrik utama | Status |
|---|---|---|---|---|---|
| LK0 | L001 | baseline (resep awal: animasi jarang, SFX 2-4/menit, 7:21) | - | baseline | d7 dianalisis 2026-12-07: 217 views, 4,1 jam tonton, 29% ditonton (68 dtk), retention30s 0,71, `dropSec` 22, sub/1k 0 |
| LK1 | L002-L004 (mulai L002, 2026-12-04) | **visual hidup**: kerapatan animasi + SFX 6-10/menit [user], durasi 8-10 menit (L003+ boleh 10-14 bila syarat durasi terpenuhi) | LK0 (L001) | % ditonton, rata-rata durasi ditonton, retention30s, `dropSec`; jam tonton d7/d28 | belum mulai (L002 belum dibuat per 2026-12-07) |
Catatan LK1: menguji kerapatan animasi, SFX, dan durasi sekaligus [user], menyimpang dari aturan 1 variabel. Hasilnya dinilai sebagai satu paket; pengaruh tiap variabel tidak bisa dipisahkan.
Ide berikutnya: durasi 8-10 vs 10-14 menit (setelah LK1, dengan syarat di tabel bagian 2); hook dengan cuplikan hasil akhir vs pertanyaan saja; satu voice AI Studio vs voice lain.

## 5. Aturan keputusan (dijalankan oleh `/analyze-video`)
**Metrik utama video panjang [2026-11-28]: jam tonton d7 (awal) dan d28 (utama) sebagai `idx`** terhadap median video panjang sebelumnya (`skills/analyze/data/SKILL.md` bagian 3; `idx` baru terisi setelah 5 video panjang), pengaman: subscriber per 1.000 views. Diagnosis: **klik** = CTR impresi thumbnail (hanya dari YouTube Studio, ditempel user bila diminta, disimpan dengan `scripts/yt-manual.mjs`) dan **isi** = rata-rata durasi ditonton + % ditonton + `retention30s` + `dropSec`; sumber trafik (pencarian vs disarankan vs Shorts), istilah pencarian, komentar. Data: `node scripts/yt-report.mjs --due --format=long` dan `--video=L00N`.
- Dinilai di **d7** (hari ke-7) dan **d28**, bukan d3: video panjang tumbuh lebih lambat dari Shorts.
- Kurang dari 3 video panjang berdata: semua tetap [hipotesis]. Bandingkan median kelompok; selisih kecil tetap [hipotesis].
- Jangan bandingkan angka video panjang dengan Shorts (views, % ditonton) secara langsung; yang boleh dibandingkan lintas format hanya subscriber per 1.000 views.
- Masukan user selalu menang atas data.

## 6. Riwayat perubahan resep (terbaru di atas)
- 2026-12-07: L001 d7 dianalisis (1 video, tidak ada perubahan label). Catatan untuk hook L002 [hipotesis]: retensi jatuh di detik ke-22, jadi beri potongan jawaban pertama sebelum detik ke-20. Syarat naik durasi di L003 tidak berubah.
- 2026-12-01: [user] video panjang L001 terasa kaku/banyak scene diam: aturan **kerapatan animasi** baru (tak ada frame diam, perubahan tiap 3-5 dtk, ganti scene tiap 15-25 dtk, reveal per kata) dan SFX naik dari 2-4 ke 6-10 cue/menit + ambience. Durasi bertahap: L002 8-10 menit, 10-14 menit di L003 bila % ditonton 45%+ dan rata-rata tonton di atas 3 menit (L001: 37,5%, 1:44).
- 2026-11-27: caption wajib tampil di video panjang [user] (sebelumnya [hipotesis] tanpa caption di layar, hanya .srt); L001 dirender ulang dengan caption.
- 2026-11-27: tag ekspresi DIHAPUS dari naskah video panjang [user: hasilnya jelek]; sempat diwajibkan di hari yang sama. Audio wajib per bab.
- 2026-11-27: model + voice AI Studio dikunci: gemini-3.8-flash-tts + Charon [user, disetujui di GATE 1 L001].
- 2026-11-28: video panjang dibuat hari Jumat lalu diupload/tayang Sabtu 19.00 WIB [user].
- 2026-11-27: resep video panjang pertama ditulis [user]: 1 per minggu Sabtu 19.00 WIB, topik dari Short terbaik, voice dibuat user di Google AI Studio, ekspor ke `videos\long\`.
