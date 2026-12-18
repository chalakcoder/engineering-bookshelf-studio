// Week 1 (9–15 Dec 2026) Instagram feed posts + 9 am stories. English only.
import React from 'react';
import {AMBER, Ac, Box, C, Chip, Code, Cta, Down, FH, FM, Hd, Opt, P, Pipeline, SKY, Slide, Spacer, Step, Tag} from './kit';

export type Post = {id: string; slides: React.FC[]; story?: React.FC};

const Ink: React.FC<{children: React.ReactNode}> = ({children}) => <b style={{color: C.ink}}>{children}</b>;

// ───────────────────────── Wed 9 Dec · Myth vs Fact (Ch4 P1 at 5 pm)
const M = 5;
const p1209: React.FC[] = [
  () => (
    <Slide dark chip="MYTH vs FACT" n={1} of={M}>
      <Spacer />
      <Hd size={92}>
        “Just add an index. The database will get <Ac>faster</Ac>.”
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
        <Hd size={56} style={{marginTop: 20}}>An index makes everything in the database faster.</Hd>
      </Box>
      <Spacer />
      <Box tone="good">
        <Tag color={C.good}>FACT ✅</Tag>
        <Hd size={56} style={{marginTop: 20}}>
          An index speeds up <Ac c={C.good}>reads</Ac> but slows down every <Ac c={C.bad}>write</Ac>.
        </Hd>
      </Box>
      <Spacer />
      <Box tone="blue">
        <P size={34} style={{color: C.ink}}>
          📌 An index is an <Ink>extra copy</Ink> of some of your data, sorted differently so lookups are quick. That copy has to be updated on every write.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="WHY?" n={3} of={M}>
      <Hd size={60}>
        One row inserted = <Ac>how many writes?</Ac>
      </Hd>
      <Spacer h={36} />
      <Code size={28}>{`INSERT INTO users (email, city, created_at)\nVALUES ('a@x.com', 'Pune', now());`}</Code>
      <Down label="what the database actually does" />
      <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
        {[
          ['table', 'write the row', C.blue],
          ['idx_email', 'update email index', C.amber],
          ['idx_city', 'update city index', C.amber],
          ['idx_created', 'update created_at index', C.amber],
        ].map(([k, v, col]) => (
          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 22, backgroundColor: C.card, border: `3px solid ${C.line}`, borderRadius: 20, padding: '22px 24px'}}>
            <div style={{fontFamily: FM, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: col, borderRadius: 10, padding: '4px 14px', minWidth: 230, textAlign: 'center'}}>{k}</div>
            <div style={{fontSize: 36, fontWeight: 600}}>{v}</div>
          </div>
        ))}
      </div>
      <Spacer />
      <Hd size={50}>
        3 indexes = <Ac c={C.bad}>4 writes</Ac> per insert, not 1.
      </Hd>
    </Slide>
  ),
  () => (
    <Slide chip="SO WHEN SHOULD YOU ADD ONE?" n={4} of={M}>
      <Box tone="good">
        <Hd size={44}>✅ Add it when…</Hd>
        <P size={34} style={{color: C.ink, marginTop: 12}}>• you filter or sort on that column often</P>
        <Code size={28} style={{marginTop: 10}}>{`WHERE email = ?    ORDER BY created_at`}</Code>
        <P size={34} style={{color: C.ink, marginTop: 14}}>• the table is read far more than it is written</P>
      </Box>
      <Spacer />
      <Box tone="amber">
        <Hd size={44}>⚠️ Think twice when…</Hd>
        <P size={34} style={{color: C.ink, marginTop: 12}}>• the table is write-heavy: logs, events, clicks</P>
        <P size={34} style={{color: C.ink, marginTop: 8}}>• no query ever uses that column</P>
        <P size={34} style={{color: C.ink, marginTop: 8}}>• you're indexing every column “just to be safe”</P>
      </Box>
      <Spacer />
      <Hd size={44}>
        Rule: pick indexes from your <Ac>queries</Ac>, not from your table.
      </Hd>
    </Slide>
  ),
  () => <Cta n={5} of={M} kicker="DDIA · CH 4 · PART 1 OF 4" title={<>From a 2-line database to <Ac>LSM-trees</Ac></>} when="Out today, 5 pm, on YouTube" />,
];

const s1209: React.FC = () => (
  <Slide dark story chip="TODAY · 5 PM">
    <Hd size={96}>
      New video: <Ac>Ch 4 · Part 1</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>From a 2-line database to LSM-trees</Hd>
    <P size={40} style={{marginTop: 30}}>Append-only logs, hash indexes, compaction, SSTables and Bloom filters, all explained visually.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Thu 10 Dec · Real world: a write's journey
const R = 6;
const STAGES = ['Commit log', 'Memtable', 'SSTable', 'Compaction'];
const SUB = ['disk · append', 'RAM · sorted', 'disk · sorted', 'background'];
const p1210: React.FC[] = [
  () => (
    <Slide dark chip="REAL WORLD" n={1} of={R}>
      <Spacer />
      <P size={40} style={{color: SKY, fontFamily: FM, fontWeight: 600}}>Cassandra · ScyllaDB · RocksDB</P>
      <Hd size={96} style={{marginTop: 20}}>
        Where does a <Ac>write</Ac> actually go?
      </Hd>
      <Spacer h={40} />
      <P size={40}>How databases that handle millions of writes per second do it, in 4 steps.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="STEP 1" n={2} of={R}>
      <Pipeline stages={STAGES} sub={SUB} at={0} />
      <Spacer h={44} />
      <Hd size={64}>
        Append to the <Ac>commit log</Ac>
      </Hd>
      <Spacer h={28} />
      <Code size={28}>{`commit.log\n…\n#1041  user:42 → {city: "Pune"}\n#1042  user:7  → {city: "Delhi"}   ← new`}</Code>
      <Spacer h={28} />
      <P>Just add to the end of a file: no seeking, no overwriting old data. That's why it's so fast.</P>
      <Spacer />
      <Box tone="blue">
        <P size={32} style={{color: C.ink}}>🛟 Why it exists: if the server crashes, this log rebuilds what was in memory on restart.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 2" n={3} of={R}>
      <Pipeline stages={STAGES} sub={SUB} at={1} />
      <Spacer h={44} />
      <Hd size={64}>
        Insert into the <Ac>memtable</Ac>
      </Hd>
      <Spacer h={28} />
      <P>An in-memory tree that keeps keys sorted (a balanced tree or skip list).</P>
      <Spacer h={20} />
      <div style={{display: 'flex', gap: 12, flexWrap: 'wrap'}}>
        {['user:3', 'user:7', 'user:19', 'user:42', 'user:88'].map((k) => (
          <div key={k} style={{fontFamily: FM, fontWeight: 600, fontSize: 30, backgroundColor: k === 'user:7' ? C.blue : C.card, color: k === 'user:7' ? '#fff' : C.ink, border: `3px solid ${k === 'user:7' ? C.blue : C.line}`, borderRadius: 16, padding: '12px 18px'}}>
            {k}
          </div>
        ))}
      </div>
      <Spacer />
      <Box tone="good">
        <Hd size={44}>✅ The client gets “OK” here</Hd>
        <P size={32} style={{color: C.ink, marginTop: 10}}>One append on disk plus one insert in RAM. That's the whole cost of a write.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 3" n={4} of={R}>
      <Pipeline stages={STAGES} sub={SUB} at={2} />
      <Spacer h={44} />
      <Hd size={64}>
        Memtable full? <Ac>Flush</Ac> it
      </Hd>
      <Spacer h={28} />
      <P>
        The whole memtable is written to disk as one new sorted file: an <Ink>SSTable</Ink> (Sorted String Table).
      </P>
      <Spacer h={28} />
      <div style={{display: 'flex', gap: 14}}>
        {['SST-1', 'SST-2', 'SST-3', 'SST-4 (new)'].map((s, i) => (
          <div key={s} style={{flex: 1, borderRadius: 18, padding: '30px 6px', textAlign: 'center', fontFamily: FM, fontWeight: 600, fontSize: 26, backgroundColor: i === 3 ? C.blue : C.card, color: i === 3 ? '#fff' : C.ink, border: `3px solid ${i === 3 ? C.blue : C.line}`}}>
            {s}
          </div>
        ))}
      </div>
      <Spacer />
      <Box tone="amber">
        <P size={32} style={{color: C.ink}}>
          🔒 SSTables are <Ink>immutable</Ink>: written once, never edited. An update just lands as a newer version in a newer file.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 4" n={5} of={R}>
      <Pipeline stages={STAGES} sub={SUB} at={3} />
      <Spacer h={44} />
      <Hd size={64}>
        <Ac>Compaction</Ac> in the background
      </Hd>
      <Spacer h={28} />
      <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
        <Code size={26} style={{flex: 1}}>{`SST-1\nuser:7  Delhi\nuser:42 Pune`}</Code>
        <div style={{fontSize: 40, color: C.muted, fontWeight: 700}}>+</div>
        <Code size={26} style={{flex: 1}}>{`SST-2\nuser:7  Goa\nuser:42 DELETED`}</Code>
      </div>
      <Down label="merge: newest version wins" />
      <Code size={26} style={{backgroundColor: C.blue}}>{`SST-merged\nuser:7  Goa`}</Code>
      <Spacer />
      <P size={32}>
        Old versions and deleted keys (marked by a <Ink>tombstone</Ink>) are dropped. Fewer files, disk space back, faster reads.
      </P>
    </Slide>
  ),
  () => (
    <Slide chip="READ PATH" n={6} of={R}>
      <Hd size={60}>
        And how does a <Ac>read</Ac> work?
      </Hd>
      <Spacer />
      <Step n={1} title="Check the memtable">The newest data lives here</Step>
      <Spacer h={26} />
      <Step n={2} title="Then SSTables, newest to oldest">The first match is the latest value</Step>
      <Spacer h={26} />
      <Step n={3} title="Bloom filters skip files" color={C.amber}>If a file definitely doesn't have the key, don't read it from disk</Step>
      <Spacer />
      <Box tone="ink">
        <P size={32} style={{color: '#fff'}}>
          This design is called an <b style={{color: AMBER}}>LSM-tree</b>. Cassandra, ScyllaDB, RocksDB, LevelDB and HBase all use it.
        </P>
        <P size={28} style={{marginTop: 12}}>Full breakdown: DDIA Ch 4 · Part 1 · link in bio 🔖</P>
      </Box>
    </Slide>
  ),
];

const s1210: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>What does your app do more of?</Hd>
    <P size={40} style={{marginTop: 30}}>Writes (logs, events, orders) or reads (pages, search, feeds)?</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Fri 11 Dec · Interview: why append-only?
const I = 6;
const p1211: React.FC[] = [
  () => (
    <Slide dark chip="INTERVIEW QUESTION" n={1} of={I}>
      <Spacer />
      <Hd size={88}>
        “Why do so many databases <Ac>append</Ac> instead of <Ac>updating in place</Ac>?”
      </Hd>
      <Spacer h={40} />
      <P size={40}>A classic storage-engine question. Answer it in 3 points 👉</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="CONTEXT" n={2} of={I}>
      <Hd size={56}>Two ways to apply the same update:</Hd>
      <Spacer />
      <Box>
        <Tag color={C.muted}>UPDATE IN PLACE</Tag>
        <Code size={28} style={{marginTop: 16}}>{`user:42 Pune  →  user:42 Delhi\n(overwritten at the same spot)`}</Code>
      </Box>
      <Spacer h={26} />
      <Box tone="blue">
        <Tag color={C.blue}>APPEND-ONLY</Tag>
        <Code size={28} style={{marginTop: 16}}>{`user:42 Pune\nuser:42 Delhi   ← new line, old one untouched`}</Code>
      </Box>
      <Spacer />
      <P>Bitcask, LevelDB, RocksDB, Cassandra and Kafka all append. Why?</P>
    </Slide>
  ),
  () => (
    <Slide chip="POINT 1" n={3} of={I}>
      <Hd size={64}>
        <Ac>Sequential</Ac> writes are fast
      </Hd>
      <Spacer />
      <svg width="100%" viewBox="0 0 936 300">
        <text x={0} y={34} fontFamily={FH} fontWeight={700} fontSize={30} fill={C.muted}>In place: jumping all over the disk</text>
        {Array.from({length: 16}).map((_, i) => (
          <rect key={i} x={i * 58} y={64} width={50} height={60} rx={8} fill={[2, 9, 5, 13].includes(i) ? C.bad : C.card} stroke={C.line} strokeWidth={3} />
        ))}
        <text x={0} y={204} fontFamily={FH} fontWeight={700} fontSize={30} fill={C.muted}>Append: always at the end</text>
        {Array.from({length: 16}).map((_, i) => (
          <rect key={i} x={i * 58} y={230} width={50} height={60} rx={8} fill={i >= 12 ? C.blue : '#D9DCE6'} stroke={C.line} strokeWidth={3} />
        ))}
      </svg>
      <Spacer />
      <P>Random seeks are expensive on hard disks. Even on SSDs, sequential writes mean less garbage collection and less write amplification.</P>
    </Slide>
  ),
  () => (
    <Slide chip="POINT 2" n={4} of={I}>
      <Hd size={64}>
        Safe if it <Ac>crashes</Ac>
      </Hd>
      <Spacer />
      <Box tone="bad">
        <Tag color={C.bad}>IN PLACE + CRASH</Tag>
        <Code size={28} style={{marginTop: 16}}>{`user:42 Del▒▒   ← half old, half new 😱`}</Code>
      </Box>
      <Spacer h={26} />
      <Box tone="good">
        <Tag color={C.good}>APPEND + CRASH</Tag>
        <Code size={28} style={{marginTop: 16}}>{`user:42 Pune    ✓ old value intact\nuser:42 Del▒▒   ✗ bad checksum → skip`}</Code>
      </Box>
      <Spacer />
      <P>Old data is never touched. On recovery, just discard the last incomplete record.</P>
    </Slide>
  ),
  () => (
    <Slide chip="POINT 3" n={5} of={I}>
      <Hd size={64}>
        <Ac>Immutable</Ac> files are simple
      </Hd>
      <Spacer />
      <Step n="✓" title="Readers don't need locks" color={C.good}>An old file never changes under them</Step>
      <Spacer h={24} />
      <Step n="✓" title="Clean up later, in the background" color={C.good}>Compaction merges files and drops old versions</Step>
      <Spacer />
      <Box tone="amber">
        <Hd size={40}>⚖️ Mention the trade-offs too</Hd>
        <P size={32} style={{color: C.ink, marginTop: 10}}>• Old versions take space until compaction runs</P>
        <P size={32} style={{color: C.ink, marginTop: 6}}>• Reads need an index, or you scan the whole file</P>
        <P size={32} style={{color: C.ink, marginTop: 6}}>• B-trees do update in place (protected by a WAL)</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide dark chip="MODEL ANSWER" n={6} of={I}>
      <Hd size={56}>Say it in 30 seconds:</Hd>
      <Spacer />
      <Box tone="ink">
        <P size={36} style={{color: '#fff', lineHeight: 1.5}}>
          “Appending makes writes <b style={{color: AMBER}}>sequential</b>, so they're fast. A crash can't <b style={{color: AMBER}}>corrupt old data</b>; you just drop the
          last partial record. And immutable files keep <b style={{color: AMBER}}>concurrency simple</b>. The cost is extra space and compaction, which LSM-trees
          handle in the background.”
        </P>
      </Box>
      <Spacer />
      <P size={32}>🔖 Save this for your next interview. Full explanation: DDIA Ch 4 · Part 1, link in bio.</P>
      <P size={24} style={{color: '#8A90A2', marginTop: 20}}>Based on Designing Data-Intensive Applications, 2nd ed.</P>
    </Slide>
  ),
];

const s1211: React.FC = () => (
  <Slide dark story chip="QUIZ">
    <Hd size={84}>
      How do you <Ac>delete</Ac> a key from an append-only log?
    </Hd>
    <P size={40} style={{marginTop: 30}}>You're not allowed to remove lines from the file… so what do you do?</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sat 12 Dec · Cheat sheet: JSON vs Protobuf vs Avro (Ch5 at 11 am)
const ROWS: [string, string, string, string][] = [
  ['Schema', 'none (optional)', '.proto file', 'writer + reader'],
  ['Format', 'text', 'binary', 'binary'],
  ['Fields identified by', 'name, in every record', 'tag number', 'schema order (no tags)'],
  ['Size*', '81 B', '33 B', '32 B'],
  ['Add a field', 'anything goes', 'new tag, optional', 'with a default'],
  ['Rename a field', 'breaks readers', 'safe (tag unchanged)', 'via aliases'],
  ['Best for', 'public APIs, web', 'gRPC services', 'Kafka, data files'],
];
const p1212: React.FC[] = [
  () => (
    <Slide chip="CHEAT SHEET · ENCODING" n={1} of={1}>
      <Hd size={66}>
        JSON vs <Ac>Protobuf</Ac> vs <Ac c={C.amber}>Avro</Ac>
      </Hd>
      <P size={32} style={{marginTop: 8}}>How to turn data into bytes, in one picture.</P>
      <Spacer h={26} />
      <div style={{display: 'grid', gridTemplateColumns: '220px 1fr 1fr 1fr', gap: 8, fontSize: 27}}>
        {['', 'JSON', 'Protobuf', 'Avro'].map((h, i) => (
          <div
            key={h + i}
            style={{fontFamily: FH, fontWeight: 700, fontSize: 32, padding: '14px 12px', textAlign: 'center', borderRadius: 14, color: '#fff', backgroundColor: i === 0 ? 'transparent' : [C.muted, C.muted, C.blue, C.amber][i]}}
          >
            {h}
          </div>
        ))}
        {ROWS.map((r) =>
          r.map((c, j) => (
            <div
              key={r[0] + j}
              style={{
                padding: '16px 10px',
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
          🔑 Golden rule: <b style={{color: AMBER}}>new code must read old data</b> (backward compatible) and <b style={{color: AMBER}}>old code must read new data</b> (forward compatible).
        </P>
      </Box>
      <P size={22} style={{marginTop: 12}}>* Same example record, sizes from DDIA. Full video: DDIA Ch 5, today at 11 am.</P>
    </Slide>
  ),
];

const s1212: React.FC = () => (
  <Slide dark story chip="TODAY · 11 AM">
    <Hd size={96}>
      New video: <Ac>Chapter 5</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>Encoding &amp; Evolution</Hd>
    <P size={40} style={{marginTop: 30}}>How do you change a schema without breaking old and new apps running side by side?</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sun 13 Dec · This or That + week recap
const p1213: React.FC[] = [
  () => (
    <Slide dark chip="THIS or THAT" n={1} of={2}>
      <Hd size={72}>
        What would you pick? <Ac>Comment</Ac> 👇
      </Hd>
      <Spacer />
      {[
        ['1', 'Click/event store, 100k writes/sec', 'LSM-tree', 'B-tree'],
        ['2', 'Messages between two microservices', 'JSON', 'Protobuf'],
        ['3', 'Bank ledger, every cent must add up', 'PostgreSQL', 'Cassandra'],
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
      <P size={30}>Reply like “1-LSM, 2-JSON, 3-PostgreSQL” + one line on why. Answers in tomorrow's story.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THIS WEEK" n={2} of={2}>
      <Hd size={64}>
        Week 1 <Ac>recap</Ac> 📚
      </Hd>
      <Spacer />
      {[
        ['Wed', 'Indexes speed up reads but slow down writes'],
        ['Thu', 'A write: commit log → memtable → SSTable → compaction'],
        ['Fri', 'Append-only: sequential, crash-safe, simple'],
        ['Sat', 'JSON vs Protobuf vs Avro and schema evolution'],
      ].map(([d, t]) => (
        <div key={d} style={{display: 'flex', gap: 22, alignItems: 'center', marginBottom: 24}}>
          <Tag color={C.blue} style={{minWidth: 90, textAlign: 'center', fontSize: 28}}>{d}</Tag>
          <div style={{fontFamily: FH, fontWeight: 700, fontSize: 38, lineHeight: 1.2}}>{t}</div>
        </div>
      ))}
      <Spacer />
      <Box tone="blue">
        <P size={32} style={{color: C.ink}}>📺 Videos this week: Ch 4 · Part 1 (LSM-trees) and Ch 5 (Encoding). Link in bio. Missed a post? Scroll back on the profile.</P>
      </Box>
    </Slide>
  ),
];

const s1213: React.FC = () => (
  <Slide dark story chip="ASK ME">
    <Hd size={88}>
      Which DDIA topic <Ac>confuses</Ac> you most?
    </Hd>
    <P size={40} style={{marginTop: 30}}>The most-asked topic gets the next post.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Mon 14 Dec · Concept: 2 lines → LSM-tree
const K = 7;
const p1214: React.FC[] = [
  () => (
    <Slide dark chip="CONCEPT" n={1} of={K}>
      <Spacer />
      <Hd size={96}>
        From a 2-line database to an <Ac>LSM-tree</Ac>
      </Hd>
      <Spacer h={40} />
      <P size={40}>The road to Cassandra and RocksDB, in 5 steps.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="STEP 1 · THE SIMPLEST DB" n={2} of={K}>
      <Hd size={58}>Two Bash functions:</Hd>
      <Spacer h={26} />
      <Code size={27}>{`db_set () {\n  echo "$1,$2" >> database\n}\n\ndb_get () {\n  grep "^$1," database |\n    sed -e "s/^$1,//" | tail -n 1\n}`}</Code>
      <Spacer />
      <div style={{display: 'flex', gap: 20}}>
        <Box tone="good" style={{flex: 1}}>
          <Hd size={38}>Write ⚡</Hd>
          <P size={30} style={{color: C.ink, marginTop: 6}}>append to the end. O(1)</P>
        </Box>
        <Box tone="bad" style={{flex: 1}}>
          <Hd size={38}>Read 🐢</Hd>
          <P size={30} style={{color: C.ink, marginTop: 6}}>scan the whole file. O(n)</P>
        </Box>
      </div>
      <Spacer />
      <Hd size={40}>
        To speed up reads, we need an <Ac>index</Ac>.
      </Hd>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 2 · HASH INDEX" n={3} of={K}>
      <Hd size={58}>
        In-memory map: key → <Ac>byte offset</Ac>
      </Hd>
      <Spacer />
      <div style={{display: 'flex', gap: 24, alignItems: 'center'}}>
        <Code size={27} style={{flex: '0 0 300px'}}>{`RAM\nuser:7  → 0\nuser:42 → 64\nuser:9  → 41`}</Code>
        <div style={{fontSize: 50, color: C.muted, fontWeight: 700}}>→</div>
        <Code size={27} style={{flex: 1, backgroundColor: '#fff', color: C.ink, border: `3px solid ${C.line}`}}>{`disk: log\n0   user:7,Delhi\n22  user:42,Pune\n41  user:9,Goa\n64  user:42,Mumbai`}</Code>
      </div>
      <Spacer />
      <P>Read: look up the offset, jump straight there on disk, one seek. Update: append, then point the map at the new offset.</P>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>
          Real system: <Ink>Bitcask</Ink> (Riak's storage engine) works exactly like this.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 3 · COMPACTION" n={4} of={K}>
      <Hd size={58}>
        Does the log grow forever? <Ac>No.</Ac>
      </Hd>
      <Spacer h={26} />
      <P>Split the log into segments. In old segments, keep only the latest value for each key.</P>
      <Spacer />
      <Code size={27}>{`segment 1\ncat:1  dog:2  cat:3  cat:4  dog:5`}</Code>
      <Down label="compaction" />
      <Code size={27} style={{backgroundColor: C.blue}}>{`compacted\ncat:4  dog:5`}</Code>
      <Spacer />
      <Box tone="amber">
        <P size={30} style={{color: C.ink}}>
          🪦 Deleting? Append a special record called a <Ink>tombstone</Ink>. Compaction sees it and drops the key.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="LIMITS" n={5} of={K}>
      <Hd size={58}>
        Two problems with <Ac c={C.bad}>hash indexes</Ac>
      </Hd>
      <Spacer />
      <Box tone="bad">
        <Hd size={40}>1. Every key must fit in RAM</Hd>
        <P size={32} style={{color: C.ink, marginTop: 8}}>Billions of keys? The map won't fit in memory.</P>
      </Box>
      <Spacer h={24} />
      <Box tone="bad">
        <Hd size={40}>2. Range queries are slow</Hd>
        <Code size={26} style={{marginTop: 12}}>{`give me user:100 to user:199`}</Code>
        <P size={32} style={{color: C.ink, marginTop: 10}}>Hashed keys are scattered, so each one is a separate lookup.</P>
      </Box>
      <Spacer />
      <Hd size={44}>
        Fix: keep keys <Ac>sorted</Ac> 👉
      </Hd>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 4 · SSTABLE + LSM" n={6} of={K}>
      <Hd size={56}>
        Sorted segment = <Ac>SSTable</Ac>
      </Hd>
      <Spacer h={26} />
      <div style={{display: 'flex', gap: 20, alignItems: 'center'}}>
        <Code size={26} style={{flex: '0 0 300px'}}>{`sparse index\napple  → 0\nmango  → 4KB\npapaya → 8KB`}</Code>
        <P size={30} style={{flex: 1}}>Only some keys get an offset. Need “kiwi”? Read the block between apple and mango.</P>
      </div>
      <Spacer />
      <Step n={1} title="Write → memtable (RAM, sorted)" />
      <Spacer h={18} />
      <Step n={2} title="Full → flush as an SSTable (disk)" />
      <Spacer h={18} />
      <Step n={3} title="Merge SSTables like merge sort" />
      <Spacer />
      <Box tone="ink">
        <P size={32} style={{color: '#fff'}}>
          That's an <b style={{color: AMBER}}>LSM-tree</b> (Log-Structured Merge-tree): LevelDB, RocksDB, Cassandra, HBase.
        </P>
      </Box>
    </Slide>
  ),
  () => <Cta n={7} of={K} kicker="DDIA · CH 4 · PART 1 OF 4" title={<>The full journey, <Ac>visualised</Ac></>} when="Plus Bloom filters and compaction strategies" />,
];

const s1214: React.FC = () => (
  <Slide dark story chip="SLIDER">
    <Hd size={88}>
      How <Ac>clear</Ac> are LSM-trees now?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Seen today's post? Rate yourself honestly 😵 → 😎</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Tue 15 Dec · Quiz: Bloom filter
const p1215: React.FC[] = [
  () => (
    <Slide dark chip="QUIZ · BLOOM FILTER" n={1} of={1}>
      <Hd size={64}>
        A Bloom filter says <Ac>“the key might be here”</Ac>. What does that mean?
      </Hd>
      <Spacer />
      <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
        <Opt k="A">The key is definitely on disk</Opt>
        <Opt k="B">The key is definitely not there</Opt>
        <Opt k="C">It may be there; read the file to check</Opt>
        <Opt k="D">The Bloom filter is corrupted</Opt>
      </div>
      <Spacer />
      <Hd size={44} style={{color: SKY}}>Comment A, B, C or D 👇</Hd>
      <P size={30} style={{marginTop: 10}}>Answer and explanation in the pinned comment.</P>
    </Slide>
  ),
];

const s1215: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>Building a write-heavy app. What do you pick?</Hd>
    <P size={40} style={{marginTop: 30}}>Chat messages, IoT sensors, click events…</P>
    <Spacer />
  </Slide>
);

export const WEEK1: Post[] = [
  {id: '1209', slides: p1209, story: s1209},
  {id: '1210', slides: p1210, story: s1210},
  {id: '1211', slides: p1211, story: s1211},
  {id: '1212', slides: p1212, story: s1212},
  {id: '1213', slides: p1213, story: s1213},
  {id: '1214', slides: p1214, story: s1214},
  {id: '1215', slides: p1215, story: s1215},
];
