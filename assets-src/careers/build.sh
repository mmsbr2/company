#!/usr/bin/env bash
# Rebuild public/careers/*.webp from the unDraw SVGs in this folder.
# Needs rsvg-convert and ImageMagick. Run from the repo root.
set -euo pipefail
src=assets-src/careers
out=public/careers
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
accent='#ffb300' # --kunyit, replaces unDraw's default purple

render() { # name background size
  sed "s/#6c63ff/$accent/gI" "$src/$1.svg" > "$tmp/$1.svg"
  rsvg-convert -w "$3" -h "$3" --keep-aspect-ratio "$tmp/$1.svg" -o "$tmp/$1.png"
  magick -size 800x800 "xc:$2" "$tmp/$1.png" -gravity center -geometry +0+24 -composite "$tmp/$1-bg.png"
}

render designer '#ffe1d2' 600
render web      '#d3efe0' 600
render mobile   '#d5e7f7' 600
render writer   '#e6dcf5' 600
render hero     '#fff0c2' 560
# Cicak waves from the corner of the hero, so the scene still reads as Cicak Studio.
magick "$tmp/hero-bg.png" \( public/mascot/wave.webp -resize x190 \) -gravity southwest -geometry +56+40 -composite "$tmp/hero-bg.png"

for n in designer web mobile writer hero; do
  magick "$tmp/$n-bg.png" -strip -quality 82 -define webp:method=6 "$out/$n.webp"
done
