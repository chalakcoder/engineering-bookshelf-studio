// Builds src/timing.json (chapter 1) or src/timing-chN.json: per-scene frame count
// (from narration length) and cue frames (estimated from where a phrase sits in the spoken text).
//   node scripts/timing.mjs      -> chapter 1
//   node scripts/timing.mjs 2    -> chapter 2
import {readFileSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const FPS = 30, PAD = 0.9; // seconds of breathing room after each line
const CH = Number(process.argv[2] || 1);
const md = readFileSync(`../ddia-ch${CH}-script.md`, 'utf8');
const texts = {};
md.replace(/^## (\d+)\.[^\n]*\n([^\n]+)/gm, (_, n, t) => (texts[n] = t));
const CUES = {1: {
  1: {title: 'Every database', noPerfect: 'There is no perfect', book: 'Chapter one', walk: "Let's walk"},
  2: {a: 'Operational versus', b: 'Running software', c: 'One machine', d: 'And what a business'},
  3: {table: 'Picture one', ask1: 'show me order', oneRow: 'That touches one row', oltp: 'This is online', ask2: 'Now an analyst', sweep: 'That query sweeps', cols: 'but only reads', perStore: 'returns one number', olap: 'This is analytical', same: 'Same data'},
  4: {q: 'So why not', r1: 'Data is scattered', r2: 'Layouts that are good', r3: 'A heavy analytical', r4: 'And production databases', wh: 'The answer is', etl: 'filled by a process'},
  5: {lake: 'Data scientists', lakeDef: 'That lives in a data lake', etl: 'In ETL', elt: 'In ELT', reverse: 'And when results'},
  6: {sor: 'A system of record', wins: 'if anything disagrees', derived: 'Everything built from it', test: 'The test is simple', cache: 'Lose the cache', lostSor: 'Lose the system of record', usage: "Notice it's how"},
  7: {intro: 'Next, build or buy', peak: 'If you own machines', steady: 'When load is steady', spiky: 'When load is spiky', control: 'The price of the cloud'},
  8: {intro: 'Cloud native systems', coupled: 'Traditionally', dies: 'so if a server dies', split: 'Cloud native databases split', s3: 'Durable data lives', kill: 'Kill a compute node', net: 'The trade-off is'},
  9: {why: 'Why distribute', reasons: 'Because users', cost: 'But distribution has', send: 'You send a request', f1: 'Maybe the request was lost', f2: 'Maybe the server crashed', f3: 'Maybe it did the work', same: 'From the outside', retry: 'Retry blindly', advice: "So the chapter's advice"},
  10: {people: 'Finally, data is about', gdpr: 'Privacy laws', log: 'But many systems', spread: "and a person's data spreads", hard: 'Deleting one person', iceberg: 'And the storage bill', below: 'Below the surface', less: 'Often the best decision'},
  11: {r1: 'Keep transactional', r2: 'Choose cloud', r3: 'Stay on a single', r4: 'And collect only', next: 'In the next chapter', thanks: 'Thanks for watching'},
}, 2: {
  1: {slow: 'A slow app', users: "Users don't care", ch: 'Chapter two', w1: 'performance', w2: 'reliability', w3: 'scalability', w4: 'maintainability', measure: 'And it shows you'},
  2: {ex: 'The running example', stats: 'Users post', pull: 'Option one', pullMath: 'With millions', push: 'Option two', trivial: 'Reading becomes'},
  3: {fan: 'That copying', mv: 'A precomputed', cost: 'Writes get more', celeb: 'The catch', hundredM: 'One post from', hybrid: 'The fix is'},
  4: {two: 'Two numbers', rt: 'Response time is', tp: 'Throughput is', queue: 'As a server nears', retry: 'Worse, slow', storm: 'That retry storm'},
  5: {avg: 'Not with the average', sort: 'Sort every', p50: 'The middle one', p99: 'The p99', tail: 'These tail', valuable: 'because the slowest'},
  6: {fan: 'Tails get worse', onePct: 'If just one percent', slo: 'Teams write', sla: 'A service level agreement', merge: 'And never average'},
  7: {rel: 'Reliability means', fault: 'A fault is', failure: 'A failure is', goal: 'The goal', scale: 'At scale', disks: 'With ten thousand', indep: 'Hardware faults', corr: 'Software faults'},
  8: {red: 'Modern systems', rolling: 'which also lets', people: 'But the leading', blame: "The answer isn't", list: "It's fast rollbacks", post: 'blameless postmortems'},
  9: {wrong: 'Is your system', describe: 'Instead, describe', up: 'You can scale up', disk: 'share one disk', out: 'or scale out', nomagic: "There's no magic", tenx: 'Expect to rethink', dont: "and don't build"},
  10: {maint: 'Finally, maintain', cost: 'Most of software', three: 'Three principles', op: 'Operability:', simp: 'Simplicity:', sql: 'the way SQL', evo: 'Evolvability:', rev: 'And keep changes'},
  11: {r1: 'Performance:', r2: 'Reliability:', r3: 'Scalability:', r4: 'Maintainability:', next: 'In the next chapter', thanks: 'Thanks for watching'},
}, 3: {
  1: {shape: 'The way you shape', tour: 'Chapter three tours', models: 'tables, documents', each: 'For each one'},
  2: {imp: 'In an imperative', dec: 'In a declarative', opt: "The database's query optimizer", faster: 'So the database can get'},
  3: {resume: 'Take a résumé', rel: 'In a relational', doc: 'In a document', fits: 'For a tree', orm: 'Mapping nested'},
  4: {q: 'Should each record', id: 'Store the ID', rename: 'Rename a city', copy: 'Copy the text', crash: 'But every rename', derived: 'Denormalized data'},
  5: {shapes: 'Relationships come', one: 'One-to-many', mto: 'Many-to-one', mtm: 'And many-to-many', cross: 'Once your data'},
  6: {star: 'Analytics has', fact: 'In the middle', dims: 'Around it', snow: 'Split the dimensions', fine: 'Here, denormalizing'},
  7: {myth: 'Document databases', when: 'The question is when', write: 'Schema-on-write', read: 'Schema-on-read', neither: 'Neither wins', conv: 'And the two camps'},
  8: {graph: 'When anything', v: 'Vertices are', e: 'Edges are', ask: 'Ask: who', cypher: 'In the graph language', sql: 'In SQL'},
  9: {triples: "There's another way", ex: 'Priya, born in', rdf: 'This is the model', gql: 'And despite its name', shape: 'It lets an app', ban: 'and it deliberately'},
  10: {es: 'Now a very', append: 'Instead of updating', views: 'From that log', replay: 'Found a bug', cqrs: 'Keeping the write', catch: 'The catch'},
  11: {ds: 'Finally, data science', df: 'Tools like Pandas', matrix: 'For machine learning', grid: 'User ratings', onehot: 'Categories become'},
  12: {r1: 'Documents for', r2: 'Relational for', r3: 'Graphs when', r4: 'Event logs when', r5: 'And data frames', mix: 'Most real systems', next: 'In the next chapter', thanks: 'Thanks for watching'},
}, 4: {
  1: {two: 'A database has', hood: 'Chapter four', tune: "You'll probably", fam1: 'engines built to find', fam2: 'engines built to scan'},
  2: {file: 'Start with', write: 'To write', read: 'To read', slower: 'That gets slower', index: 'The fix is', cost: 'But every index'},
  3: {hash: 'First idea', jump: 'Reads become', but: 'But every key', sorted: 'Better idea', sparse: 'Now you only need', find: 'To find handiwork'},
  4: {q: 'But writes arrive', mem: 'New writes go', flush: 'When it gets big', read: 'Reads check', compact: 'In the background', tomb: 'Deletes are written', lsm: 'This design'},
  5: {waste: 'Checking many', bloom: 'So each file', styles: 'Compaction comes', size: 'Size-tiered', level: 'Leveled splits', who: 'RocksDB'},
  6: {btree: 'The other family', pages: 'Data lives', find: 'To find a key', depth: 'With hundreds', split: 'When a page', wal: 'To survive'},
  7: {which: 'So which', rule: 'A rough rule', seq: 'LSM-trees write', pages: 'B-trees rewrite', amp: 'That extra', stall: 'But LSM-trees can', test: 'Benchmarks'},
  8: {more: 'Tables usually', sec: 'A secondary index', where: 'The row itself', cover: 'A covering index', mem: 'And in-memory'},
  9: {game: 'Analytics is', q: 'A query might', row: 'A row store', col: 'A column store', who: 'This is how', lake: "Today's lakehouse"},
  10: {comp: 'Columns compress', bitmap: 'A column with few', and: 'A filter like', sort: 'Sorting rows', batch: 'And the CPU', cube: 'A data cube'},
  11: {special: 'Some queries', geo: 'A map search', text: 'Full-text search', vec: 'And vector search', hnsw: 'Indexes like HNSW', rag: "That's the engine"},
  12: {r1: 'So, LSM-trees', r2: 'B-trees for', r3: 'Column storage for', r4: 'And special indexes', next: 'In the next chapter', thanks: 'Thanks for watching'},
}, 5: {
  1: {change: 'Applications never', fields: 'New features', cant: "But you can't", side: 'So for a while', ch: 'Chapter five'},
  2: {two: 'There are two', back: 'Backward compatibility', easy: "That's usually easy", fwd: 'Forward compatibility', harder: "That's harder", both: 'During a rolling'},
  3: {mem: 'In memory', bytes: 'To store it', enc: "That's called encoding", lang: 'Many languages', avoid: 'Avoid them', lock: 'They lock you', attack: 'and decoding untrusted'},
  4: {reach: 'So teams reach', edges: "They're readable", num: "JSON doesn't distinguish", b64: 'Binary data', schema: 'Schemas are optional', csv: 'And CSV has'},
  5: {inside: 'For data inside', pb: 'Take Protocol', schema: 'The schema gives', wire: 'The bytes on', shrink: 'The same record', thrift: 'Thrift works'},
  6: {tags: 'Field tags are', add: 'To add a field', old: 'Old code that meets', newc: 'New code reading', rules: 'The rules'},
  7: {avro: 'Avro takes', values: 'Values are just', writer: 'To decode', reader: 'The reader brings', extra: 'Extra fields', db: 'This suits'},
  8: {bad: 'Schemas get', compact: 'Binary encodings', doc: 'The schema is documentation', registry: 'A schema registry', gen: 'And in typed', flex: 'You keep the'},
  9: {how: 'Now, how does', future: 'Here, writing', outlives: 'Data outlives', trap: 'One trap', lost: 'The new data'},
  10: {svc: 'Second, through', rest: 'REST APIs', rpc: 'RPC frameworks', timeout: 'Requests can', retry: 'Retries can', version: "And because you can't"},
  11: {durable: 'Third, durable', engines: 'Engines like', det: 'The code must', async: 'Fourth, asynchronous', broker: 'A broker like', actors: 'Actor frameworks'},
  12: {r1: 'So, keep compat', r2: 'Avoid language', r3: 'Use JSON', r4: 'Add fields', next: 'In the next chapter', thanks: 'Thanks for watching'},
}};
const cues = CUES[CH];
const dir = CH === 1 ? 'public/voiceover' : `public/voiceover/ch${CH}`;
const scenes = [];
for (let n = 1; n <= Object.keys(texts).length; n++) {
  const f = `${dir}/s${String(n).padStart(2, '0')}.mp3`;
  const dur = parseFloat(execFileSync('npx', ['remotion', 'ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
  const t = texts[n];
  const c = {};
  for (const [k, phrase] of Object.entries(cues[n])) {
    const i = t.indexOf(phrase);
    if (i < 0) throw new Error(`Cue "${phrase}" not found in scene ${n}`);
    c[k] = Math.round((i / t.length) * dur * FPS);
  }
  scenes.push({n, audio: f.replace('public/', ''), frames: Math.ceil((dur + PAD) * FPS), cues: c});
}
writeFileSync(CH === 1 ? 'src/timing.json' : `src/timing-ch${CH}.json`, JSON.stringify({fps: FPS, scenes}, null, 1));
console.log(scenes.map((s) => `${s.n}:${s.frames}`).join(' '), 'total', scenes.reduce((a, s) => a + s.frames, 0));
