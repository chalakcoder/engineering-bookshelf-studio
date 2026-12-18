// Week 4 (30 Dec 2026 – 5 Jan 2027) Instagram feed posts + 9 am stories. English only.
// Videos this week: Ch4 Part 4 (column storage for analytics) Wed 30 Dec 5 pm · Ch8 (Transactions) Sat 2 Jan 11 am.
import React from 'react';
import {AMBER, Ac, Box, C, Chip, Code, Cta, FH, FM, Hd, Opt, P, SKY, Slide, Spacer, Step, Tag} from './kit';
import type {Post} from './w1';
import {Grid, Ink, Node} from './w3';

/** A tiny table drawn as coloured cells: used for row vs column layouts. */
const Cells: React.FC<{rows: string[][]; hi?: (r: number, c: number) => boolean; hiColor?: string}> = ({rows, hi, hiColor = C.amber}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
    {rows.map((r, i) => (
      <div key={i} style={{display: 'flex', gap: 8}}>
        {r.map((c, j) => {
          const on = hi ? hi(i, j) : false;
          return (
            <div
              key={j}
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '14px 4px',
                borderRadius: 12,
                fontFamily: FM,
                fontWeight: 600,
                fontSize: 25,
                backgroundColor: on ? hiColor : C.card,
                color: on ? '#fff' : C.ink,
                border: `3px solid ${on ? hiColor : C.line}`,
              }}
            >
              {c}
            </div>
          );
        })}
      </div>
    ))}
  </div>
);

// ───────────────────────── Wed 30 Dec · Myth vs Fact: column stores (Ch4 P4 at 5 pm)
const M = 5;
const p1230: React.FC[] = [
  () => (
    <Slide dark chip="MYTH vs FACT" n={1} of={M}>
      <Spacer />
      <Hd size={88}>
        “A <Ac>column store</Ac> is always faster.”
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
        <Hd size={54} style={{marginTop: 20}}>Store everything by column and every query gets faster.</Hd>
      </Box>
      <Spacer />
      <Box tone="good">
        <Tag color={C.good}>FACT ✅</Tag>
        <Hd size={54} style={{marginTop: 20}}>
          Columns win when you scan <Ac c={C.good}>a few columns</Ac> of <Ac c={C.good}>many rows</Ac>. Rows win when you need <Ink>whole records</Ink>.
        </Hd>
      </Box>
      <Spacer />
      <Box tone="blue">
        <P size={32} style={{color: C.ink}}>
          📊 Analytics (sum, average, group by) → columns. 🛒 Apps (load this order, update this user) → rows.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="HOW IT WORKS" n={3} of={M}>
      <Hd size={54}>
        <Ac>SUM(price)</Ac> over a sales table
      </Hd>
      <Spacer h={24} />
      <Tag color={C.muted}>ROW STORE · reads every column</Tag>
      <Spacer h={14} />
      <Cells
        rows={[
          ['date', 'shop', 'item', 'price'],
          ['1 Dec', 'Pune', 'tea', '120'],
          ['1 Dec', 'Delhi', 'mug', '350'],
          ['2 Dec', 'Pune', 'tea', '120'],
        ]}
        hi={(r) => r > 0}
        hiColor={C.bad}
      />
      <Spacer h={30} />
      <Tag color={C.blue}>COLUMN STORE · reads one column</Tag>
      <Spacer h={14} />
      <Cells
        rows={[
          ['date', 'shop', 'item', 'price'],
          ['1 Dec', 'Pune', 'tea', '120'],
          ['1 Dec', 'Delhi', 'mug', '350'],
          ['2 Dec', 'Pune', 'tea', '120'],
        ]}
        hi={(r, c) => r > 0 && c === 3}
        hiColor={C.good}
      />
      <Spacer />
      <P size={32}>
        With 100 columns, the column store reads about <Ink>1/100th</Ink> of the data. Similar values sit together, so they also <Ink>compress</Ink> very well.
      </P>
    </Slide>
  ),
  () => (
    <Slide chip="WHERE ROWS WIN" n={4} of={M}>
      <Hd size={56}>
        The cost of <Ac>columns</Ac>
      </Hd>
      <Spacer />
      <Step n="1" title="Fetching one full record">Rebuilding a row means a read from every column file</Step>
      <Spacer h={24} />
      <Step n="2" title="Small, frequent writes">One new row touches every column, so writes are buffered and merged later (like an LSM-tree)</Step>
      <Spacer h={24} />
      <Step n="3" title="Updates in place">Sorted, compressed columns are hard to edit, so they are rewritten in bulk</Step>
      <Spacer />
      <Box tone="ink">
        <P size={30} style={{color: '#fff'}}>
          🔑 That's why most companies run <b style={{color: AMBER}}>both</b>: a row store for the app, and a column store (BigQuery, Snowflake, ClickHouse) for analytics.
        </P>
      </Box>
    </Slide>
  ),
  () => <Cta n={5} of={M} kicker="DDIA · CH 4 · PART 4 OF 4" title={<>Column storage for <Ac>analytics</Ac></>} when="Out today, 5 pm, on YouTube" />,
];

const s1230: React.FC = () => (
  <Slide dark story chip="TODAY · 5 PM">
    <Hd size={96}>
      New video: <Ac>Ch 4 · Part 4</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>Column storage for analytics</Hd>
    <P size={40} style={{marginTop: 30}}>Why your analytics database stores data sideways.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Thu 31 Dec · Real world: 5 outages every engineer should know
const R = 7;
const Outage: React.FC<{n: number; year: string; who: string; what: React.ReactNode; lesson: React.ReactNode}> = ({n, year, who, what, lesson}) => (
  <Slide chip={`OUTAGE ${n} OF 5`} n={n + 1} of={R}>
    <P size={34} style={{color: C.blue, fontFamily: FM, fontWeight: 600}}>{year}</P>
    <Hd size={66} style={{marginTop: 8}}>{who}</Hd>
    <Spacer h={34} />
    <Box tone="bad">
      <Tag color={C.bad}>WHAT HAPPENED</Tag>
      <P size={34} style={{color: C.ink, marginTop: 16, lineHeight: 1.4}}>{what}</P>
    </Box>
    <Spacer />
    <Box tone="good">
      <Tag color={C.good}>THE LESSON</Tag>
      <Hd size={42} style={{marginTop: 16}}>{lesson}</Hd>
    </Box>
  </Slide>
);
const p1231: React.FC[] = [
  () => (
    <Slide dark chip="YEAR-END SPECIAL" n={1} of={R}>
      <Spacer />
      <Hd size={92}>
        <Ac>5 outages</Ac> every engineer should know
      </Hd>
      <Spacer h={40} />
      <P size={40}>One typo, one regex, one config push… and what each one teaches about reliability.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Outage
      n={1}
      year="JAN 2017"
      who="GitLab"
      what={<>Under pressure late at night, an engineer deleted the data directory on the <b>primary</b> database instead of a replica. Then several backup methods turned out not to work. About 6 hours of data was lost.</>}
      lesson={<>A backup you've never restored is not a backup.</>}
    />
  ),
  () => (
    <Outage
      n={2}
      year="FEB 2017"
      who="Amazon S3 (us-east-1)"
      what={<>A command meant to remove a few servers had a typo and removed far more. S3 in its biggest region was down for hours, along with many sites that depended on it.</>}
      lesson={<>Tools should limit how much one command can break.</>}
    />
  ),
  () => (
    <Outage
      n={3}
      year="JUL 2019"
      who="Cloudflare"
      what={<>A new firewall rule contained a regular expression that backtracked badly. It was pushed everywhere at once and drove CPUs to 100% worldwide for about half an hour.</>}
      lesson={<>Roll out changes gradually, even “just a rule”.</>}
    />
  ),
  () => (
    <Outage
      n={4}
      year="OCT 2021"
      who="Facebook"
      what={<>A routine network change cut its data centres off from the internet. DNS disappeared with them, and the internal tools needed for the fix were down too. About 6 hours offline.</>}
      lesson={<>Don't let your recovery tools depend on the thing that broke.</>}
    />
  ),
  () => (
    <Outage
      n={5}
      year="JUL 2024"
      who="CrowdStrike"
      what={<>A faulty content update to its security software crashed about 8.5 million Windows machines. Airlines, banks and hospitals stopped. Many machines needed hands-on fixes.</>}
      lesson={<>Config and content updates need staged rollouts too.</>}
    />
  ),
  () => (
    <Slide dark chip="THE PATTERN" n={7} of={R}>
      <Hd size={62}>
        Notice the <Ac>pattern</Ac>?
      </Hd>
      <Spacer />
      <Box tone="ink">
        <P size={36} style={{color: '#fff', lineHeight: 1.5}}>
          None of these was hardware failing. Each was a <b style={{color: AMBER}}>human or software change</b> that spread too far, too fast.
        </P>
      </Box>
      <Spacer h={26} />
      <P size={34}>DDIA's reliability chapter makes the same point: design for human error with safe rollouts, quick rollback and tested recovery.</P>
      <Spacer />
      <P size={32}>🔖 Save this. Happy New Year, and may your pager stay quiet 🎆</P>
      <P size={24} style={{color: '#8A90A2', marginTop: 20}}>Based on public post-incident reports. DDIA: Designing Data-Intensive Applications, 2nd ed.</P>
    </Slide>
  ),
];

const s1231: React.FC = () => (
  <Slide dark story chip="ASK ME">
    <Hd size={88}>
      What's the worst <Ac>outage</Ac> you've lived through?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Anonymous stories welcome. Best ones in tomorrow's stories.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Fri 1 Jan · Interview: URL shortener storage
const I = 6;
const p0101: React.FC[] = [
  () => (
    <Slide dark chip="INTERVIEW QUESTION" n={1} of={I}>
      <Spacer />
      <Hd size={88}>
        “Design the <Ac>storage layer</Ac> for a URL shortener.”
      </Hd>
      <Spacer h={40} />
      <P size={40}>A classic system design question, answered with ideas from DDIA Chapters 4 to 7 👉</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="STEP 1 · THE NUMBERS" n={2} of={I}>
      <Hd size={58}>
        Start with the <Ac>workload</Ac>
      </Hd>
      <Spacer h={26} />
      <Code size={28}>{`write: code → long URL   (rare)\nread:  code → long URL   (constant)`}</Code>
      <Spacer />
      <Step n="1" title="Reads dominate">Maybe 100 reads for every new link</Step>
      <Spacer h={22} />
      <Step n="2" title="One access pattern">Always look up by the exact short code, never by range</Step>
      <Spacer h={22} />
      <Step n="3" title="Small records">A code, a URL, an owner and a timestamp</Step>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>Saying these out loud shows the interviewer you pick storage based on the workload.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 2 · THE SHORT CODE" n={3} of={I}>
      <Hd size={56}>
        How do you make the <Ac>code</Ac>?
      </Hd>
      <Spacer h={26} />
      <Box tone="amber">
        <Hd size={38}>Counter + base62</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>Give each link a unique number and write it in a–z, A–Z, 0–9.</P>
        <Code size={26} style={{marginTop: 14}}>{`7 characters: 62^7 ≈ 3.5 trillion codes`}</Code>
      </Box>
      <Spacer h={22} />
      <Box tone="white">
        <Hd size={38}>Hash of the URL</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>Take the first few characters of a hash. Simple, but you must handle collisions.</P>
      </Box>
      <Spacer />
      <P size={30}>
        ⚠️ A single counter is a bottleneck. Give each server its own <Ink>block of IDs</Ink> so they never collide.
      </P>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 3 · STORAGE" n={4} of={I}>
      <Hd size={56}>
        A <Ac>key-value</Ac> store, sharded by hash
      </Hd>
      <Spacer h={30} />
      <div style={{display: 'flex', gap: 14}}>
        <Node title="shard 1" sub="codes a…" />
        <Node title="shard 2" sub="codes h…" />
        <Node title="shard 3" sub="codes q…" />
      </div>
      <Spacer />
      <P>Lookups are by exact key, so <Ink>hash sharding</Ink> spreads load evenly and you never need range scans.</P>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>
          At small scale one PostgreSQL table with a primary key is plenty. At huge scale: DynamoDB, Cassandra or a sharded SQL database.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 4 · SCALE THE READS" n={5} of={I}>
      <Hd size={56}>
        Cache it, <Ac>replicate</Ac> it
      </Hd>
      <Spacer h={26} />
      <Step n="1" title="Cache popular links">A small share of links gets most of the clicks, so a cache absorbs most reads</Step>
      <Spacer h={22} />
      <Step n="2" title="Read replicas">Followers serve redirects. A few seconds of lag is fine for a link</Step>
      <Spacer h={22} />
      <Step n="3" title="Except for the creator" color={C.good}>Right after creating a link, read it from the leader: read-your-writes</Step>
      <Spacer />
      <Box tone="ink">
        <P size={30} style={{color: '#fff'}}>💡 Links never change once created, so caching them is easy: nothing to invalidate.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide dark chip="MODEL ANSWER" n={6} of={I}>
      <Hd size={56}>Say it in 30 seconds:</Hd>
      <Spacer />
      <Box tone="ink">
        <P size={35} style={{color: '#fff', lineHeight: 1.5}}>
          “It's read-heavy with one access pattern: look up by short code. I'd generate codes from <b style={{color: AMBER}}>ID blocks encoded in base62</b>, store them in a{' '}
          <b style={{color: AMBER}}>key-value store sharded by hash</b>, and serve reads from a <b style={{color: AMBER}}>cache and read replicas</b>, with read-your-writes for
          the creator.”
        </P>
      </Box>
      <Spacer />
      <P size={32}>🔖 Save this before your next interview. Link in bio.</P>
      <P size={24} style={{color: '#8A90A2', marginTop: 20}}>Based on Designing Data-Intensive Applications, 2nd ed.</P>
    </Slide>
  ),
];

const s0101: React.FC = () => (
  <Slide dark story chip="HAPPY NEW YEAR">
    <Hd size={96}>
      2027 goal: <Ac>finish DDIA</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>How confident are you about system design interviews right now?</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sat 2 Jan · Cheat sheet: ACID (Ch8 at 11 am)
const p0102: React.FC[] = [
  () => (
    <Slide chip="CHEAT SHEET · ACID" n={1} of={1}>
      <Hd size={62}>
        What <Ac>ACID</Ac> really promises
      </Hd>
      <P size={32} style={{marginTop: 8}}>Four letters, four very different guarantees.</P>
      <Spacer h={26} />
      <Grid
        cols="210px 1fr 1fr"
        head={[
          ['', 'transparent'],
          ['What it means', C.good],
          ['Common mix-up', C.bad],
        ]}
        rows={[
          ['Atomicity', 'all or nothing: on error, every write in the transaction is undone', 'it is not about concurrency'],
          ['Consistency', "your app's rules hold, e.g. debits equal credits", "mostly the app's job, not the database's"],
          ['Isolation', "concurrent transactions don't see each other's half-done work", 'most databases default to weaker levels than serializable'],
          ['Durability', 'once committed, data survives a crash', 'no guarantee is perfect: disks and backups fail too'],
        ]}
        size={27}
      />
      <Spacer />
      <Box tone="ink" style={{padding: '22px 30px'}}>
        <P size={30} style={{color: '#fff'}}>
          🔑 A, I and D are the database's promises. <b style={{color: AMBER}}>C</b> is yours: the database only helps you keep it.
        </P>
      </Box>
      <P size={22} style={{marginTop: 12}}>From DDIA Ch 8. New today at 11 am: Chapter 8, Transactions.</P>
    </Slide>
  ),
];

const s0102: React.FC = () => (
  <Slide dark story chip="TODAY · 11 AM">
    <Hd size={88}>
      New video: <Ac>Chapter&nbsp;8</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>Transactions</Hd>
    <P size={40} style={{marginTop: 30}}>What ACID really means, and the bugs that happen when two users act at once.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sun 3 Jan · This or That + recap
const p0103: React.FC[] = [
  () => (
    <Slide dark chip="THIS or THAT" n={1} of={2}>
      <Hd size={72}>
        What would you pick? <Ac>Comment</Ac> 👇
      </Hd>
      <Spacer />
      {[
        ['1', 'Moving money between two bank accounts', 'Read committed', 'Serializable'],
        ['2', 'A long report that sums all balances while writes continue', 'Read committed', 'Snapshot'],
        ['3', 'Adding 1 to a like counter', 'Read, then write', 'Atomic UPDATE'],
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
      <P size={30}>Reply like “1-Serializable, 2-Snapshot, 3-Atomic” + one line on why. Answers in tomorrow's story.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THIS WEEK" n={2} of={2}>
      <Hd size={64}>
        Week 4 <Ac>recap</Ac> 📚
      </Hd>
      <Spacer />
      {[
        ['Wed', 'Column stores win for scans, rows win for records'],
        ['Thu', '5 outages, and why most were human changes'],
        ['Fri', 'URL shortener: base62 IDs, hash shards, caching'],
        ['Sat', 'What each letter of ACID really promises'],
      ].map(([d, t]) => (
        <div key={d} style={{display: 'flex', gap: 22, alignItems: 'center', marginBottom: 24}}>
          <Tag color={C.blue} style={{minWidth: 90, textAlign: 'center', fontSize: 28}}>{d}</Tag>
          <div style={{fontFamily: FH, fontWeight: 700, fontSize: 38, lineHeight: 1.2}}>{t}</div>
        </div>
      ))}
      <Spacer />
      <Box tone="blue">
        <P size={32} style={{color: C.ink}}>📺 Videos this week: Ch 4 · Part 4 (column storage) and Ch 8 (Transactions). Link in bio. Next: isolation levels, step by step.</P>
      </Box>
    </Slide>
  ),
];

const s0103: React.FC = () => (
  <Slide dark story chip="ASK ME">
    <Hd size={88}>
      Got a question about <Ac>transactions</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Drop it below. I'll answer the best ones in stories this week.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Mon 4 Jan · Concept: isolation levels
const K = 7;
const p0104: React.FC[] = [
  () => (
    <Slide dark chip="CONCEPT" n={1} of={K}>
      <Spacer />
      <Hd size={96}>
        Two transactions run <Ac>at once</Ac>. What can go wrong?
      </Hd>
      <Spacer h={40} />
      <P size={40}>Isolation levels, from weakest to strongest.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="LEVEL 1 · READ COMMITTED" n={2} of={K}>
      <Hd size={58}>
        Never see <Ac>unfinished</Ac> work
      </Hd>
      <Spacer h={26} />
      <Box tone="bad">
        <Hd size={40}>Dirty read</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>You see another transaction's write before it commits. If it rolls back, you saw data that never existed.</P>
      </Box>
      <Spacer h={22} />
      <Box tone="bad">
        <Hd size={40}>Dirty write</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>You overwrite another transaction's write before it commits.</P>
      </Box>
      <Spacer />
      <Box tone="good">
        <P size={32} style={{color: C.ink}}>
          ✅ Read committed prevents both. It's the <Ink>default</Ink> in PostgreSQL, Oracle and SQL Server.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="WHAT IT STILL ALLOWS" n={3} of={K}>
      <Hd size={58}>
        <Ac c={C.bad}>Read skew</Ac>: money that vanishes
      </Hd>
      <Spacer h={26} />
      <P>Asha has ₹500 in each of two accounts. ₹100 moves from B to A while she checks her balances.</P>
      <Spacer h={22} />
      <Code size={27}>{`Asha reads A   → ₹500   (before the transfer)\n   transfer commits: A = 600, B = 400\nAsha reads B   → ₹400   (after the transfer)\n\ntotal she sees  = ₹900  😱`}</Code>
      <Spacer />
      <P size={32}>
        Each read saw committed data, but from <Ink>different moments</Ink>. Refresh and it's fine, but a backup or a report would be wrong.
      </P>
    </Slide>
  ),
  () => (
    <Slide chip="LEVEL 2 · SNAPSHOT ISOLATION" n={4} of={K}>
      <Hd size={56}>
        Read from one <Ac>frozen moment</Ac>
      </Hd>
      <Spacer h={26} />
      <P>The database keeps several versions of each row. Your transaction sees only what was committed when it started.</P>
      <Spacer h={22} />
      <Code size={27}>{`A: ₹500 (v1) → ₹600 (v2)\nB: ₹500 (v1) → ₹400 (v2)\n\nAsha's snapshot = v1 → total ₹1,000 ✓`}</Code>
      <Spacer />
      <Box tone="good">
        <P size={30} style={{color: C.ink}}>
          ✅ This is <Ink>MVCC</Ink> (multi-version concurrency control). Readers never block writers, and writers never block readers.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="WHAT SNAPSHOTS STILL MISS" n={5} of={K}>
      <Hd size={56}>
        Two writes that <Ac c={C.bad}>collide</Ac>
      </Hd>
      <Spacer h={26} />
      <Box tone="bad">
        <Hd size={40}>Lost update</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>Two users read a counter, both add 1, both save. One increment disappears.</P>
      </Box>
      <Spacer h={22} />
      <Box tone="bad">
        <Hd size={40}>Write skew</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>
          Two doctors on call each check “is someone else on call?”, see yes, and both go off call. Each write was fine alone.
        </P>
      </Box>
      <Spacer />
      <P size={30}>Fixes: atomic updates, locking the rows you read (SELECT … FOR UPDATE), or…</P>
    </Slide>
  ),
  () => (
    <Slide chip="LEVEL 3 · SERIALIZABLE" n={6} of={K}>
      <Hd size={56}>
        As if <Ac>one at a time</Ac>
      </Hd>
      <Spacer h={26} />
      <P>The result is the same as if transactions ran one after another. Three ways to get there:</P>
      <Spacer />
      <Step n="1" title="Actually one at a time">A single thread, with short transactions (VoltDB, Redis scripts)</Step>
      <Spacer h={22} />
      <Step n="2" title="Two-phase locking">Readers and writers block each other. Safe but slow</Step>
      <Spacer h={22} />
      <Step n="3" title="Serializable snapshot isolation" color={C.good}>Run optimistically, abort if a conflict is detected (PostgreSQL SERIALIZABLE, CockroachDB)</Step>
      <Spacer />
      <Box tone="amber">
        <P size={28} style={{color: C.ink}}>⚠️ Stronger isolation costs throughput or retries. Pick the weakest level that keeps your data correct.</P>
      </Box>
    </Slide>
  ),
  () => <Cta n={7} of={K} kicker="DDIA · CHAPTER 8" title={<>Transactions and <Ac>isolation</Ac></>} when="Read skew, write skew and serializability" />,
];

const s0104: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Do you know your database's <Ac>default</Ac> isolation level?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Be honest 😅</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Tue 5 Jan · Quiz: lost update
const p0105: React.FC[] = [
  () => (
    <Slide dark chip="QUIZ · TRANSACTIONS" n={1} of={1}>
      <Hd size={56}>
        A counter is <Ac>10</Ac>. Two requests run at the same time, and each one does:
      </Hd>
      <Spacer h={24} />
      <Code size={30}>{`x = SELECT count …\nUPDATE … SET count = x + 1`}</Code>
      <Spacer h={24} />
      <Hd size={48}>What is the counter afterwards?</Hd>
      <Spacer h={24} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
        <Opt k="A">12, always</Opt>
        <Opt k="B">Could be 11</Opt>
        <Opt k="C">Always 10</Opt>
        <Opt k="D">The database throws an error</Opt>
      </div>
      <Spacer />
      <Hd size={42} style={{color: SKY}}>Comment A, B, C or D 👇</Hd>
      <P size={28} style={{marginTop: 8}}>Answer and the 3 fixes in the pinned comment.</P>
    </Slide>
  ),
];

const s0105: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Ever found a <Ac>lost update</Ac> bug in production?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Two users save at once, and one change quietly disappears.</P>
    <Spacer />
  </Slide>
);

export const WEEK4: Post[] = [
  {id: '1230', slides: p1230, story: s1230},
  {id: '1231', slides: p1231, story: s1231},
  {id: '0101', slides: p0101, story: s0101},
  {id: '0102', slides: p0102, story: s0102},
  {id: '0103', slides: p0103, story: s0103},
  {id: '0104', slides: p0104, story: s0104},
  {id: '0105', slides: p0105, story: s0105},
];
