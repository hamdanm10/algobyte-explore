#!/bin/bash
# Usage: bash scripts/render-long.sh <id-komposisi> <out.mp4>
# Render video panjang bertahap untuk mesin dengan RAM terbatas: gambar per bagian (tanpa suara, concurrency 2),
# audio terpisah, digabung, lalu limiter. Bagian yang sudah jadi dilewati bila dijalankan ulang (hapus folder kerja
# bila isi video berubah). Perkiraan untuk 9 menit: sekitar 60 menit.
set -u
ID=${1:?id komposisi}
OUT=${2:?file keluaran}
WORK=out/$ID/.parts
STEP=2400
mkdir -p "$WORK"
nice -n 10 npx remotion bundle --out-dir="$WORK/bundle" > "$WORK/log-bundle.txt" 2>&1 || { echo "BERHENTI bundle"; exit 1; }
TOTAL=$(npx remotion compositions "$WORK/bundle" 2>/dev/null | awk -v id="$ID" '$1==id {print $4}')
[ -n "$TOTAL" ] || { echo "komposisi $ID tidak ditemukan"; exit 1; }
: > "$WORK/list.txt"
for ((a=0; a<TOTAL; a+=STEP)); do
  b=$((a+STEP-1)); ((b>=TOTAL)) && b=$((TOTAL-1))
  p=$WORK/p$(printf %05d $a).mp4
  for try in 1 2; do
    [ -f "$p" ] && break
    nice -n 10 npx remotion render "$WORK/bundle" "$ID" "$p" --frames=$a-$b --muted --concurrency=2 --timeout=180000 > "$WORK/log-$a.txt" 2>&1 || echo "gagal bagian $a, percobaan $try"
  done
  [ -f "$p" ] || { echo "BERHENTI di bagian $a (lihat $WORK/log-$a.txt)"; exit 1; }
  echo "file '$(basename "$p")'" >> "$WORK/list.txt"
  echo "selesai $a-$b dari $TOTAL"
done
nice -n 10 npx remotion render "$WORK/bundle" "$ID" "$WORK/audio.wav" --concurrency=2 --timeout=180000 > "$WORK/log-audio.txt" 2>&1 || { echo "BERHENTI audio"; exit 1; }
ffmpeg -y -v error -f concat -safe 0 -i "$WORK/list.txt" -i "$WORK/audio.wav" -map 0:v -map 1:a -c:v copy \
  -af "alimiter=limit=0.89:attack=5:release=50:level=disabled" -c:a aac -b:a 192k -movflags +faststart "$OUT" && echo "GABUNG OK -> $OUT"
