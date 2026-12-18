// node --env-file=.env scripts/sfx-test.mjs <out.mp3> <seconds> "<prompt>"
import {ElevenLabsClient} from '@elevenlabs/elevenlabs-js';
import {writeFileSync} from 'node:fs';
const [out, secs, text] = process.argv.slice(2);
const stream = await new ElevenLabsClient().textToSoundEffects.convert({text, durationSeconds: Number(secs), promptInfluence: 0.6});
const chunks = [];
for await (const c of stream) chunks.push(Buffer.from(c));
writeFileSync(out, Buffer.concat(chunks));
console.log('wrote', out);
