// ElevenLabs narration for the DDIA chapter videos.
// Run through npm so the key is loaded from .env (ELEVENLABS_API_KEY) before the SDK starts:
//   npm run voices                         -> pre-made voices your plan can use
//   npm run voice:sample -- "George" ...   -> voice-samples/el-<Name>.mp3
//   npm run voice:full -- "George"         -> public/voiceover/s01..s11.mp3 (chapter 1)
//   npm run voice:full -- "George" 2       -> public/voiceover/ch2/s01..s11.mp3
import {ElevenLabsClient} from '@elevenlabs/elevenlabs-js';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';

if (!process.env.ELEVENLABS_API_KEY) {
  console.error('ELEVENLABS_API_KEY is not set. Run via npm (it loads .env), or run "npx -y @elevenlabs/cli@latest onboard init".');
  process.exit(1);
}

const client = new ElevenLabsClient();
const MODEL = process.env.EL_MODEL || 'eleven_v4';
const SAMPLE =
  'You send a request and get no reply. Maybe the request was lost. Maybe the server crashed halfway through. From the outside, all three look exactly the same: a timeout.';

const allVoices = async () => (await client.voices.getAll()).voices;

const findVoice = async (name) => {
  const all = await allVoices();
  const n = name.toLowerCase();
  const v = all.find((x) => x.name.toLowerCase() === n) || all.find((x) => x.name.toLowerCase().startsWith(n));
  if (!v) throw new Error(`Voice "${name}" not found. Run "npm run voices" to see names.`);
  return v;
};

const tts = async (voiceId, text, previousText, nextText) => {
  const stream = await client.textToSpeech.convert(voiceId, {
    text,
    modelId: MODEL,
    outputFormat: 'mp3_44100_128',
    previousText,
    nextText,
    voiceSettings: {stability: 0.5, similarityBoost: 0.75},
  });
  return Buffer.from(await new Response(stream).arrayBuffer());
};

const [mode, ...names] = process.argv.slice(2);
if (mode === 'list') {
  for (const v of await allVoices()) {
    const l = v.labels || {};
    console.log(`${v.name.padEnd(34)} ${v.category.padEnd(10)} ${[l.gender, l.accent, l.age, l.descriptive || l.description, l.use_case].filter(Boolean).join(' · ')}`);
  }
} else if (mode === 'sample') {
  mkdirSync('voice-samples', {recursive: true});
  for (const n of names) {
    const v = await findVoice(n);
    const f = `voice-samples/el-${v.name.split(/\s|-/)[0]}.mp3`;
    writeFileSync(f, await tts(v.voiceId, SAMPLE));
    console.log('wrote', f);
  }
} else if (mode === 'full') {
  const v = await findVoice(names[0]);
  const ch = Number(names[1] || 1);
  const md = readFileSync(`../ddia-ch${ch}-script.md`, 'utf8');
  const dir = ch === 1 ? 'public/voiceover' : `public/voiceover/ch${ch}`;
  const texts = [];
  md.replace(/^## (\d+)\.[^\n]*\n([^\n]+)/gm, (_, n, t) => (texts[Number(n) - 1] = t));
  mkdirSync(dir, {recursive: true});
  for (let i = 0; i < texts.length; i++) {
    const f = `${dir}/s${String(i + 1).padStart(2, '0')}.mp3`;
    writeFileSync(f, await tts(v.voiceId, texts[i], texts[i - 1], texts[i + 1]));
    console.log('wrote', f);
  }
} else {
  console.log('Usage: list | sample "Voice" ... | full "Voice"');
}
