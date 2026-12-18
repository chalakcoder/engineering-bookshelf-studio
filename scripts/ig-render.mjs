// Render Instagram stills: node scripts/ig-render.mjs [idPrefix]  → out/instagram/<date>/<n>.png
import {bundle} from '@remotion/bundler';
import {getCompositions, renderStill} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const prefix = process.argv[2] ?? 'IG-';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const comps = (await getCompositions(serveUrl)).filter((c) => c.id.startsWith(prefix));
for (const c of comps) {
  const [, date, n] = c.id.split('-');
  const dir = path.resolve('out/instagram', date);
  fs.mkdirSync(dir, {recursive: true});
  await renderStill({composition: c, serveUrl, output: path.join(dir, `${n}.png`)});
  console.log(c.id);
}
