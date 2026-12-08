---
name: voiceover
description: >-
  Voice narasi ElevenLabs (Shorts dan video panjang): tempo, pembuatan, pemeriksaan, kredit, lisensi. Baca sebelum membuat atau mengubah voice.
---

# Voice narasi (ElevenLabs)

Semua voice, Shorts maupun video panjang, dibuat dengan **ElevenLabs** [user 2026-12-08]. Provider lain tidak dipakai.
Angka aktif (model, voice, `speed`, tempo, jeda, batas `atempo`) ada di `skills/workflow/recipe-short/SKILL.md` bagian 2; video panjang memakai model, voice, `speed`, dan jeda antar segmen yang sama, tetapi **tempo bicaranya diatur sendiri** (baris Tempo di `skills/workflow/recipe-long/SKILL.md`).

## 1. Urutan membuat voice
Konfigurasi per video di `<folder>/voice-script.json`: `"provider": "elevenlabs"`, `model`, `voiceId`, `voice` (nama), `voiceSettings`, `segments`, `sources`.
1. `node --env-file=.env scripts/gen-voice.mjs <folder>` (berbayar; naskah diperiksa dulu). Keluaran `voice/<id>.wav` + `voice.json`.
2. `node scripts/verify-voice.mjs <folder>` (salah baca; Whisper lokal, gratis).
3. `node scripts/tighten-voice.mjs <folder>` (potong jeda + satu `atempo` untuk semua segmen; asli di `voice-orig/`). Video panjang: tempo campur dari peta `tempo` di `voice-script.json` (format di komentar atas skrip; angka di resep video panjang); periksa titik potong yang dicetak.
4. `node scripts/gen-voice.mjs <folder> --measure-only`.
5. `node scripts/voice-qa.mjs <folder>` (tempo, loudness, hening; membuat `out/<folder>/voice-preview.mp3`).
Segmen yang salah cukup dibuat ulang dengan `--only=<id>`, lalu ulangi langkah 2-5.

## 2. Tempo dan jeda
- Tempo dicapai dengan `speed` di ElevenLabs, sisanya `atempo`. `atempo` berlebihan terdengar "terjepit"; bila mentok di batas, pangkas jeda lewat naskah atau naikkan `speed`.
- Jeda antar segmen diatur `buildTimeline` (default = resep). Segmen sedikit dan panjang, jangan satu segmen per kalimat pendek.
- Hindari elipsis dan koma berlebihan di naskah karena menjadi jeda. `eleven_v4` tidak mendukung tag SSML `<break>`.

## 3. Temuan kami
- Angka ditulis dengan kata di naskah agar tidak salah baca.
- `gen-voice.mjs` mengirim `previous_text`/`next_text` per segmen (menjaga intonasi) dan `seed` (opsional).
- ElevenLabs hampir tanpa hening antar kalimat, jadi `pauses` di `voice.json` bisa kosong; ambil timing dari kata Whisper (`captions.json`).
- Loudness antar segmen bisa selisih 3-4 LU: ratakan dengan gain per segmen ke -16 LUFS + `alimiter=limit=0.84` (tanpa kredit).
- Whisper kadang salah di kata pendek atau angka: periksa `captions.json` dan betulkan manual.
- Daftar voice akun: `GET /v2/voices?page_size=100` (header `xi-api-key`). `/v1/models` butuh izin `models_read` yang tidak dimiliki API key ini.

## 4. Kredit
- Sekitar 0,4 kredit per karakter di plan Starter, kira-kira 2,5 kredit per kata. Dicatat ke `records/usage/elevenlabs.jsonl`.
- Voice, SFX, dan musik memakai saldo yang sama. Sebelum membuat voice video panjang, cek `usage-report.mjs`: satu video panjang memakan beberapa ribu kredit, sehingga jatah Shorts sampai tanggal reset harus ikut dihitung. Tidak ada cadangan gratis.

## 5. Lisensi dan pengungkapan
- Plan **Starter berbayar** memberi lisensi komersial (`CHANNEL.md` "Aturan aset dan lisensi").
- Kebijakan monetisasi YouTube (inauthentic content): narasi AI tidak dilarang; yang ditolak adalah konten generik/template massal atau sekadar membacakan tulisan orang lain. Naskah orisinal + visual buatan sendiri + angle cerita = aman.
- Pengungkapan "konten diubah/sintetis" (https://support.google.com/youtube/answer/14328491): wajib untuk konten AI yang **tampak realistis** (orang nyata seolah berkata/berbuat, rekaman nyata diubah, adegan realistis palsu). Narator AI tanpa orang nyata tidak disebut wajib (tafsiran, bukan aturan tertulis). Default `metadata.md`: **"Tidak"** untuk peta/grafik buatan sendiri dengan narator AI; **"Ya"** bila video menampilkan orang/kejadian nyata buatan AI.
