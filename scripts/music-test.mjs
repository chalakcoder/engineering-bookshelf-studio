// Generate a short instrumental music bed: node --env-file=.env scripts/music-test.mjs <out.mp3> <seconds> "<prompt>"
import {ElevenLabsClient} from '@elevenlabs/elevenlabs-js';
import {writeFileSync} from 'node:fs';
const [out, secs, prompt] = process.argv.slice(2);
const stream = await new ElevenLabsClient().music.compose({prompt, musicLengthMs: Number(secs) * 1000, forceInstrumental: true});
const chunks = [];
for await (const c of stream) chunks.push(c);
writeFileSync(out, Buffer.concat(chunks.map((c) => Buffer.from(c))));
console.log('wrote', out);
