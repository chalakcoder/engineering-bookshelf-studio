#!/bin/zsh
# Re-render reels with the hook-first opening + new cover, then master and make the IG copy.
#   scripts/hook-reel.sh 7 8 9   → out/reels/final/…, out/reels/instagram/reel-ddia-chN-ig.mp4 + cover-chN.jpg
# Old versions are kept in out/reels/pre-hook/.
set -e
for N in "$@"; do
  npx remotion render Reel-Ch$N-Hi out/reels/reel-ddia-ch$N-hinglish.mp4 --log=error
  node scripts/master-reel.mjs $N
  /opt/homebrew/bin/ffmpeg -v error -y -i out/reels/final/reel-ddia-ch$N-hinglish.mp4 -c:v libx264 -preset slow -crf 24 -maxrate 1200k -bufsize 2400k -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart out/reels/instagram/reel-ddia-ch$N-ig.mp4
  npx remotion still Reel-Cover-Ch$N out/reels/instagram/cover-ch$N.png --log=error
  /opt/homebrew/bin/ffmpeg -v error -y -i out/reels/instagram/cover-ch$N.png -q:v 2 out/reels/instagram/cover-ch$N.jpg && rm out/reels/instagram/cover-ch$N.png
  ls -la out/reels/instagram/reel-ddia-ch$N-ig.mp4
done
