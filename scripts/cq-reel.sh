#!/bin/zsh
# Curiosity reels: render → master → IG copy → cover.
#   scripts/cq-reel.sh tatkal upi   → out/reels/instagram/reel-ddia-cq-<name>-ig.mp4 + cover-cq-<name>.jpg
set -e
for K in "$@"; do
  C=${(C)K}
  npx remotion render Reel-Cq-$C-Hi out/reels/reel-ddia-cq-$K-hinglish.mp4 --log=error
  node scripts/master-reel.mjs cq-$K
  /opt/homebrew/bin/ffmpeg -v error -y -i out/reels/final/reel-ddia-cq-$K-hinglish.mp4 -c:v libx264 -preset slow -crf 24 -maxrate 1200k -bufsize 2400k -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart out/reels/instagram/reel-ddia-cq-$K-ig.mp4
  npx remotion still Reel-Cover-Cq-$K out/reels/instagram/cover-cq-$K.png --log=error
  /opt/homebrew/bin/ffmpeg -v error -y -i out/reels/instagram/cover-cq-$K.png -q:v 2 out/reels/instagram/cover-cq-$K.jpg && rm out/reels/instagram/cover-cq-$K.png
  ls -la out/reels/instagram/reel-ddia-cq-$K-ig.mp4
done
