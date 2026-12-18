// Final audio master for a rendered reel (same sound as the chapters: polished voice + cinematic bed + whoosh per segment).
//   node scripts/master-reel.mjs 9   -> out/reels/final/reel-ddia-ch9-hinglish.mp4
// Reads segment starts from src/reel-chN-hi.json. Video stream is copied. Needs Homebrew ffmpeg.
import {readFileSync, mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

const N = process.argv[2];
if (!N) throw new Error('Usage: node scripts/master-reel.mjs <chapter | cq-name>');
const B = /^\d+$/.test(N) ? `ch${N}` : N; // 9 -> ch9, cq-tatkal -> cq-tatkal
const IN = `out/reels/reel-ddia-${B}-hinglish.mp4`;
const OUT = `out/reels/final/reel-ddia-${B}-hinglish.mp4`;
const FF = '/opt/homebrew/bin/ffmpeg';
const MUSIC_VOL = Number(process.env.MUSIC_VOL || 0.22), WHOOSH = 0.45;

const data = JSON.parse(readFileSync(`src/reel-${B}-hi.json`, 'utf8'));
const dur = parseFloat(execFileSync('/opt/homebrew/bin/ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', IN]).toString());
const whooshes = data.segments.slice(1).map((s) => Math.max(0, s.start - 0.25));
const ms = (s) => Math.round(s * 1000);

const parts = [
  `[0:a]highpass=f=80,equalizer=f=200:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=2,asplit[voice][sc]`,
  `[1:a]atrim=0:${dur.toFixed(2)},volume=${MUSIC_VOL},afade=t=in:d=1,afade=t=out:st=${(dur - 2).toFixed(2)}:d=2[mraw]`,
  `[mraw][sc]sidechaincompress=threshold=0.03:ratio=4:attack=30:release=500[music]`,
  `[2:a]asplit=${whooshes.length}${whooshes.map((_, k) => `[ws${k}]`).join('')}`,
  ...whooshes.map((t, k) => `[ws${k}]volume=${WHOOSH},adelay=${ms(t)}:all=1[w${k}]`),
  `${whooshes.map((_, k) => `[w${k}]`).join('')}amix=inputs=${whooshes.length}:normalize=0[sfx]`,
  `[voice][music][sfx]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[out]`,
];
mkdirSync('out/reels/final', {recursive: true});
execFileSync(FF, ['-hide_banner', '-loglevel', 'error', '-y', '-i', IN, '-i', 'public/audio/music-bed-cinematic.mp3', '-i', 'public/audio/sfx-whoosh.mp3',
  '-filter_complex', parts.join(';'), '-map', '0:v', '-map', '[out]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', OUT], {stdio: ['ignore', 'inherit', 'inherit']});
console.log(`${OUT}: ${dur.toFixed(1)} s · ${whooshes.length} whooshes`);
