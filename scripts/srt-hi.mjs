// Hinglish subtitles (.srt) for a rendered chapter, timed from the ElevenLabs character alignment.
//   node scripts/srt-hi.mjs 6        -> out/hinglish/captions/ddia-ch6-hinglish.srt
// Mirrors the chapter layout in src/Video.tsx: scene 1, brand sting, scenes 2..N, end screen,
// with a 15-frame cross-fade between parts (each part starts 15 frames before the previous one ends).
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';

const CH = Number(process.argv[2]);
if (!CH) throw new Error('Usage: node scripts/srt-hi.mjs <chapter>');
const FPS = 30, TRANSITION = 15, STING = 75, MAX = 44;
const t = JSON.parse(readFileSync(`src/timing-hi/ch${CH}.json`, 'utf8'));

const frames = [t.scenes[0].frames, STING, ...t.scenes.slice(1).map((s) => s.frames)];
const starts = [];
let acc = 0;
frames.forEach((f) => (starts.push(acc), (acc += f - TRANSITION)));
const sceneStart = (i) => (i === 0 ? 0 : starts[i + 1]) / FPS; // skip the sting slot

const ts = (sec) => {
  const ms = Math.max(0, Math.round(sec * 1000));
  const p = (n, w = 2) => String(n).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};

const cues = [];
t.scenes.forEach((s, i) => {
  const {text, alignment: al} = JSON.parse(readFileSync(`voiceover-align/hi/ch${CH}/s${String(i + 1).padStart(2, '0')}.json`, 'utf8'));
  const st = al.characterStartTimesSeconds, en = al.characterEndTimesSeconds;
  const exact = al.characters.join('') === text;
  const dur = en[en.length - 1];
  const at = (k, arr) => (exact ? arr[Math.min(k, arr.length - 1)] : (k / text.length) * dur);
  // Split into phrases at punctuation, then pack words into lines of at most MAX characters.
  // [audio tags] are not spoken: skip them.
  const words = [...text.matchAll(/\[[^\]]*\]|[^\s[]+/g)].filter((m) => m[0][0] !== '[').map((m) => ({w: m[0], a: m.index, b: m.index + m[0].length - 1}));
  let line = [];
  const flush = () => {
    if (!line.length) return;
    cues.push({from: sceneStart(i) + at(line[0].a, st), to: sceneStart(i) + at(line[line.length - 1].b, en) + 0.15, text: line.map((x) => x.w).join(' ')});
    line = [];
  };
  for (const w of words) {
    const len = line.reduce((a, x) => a + x.w.length + 1, 0) + w.w.length;
    if (line.length && len > MAX) flush();
    line.push(w);
    if (/[।.?!]$/.test(w.w) || (/[,:]$/.test(w.w) && len > MAX * 0.55)) flush();
  }
  flush();
});
// No overlaps: each cue ends before the next one starts.
cues.forEach((c, k) => k + 1 < cues.length && (c.to = Math.min(c.to, cues[k + 1].from - 0.02)));
mkdirSync('out/hinglish/captions', {recursive: true});
const file = `out/hinglish/captions/ddia-ch${CH}-hinglish.srt`;
writeFileSync(file, cues.map((c, k) => `${k + 1}\n${ts(c.from)} --> ${ts(c.to)}\n${c.text}\n`).join('\n'));
console.log(`${file}: ${cues.length} captions, last at ${ts(cues[cues.length - 1].to)}`);
