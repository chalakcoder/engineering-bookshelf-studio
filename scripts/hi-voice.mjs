// Hinglish narration + exact cue timings for a full chapter, from ElevenLabs character timestamps.
//   npm run voice:hi -- "Shubham" 1          -> public/voiceover/hi/ch1/s01..sNN.mp3 + src/timing-hi/ch1.json
//   npm run voice:hi -- "Shubham" 1 --retime -> rebuild timings from saved alignments (no credits used)
// Reads ../ddia-ch<N>-hi-script.md: "## n. Title" then one line of narration with [[key]] cue markers.
// Each [[key]] fires at the first spoken character after it. Single-bracket [tags] (e.g. [excited]) are
// eleven_v4 audio tags: sent to the voice, not spoken, and stripped from subtitles. Keys must match the English timing file when one exists (chapters 1–5).
//   npm run voice:hi -- x 6 --count          -> character count + cue keys only (no credits used)
import {ElevenLabsClient} from '@elevenlabs/elevenlabs-js';
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

const FPS = 30, PAD = 0.9;
const args = process.argv.slice(2);
const retime = args.includes('--retime');
const [voiceName, chArg] = args.filter((a) => !a.startsWith('--'));
const CH = Number(chArg);
if (!CH) throw new Error('Usage: voice:hi -- "Voice" <chapter> [--retime]');

const md = readFileSync(`../ddia-ch${CH}-hi-script.md`, 'utf8');
const raw = [];
md.replace(/^## (\d+)\.[^\n]*\n([^\n]+)/gm, (_, n, t) => (raw[Number(n) - 1] = t.trim()));

// Strip markers, remember where each one sits in the spoken text.
const scenes = raw.map((t) => {
  let text = '';
  const marks = {};
  const re = /\s*\[\[(\w+)\]\]/g;
  let last = 0;
  for (const m of t.matchAll(re)) {
    text += t.slice(last, m.index);
    if (text.length && !/\s$/.test(text)) text += ' ';
    marks[m[1]] = text.length;
    last = m.index + m[0].length;
  }
  text += t.slice(last);
  return {text: text.replace(/\s+/g, ' ').trim(), marks};
});

// Chapters 1–5 also exist in English: their cue keys must match. Chapters 6+ are Hinglish-only.
const enFile = CH === 1 ? 'src/timing.json' : `src/timing-ch${CH}.json`;
const en = existsSync(enFile) ? JSON.parse(readFileSync(enFile, 'utf8')) : null;
if (en && en.scenes.length !== scenes.length) throw new Error(`Scene count ${scenes.length} != English ${en.scenes.length}`);
if (args.includes('--count')) {
  const n = scenes.reduce((a, s) => a + s.text.length, 0);
  console.log(`ch${CH}: ${scenes.length} scenes, ${n} characters (≈ credits). Cues: ${scenes.map((s, i) => `${i + 1}[${Object.keys(s.marks).join(',')}]`).join(' ')}`);
  process.exit(0);
}
if (en) scenes.forEach((s, i) => {
  const want = Object.keys(en.scenes[i].cues).sort().join(',');
  const got = Object.keys(s.marks).sort().join(',');
  if (want !== got) throw new Error(`Scene ${i + 1} cues differ.\n want: ${want}\n  got: ${got}`);
});

const dir = `public/voiceover/hi/ch${CH}`;
const alDir = `voiceover-align/hi/ch${CH}`;
mkdirSync(dir, {recursive: true});
mkdirSync(alDir, {recursive: true});

let client, voice;
if (!retime) {
  if (!process.env.ELEVENLABS_API_KEY) {
    console.error('ELEVENLABS_API_KEY is not set. Run via npm so .env is loaded.');
    process.exit(1);
  }
  client = new ElevenLabsClient();
  const vs = (await client.voices.getAll()).voices;
  voice = vs.find((v) => v.name.toLowerCase() === voiceName.toLowerCase()) || vs.find((v) => v.name.toLowerCase().startsWith(voiceName.toLowerCase()));
  if (!voice) throw new Error(`Voice "${voiceName}" not found`);
}

const out = [];
let chars = 0;
for (let i = 0; i < scenes.length; i++) {
  const id = `s${String(i + 1).padStart(2, '0')}`;
  const mp3 = `${dir}/${id}.mp3`;
  const alFile = `${alDir}/${id}.json`;
  const {text, marks} = scenes[i];
  let al;
  const saved = existsSync(alFile) ? JSON.parse(readFileSync(alFile, 'utf8')) : null;
  if (saved && saved.text === text && existsSync(mp3)) {
    al = saved.alignment;
  } else {
    if (retime) throw new Error(`${id}: no saved audio for the current text; run without --retime`);
    const call = () => client.textToSpeech.convertWithTimestamps(voice.voiceId, {
      text,
      modelId: process.env.EL_MODEL || 'eleven_v4',
      outputFormat: 'mp3_44100_128',
      previousText: scenes[i - 1]?.text,
      nextText: scenes[i + 1]?.text,
      // Style C (expressive): lower stability lets v4 act on [audio tags]. Override with VOICE_STABILITY.
      voiceSettings: {stability: Number(process.env.VOICE_STABILITY || 0.35), similarityBoost: 0.8},
    });
    let res;
    for (let attempt = 1; ; attempt++) {
      try {
        res = await call();
        break;
      } catch (e) {
        // Several chapters may be voiced in parallel: back off on rate limits / busy server.
        const code = e?.statusCode ?? e?.status;
        if (attempt >= 6 || ![429, 500, 502, 503].includes(code)) throw e;
        console.log(`${id}: HTTP ${code}, retry ${attempt} in ${attempt * 10}s`);
        await new Promise((r) => setTimeout(r, attempt * 10000));
      }
    }
    writeFileSync(mp3, Buffer.from(res.audioBase64, 'base64'));
    al = res.alignment;
    writeFileSync(alFile, JSON.stringify({text, alignment: al}));
    chars += text.length;
    console.log('wrote', mp3);
  }
  const st = al.characterStartTimesSeconds;
  const exact = al.characters.join('') === text;
  const dur = parseFloat(execFileSync('npx', ['remotion', 'ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]).toString());
  const cues = {};
  for (const [k, pos] of Object.entries(marks)) {
    let p = pos;
    while (p < text.length && /\s/.test(text[p])) p++;
    // Alignment normally mirrors the input text 1:1; if not, fall back to proportional position.
    const sec = exact ? st[Math.min(p, st.length - 1)] : (p / text.length) * dur;
    cues[k] = Math.max(0, Math.round(sec * FPS) - 3); // land a hair before the word
  }
  out.push({n: i + 1, audio: mp3.replace('public/', ''), frames: Math.ceil((dur + PAD) * FPS), cues, ...(exact ? {} : {approx: true})});
}

mkdirSync('src/timing-hi', {recursive: true});
writeFileSync(`src/timing-hi/ch${CH}.json`, JSON.stringify({fps: FPS, scenes: out}, null, 1));
const total = out.reduce((a, s) => a + s.frames, 0);
console.log(`ch${CH}: ${out.map((s) => `${s.n}:${s.frames}${s.approx ? '~' : ''}`).join(' ')} · total ${total} (${(total / FPS / 60).toFixed(1)} min of scenes) · ${chars} chars sent`);
