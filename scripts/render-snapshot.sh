#!/bin/zsh
# Render finished chapters from a snapshot of src/, so half-built chapters (being written in parallel) can't break the bundle.
#   scripts/render-snapshot.sh "6 7 8" 6 7      -> finished chapters list, then chapters to render
set -e
export PATH="/opt/homebrew/bin:$PATH"
P="${0:A:h:h}"
READY=(${=1}); shift
S=/tmp/ddia-render-snap
rm -rf $S; mkdir -p $S
rsync -a --exclude node_modules --exclude out --exclude public --exclude voice-samples --exclude voiceover-align "$P/" $S/
ln -s "$P/node_modules" $S/node_modules
ln -s "$P/public" $S/public
for n in {6..14} 601 602 603 604 401 402 403 404; do
  [[ -d $S/src/scenes-ch$n ]] || continue
  if (( ! ${READY[(Ie)$n]} )); then
    rm -rf $S/src/scenes-ch$n; mkdir -p $S/src/scenes-ch$n
    printf "import React from 'react';\nexport const SCENES_CH$n: {id: string; component: React.FC}[] = [];\n" > $S/src/scenes-ch$n/index.ts
  fi
done
cd $S
for n in "$@"; do
  npx remotion render DDIA-Ch$n "$P/out/hinglish/engineering-bookshelf-ddia-ch$n-hinglish.mp4" --concurrency=3 < /dev/null > /tmp/render-ch$n.log 2>&1 && echo "ch$n OK $(tail -1 /tmp/render-ch$n.log)" || echo "ch$n FAILED"
done
