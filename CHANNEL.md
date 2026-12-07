# Konteks channel (dibaca saat pakai skill `youtube` atau merencanakan video)

Skill `youtube` mewajibkan tiga input; jawabannya sudah ada di sini, jangan tanya ulang ke user:
- **Niche:** map animation / edukasi visual berbasis data Indonesia (geografi, penduduk, ekonomi, sejarah), format Shorts + video panjang, bahasa Indonesia.
- **Tier ukuran:** New (di bawah 1K subscriber). 99 subscriber per 2026-11-25.
- **Tujuan utama:** Growth (monetisasi masih jauh).
- **Channel:** https://www.youtube.com/@algobyte.explore (ID: UCiM2lNuiMKrpqH4o4lKsGkg), dibuat 2025-09-27, negara ID.
- Tagline: "Map Animation • Edukasi Visual".

## Data per 2026-11-25 (dari YouTube Data API)
Total 22.576 views, 2 video lama (dibuat manual sebelum project ini), tidak ada upload baru sekitar 13 bulan.

| Video | Tayang | Durasi | Views | Like | Komentar |
|---|---|---|---|---|---|
| Ternyata Segini Jumlah Penduduk Tiap Pulau di Indonesia! | 2025-09-27 | 1:18 | 19.224 | 471 | 32 |
| 5 Kota dengan UMK Tertinggi di Indonesia! | 2025-10-19 | 0:53 | 3.354 | 91 | 8 |

Pola: data Indonesia yang relatable divisualkan di peta. Deskripsi video lama minim (satu kalimat + hashtag), SEO masih lemah.

## Syarat monetisasi (cek ulang di YouTube Studio, bisa berubah)
Kira-kira 500 subscriber + 3 upload publik dalam 90 hari + 3 juta views Shorts atau 3.000 jam tonton dalam 90 hari untuk tahap awal. Konsistensi upload adalah masalah terbesar saat ini.

## Cara mengambil data channel lagi
**Cara utama (tanpa Python):** `node --env-file=.env scripts/yt-sync.mjs` (sinkron publik + Analytics privat ke `data/youtube.db`), lalu `node scripts/yt-report.mjs` (status, `--table`, `--video=<no>`, `--comments`). Detail: `skills/analyze/data/SKILL.md`. Dipakai otomatis di tahap 0 kedua command dan oleh `/analyze-video`.
Cara lama lewat skrip Python skill `youtube` (butuh venv, hanya bila perlu fitur skill yang tidak ada di skrip di atas):
Butuh `YOUTUBE_API_KEY` di `.env` (sudah ada) dan paket Python `google-api-python-client` di venv:
```
python3 -m venv /tmp/yt-venv && /tmp/yt-venv/bin/pip install -q google-api-python-client google-auth-oauthlib
bash -c 'set -a; source .env; set +a; cd ~/.claude/skills/youtube && /tmp/yt-venv/bin/python execution/fetch_channel_data.py @algobyte.explore --videos 10'
```
Biaya kuota kecil (sekitar 4 dari 10.000 unit per hari). Analytics privat (retensi, sumber trafik, engaged views, istilah pencarian) sudah otomatis lewat OAuth read-only (`scripts/yt-oauth.mjs`). Yang tetap manual dari YouTube Studio: Viewed vs Swiped Away dan CTR impresi thumbnail (`scripts/yt-manual.mjs`).

## Tujuan dan kekhawatiran
- Shorts 1080x1920, 30 fps, di bawah 60 detik; video panjang 1920x1080, 30 fps, durasi sesuai `skills/workflow/recipe-long/SKILL.md`; narasi Indonesia. Channel kecil (99 subscriber per 2026-11-25), tujuan **pertumbuhan**.
- User khawatir monetisasi ditolak karena dianggap *inauthentic/template massal* (makin penting dengan 2 Short/hari + video panjang mingguan): kulit visual divariasikan tiap video, identitas channel konsisten (nada, struktur hook, sumber data di akhir), nilai tambah di angle cerita. Boleh campur peta + grafik lain.

## Aturan aset dan lisensi
- Semua aset gratis dan boleh komersial. Peta digambar sendiri sebagai SVG dari Natural Earth (public domain), bukan tile Mapbox/Google (sengaja menyimpang dari skill `remotion-maps`).
- ElevenLabs (SFX, musik): plan **Starter berbayar** per 2026-11-25 (lisensi komersial; atribusi tidak wajib). Content ID/monetisasi YouTube untuk musik AI tidak dijamin dokumentasi: lihat `skills/audio/music/SKILL.md`.
- Voice: Shorts mengikuti `skills/workflow/recipe-short/SKILL.md` (sekarang ElevenLabs `eleven_v4`, lisensi komersial plan Starter). Video panjang: Gemini TTS lewat Google AI Studio (gratis, dibuat user); Google tidak mengklaim kepemilikan hasil dan tidak melarang pemakaian komersial, naskah jangan memuat data pribadi (detail `skills/audio/voiceover/SKILL.md` bagian 9). Font: Google Fonts (OFL).

## Brand
- **Setiap video wajib berwatermark**: `<Watermark />` (`src/shared/components/Watermark.tsx`, opacity 0,4, kiri atas) sebagai layer paling atas. Aset di `public/brand/watermark.png`; logo/banner lain ada di `D:\Hamdan\Contents\algobyte-explore\assets\images\`. Detail: `skills/animation/video-build/SKILL.md`. **Thumbnail tanpa watermark** (keputusan user).
