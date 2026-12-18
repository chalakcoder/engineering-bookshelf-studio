// Final audio master for a rendered Hinglish chapter (style chosen 2026-12-08: polished voice + cinematic bed + soft SFX).
//   node scripts/master-hi.mjs 6   -> out/hinglish/final/engineering-bookshelf-ddia-ch6-hinglish.mp4
// Video stream is copied untouched. Audio chain:
//   voice: high-pass, de-mud, presence lift, gentle compression
//   music: public/audio/music-bed-cinematic.mp3 at about -29 LUFS, ducked under speech (sidechain), faded in/out
//   sfx:   whoosh at every part start (sting + scenes), soft error buzz at 0.15 s (hooks open on a failure), quiet pop on cues
//   master: loudnorm to -14 LUFS, true peak -1.5 dB (YouTube level)
// Needs Homebrew ffmpeg (Remotion's bundled ffmpeg lacks these filters).
import {readFileSync, mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

const CH = Number(process.argv[2]);
if (!CH) throw new Error('Usage: node scripts/master-hi.mjs <chapter> [in.mp4] [out.mp4]');
const name = `engineering-bookshelf-ddia-ch${CH}-hinglish.mp4`;
const IN = process.argv[3] || `out/hinglish/${name}`;
const OUT = process.argv[4] || `out/hinglish/final/${name}`;
const FF = '/opt/homebrew/bin/ffmpeg';
const FPS = 30, TRANSITION = 15, STING = 75;
const MUSIC_VOL = Number(process.env.MUSIC_VOL || 0.2), WHOOSH = 0.5, POP = 0.4, ALERT = 0.45, MIN_GAP = 1.5;

const t = JSON.parse(readFileSync(`src/timing-hi/ch${CH}.json`, 'utf8'));
// Same layout as src/Video.tsx / srt-hi.mjs: scene 1, sting, scenes 2..N, end screen; 15-frame overlaps.
const frames = [t.scenes[0].frames, STING, ...t.scenes.slice(1).map((s) => s.frames)];
const starts = [];
let acc = 0;
frames.forEach((f) => (starts.push(acc), (acc += f - TRANSITION)));
const sceneStartF = (i) => (i === 0 ? 0 : starts[i + 1]);

const dur = parseFloat(execFileSync('/opt/homebrew/bin/ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', IN]).toString());

const whooshes = starts.slice(1).map((f) => Math.max(0, f / FPS - 0.25));
const pops = [];
t.scenes.forEach((s, i) => {
  for (const c of Object.values(s.cues).sort((a, b) => a - b)) {
    if (c < 20) continue; // scene start already has a whoosh
    const sec = (sceneStartF(i) + c) / FPS;
    const near = [...whooshes, ...pops].some((x) => Math.abs(x - sec) < MIN_GAP);
    if (!near) pops.push(sec);
  }
});

const ms = (s) => Math.round(s * 1000);
const parts = [];
parts.push(`[0:a]highpass=f=80,equalizer=f=200:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=2,asplit[voice][sc]`);
parts.push(`[1:a]atrim=0:${dur.toFixed(2)},volume=${MUSIC_VOL},afade=t=in:d=2,afade=t=out:st=${(dur - 4).toFixed(2)}:d=4[mraw]`);
parts.push(`[mraw][sc]sidechaincompress=threshold=0.03:ratio=4:attack=30:release=500[music]`);
const bus = [];
const place = (input, label, times, vol) => {
  if (!times.length) return;
  const outs = times.map((_, k) => `[${label}${k}]`);
  parts.push(`[${input}:a]asplit=${times.length}${times.map((_, k) => `[${label}s${k}]`).join('')}`);
  times.forEach((sec, k) => parts.push(`[${label}s${k}]volume=${vol},adelay=${ms(sec)}:all=1${outs[k]}`));
  bus.push(...outs);
};
place(2, 'w', whooshes, WHOOSH);
place(3, 'p', pops, POP);
place(4, 'a', [0.15], ALERT);
parts.push(`${bus.join('')}amix=inputs=${bus.length}:normalize=0[sfx]`);
parts.push(`[voice][music][sfx]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[out]`);

mkdirSync(OUT.replace(/\/[^/]+$/, ''), {recursive: true});
execFileSync(FF, [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-i', IN,
  '-i', 'public/audio/music-bed-cinematic.mp3',
  '-i', 'public/audio/sfx-whoosh.mp3',
  '-i', 'public/audio/sfx-pop.mp3',
  '-i', 'public/audio/sfx-alert.mp3',
  '-filter_complex', parts.join(';'),
  '-map', '0:v', '-map', '[out]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', OUT,
], {stdio: ['ignore', 'inherit', 'inherit']});
console.log(`${OUT}: ${dur.toFixed(1)} s · ${whooshes.length} whooshes · ${pops.length} pops`);
