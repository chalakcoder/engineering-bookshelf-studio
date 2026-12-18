#!/bin/zsh
# Regenerate narration. Usage: VOICE="Ava (Premium)" RATE=175 ./scripts/voiceover.sh
set -e
cd "$(dirname "$0")/.."
VOICE="${VOICE:-Tara}"
RATE="${RATE:-172}"
SCRIPT="../ddia-ch1-script.md"
mkdir -p public/voiceover .tmp
# Extract paragraph under each "## N." heading
awk '/^## [0-9]+\./{n=$2; sub(/\./,"",n); getline; print n "\t" $0}' "$SCRIPT" | while IFS=$'\t' read -r n text; do
  f=$(printf "s%02d" "$n")
  say -v "$VOICE" -r "$RATE" --file-format=WAVE --data-format=LEI16@48000 -o ".tmp/$f.wav" "$text" < /dev/null
  npx remotion ffmpeg -y -loglevel error -i ".tmp/$f.wav" -ar 48000 -ac 2 -b:a 192k "public/voiceover/$f.mp3" < /dev/null
  echo "$f done"
done
rm -rf .tmp
