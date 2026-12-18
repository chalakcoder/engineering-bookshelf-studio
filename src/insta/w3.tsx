// Week 3 (23–29 Dec 2026) Instagram feed posts + 9 am stories. English only.
// Videos this week: Ch4 Part 3 (secondary, full-text & vector indexes) Wed 23 Dec 5 pm · Ch7 (Sharding) Sat 26 Dec 11 am.
import React from 'react';
import {AMBER, Ac, Box, C, Chip, Code, Cta, Down, FH, FM, Hd, Opt, P, SKY, Slide, Spacer, Step, Tag} from './kit';
import type {Post} from './w1';

export const Ink: React.FC<{children: React.ReactNode}> = ({children}) => <b style={{color: C.ink}}>{children}</b>;

/** A labelled node box for small system diagrams. */
export const Node: React.FC<{title: string; sub?: string; color?: string; filled?: boolean; style?: React.CSSProperties}> = ({title, sub, color = C.blue, filled, style}) => (
  <div
    style={{
      flex: 1,
      textAlign: 'center',
      borderRadius: 22,
      padding: '22px 10px',
      backgroundColor: filled ? color : C.card,
      color: filled ? '#fff' : C.ink,
      border: `3px solid ${color}`,
      ...style,
    }}
  >
    <div style={{fontFamily: FH, fontWeight: 700, fontSize: 36}}>{title}</div>
    {sub ? <div style={{fontFamily: FM, fontSize: 23, marginTop: 6, opacity: 0.9}}>{sub}</div> : null}
  </div>
);

/** Simple comparison grid: header row + rows; first column is a label. */
export const Grid: React.FC<{cols: string; head: [string, string][]; rows: string[][]; size?: number}> = ({cols, head, rows, size = 27}) => (
  <div style={{display: 'grid', gridTemplateColumns: cols, gap: 8, fontSize: size}}>
    {head.map(([h, col], i) => (
      <div key={h + i} style={{fontFamily: FH, fontWeight: 700, fontSize: size + 4, padding: '14px 10px', textAlign: 'center', borderRadius: 14, color: '#fff', backgroundColor: col}}>
        {h}
      </div>
    ))}
    {rows.map((r) =>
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
);

// ───────────────────────── Wed 23 Dec · Myth vs Fact: full-text search (Ch4 P3 at 5 pm)
const M = 5;
const p1223: React.FC[] = [
  () => (
    <Slide dark chip="MYTH vs FACT" n={1} of={M}>
      <Spacer />
      <Hd size={88}>
        “Search is just <Ac>LIKE '%word%'</Ac>.”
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
        <Hd size={54} style={{marginTop: 20}}>A LIKE query is basically how a search box works.</Hd>
      </Box>
      <Spacer />
      <Box tone="good">
        <Tag color={C.good}>FACT ✅</Tag>
        <Hd size={54} style={{marginTop: 20}}>
          Real search uses an <Ac c={C.good}>inverted index</Ac>: each word points to the documents that contain it.
        </Hd>
      </Box>
      <Spacer />
      <Box tone="blue">
        <Code size={28}>{`WHERE body LIKE '%replica%'`}</Code>
        <P size={32} style={{color: C.ink, marginTop: 14}}>
          🐢 A leading <Ink>%</Ink> means a normal index can't help, so the database reads <Ink>every row</Ink>.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="HOW IT WORKS" n={3} of={M}>
      <Hd size={56}>
        Flip it: <Ac>word → documents</Ac>
      </Hd>
      <Spacer h={26} />
      <Code size={26}>{`doc 1  "fast writes with LSM trees"\ndoc 2  "B-trees make reads fast"\ndoc 3  "LSM trees compact in the background"`}</Code>
      <Down label="build the inverted index" />
      <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
        {[
          ['fast', '1, 2'],
          ['lsm', '1, 3'],
          ['tree', '1, 2, 3'],
          ['read', '2'],
        ].map(([w, d]) => (
          <div key={w} style={{display: 'flex', alignItems: 'center', gap: 20, backgroundColor: C.card, border: `3px solid ${C.line}`, borderRadius: 18, padding: '14px 22px'}}>
            <div style={{fontFamily: FM, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: C.blue, borderRadius: 10, padding: '4px 14px', minWidth: 150, textAlign: 'center'}}>{w}</div>
            <div style={{fontSize: 34, fontWeight: 600}}>→ docs {d}</div>
          </div>
        ))}
      </div>
      <Spacer />
      <Box tone="good">
        <P size={32} style={{color: C.ink}}>
          Search “fast LSM”: intersect {'{1, 2}'} and {'{1, 3}'} → <Ink>doc 1</Ink>. No full scan.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="WHAT LIKE CAN'T DO" n={4} of={M}>
      <Hd size={56}>
        A search engine also <Ac>understands</Ac> text
      </Hd>
      <Spacer />
      <Step n="1" title="Stemming">Search “write”, also find “writes” and “writing”</Step>
      <Spacer h={22} />
      <Step n="2" title="Ranking">Best matches first, not just any match</Step>
      <Spacer h={22} />
      <Step n="3" title="Typos">“replcia” still finds “replica”</Step>
      <Spacer h={22} />
      <Step n="4" title="Whole words">“cat” doesn't match “category”</Step>
      <Spacer />
      <Box tone="ink">
        <P size={30} style={{color: '#fff'}}>
          🔗 Lucene (inside Elasticsearch and OpenSearch) keeps its index in sorted, immutable segment files and <b style={{color: AMBER}}>merges them in the background</b>, just like an LSM-tree.
        </P>
      </Box>
    </Slide>
  ),
  () => <Cta n={5} of={M} kicker="DDIA · CH 4 · PART 3 OF 4" title={<>Secondary, <Ac>full-text</Ac> and vector indexes</>} when="Out today, 5 pm, on YouTube" />,
];

const s1223: React.FC = () => (
  <Slide dark story chip="TODAY · 5 PM">
    <Hd size={96}>
      New video: <Ac>Ch 4 · Part 3</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>Secondary, full-text &amp; vector indexes</Hd>
    <P size={40} style={{marginTop: 30}}>From WHERE city = 'Pune' to search boxes and AI similarity search.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Thu 24 Dec · Real world: the GitHub failover (2012)
const R = 6;
const p1224: React.FC[] = [
  () => (
    <Slide dark chip="REAL WORLD" n={1} of={R}>
      <Spacer />
      <P size={40} style={{color: SKY, fontFamily: FM, fontWeight: 600}}>GitHub · MySQL · Redis · 2012</P>
      <Hd size={88} style={{marginTop: 20}}>
        The failover that showed users <Ac>someone else's</Ac> private data
      </Hd>
      <Spacer h={40} />
      <P size={40}>A classic replication story from DDIA Chapter 6.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="THE SETUP" n={2} of={R}>
      <Hd size={58}>
        Two systems sharing the <Ac>same IDs</Ac>
      </Hd>
      <Spacer h={30} />
      <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
        <Node title="MySQL leader" sub="assigns IDs: 1, 2, 3…" filled />
        <div style={{fontSize: 36, color: C.muted, fontWeight: 700}}>→</div>
        <Node title="Follower" sub="async copy" color={C.amber} />
      </div>
      <Spacer h={22} />
      <Node title="Redis" sub="data stored under the same row IDs" color={C.muted} style={{flex: 'none'}} />
      <Spacer />
      <P>New rows got their primary key from an <Ink>auto-increment counter</Ink> on the leader. Redis used those same IDs as keys.</P>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>The follower copied changes asynchronously, so it could be a little behind.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="WHAT HAPPENED" n={3} of={R}>
      <Hd size={58}>
        An <Ac c={C.bad}>out-of-date</Ac> follower became leader
      </Hd>
      <Spacer h={30} />
      <Code size={27}>{`old leader:  last ID handed out = 1005\nfollower:    has rows only up to 1000\n\n⚡ old leader fails → follower promoted`}</Code>
      <Down label="new leader's counter continues from 1000" />
      <Code size={27} style={{backgroundColor: C.bad}}>{`new rows get IDs 1001 … 1005  ← again!`}</Code>
      <Spacer />
      <P>Rows 1001–1005 from the old leader never reached the follower, so their IDs were <Ink>reused</Ink> for different rows.</P>
      <P size={22} style={{marginTop: 12}}>IDs simplified for illustration.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THE DAMAGE" n={4} of={R}>
      <Hd size={58}>
        Redis still had the <Ac c={C.bad}>old</Ac> data
      </Hd>
      <Spacer />
      <div style={{display: 'flex', gap: 18}}>
        <Box tone="white" style={{flex: 1}}>
          <Tag color={C.blue}>MySQL</Tag>
          <Code size={26} style={{marginTop: 14}}>{`1003 → user B`}</Code>
        </Box>
        <Box tone="white" style={{flex: 1}}>
          <Tag color={C.muted}>REDIS</Tag>
          <Code size={26} style={{marginTop: 14}}>{`1003 → user A's\n       data`}</Code>
        </Box>
      </div>
      <Spacer />
      <Box tone="bad">
        <Hd size={42}>😱 User B sees user A's private data</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>The two stores disagreed about what ID 1003 meant.</P>
      </Box>
      <Spacer />
      <P size={32}>Nothing crashed. Every system did exactly what it was told.</P>
    </Slide>
  ),
  () => (
    <Slide chip="LESSONS" n={5} of={R}>
      <Hd size={58}>
        What to take <Ac>away</Ac>
      </Hd>
      <Spacer />
      <Step n={1} title="Async failover can lose writes">Anything the old leader confirmed but never sent is gone</Step>
      <Spacer h={24} />
      <Step n={2} title="Other systems still remember them">Caches, search indexes and queues now disagree with the database</Step>
      <Spacer h={24} />
      <Step n={3} title="Never reuse IDs" color={C.good}>Use IDs that can't collide after a failover</Step>
      <Spacer />
      <Box tone="ink">
        <P size={30} style={{color: '#fff'}}>
          💡 This is why some teams prefer a <b style={{color: AMBER}}>human to approve failover</b>, even though it's slower.
        </P>
      </Box>
    </Slide>
  ),
  () => <Cta n={6} of={R} kicker="DDIA · CHAPTER 6" title={<>Leaders, followers and <Ac>failover</Ac></>} when="Watch Chapter 6: Replication" />,
];

const s1224: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Your database leader dies at 3 am. Who should <Ac>fail over</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Automatic in seconds, or a human who checks first?</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Fri 25 Dec · Interview: split brain
const I = 6;
const p1225: React.FC[] = [
  () => (
    <Slide dark chip="INTERVIEW QUESTION" n={1} of={I}>
      <Spacer />
      <Hd size={88}>
        “What is <Ac>split brain</Ac>, and how do you prevent it?”
      </Hd>
      <Spacer h={40} />
      <P size={40}>A favourite in distributed-systems interviews. Here's the full answer 👉</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="WHAT IT IS" n={2} of={I}>
      <Hd size={58}>
        <Ac>Two leaders</Ac> at the same time
      </Hd>
      <Spacer h={30} />
      <div style={{display: 'flex', gap: 18, alignItems: 'stretch'}}>
        <Node title="Old leader" sub="network cut off, still thinks it leads" color={C.bad} filled />
        <div style={{alignSelf: 'center', fontFamily: FH, fontWeight: 700, fontSize: 30, color: C.bad}}>✂️</div>
        <Node title="New leader" sub="elected by the others" filled />
      </div>
      <Spacer h={24} />
      <div style={{display: 'flex', gap: 18}}>
        <Code size={24} style={{flex: 1}}>{`client A:\nseat 12A → Asha`}</Code>
        <Code size={24} style={{flex: 1}}>{`client B:\nseat 12A → Ben`}</Code>
      </div>
      <Spacer />
      <P>The old leader was paused or cut off, not dead. Both keep accepting writes.</P>
    </Slide>
  ),
  () => (
    <Slide chip="WHY IT'S DANGEROUS" n={3} of={I}>
      <Hd size={58}>
        Conflicting writes, <Ac c={C.bad}>no referee</Ac>
      </Hd>
      <Spacer />
      <Box tone="bad">
        <Hd size={40}>Two truths</Hd>
        <P size={32} style={{color: C.ink, marginTop: 8}}>Seat 12A is sold twice. Money can be spent twice.</P>
      </Box>
      <Spacer h={22} />
      <Box tone="bad">
        <Hd size={40}>Merging later loses data</Hd>
        <P size={32} style={{color: C.ink, marginTop: 8}}>When the network heals, one side's writes usually get thrown away.</P>
      </Box>
      <Spacer />
      <P size={32}>
        Root cause: a node can't tell “the leader is dead” from “the leader is <Ink>slow</Ink> or <Ink>unreachable</Ink>”.
      </P>
    </Slide>
  ),
  () => (
    <Slide chip="PREVENTION 1 · MAJORITY VOTE" n={4} of={I}>
      <Hd size={56}>
        A leader needs a <Ac>majority</Ac>
      </Hd>
      <Spacer h={30} />
      <div style={{display: 'flex', gap: 22, alignItems: 'center'}}>
        <Box tone="bad" style={{flex: 2, textAlign: 'center'}}>
          <div style={{display: 'flex', gap: 10, justifyContent: 'center'}}>{Array.from({length: 2}).map((_, i) => <div key={i} style={{width: 46, height: 46, borderRadius: 12, backgroundColor: C.bad}} />)}</div>
          <P size={28} style={{color: C.ink, marginTop: 8}}>2 of 5: no majority, can't lead</P>
        </Box>
        <div style={{fontFamily: FH, fontWeight: 700, fontSize: 36, color: C.muted}}>✂️</div>
        <Box tone="good" style={{flex: 3, textAlign: 'center'}}>
          <div style={{display: 'flex', gap: 10, justifyContent: 'center'}}>{Array.from({length: 3}).map((_, i) => <div key={i} style={{width: 46, height: 46, borderRadius: 12, backgroundColor: C.good}} />)}</div>
          <P size={28} style={{color: C.ink, marginTop: 8}}>3 of 5: majority, elects the leader</P>
        </Box>
      </div>
      <Spacer />
      <P>Two groups can't both have more than half the nodes, so at most one side can elect a leader.</P>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>
          Used by <Ink>Raft</Ink> and <Ink>Paxos</Ink>, and by etcd and ZooKeeper, which many systems use for leader election.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="PREVENTION 2 · FENCING" n={5} of={I}>
      <Hd size={56}>
        Make the old leader's writes <Ac>bounce</Ac>
      </Hd>
      <Spacer h={26} />
      <P>Every new leader gets a higher number (a term, epoch or <Ink>fencing token</Ink>). Storage rejects anything older than the highest it has seen.</P>
      <Spacer />
      <Code size={27}>{`new leader, token 34 → ✓ accepted\nold leader, token 33 → ✗ rejected`}</Code>
      <Spacer />
      <Box tone="amber">
        <P size={30} style={{color: C.ink}}>
          ⚠️ Shutting the other node down (STONITH) also works, but if it's badly designed, <Ink>both</Ink> nodes can end up shut down.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide dark chip="MODEL ANSWER" n={6} of={I}>
      <Hd size={56}>Say it in 30 seconds:</Hd>
      <Spacer />
      <Box tone="ink">
        <P size={36} style={{color: '#fff', lineHeight: 1.5}}>
          “Split brain is when <b style={{color: AMBER}}>two nodes both act as leader</b>, usually after a network partition, and accept conflicting writes. I'd
          prevent it with <b style={{color: AMBER}}>majority-based election</b> like Raft or etcd, so only one side can win, plus <b style={{color: AMBER}}>fencing
          tokens</b> so storage rejects writes from a stale leader.”
        </P>
      </Box>
      <Spacer />
      <P size={32}>🔖 Save this. More in DDIA Ch 6 (Replication), link in bio.</P>
      <P size={24} style={{color: '#8A90A2', marginTop: 20}}>Based on Designing Data-Intensive Applications, 2nd ed.</P>
    </Slide>
  ),
];

const s1225: React.FC = () => (
  <Slide dark story chip="QUIZ">
    <Hd size={88}>
      Two nodes both believe they're the leader. What's this called?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Today's post has the answer 😉</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sat 26 Dec · Cheat sheet: replication lag anomalies (Ch7 at 11 am)
const p1226: React.FC[] = [
  () => (
    <Slide chip="CHEAT SHEET · REPLICATION LAG" n={1} of={1}>
      <Hd size={62}>
        3 bugs caused by <Ac>replication lag</Ac>
      </Hd>
      <P size={32} style={{marginTop: 8}}>When followers are a few seconds behind the leader.</P>
      <Spacer h={26} />
      <Grid
        cols="230px 1fr 1fr"
        head={[
          ['', 'transparent'],
          ['What the user sees', C.bad],
          ['The fix', C.good],
        ]}
        rows={[
          ['Read-your-writes', '“I saved my comment and it vanished”', 'read your own recent changes from the leader'],
          ['Monotonic reads', '“A new comment appeared, then disappeared on refresh”', 'each user always reads from the same replica'],
          ['Consistent prefix', '“I see the answer before the question”', 'keep related writes on the same shard, in order'],
        ]}
        size={30}
      />
      <Spacer />
      <Box tone="blue" style={{padding: '22px 30px'}}>
        <P size={30} style={{color: C.ink}}>
          🕒 Why: with async replication each replica has its own lag. A refresh can hit a replica that's further behind than the last one.
        </P>
      </Box>
      <Spacer h={16} />
      <Box tone="ink" style={{padding: '22px 30px'}}>
        <P size={30} style={{color: '#fff'}}>
          🔑 Rule: if the user would notice going <b style={{color: AMBER}}>back in time</b>, you need one of these guarantees.
        </P>
      </Box>
      <P size={22} style={{marginTop: 12}}>From DDIA Ch 6. New today at 11 am: Ch 7, Sharding.</P>
    </Slide>
  ),
];

const s1226: React.FC = () => (
  <Slide dark story chip="TODAY · 11 AM">
    <Hd size={88}>
      New video: <Ac>Chapter&nbsp;7</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>Sharding</Hd>
    <P size={40} style={{marginTop: 30}}>When one machine isn't enough: how to split data across many, and avoid hot spots.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sun 27 Dec · This or That + week recap
const p1227: React.FC[] = [
  () => (
    <Slide dark chip="THIS or THAT" n={1} of={2}>
      <Hd size={72}>
        What would you pick? <Ac>Comment</Ac> 👇
      </Hd>
      <Spacer />
      {[
        ['1', 'Sharding a users table by user_id', 'Hash', 'Key range'],
        ['2', 'Sensor readings, queried by time range', 'Hash', 'Key range'],
        ['3', 'Showing users their own profile right after an edit', 'Leader', 'Any follower'],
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
      <P size={30}>Reply like “1-Hash, 2-Range, 3-Leader” + one line on why. Answers in tomorrow's story.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THIS WEEK" n={2} of={2}>
      <Hd size={64}>
        Week 3 <Ac>recap</Ac> 📚
      </Hd>
      <Spacer />
      {[
        ['Wed', 'Search uses an inverted index, not LIKE'],
        ['Thu', 'GitHub: a stale follower reused IDs after failover'],
        ['Fri', 'Split brain: majority votes and fencing tokens'],
        ['Sat', '3 bugs caused by replication lag'],
      ].map(([d, t]) => (
        <div key={d} style={{display: 'flex', gap: 22, alignItems: 'center', marginBottom: 24}}>
          <Tag color={C.blue} style={{minWidth: 90, textAlign: 'center', fontSize: 28}}>{d}</Tag>
          <div style={{fontFamily: FH, fontWeight: 700, fontSize: 38, lineHeight: 1.2}}>{t}</div>
        </div>
      ))}
      <Spacer />
      <Box tone="blue">
        <P size={32} style={{color: C.ink}}>📺 Videos this week: Ch 4 · Part 3 (indexes for search) and Ch 7 (Sharding). Link in bio. Next week: sharding, step by step.</P>
      </Box>
    </Slide>
  ),
];

const s1227: React.FC = () => (
  <Slide dark story chip="ASK ME">
    <Hd size={88}>
      What should we break down <Ac>next week</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>A topic, a system, or an interview question. Most-asked wins.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Mon 28 Dec · Concept: sharding, key range vs hash, hot keys
const K = 7;
const Shards: React.FC<{labels: string[]; hot?: number; color?: string}> = ({labels, hot, color = C.blue}) => (
  <div style={{display: 'flex', gap: 12}}>
    {labels.map((l, i) => (
      <div
        key={l}
        style={{
          flex: 1,
          borderRadius: 18,
          padding: '22px 6px',
          textAlign: 'center',
          fontFamily: FM,
          fontWeight: 600,
          fontSize: 26,
          backgroundColor: i === hot ? C.bad : C.card,
          color: i === hot ? '#fff' : C.ink,
          border: `3px solid ${i === hot ? C.bad : color}`,
        }}
      >
        {l}
      </div>
    ))}
  </div>
);
const p1228: React.FC[] = [
  () => (
    <Slide dark chip="CONCEPT" n={1} of={K}>
      <Spacer />
      <Hd size={96}>
        Your data doesn't fit on <Ac>one machine</Ac>. Now what?
      </Hd>
      <Spacer h={40} />
      <P size={40}>Sharding: key range vs hash, and the celebrity problem.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="WHY SHARD" n={2} of={K}>
      <Hd size={58}>
        Split the data into <Ac>shards</Ac>
      </Hd>
      <Spacer h={30} />
      <P>Each shard holds a slice of the rows. Each machine owns some shards, so storage and writes are spread across all of them.</P>
      <Spacer />
      <Shards labels={['shard 1', 'shard 2', 'shard 3', 'shard 4']} />
      <Spacer />
      <Box tone="amber">
        <P size={32} style={{color: C.ink}}>
          🧩 The hard question: <Ink>which row goes to which shard?</Ink> Get it wrong and one shard does all the work.
        </P>
      </Box>
      <Spacer h={18} />
      <P size={28}>Sharding is usually combined with replication: each shard has its own leader and followers.</P>
    </Slide>
  ),
  () => (
    <Slide chip="OPTION 1 · KEY RANGE" n={3} of={K}>
      <Hd size={58}>
        Like volumes of an <Ac>encyclopedia</Ac>
      </Hd>
      <Spacer h={30} />
      <Shards labels={['A–F', 'G–L', 'M–R', 'S–Z']} />
      <Spacer />
      <Box tone="good">
        <Hd size={40}>✅ Range queries are easy</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>“All users from Aarav to Bina” lives on one shard, already sorted.</P>
      </Box>
      <Spacer h={22} />
      <Box tone="bad">
        <Hd size={40}>❌ Hot spots</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>Key = timestamp? Every write today lands on the same, newest shard.</P>
      </Box>
      <Spacer />
      <P size={28} style={{fontFamily: FM}}>HBase · Bigtable · MongoDB (ranged)</P>
    </Slide>
  ),
  () => (
    <Slide chip="OPTION 2 · HASH" n={4} of={K}>
      <Hd size={58}>
        <Ac>Hash</Ac> the key, then pick the shard
      </Hd>
      <Spacer h={26} />
      <Code size={27}>{`hash("user:42")  = 0x9F3A…  → shard 3\nhash("user:43")  = 0x1C07…  → shard 1`}</Code>
      <Spacer />
      <Box tone="good">
        <Hd size={40}>✅ Even spread</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>Neighbouring keys land on different shards, so load evens out.</P>
      </Box>
      <Spacer h={22} />
      <Box tone="bad">
        <Hd size={40}>❌ Range queries get expensive</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>“user:1 to user:999” is scattered, so you ask every shard.</P>
      </Box>
      <Spacer />
      <P size={28} style={{fontFamily: FM}}>Cassandra · DynamoDB · Redis Cluster</P>
    </Slide>
  ),
  () => (
    <Slide chip="THE CELEBRITY PROBLEM" n={5} of={K}>
      <Hd size={58}>
        Hashing can't fix a <Ac c={C.bad}>hot key</Ac>
      </Hd>
      <Spacer h={26} />
      <P>A celebrity posts. Millions of likes and comments hit <Ink>one key</Ink>, and one key always maps to one shard.</P>
      <Spacer />
      <Shards labels={['shard 1', 'shard 2 🔥', 'shard 3', 'shard 4']} hot={1} />
      <Spacer />
      <Box tone="blue">
        <Hd size={40}>Fix: split the hot key</Hd>
        <Code size={26} style={{marginTop: 12}}>{`post:777#00 … post:777#99`}</Code>
        <P size={30} style={{color: C.ink, marginTop: 12}}>Add a random 2-digit suffix: writes spread over 100 keys. The cost: reads must fetch all 100 and combine them.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="ONE TRAP" n={6} of={K}>
      <Hd size={58}>
        Why not just <Ac>hash(key) mod N</Ac>?
      </Hd>
      <Spacer h={30} />
      <Code size={30}>{`shard = hash(key) % number_of_nodes`}</Code>
      <Spacer />
      <P>It looks perfect: simple, even, fast. Until the day you <Ink>add a node</Ink>…</P>
      <Spacer />
      <Box tone="amber">
        <P size={32} style={{color: C.ink}}>🧩 Tomorrow's quiz: how much data has to move when N goes from 10 to 11? Guess now, check tomorrow 👀</P>
      </Box>
    </Slide>
  ),
  () => <Cta n={7} of={K} kicker="DDIA · CHAPTER 7" title={<>Sharding, <Ac>visualised</Ac></>} when="Key ranges, hashing and rebalancing" />,
];

const s1228: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Sharding an app's users. Split them by <Ac>what</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Hash of the user ID, or the user's country?</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Tue 29 Dec · Quiz: hash mod N
const p1229: React.FC[] = [
  () => (
    <Slide dark chip="QUIZ · SHARDING" n={1} of={1}>
      <Hd size={58}>
        You shard with <Ac>hash(key) % 10</Ac>. Then you add an 11th node. How much data has to move?
      </Hd>
      <Spacer />
      <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
        <Opt k="A">About 10%: just enough for the new node</Opt>
        <Opt k="B">About 50%</Opt>
        <Opt k="C">About 90%: almost everything</Opt>
        <Opt k="D">None: hashes don't change</Opt>
      </div>
      <Spacer />
      <Hd size={44} style={{color: SKY}}>Comment A, B, C or D 👇</Hd>
      <P size={30} style={{marginTop: 10}}>Answer, the maths and the fix in the pinned comment.</P>
    </Slide>
  ),
];

const s1229: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Have you ever <Ac>resharded</Ac> a production database?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Moving live data between machines without downtime.</P>
    <Spacer />
  </Slide>
);

export const WEEK3: Post[] = [
  {id: '1223', slides: p1223, story: s1223},
  {id: '1224', slides: p1224, story: s1224},
  {id: '1225', slides: p1225, story: s1225},
  {id: '1226', slides: p1226, story: s1226},
  {id: '1227', slides: p1227, story: s1227},
  {id: '1228', slides: p1228, story: s1228},
  {id: '1229', slides: p1229, story: s1229},
];
