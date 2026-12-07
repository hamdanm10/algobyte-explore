---
name: production
description: >-
  Dua alur membuat video (/create-short-video, /create-long-video) dan kapan analisis dijalankan. Baca sebelum membuat video atau menganalisis.
---

# Alur produksi

## Membuat video: dua command terpisah (keputusan user 2026-11-27)
- **`/create-short-video [topik]`** (`.claude/commands/create-short-video.md`): **satu batch 2 Short** (tayang 18.45 dan 19.45 WIB; 1 eksploitasi + 1 eksplorasi), resep `skills/workflow/recipe-short/SKILL.md`, voice ElevenLabs. 3 titik berhenti per batch: naskah+gaya, mendengar voice, revisi.
- **`/create-long-video [topik]`** (`.claude/commands/create-long-video.md`): **1 video panjang per minggu** (16:9, tayang Sabtu 19.00 WIB), topik dari Short terbaik, resep `skills/workflow/recipe-long/SKILL.md`. **Voice dibuat user di Google AI Studio** dari naskah yang Claude siapkan. Titik berhenti: outline+gaya, naskah (lalu menunggu audio user), revisi.
- Kedua alur terpisah: jangan membuat Short otomatis dari video panjang, jangan memakai resep yang satu untuk yang lain. Penomoran terpisah: Short `NNN` (folder `NNN-slug`), video panjang `L001` (folder `long-NNN-slug`).
- Jangan mengemas/menghapus sebelum user bilang tidak ada revisi.

Analisis: tahap 0 kedua command selalu menyinkronkan data (`yt-sync.mjs`) dan otomatis menjalankan analisis bila sudah jatuh tempo (user tidak perlu ingat). Manual: `/analyze-video` **mingguan** (jendela d3 Shorts / d7 video panjang / d28 yang sudah lengkap di data Analytics), dua format dianalisis terpisah. Hasilnya (hipotesis, bukan aturan) memperbarui `skills/workflow/recipe-short/SKILL.md`, `skills/workflow/recipe-long/SKILL.md`, `topics/TOPICS.md`, `records/PERFORMANCE.md`, dan log.
