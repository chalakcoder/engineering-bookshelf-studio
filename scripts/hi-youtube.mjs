// Writes YOUTUBE-HINGLISH.md: titles, descriptions and timestamps for the Hinglish chapter uploads,
// reusing the chapter labels from YOUTUBE.md and timings from src/timing-hi/chN.json.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
const STING = 75, END = 300, TR = 15, FPS = 30;
const yt = readFileSync('YOUTUBE.md', 'utf8');
const EN = {1: 'https://youtu.be/o2qF41E-bi8', 2: 'https://youtu.be/p-JLKO-5SbE', 3: 'https://youtu.be/sMV6_OPUw98', 4: 'https://youtu.be/q-NdHMnOn3M', 5: 'https://youtu.be/3l12LvruzdQ'};
const SHORT = {1: 'Every Data System Is a Trade-Off', 2: 'Fast, Reliable, Scalable?', 3: 'Tables, Documents or Graphs?', 4: 'LSM-Trees vs B-Trees', 5: 'Change Data Without Breaking It'};
const HOOK = {
  1: 'Designing Data-Intensive Applications का Chapter 1, Hinglish में और visuals के साथ: हर data system के पीछे के चार बड़े trade-offs.',
  2: 'Designing Data-Intensive Applications का Chapter 2, Hinglish में और visuals के साथ: performance, reliability, scalability और maintainability.',
  3: 'Designing Data-Intensive Applications का Chapter 3, Hinglish में और visuals के साथ: relational, document और graph data models.',
  4: 'Designing Data-Intensive Applications का Chapter 4, Hinglish में और visuals के साथ: LSM-trees, B-trees, column storage और indexes.',
  5: 'Designing Data-Intensive Applications का Chapter 5, Hinglish में और visuals के साथ: encoding, schema evolution और dataflow.',
};
const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
let md = '# Hinglish uploads: The Engineering Bookshelf\n\nSame visuals as the English videos (English on screen), narrated in Hinglish by Shubham (ElevenLabs voice clone). Rebuild: `npm run voice:hi -- "Shubham" N`, then `npx remotion render DDIA-ChN out/hinglish/engineering-bookshelf-ddia-chN-hinglish.mp4 --props=\'{"lang":"hi"}\'`, then `node scripts/hi-youtube.mjs`.\n\nUpload settings: playlist "Designing Data-Intensive Applications: Visual Guide", not made for kids, AI use: Yes (synthetic voice), video language Hindi.\n';
// Keep upload-status lines written by hand (e.g. "Uploaded …: https://youtu.be/…") across regenerations.
const old = existsSync('YOUTUBE-HINGLISH.md') ? readFileSync('YOUTUBE-HINGLISH.md', 'utf8') : '';
const status = (ch) => {
  const sec = old.split(`## Hinglish ${ch > 100 ? `Chapter ${Math.floor(ch / 100)} Part ${ch % 100}` : `Chapter ${ch}`}\n`)[1]?.split('\n## ')[0] ?? '';
  return [...sec.matchAll(/^(Uploaded.*|Not uploaded.*)$/gm)].map((m) => m[1]).join('\n');
};
for (const ch of [...Array.from({length: 14}, (_, i) => i + 1), 401, 402, 403, 404, 601, 602, 603, 604]) {
  const deep = ch > 100, book = deep ? Math.floor(ch / 100) : ch;
  let labels, tags;
  if (ch <= 5) {
    const block = yt.split(`## Video ${ch}\n`)[1].split('\n## ')[0];
    labels = [...block.matchAll(/^\d\d:\d\d (.+)$/gm)].map((m) => m[1]);
    tags = (block.match(/\*\*Tags:\*\* (.+)/) || [])[1];
  } else {
    // Chapters 6+ are Hinglish-only; their metadata comes from ../ddia-chN-hi-meta.json.
    const mf = `../ddia-ch${ch}-hi-meta.json`;
    if (!existsSync(mf) || !existsSync(`src/timing-hi/ch${ch}.json`)) continue;
    const meta = JSON.parse(readFileSync(mf, 'utf8'));
    if (!JSON.parse(readFileSync(`src/timing-hi/ch${ch}.json`, 'utf8')).scenes.length) continue;
    labels = meta.labels;
    tags = meta.tags;
    SHORT[ch] = meta.short;
    HOOK[ch] = meta.hook;
  }
  const t = JSON.parse(readFileSync(`src/timing-hi/ch${ch}.json`, 'utf8')).scenes;
  const frames = [t[0].frames, STING, ...t.slice(1).map((s) => s.frames), END];
  const starts = [];
  let acc = 0;
  frames.forEach((f, i) => { starts.push(Math.round(acc / FPS)); acc += f - TR; });
  const sceneStarts = [starts[0], ...starts.slice(2, 2 + t.length - 1)];
  if (labels.length !== sceneStarts.length) throw new Error(`ch${ch}: ${labels.length} labels vs ${sceneStarts.length} scenes`);
  const total = Math.round((acc + TR) / FPS);
  const title = deep ? `${SHORT[ch]} | DDIA Ch ${book} Part ${ch % 100} (Hinglish)` : `${SHORT[ch]} | DDIA Chapter ${ch} in Hinglish (Visual Guide)`;
  if (title.length > 100) throw new Error(`title too long: ${title}`);
  const st = status(ch);
  const file = existsSync(`out/hinglish/final/engineering-bookshelf-ddia-ch${ch}-hinglish.mp4`) ? `out/hinglish/final/engineering-bookshelf-ddia-ch${ch}-hinglish.mp4` : `out/hinglish/engineering-bookshelf-ddia-ch${ch}-hinglish.mp4`;
  md += `\n## Hinglish ${deep ? `Chapter ${book} Part ${ch % 100}` : `Chapter ${ch}`}\n\n${st ? st + '\n\n' : ''}File: \`${file}\` · captions \`out/hinglish/captions/ddia-ch${ch}-hinglish.srt\` (${mmss(total)})\n\n**Title:** ${title}\n\n**Description:**\n\n${HOOK[ch]}\n\n${labels.map((l, i) => `${mmss(sceneStarts[i])} ${l}`).join('\n')}\n\nBased on Chapter ${book} of *Designing Data-Intensive Applications*, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly). This video is an independent visual summary and is not affiliated with or endorsed by the authors or publisher. Narration voice is AI-generated (ElevenLabs).\n\nThe Engineering Bookshelf: engineering books, sketched chapter by chapter. Subscribe for the next ${deep ? 'part' : 'chapter'}.\n\n#systemdesign #DDIA #hinglish #techinhindi\n\n**Tags:** ${tags}, hinglish, system design in hindi, DDIA in hindi\n`;
}
writeFileSync('YOUTUBE-HINGLISH.md', md);
console.log('wrote YOUTUBE-HINGLISH.md');
