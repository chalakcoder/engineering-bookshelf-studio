// Narration + word timings for a vertical reel, in one ElevenLabs call (with timestamps).
//   npm run reel:voice -- "Shubham" reel-ch4-hi
// Reads ../<name>-script.md ("## n. Title" then one line of narration per segment) and writes:
//   public/voiceover/<name>.mp3
//   src/<name>.json  -> {duration, segments: [{n, title, start}], words: [{t, s, e, seg}]}
import {ElevenLabsClient} from '@elevenlabs/elevenlabs-js';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';

if (!process.env.ELEVENLABS_API_KEY) {
  console.error('ELEVENLABS_API_KEY is not set. Run via npm so .env is loaded.');
  process.exit(1);
}
const [voiceName, name] = process.argv.slice(2);
const client = new ElevenLabsClient();
const MODEL = process.env.EL_MODEL || 'eleven_v4';

const voices = (await client.voices.getAll()).voices;
const voice = voices.find((v) => v.name.toLowerCase() === voiceName.toLowerCase()) || voices.find((v) => v.name.toLowerCase().startsWith(voiceName.toLowerCase()));
if (!voice) throw new Error(`Voice "${voiceName}" not found`);

const md = readFileSync(`../${name}-script.md`, 'utf8');
const segs = [];
md.replace(/^## (\d+)\.\s*([^\n]*)\n([^\n]+)/gm, (_, n, title, t) => segs.push({n: Number(n), title, text: t.trim()}));
const text = segs.map((s) => s.text).join(' ');

// Retries with a long timeout: the TTS API sometimes times out on long Hinglish scripts.
let res;
for (let attempt = 1; ; attempt++) {
  try {
    res = await client.textToSpeech.convertWithTimestamps(voice.voiceId, {
      text,
      modelId: MODEL,
      outputFormat: 'mp3_44100_128',
      voiceSettings: {stability: 0.5, similarityBoost: 0.8},
    }, {timeoutInSeconds: 600, maxRetries: 0});
    break;
  } catch (e) {
    if (attempt >= 3) throw e;
    console.error(`attempt ${attempt} failed (${e.message?.slice(0, 80)}), retrying in 30 s…`);
    await new Promise((r) => setTimeout(r, 30000));
  }
}
const al = res.alignment;
const chars = al.characters;
const st = al.characterStartTimesSeconds;
const en = al.characterEndTimesSeconds;

// Segment boundaries as character offsets in the joined text.
let off = 0;
const segStart = segs.map((s) => {
  const o = off;
  off += s.text.length + 1;
  return o;
});
const segOf = (i) => {
  let k = 0;
  while (k + 1 < segStart.length && segStart[k + 1] <= i) k++;
  return k;
};

// Words: split on spaces, using alignment times of first/last character.
const words = [];
let cur = null;
for (let i = 0; i < chars.length; i++) {
  if (/\s/.test(chars[i])) {
    if (cur) words.push(cur);
    cur = null;
    continue;
  }
  if (!cur) cur = {t: '', s: st[i], e: en[i], seg: segs[segOf(i)].n};
  cur.t += chars[i];
  cur.e = en[i];
}
if (cur) words.push(cur);

mkdirSync('public/voiceover', {recursive: true});
writeFileSync(`public/voiceover/${name}.mp3`, Buffer.from(res.audioBase64, 'base64'));
const out = {
  audio: `voiceover/${name}.mp3`,
  duration: en[en.length - 1],
  segments: segs.map((s, k) => ({n: s.n, title: s.title, start: st[segStart[k]] ?? 0})),
  words,
};
writeFileSync(`src/${name}.json`, JSON.stringify(out, null, 1));
console.log(`wrote public/voiceover/${name}.mp3 and src/${name}.json · ${out.duration.toFixed(1)} s · ${words.length} words · ${text.length} chars`);
console.log(out.segments.map((s) => `${s.n}:${s.start.toFixed(1)}`).join(' '));
