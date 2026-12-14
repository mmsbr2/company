#!/usr/bin/env bash
# Turns the Lereng Coffee video into the WebP frame sequence that
# src/pages/work/kopi.astro scrubs on scroll.
#
#   scripts/kopi-frames.sh [video] [step]
#
# video  defaults to assets-src/kopi/kopi.mp4 (swap in an upscale later)
# step   keep every Nth frame, default 3 (384 frames -> 128)
#
# Writes public/work/kopi/frames/lg/NNN.webp (1280 wide) and
# public/work/kopi/frames/sm/NNN.webp (720 wide), numbered from 000.
# If the frame count changes, update FRAME_COUNT in src/pages/work/kopi.astro.
set -euo pipefail

cd "$(dirname "$0")/.."
VIDEO="${1:-assets-src/kopi/kopi.mp4}"
STEP="${2:-3}"
OUT=public/work/kopi/frames
QUALITY=70

command -v ffmpeg >/dev/null || { echo "ffmpeg is required" >&2; exit 1; }
command -v cwebp >/dev/null || { echo "cwebp is required" >&2; exit 1; }

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

ffmpeg -v error -i "$VIDEO" \
  -vf "select='not(mod(n\,$STEP))'" -fps_mode vfr \
  -start_number 0 "$TMP/%03d.png"

rm -rf "$OUT/lg" "$OUT/sm"
mkdir -p "$OUT/lg" "$OUT/sm"

for f in "$TMP"/*.png; do
  n="$(basename "$f" .png)"
  cwebp -quiet -q "$QUALITY" -m 6 -resize 1280 0 "$f" -o "$OUT/lg/$n.webp"
  cwebp -quiet -q "$QUALITY" -m 6 -resize 720 0 "$f" -o "$OUT/sm/$n.webp"
done

count="$(ls "$OUT/lg" | wc -l)"
echo "$count frames"
du -sh "$OUT/lg" "$OUT/sm"
