// One-off expressive voice test: node --env-file=.env scripts/voice-test.mjs <textfile> <out.mp3> [stability]
import {ElevenLabsClient} from '@elevenlabs/elevenlabs-js';
import {readFileSync, writeFileSync} from 'node:fs';
const [file, out, stab = '0.35'] = process.argv.slice(2);
const text = readFileSync(file, 'utf8').trim();
const client = new ElevenLabsClient();
const voice = (await client.voices.getAll()).voices.find((v) => v.name.toLowerCase().startsWith('shubham'));
const res = await client.textToSpeech.convertWithTimestamps(voice.voiceId, {
  text, modelId: 'eleven_v4', outputFormat: 'mp3_44100_128', voiceSettings: {stability: Number(stab), similarityBoost: 0.8},
});
writeFileSync(out, Buffer.from(res.audioBase64, 'base64'));
writeFileSync(out.replace('.mp3', '.align.json'), JSON.stringify({text, alignment: res.alignment}));
const al = res.alignment;
console.log(out, text.length, 'chars; alignment chars match input:', al.characters.join('') === text, '; dur', al.characterEndTimesSeconds.at(-1).toFixed(1), 's');
