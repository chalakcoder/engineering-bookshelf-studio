// Week 2 (16–22 Dec 2026) Instagram feed posts + 9 am stories. English only.
// Videos this week: Ch4 Part 2 (B-trees vs LSM-trees) Wed 16 Dec 5 pm · Ch6 (Replication) Sat 19 Dec 11 am.
import React from 'react';
import {AMBER, Ac, Box, C, Chip, Code, Cta, Down, FH, FM, Hd, Opt, P, SKY, Slide, Spacer, Step, Tag} from './kit';
import type {Post} from './w1';

const Ink: React.FC<{children: React.ReactNode}> = ({children}) => <b style={{color: C.ink}}>{children}</b>;

/** A row of flash pages: v = valid, s = stale, e = empty, n = newly written. */
const Pages: React.FC<{cells: string; label?: string}> = ({cells, label}) => (
  <div>
    {label ? <div style={{fontFamily: FM, fontWeight: 600, fontSize: 24, color: C.muted, marginBottom: 8}}>{label}</div> : null}
    <div style={{display: 'flex', gap: 8}}>
      {cells.split('').map((c, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: 64,
            borderRadius: 10,
            backgroundColor: {v: C.blue, s: C.bad, e: C.card, n: C.good}[c],
            border: `3px solid ${{v: C.blue, s: C.bad, e: C.line, n: C.good}[c]}`,
          }}
        />
      ))}
    </div>
  </div>
);

const Legend: React.FC = () => (
  <div style={{display: 'flex', gap: 26, fontSize: 26, fontWeight: 600, color: C.muted}}>
    {[
      [C.blue, 'valid'],
      [C.bad, 'stale (old version)'],
      [C.card, 'empty'],
    ].map(([col, t]) => (
      <div key={t} style={{display: 'flex', alignItems: 'center', gap: 10}}>
        <div style={{width: 28, height: 28, borderRadius: 6, backgroundColor: col, border: `3px solid ${col === C.card ? C.line : col}`}} />
        {t}
      </div>
    ))}
  </div>
);

// ───────────────────────── Wed 16 Dec · Myth vs Fact: SSDs (Ch4 P2 at 5 pm)
const M = 5;
const p1216: React.FC[] = [
  () => (
    <Slide dark chip="MYTH vs FACT" n={1} of={M}>
      <Spacer />
      <Hd size={92}>
        “On an SSD, random writes are <Ac>free</Ac>.”
      </Hd>
      <Spacer h={50} />
      <Hd size={64} style={{color: SKY}}>True or false? 🤔</Hd>
      <Spacer />
      <div style={{display: 'flex', gap: 18}}>
        <Tag color={C.bad}>MYTH ?</Tag>
        <Tag color={C.good}>FACT ?</Tag>
      </div>
    </Slide>
  ),
  () => (
    <Slide chip="MYTH vs FACT" n={2} of={M}>
      <Box tone="bad">
        <Tag color={C.bad}>MYTH ❌</Tag>
        <Hd size={54} style={{marginTop: 20}}>No moving parts, so it doesn't matter where you write.</Hd>
      </Box>
      <Spacer />
      <Box tone="good">
        <Tag color={C.good}>FACT ✅</Tag>
        <Hd size={54} style={{marginTop: 20}}>
          Random <Ac c={C.bad}>reads</Ac> are cheap on SSDs. Small random <Ac c={C.bad}>writes</Ac> still cost extra work and wear.
        </Hd>
      </Box>
      <Spacer />
      <Box tone="blue">
        <P size={34} style={{color: C.ink}}>
          📌 The reason is how flash memory works: it <Ink>can't overwrite</Ink> a page in place. 👉
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="HOW FLASH WORKS" n={3} of={M}>
      <Hd size={58}>
        Write in <Ac>pages</Ac>, erase in <Ac c={C.bad}>blocks</Ac>
      </Hd>
      <Spacer h={30} />
      <Step n={1} title="A page can only be written when empty">Pages are small, a few KB each</Step>
      <Spacer h={22} />
      <Step n={2} title="Updates go to a fresh page">The old copy is just marked stale</Step>
      <Spacer h={22} />
      <Step n={3} title="Erasing works on a whole block" color={C.bad}>A block holds hundreds of pages</Step>
      <Spacer />
      <Pages label="one block after many random updates" cells="vsvssvsvvsssvsvs" />
      <Spacer h={18} />
      <Legend />
      <Spacer />
      <P size={32}>To free the stale pages, the drive must first move the valid ones somewhere else. 👉</P>
    </Slide>
  ),
  () => (
    <Slide chip="GARBAGE COLLECTION" n={4} of={M}>
      <Hd size={58}>
        The hidden cost: <Ac c={C.bad}>write amplification</Ac>
      </Hd>
      <Spacer h={30} />
      <Pages label="block A: valid pages scattered" cells="vsvssvsvvsssvsvs" />
      <Down label="copy the 7 valid pages out, then erase A" />
      <Pages label="block B" cells="vvvvvvveeeeeeeee" />
      <Spacer />
      <Box tone="amber">
        <P size={32} style={{color: C.ink}}>
          You wrote 1 page. The drive also rewrote <Ink>7 pages</Ink> behind your back. More internal writes = slower writes and a <Ink>shorter SSD life</Ink>{" "}
          (each cell survives a limited number of erases).
        </P>
      </Box>
      <Spacer />
      <Box tone="good">
        <P size={32} style={{color: C.ink}}>
          ✅ <Ink>Sequential</Ink> writes fill whole blocks with data that goes stale together, so blocks erase cleanly. That's one reason LSM-trees are SSD-friendly.
        </P>
      </Box>
    </Slide>
  ),
  () => <Cta n={5} of={M} kicker="DDIA · CH 4 · PART 2 OF 4" title={<><Ac>B-trees</Ac> vs LSM-trees, and how disks shape them</>} when="Out today, 5 pm, on YouTube" />,
];

const s1216: React.FC = () => (
  <Slide dark story chip="TODAY · 5 PM">
    <Hd size={96}>
      New video: <Ac>Ch 4 · Part 2</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>B-trees vs LSM-trees</Hd>
    <P size={40} style={{marginTop: 30}}>How PostgreSQL and MySQL store data, and when Cassandra's approach wins instead.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Thu 17 Dec · Real world: Discord's trillions of messages
const R = 6;
const Stat: React.FC<{label: string; before: string; after: string}> = ({label, before, after}) => (
  <div style={{display: 'grid', gridTemplateColumns: '1.1fr 1fr 60px 1fr', gap: 10, alignItems: 'center'}}>
    <div style={{fontFamily: FH, fontWeight: 700, fontSize: 34, lineHeight: 1.2}}>{label}</div>
    <div style={{fontFamily: FM, fontWeight: 600, fontSize: 30, textAlign: 'center', backgroundColor: C.badSoft, border: '3px solid #F2B8B3', borderRadius: 16, padding: '16px 6px'}}>{before}</div>
    <div style={{fontSize: 36, textAlign: 'center', color: C.muted, fontWeight: 700}}>→</div>
    <div style={{fontFamily: FM, fontWeight: 600, fontSize: 30, textAlign: 'center', backgroundColor: C.goodSoft, border: '3px solid #A9DCC0', borderRadius: 16, padding: '16px 6px'}}>{after}</div>
  </div>
);
const p1217: React.FC[] = [
  () => (
    <Slide dark chip="REAL WORLD" n={1} of={R}>
      <Spacer />
      <P size={40} style={{color: SKY, fontFamily: FM, fontWeight: 600}}>Discord · Cassandra → ScyllaDB</P>
      <Hd size={92} style={{marginTop: 20}}>
        How do you store <Ac>trillions</Ac> of chat messages?
      </Hd>
      <Spacer h={40} />
      <P size={40}>What broke, what they changed, and what it has to do with LSM-trees.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="THE SETUP" n={2} of={R}>
      <Hd size={58}>
        Messages lived in <Ac>Cassandra</Ac>
      </Hd>
      <Spacer h={30} />
      <P>An LSM-tree database built for heavy writes. Messages were grouped by channel, so one channel's history sits together.</P>
      <Spacer />
      <Code size={28}>{`partition key: (channel_id, time bucket)\nrows:          message_id → message`}</Code>
      <Spacer />
      <Box tone="amber">
        <P size={32} style={{color: C.ink}}>
          📈 It grew to <Ink>177 nodes</Ink> holding <Ink>trillions of messages</Ink>, and the on-call team was constantly firefighting.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="WHAT HURT" n={3} of={R}>
      <Hd size={58}>
        Three problems <Ac c={C.bad}>stacked up</Ac>
      </Hd>
      <Spacer />
      <Step n={1} title="Hot partitions" color={C.bad}>
        A huge server's busy channel sends all its reads to the same few nodes
      </Step>
      <Spacer h={26} />
      <Step n={2} title="Compaction falling behind" color={C.bad}>
        More SSTables per read means slower reads, which slows everything else down
      </Step>
      <Spacer h={26} />
      <Step n={3} title="Garbage-collection pauses" color={C.bad}>
        Cassandra runs on the JVM; long GC pauses caused latency spikes
      </Step>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>
          🔗 Problem 2 is exactly the LSM-tree trade-off: cheap writes, but reads get slower when compaction can't keep up.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="THE FIX" n={4} of={R}>
      <Hd size={58}>
        Two changes, <Ac>not</Ac> a new data model
      </Hd>
      <Spacer />
      <Box tone="blue">
        <Hd size={42}>1. Move to ScyllaDB</Hd>
        <P size={32} style={{color: C.ink, marginTop: 10}}>
          A Cassandra-compatible database written in C++. Still an LSM-tree, but no JVM garbage collector, and one shard per CPU core.
        </P>
      </Box>
      <Spacer h={26} />
      <Box tone="blue">
        <Hd size={42}>2. Add “data services” in Rust</Hd>
        <P size={32} style={{color: C.ink, marginTop: 10}}>
          A layer in front of the database. If 1,000 users ask for the same channel at once, it sends <Ink>one query</Ink> and shares the answer
          (request coalescing).
        </P>
      </Box>
      <Spacer />
      <P size={30}>Migration of the whole message history took about 9 days.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THE RESULT" n={5} of={R}>
      <Hd size={58}>
        Before → <Ac c={C.good}>after</Ac>
      </Hd>
      <Spacer />
      <Stat label="Database nodes" before="177" after="72" />
      <Spacer h={24} />
      <Stat label="p99 read latency" before="40–125 ms" after="15 ms" />
      <Spacer h={24} />
      <Stat label="p99 insert latency" before="5–70 ms" after="5 ms" />
      <Spacer />
      <Box tone="ink">
        <P size={32} style={{color: '#fff'}}>
          💡 Lesson: they kept the same data model. The wins came from a more efficient engine and from <b style={{color: AMBER}}>not sending duplicate reads</b> to hot partitions.
        </P>
      </Box>
      <P size={22} style={{marginTop: 14}}>Source: Discord engineering blog, “How Discord Stores Trillions of Messages” (2023).</P>
    </Slide>
  ),
  () => <Cta n={6} of={R} kicker="DDIA · CH 4 · PART 2 OF 4" title={<>Why <Ac>compaction</Ac> makes or breaks an LSM-tree</>} when="Watch Part 2: B-trees vs LSM-trees" />,
];

const s1217: React.FC = () => (
  <Slide dark story chip="QUIZ">
    <Hd size={88}>
      Discord moved from Cassandra to ScyllaDB. Which storage engine does <Ac>ScyllaDB</Ac> use?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Hint: see today's post 😉</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Fri 18 Dec · Interview: B-tree or LSM-tree?
const I = 6;
const p1218: React.FC[] = [
  () => (
    <Slide dark chip="INTERVIEW QUESTION" n={1} of={I}>
      <Spacer />
      <Hd size={88}>
        “<Ac>B-tree</Ac> or <Ac>LSM-tree</Ac>: when would you pick each?”
      </Hd>
      <Spacer h={40} />
      <P size={40}>Don't say “it depends” and stop. Here's how to structure it 👉</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="HOW A B-TREE WRITES" n={2} of={I}>
      <Hd size={56}>
        Fixed-size <Ac>pages</Ac>, updated in place
      </Hd>
      <Spacer h={30} />
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
        <div style={{fontFamily: FM, fontWeight: 600, fontSize: 28, backgroundColor: C.blue, color: '#fff', borderRadius: 14, padding: '14px 26px'}}>root: 100 | 200 | 300</div>
        <div style={{fontSize: 34, color: C.muted, fontWeight: 700}}>↙ &nbsp; ↓ &nbsp; ↘</div>
        <div style={{display: 'flex', gap: 14}}>
          {['<100', '100–199', '200–299', '300+'].map((k, i) => (
            <div key={k} style={{fontFamily: FM, fontWeight: 600, fontSize: 26, backgroundColor: i === 2 ? C.amber : C.card, color: i === 2 ? '#fff' : C.ink, border: `3px solid ${i === 2 ? C.amber : C.line}`, borderRadius: 14, padding: '14px 18px'}}>
              {k}
            </div>
          ))}
        </div>
      </div>
      <Spacer />
      <P>To update key 251: walk root → leaf, then <Ink>overwrite that leaf page</Ink> on disk. A write-ahead log (WAL) protects it from crashes.</P>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>📏 Each key lives in exactly one place. 4 levels of 4 KB pages can hold up to ~250 TB.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="HOW AN LSM-TREE WRITES" n={3} of={I}>
      <Hd size={56}>
        Append, flush, <Ac>merge later</Ac>
      </Hd>
      <Spacer h={30} />
      <Step n={1} title="Write goes to a memtable in RAM" />
      <Spacer h={18} />
      <Step n={2} title="Flushed to disk as a sorted SSTable" />
      <Spacer h={18} />
      <Step n={3} title="Compaction merges files in the background" />
      <Spacer />
      <P>A key can exist in several files at once. A read checks the newest first, and Bloom filters skip files that don't have it.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THE TRADE-OFFS" n={4} of={I}>
      <Hd size={56}>Compare on 4 axes:</Hd>
      <Spacer h={24} />
      <div style={{display: 'grid', gridTemplateColumns: '200px 1fr 1fr', gap: 8, fontSize: 28}}>
        {['', 'B-tree', 'LSM-tree'].map((h, i) => (
          <div key={h + i} style={{fontFamily: FH, fontWeight: 700, fontSize: 32, padding: '12px 10px', textAlign: 'center', borderRadius: 14, color: '#fff', backgroundColor: ['transparent', C.blue, C.amber][i]}}>
            {h}
          </div>
        ))}
        {[
          ['Writes', 'rewrite a whole page per change', 'sequential, usually higher throughput'],
          ['Reads', 'one root-to-leaf path', 'may check several files'],
          ['Latency', 'predictable', 'compaction can cause spikes'],
          ['Disk space', 'pages left partly empty', 'compresses well'],
        ].map((r) =>
          r.map((c, j) => (
            <div
              key={r[0] + j}
              style={{
                padding: '16px 12px',
                borderRadius: 14,
                fontFamily: j === 0 ? FH : undefined,
                fontWeight: j === 0 ? 700 : 600,
                backgroundColor: j === 0 ? 'transparent' : C.card,
                border: j === 0 ? 'none' : `3px solid ${C.line}`,
                textAlign: j === 0 ? 'left' : 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: j === 0 ? 'flex-start' : 'center',
                lineHeight: 1.25,
              }}
            >
              {c}
            </div>
          )),
        )}
      </div>
      <Spacer />
      <P size={30}>These are rules of thumb. Real numbers depend on the workload, so say you'd benchmark.</P>
    </Slide>
  ),
  () => (
    <Slide chip="WHEN TO PICK WHICH" n={5} of={I}>
      <Box tone="blue">
        <Hd size={44}>🌳 B-tree when…</Hd>
        <P size={32} style={{color: C.ink, marginTop: 10}}>• reads dominate and you need steady latency</P>
        <P size={32} style={{color: C.ink, marginTop: 6}}>• you want transactions on a classic relational DB</P>
        <P size={30} style={{color: C.muted, marginTop: 10, fontFamily: FM}}>PostgreSQL · MySQL (InnoDB) · SQLite</P>
      </Box>
      <Spacer />
      <Box tone="amber">
        <Hd size={44}>📚 LSM-tree when…</Hd>
        <P size={32} style={{color: C.ink, marginTop: 10}}>• writes dominate: events, logs, messages, metrics</P>
        <P size={32} style={{color: C.ink, marginTop: 6}}>• data is huge and compression saves real money</P>
        <P size={30} style={{color: C.muted, marginTop: 10, fontFamily: FM}}>RocksDB · Cassandra · ScyllaDB · HBase</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide dark chip="MODEL ANSWER" n={6} of={I}>
      <Hd size={56}>Say it in 30 seconds:</Hd>
      <Spacer />
      <Box tone="ink">
        <P size={36} style={{color: '#fff', lineHeight: 1.5}}>
          “A B-tree updates <b style={{color: AMBER}}>pages in place</b>, so reads are fast and latency is predictable. That suits read-heavy, transactional apps.
          An LSM-tree turns writes into <b style={{color: AMBER}}>sequential appends</b> and merges later, so it handles heavy writes and compresses well, but reads
          can touch several files and <b style={{color: AMBER}}>compaction</b> can cause spikes. I'd pick by workload and benchmark.”
        </P>
      </Box>
      <Spacer />
      <P size={32}>🔖 Save this. Full explanation: DDIA Ch 4 · Part 2, link in bio.</P>
      <P size={24} style={{color: '#8A90A2', marginTop: 20}}>Based on Designing Data-Intensive Applications, 2nd ed.</P>
    </Slide>
  ),
];

const s1218: React.FC = () => (
  <Slide dark story chip="QUIZ">
    <Hd size={88}>
      A B-tree page is traditionally how big?
    </Hd>
    <P size={40} style={{marginTop: 30}}>The unit a B-tree reads and writes at a time.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sat 19 Dec · Cheat sheet: B-tree vs LSM-tree (Ch6 at 11 am)
const ROWS: [string, string, string][] = [
  ['Write', 'overwrite a page in place (+ WAL)', 'append to memtable, flush, merge'],
  ['Where a key lives', 'exactly one page', 'possibly several SSTables'],
  ['Read', 'root → leaf, ~3–4 pages', 'memtable, then newest SSTables first'],
  ['Range scan', 'walk sorted leaf pages', 'merge sorted files'],
  ['Write amplification', 'whole page per small change', 'rewritten on each compaction'],
  ['Space', 'pages partly empty', 'compact, compresses well'],
  ['Latency', 'predictable', 'compaction spikes possible'],
  ['Used by', 'PostgreSQL, MySQL, SQLite', 'RocksDB, Cassandra, ScyllaDB'],
];
const p1219: React.FC[] = [
  () => (
    <Slide chip="CHEAT SHEET · STORAGE ENGINES" n={1} of={1}>
      <Hd size={66}>
        <Ac>B-tree</Ac> vs <Ac c={C.amber}>LSM-tree</Ac>
      </Hd>
      <P size={32} style={{marginTop: 8}}>The two storage engines behind almost every database.</P>
      <Spacer h={26} />
      <div style={{display: 'grid', gridTemplateColumns: '230px 1fr 1fr', gap: 8, fontSize: 27}}>
        {['', 'B-tree', 'LSM-tree'].map((h, i) => (
          <div key={h + i} style={{fontFamily: FH, fontWeight: 700, fontSize: 32, padding: '14px 12px', textAlign: 'center', borderRadius: 14, color: '#fff', backgroundColor: ['transparent', C.blue, C.amber][i]}}>
            {h}
          </div>
        ))}
        {ROWS.map((r) =>
          r.map((c, j) => (
            <div
              key={r[0] + j}
              style={{
                padding: '14px 10px',
                borderRadius: 14,
                textAlign: j === 0 ? 'left' : 'center',
                fontFamily: j === 0 ? FH : undefined,
                fontWeight: j === 0 ? 700 : 600,
                backgroundColor: j === 0 ? 'transparent' : C.card,
                border: j === 0 ? 'none' : `3px solid ${C.line}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: j === 0 ? 'flex-start' : 'center',
                lineHeight: 1.25,
              }}
            >
              {c}
            </div>
          )),
        )}
      </div>
      <Spacer />
      <Box tone="ink" style={{padding: '22px 30px'}}>
        <P size={30} style={{color: '#fff'}}>
          🔑 Rule of thumb: <b style={{color: AMBER}}>read-heavy + steady latency → B-tree</b>. <b style={{color: AMBER}}>Write-heavy + huge data → LSM-tree</b>. Then
          benchmark your own workload.
        </P>
      </Box>
      <P size={22} style={{marginTop: 12}}>From DDIA Ch 4. Full video: Ch 4 · Part 2. New today at 11 am: Ch 6, Replication.</P>
    </Slide>
  ),
];

const s1219: React.FC = () => (
  <Slide dark story chip="TODAY · 11 AM">
    <Hd size={96}>
      New video: <Ac>Chapter 6</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>Replication</Hd>
    <P size={40} style={{marginTop: 30}}>Leaders, followers, failover and replication lag: how databases keep copies in sync.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sun 20 Dec · This or That + week recap
const p1220: React.FC[] = [
  () => (
    <Slide dark chip="THIS or THAT" n={1} of={2}>
      <Hd size={72}>
        What would you pick? <Ac>Comment</Ac> 👇
      </Hd>
      <Spacer />
      {[
        ['1', 'Chat history for millions of channels', 'PostgreSQL', 'ScyllaDB'],
        ['2', 'Product catalogue, read 100× more than written', 'B-tree', 'LSM-tree'],
        ['3', 'Replicating a payment before saying “paid”', 'Sync', 'Async'],
      ].map(([n, q, a, b]) => (
        <Box key={n} tone="ink" style={{marginBottom: 22}}>
          <P size={32} style={{color: SKY, fontFamily: FM, fontWeight: 600}}>#{n}</P>
          <Hd size={40} style={{marginTop: 6}}>{q}</Hd>
          <div style={{display: 'flex', gap: 16, marginTop: 16, alignItems: 'center'}}>
            <Chip color={C.blue} style={{fontSize: 30}}>{a}</Chip>
            <span style={{fontFamily: FH, fontWeight: 700, fontSize: 30, color: '#8A90A2'}}>or</span>
            <Chip color={C.amber} style={{fontSize: 30}}>{b}</Chip>
          </div>
        </Box>
      ))}
      <Spacer />
      <P size={30}>Reply like “1-ScyllaDB, 2-B-tree, 3-Sync” + one line on why. Answers in tomorrow's story.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THIS WEEK" n={2} of={2}>
      <Hd size={64}>
        Week 2 <Ac>recap</Ac> 📚
      </Hd>
      <Spacer />
      {[
        ['Wed', 'SSDs erase in blocks, so random writes cost extra'],
        ['Thu', 'Discord: 177 Cassandra nodes → 72 ScyllaDB nodes'],
        ['Fri', 'B-tree or LSM-tree: a 30-second answer'],
        ['Sat', 'B-tree vs LSM-tree on one page'],
      ].map(([d, t]) => (
        <div key={d} style={{display: 'flex', gap: 22, alignItems: 'center', marginBottom: 24}}>
          <Tag color={C.blue} style={{minWidth: 90, textAlign: 'center', fontSize: 28}}>{d}</Tag>
          <div style={{fontFamily: FH, fontWeight: 700, fontSize: 38, lineHeight: 1.2}}>{t}</div>
        </div>
      ))}
      <Spacer />
      <Box tone="blue">
        <P size={32} style={{color: C.ink}}>📺 Videos this week: Ch 4 · Part 2 (B-trees vs LSM-trees) and Ch 6 (Replication). Link in bio. Next week: replication, step by step.</P>
      </Box>
    </Slide>
  ),
];

const s1220: React.FC = () => (
  <Slide dark story chip="ASK ME">
    <Hd size={88}>
      Got a question about <Ac>B-trees or LSM-trees</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Drop it below. I'll answer the best ones in stories this week.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Mon 21 Dec · Concept: how a write travels from leader to followers
const K = 7;
/** Leader with two followers; `wait` marks which follower the leader waits for. */
const Repl: React.FC<{f1: string; f2: string; c1: string; c2: string; note?: string}> = ({f1, f2, c1, c2, note}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
    <div style={{flex: '0 0 260px', textAlign: 'center', backgroundColor: C.blue, color: '#fff', borderRadius: 24, padding: '30px 10px'}}>
      <div style={{fontFamily: FH, fontWeight: 700, fontSize: 40}}>Leader</div>
      <div style={{fontFamily: FM, fontSize: 24, marginTop: 6, opacity: 0.9}}>takes all writes</div>
    </div>
    <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 20}}>
      {[
        [f1, c1],
        [f2, c2],
      ].map(([t, col], i) => (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{fontSize: 36, color: C.muted, fontWeight: 700}}>→</div>
          <div style={{flex: 1, backgroundColor: C.card, border: `3px solid ${col}`, borderRadius: 20, padding: '18px 20px'}}>
            <div style={{fontFamily: FH, fontWeight: 700, fontSize: 32}}>Follower {i + 1}</div>
            <div style={{fontSize: 26, color: col, fontWeight: 700, marginTop: 4}}>{t}</div>
          </div>
        </div>
      ))}
      {note ? <div style={{fontSize: 26, color: C.muted, fontWeight: 600}}>{note}</div> : null}
    </div>
  </div>
);
const p1221: React.FC[] = [
  () => (
    <Slide dark chip="CONCEPT" n={1} of={K}>
      <Spacer />
      <Hd size={96}>
        How a write travels from <Ac>leader</Ac> to followers
      </Hd>
      <Spacer h={40} />
      <P size={40}>Sync vs async replication, and why most databases mix both.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="THE SETUP" n={2} of={K}>
      <Hd size={58}>
        One <Ac>leader</Ac>, many followers
      </Hd>
      <Spacer h={30} />
      <Repl f1="read-only copy" f2="read-only copy" c1={C.muted} c2={C.muted} />
      <Spacer />
      <Step n={1} title="Clients send every write to the leader" />
      <Spacer h={18} />
      <Step n={2} title="The leader streams changes to followers" >This stream is the replication log</Step>
      <Spacer h={18} />
      <Step n={3} title="Reads can go to any replica" />
      <Spacer />
      <P size={30}>PostgreSQL, MySQL, MongoDB and Kafka all offer this setup.</P>
    </Slide>
  ),
  () => (
    <Slide chip="OPTION 1 · SYNCHRONOUS" n={3} of={K}>
      <Hd size={58}>
        Leader <Ac>waits</Ac> for the follower
      </Hd>
      <Spacer h={30} />
      <Repl f1="✓ confirmed before “OK”" f2="✓ confirmed before “OK”" c1={C.good} c2={C.good} />
      <Spacer />
      <Box tone="good">
        <Hd size={40}>✅ Every confirmed write is on 2+ machines</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>Lose the leader, and the follower has everything.</P>
      </Box>
      <Spacer h={22} />
      <Box tone="bad">
        <Hd size={40}>❌ One slow follower blocks all writes</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>Network hiccup or a follower restart? Writes stall.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="OPTION 2 · ASYNCHRONOUS" n={4} of={K}>
      <Hd size={58}>
        Leader says “OK” <Ac>right away</Ac>
      </Hd>
      <Spacer h={30} />
      <Repl f1="catches up in ms… or seconds" f2="catches up in ms… or seconds" c1={C.amber} c2={C.amber} />
      <Spacer />
      <Box tone="good">
        <Hd size={40}>✅ Fast, and followers can lag or fail</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>The leader keeps accepting writes no matter what.</P>
      </Box>
      <Spacer h={22} />
      <Box tone="bad">
        <Hd size={40}>❌ Leader dies → recent writes can be lost</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>Even though the client was told “OK”.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="THE MIDDLE GROUND" n={5} of={K}>
      <Hd size={58}>
        <Ac>Semi-synchronous</Ac>: one waits, the rest don't
      </Hd>
      <Spacer h={30} />
      <Repl f1="✓ sync: leader waits" f2="async: catches up" c1={C.good} c2={C.amber} />
      <Spacer />
      <P>Every confirmed write is on at least 2 machines, but one slow async follower can't block anyone.</P>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>
          🔁 If the sync follower gets slow, one of the async ones is <Ink>promoted to sync</Ink> in its place.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="THE CATCH" n={6} of={K}>
      <Hd size={58}>
        Async followers can be <Ac c={C.bad}>behind</Ac>
      </Hd>
      <Spacer h={30} />
      <Code size={28}>{`12:00:00.000  leader:     comment saved ✓\n12:00:00.050  you refresh → read from follower 2\n12:00:00.050  follower 2: (hasn't got it yet)\n              → your comment is "gone" 😱`}</Code>
      <Spacer />
      <P>This gap is called <Ink>replication lag</Ink>. Usually milliseconds; under load, seconds or even minutes.</P>
      <Spacer />
      <Box tone="amber">
        <P size={30} style={{color: C.ink}}>🧩 Tomorrow's quiz is about exactly this bug. Remember this slide.</P>
      </Box>
    </Slide>
  ),
  () => <Cta n={7} of={K} kicker="DDIA · CHAPTER 6" title={<>Replication, <Ac>visualised</Ac></>} when="Leaders, failover and replication lag" />,
];

const s1221: React.FC = () => (
  <Slide dark story chip="SLIDER">
    <Hd size={88}>
      How <Ac>comfortable</Ac> are you with replication?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Leaders, followers, lag, failover. Rate yourself 😵 → 😎</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Tue 22 Dec · Quiz: read-your-writes
const p1222: React.FC[] = [
  () => (
    <Slide dark chip="QUIZ · REPLICATION" n={1} of={1}>
      <Hd size={58}>
        You post a comment. You refresh: <Ac>it's gone</Ac>. Refresh again: it's back. Why?
      </Hd>
      <Spacer />
      <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
        <Opt k="A">A moderator deleted it, then restored it</Opt>
        <Opt k="B">The refresh read from a follower that was behind</Opt>
        <Opt k="C">The browser cached an old page</Opt>
        <Opt k="D">The leader crashed and lost the write</Opt>
      </div>
      <Spacer />
      <Hd size={44} style={{color: SKY}}>Comment A, B, C or D 👇</Hd>
      <P size={30} style={{marginTop: 10}}>Answer, and the guarantee that broke, in the pinned comment.</P>
    </Slide>
  ),
];

const s1222: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Ever seen your own post <Ac>disappear</Ac> right after you posted it?
    </Hd>
    <P size={40} style={{marginTop: 30}}>On any app. It's usually replication lag.</P>
    <Spacer />
  </Slide>
);

export const WEEK2: Post[] = [
  {id: '1216', slides: p1216, story: s1216},
  {id: '1217', slides: p1217, story: s1217},
  {id: '1218', slides: p1218, story: s1218},
  {id: '1219', slides: p1219, story: s1219},
  {id: '1220', slides: p1220, story: s1220},
  {id: '1221', slides: p1221, story: s1221},
  {id: '1222', slides: p1222, story: s1222},
];
