// Week 5 (6–12 Jan 2027) Instagram feed posts + 9 am stories. English only.
// Videos this week: Ch6 Part 1 (leaders & failover) Wed 6 Jan 5 pm · Ch9 (The trouble with distributed systems) Sat 9 Jan 11 am.
import React from 'react';
import {AMBER, Ac, Box, C, Chip, Code, Cta, FH, FM, Hd, Opt, P, SKY, Slide, Spacer, Step, Tag} from './kit';
import type {Post} from './w1';
import {Grid, Ink, Node} from './w3';

// ───────────────────────── Wed 6 Jan · Myth vs Fact: replicas are not backups (Ch6 P1 at 5 pm)
const M = 5;
const p0106: React.FC[] = [
  () => (
    <Slide dark chip="MYTH vs FACT" n={1} of={M}>
      <Spacer />
      <Hd size={88}>
        “We have <Ac>replicas</Ac>, so we don't need backups.”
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
        <Hd size={54} style={{marginTop: 20}}>Three copies of the data means the data is safe.</Hd>
      </Box>
      <Spacer />
      <Box tone="good">
        <Tag color={C.good}>FACT ✅</Tag>
        <Hd size={54} style={{marginTop: 20}}>
          Replicas protect you from a <Ac c={C.good}>dead machine</Ac>. Backups protect you from a <Ac c={C.good}>bad write</Ac>.
        </Hd>
      </Box>
      <Spacer />
      <Box tone="blue">
        <P size={32} style={{color: C.ink}}>
          🔁 Replication copies <Ink>every</Ink> change to every follower within seconds, including the mistakes.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="WATCH IT HAPPEN" n={3} of={M}>
      <Hd size={56}>
        One bad query, <Ac c={C.bad}>three</Ac> empty tables
      </Hd>
      <Spacer h={30} />
      <Code size={30} style={{backgroundColor: C.bad}}>{`DELETE FROM orders;   -- forgot the WHERE 😬`}</Code>
      <Spacer h={30} />
      <div style={{display: 'flex', gap: 14}}>
        <Node title="Leader" sub="orders: 0 rows" color={C.bad} filled />
        <Node title="Follower 1" sub="orders: 0 rows" color={C.bad} />
        <Node title="Follower 2" sub="orders: 0 rows" color={C.bad} />
      </div>
      <Spacer />
      <P>The followers did their job perfectly: they copied the delete. The same goes for bugs that corrupt data and for ransomware.</P>
    </Slide>
  ),
  () => (
    <Slide chip="WHAT YOU ACTUALLY NEED" n={4} of={M}>
      <Hd size={56}>
        Replicas <Ac>and</Ac> backups
      </Hd>
      <Spacer />
      <Grid
        cols="210px 1fr 1fr"
        head={[
          ['', 'transparent'],
          ['Replicas', C.blue],
          ['Backups', C.good],
        ]}
        rows={[
          ['Protects from', 'a machine or disk dying', 'mistakes, bugs, attacks'],
          ['Copy of', 'now', 'the past'],
          ['Recovery', 'seconds (failover)', 'minutes to hours (restore)'],
        ]}
        size={30}
      />
      <Spacer />
      <Box tone="ink">
        <P size={30} style={{color: '#fff'}}>
          🔑 Bonus: point-in-time recovery replays the log up to <b style={{color: AMBER}}>just before</b> the bad query. And test your restores!
        </P>
      </Box>
    </Slide>
  ),
  () => <Cta n={5} of={M} kicker="DDIA · CH 6 · PART 1" title={<>Leaders, followers and <Ac>failover</Ac></>} when="Out today, 5 pm, on YouTube" />,
];

const s0106: React.FC = () => (
  <Slide dark story chip="TODAY · 5 PM">
    <Hd size={96}>
      New video: <Ac>Ch 6 · Part 1</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>Leaders, followers and failover</Hd>
    <P size={40} style={{marginTop: 30}}>How databases copy data across machines, and what happens when the leader dies.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Thu 7 Jan · Real world: the leap second that broke Cloudflare DNS (1 Jan 2017)
const R = 6;
const p0107: React.FC[] = [
  () => (
    <Slide dark chip="REAL WORLD" n={1} of={R}>
      <Spacer />
      <P size={40} style={{color: SKY, fontFamily: FM, fontWeight: 600}}>Cloudflare · DNS · 1 Jan 2017</P>
      <Hd size={88} style={{marginTop: 20}}>
        The New Year's second that <Ac>broke DNS</Ac>
      </Hd>
      <Spacer h={40} />
      <P size={40}>One extra second, one line of code that assumed time never goes backwards.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="THE SETUP" n={2} of={R}>
      <Hd size={58}>
        What's a <Ac>leap second</Ac>?
      </Hd>
      <Spacer h={30} />
      <Code size={34}>{`23:59:58\n23:59:59\n23:59:60   ← the extra second\n00:00:00`}</Code>
      <Spacer />
      <P>Earth's rotation is slightly irregular, so now and then a second is added to keep clocks in line with the sun. One was added at the end of 31 Dec 2016.</P>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>Many systems handle it by repeating a second, so for a moment the clock steps <Ink>backwards</Ink>.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="WHAT HAPPENED" n={3} of={R}>
      <Hd size={58}>
        A duration came out <Ac c={C.bad}>negative</Ac>
      </Hd>
      <Spacer h={30} />
      <P>The DNS software measured how fast each upstream server answered:</P>
      <Spacer h={20} />
      <Code size={30}>{`start := time.Now()\n… ask the server …\nrtt := time.Now() - start`}</Code>
      <Spacer h={20} />
      <Code size={30} style={{backgroundColor: C.bad}}>{`rtt = -0.3 s   😱`}</Code>
      <Spacer />
      <P>The clock jumped back mid-request. Code that picked a server using that value didn't expect a negative number, and it crashed.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THE DAMAGE" n={4} of={R}>
      <Hd size={58}>
        Small bug, <Ac c={C.bad}>global</Ac> impact
      </Hd>
      <Spacer />
      <Box tone="bad">
        <Hd size={42}>Some DNS lookups failed</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>A share of queries that needed an upstream lookup errored, across many data centres, at the stroke of midnight UTC.</P>
      </Box>
      <Spacer h={22} />
      <Box tone="good">
        <Hd size={42}>Fixed in hours</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>Cloudflare patched the code and published a detailed write-up the same day.</P>
      </Box>
      <Spacer />
      <P size={30}>A leap second in 2012 had already caused trouble for Linux servers at several big sites.</P>
    </Slide>
  ),
  () => (
    <Slide chip="LESSONS" n={5} of={R}>
      <Hd size={58}>
        Two kinds of <Ac>clock</Ac>
      </Hd>
      <Spacer />
      <Step n={1} title="Time-of-day clock">“What time is it?” Can jump back or forward (NTP, leap seconds)</Step>
      <Spacer h={24} />
      <Step n={2} title="Monotonic clock" color={C.good}>“How much time passed?” Only moves forward. Use it for durations and timeouts</Step>
      <Spacer h={24} />
      <Step n={3} title="Defend against odd values">Never assume a duration is positive</Step>
      <Spacer />
      <Box tone="ink">
        <P size={30} style={{color: '#fff'}}>
          💡 Go later made <b style={{color: AMBER}}>time.Now()</b> carry a monotonic reading, and Google “smears” leap seconds over hours so clocks never jump.
        </P>
      </Box>
    </Slide>
  ),
  () => <Cta n={6} of={R} kicker="DDIA · CHAPTER 9" title={<>Unreliable <Ac>clocks</Ac></>} when="Chapter 9 video: Saturday, 11 am" />,
];

const s0107: React.FC = () => (
  <Slide dark story chip="QUIZ">
    <Hd size={88}>
      Can a server's clock ever go <Ac>backwards</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Today's post has the answer 😉</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Fri 8 Jan · Interview: ordering events across servers
const I = 6;
const p0108: React.FC[] = [
  () => (
    <Slide dark chip="INTERVIEW QUESTION" n={1} of={I}>
      <Spacer />
      <Hd size={88}>
        “Can you use <Ac>timestamps</Ac> to order events across servers?”
      </Hd>
      <Spacer h={40} />
      <P size={40}>Short answer: not safely. Here's the full answer 👉</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="THE PROBLEM" n={2} of={I}>
      <Hd size={58}>
        Every clock is a <Ac c={C.bad}>little wrong</Ac>
      </Hd>
      <Spacer h={30} />
      <Code size={29}>{`server A clock:  12:00:00.120\nserver B clock:  12:00:00.045\nreal time:       12:00:00.000`}</Code>
      <Spacer />
      <P>Quartz clocks drift. NTP corrects them, but typically only to within milliseconds, and much worse when the network is slow or NTP is misconfigured.</P>
      <Spacer />
      <Box tone="amber">
        <P size={30} style={{color: C.ink}}>
          ⚠️ If two events are closer together than the clock error, their timestamps can be in the <Ink>wrong order</Ink>.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="WHY IT BITES" n={3} of={I}>
      <Hd size={58}>
        Last write wins… <Ac c={C.bad}>the wrong one</Ac>
      </Hd>
      <Spacer h={30} />
      <Code size={24}>{`client 1 → server A (clock 3 s fast)\n   x = 1   stamped 12:00:03\nclient 2 → server B (correct clock)\n   x = 2   stamped 12:00:01   (1 s later)\n\nkeep the newest stamp → x = 1`}</Code>
      <Spacer />
      <P>The later write is silently thrown away. No error, no warning. Databases that resolve conflicts with <Ink>last write wins</Ink> are exposed to this.</P>
    </Slide>
  ),
  () => (
    <Slide chip="FIX 1 · LOGICAL CLOCKS" n={4} of={I}>
      <Hd size={56}>
        Count events, not <Ac>seconds</Ac>
      </Hd>
      <Spacer h={26} />
      <P>A Lamport clock is a counter. Every node increases it on each event and attaches it to messages. A receiver jumps its counter past anything it sees.</P>
      <Spacer h={22} />
      <Code size={28}>{`A: event (1) ─ msg(1) ─▶ B: (2)\nB: event (3)`}</Code>
      <Spacer />
      <Box tone="good">
        <P size={30} style={{color: C.ink}}>
          ✅ If one event caused another, it always gets a smaller number. Hybrid logical clocks mix this with real time (used by CockroachDB, for example).
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="FIX 2 · BOUNDED CLOCKS" n={5} of={I}>
      <Hd size={56}>
        Know <Ac>how wrong</Ac> the clock is
      </Hd>
      <Spacer h={26} />
      <P>Google Spanner's TrueTime returns a range, not a point: “now is between t1 and t2”, using GPS and atomic clocks.</P>
      <Spacer h={22} />
      <Code size={28}>{`now = [12:00:00.003, 12:00:00.010]\ncommit, then wait out the gap`}</Code>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>Waiting a few milliseconds before confirming a commit means its timestamp is guaranteed to be in the past for everyone.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide dark chip="MODEL ANSWER" n={6} of={I}>
      <Hd size={56}>Say it in 30 seconds:</Hd>
      <Spacer />
      <Box tone="ink">
        <P size={36} style={{color: '#fff', lineHeight: 1.5}}>
          “Not safely. Clocks on different machines <b style={{color: AMBER}}>drift and get corrected</b>, so close events can get the wrong order, and last-write-wins can drop data.
          I'd use <b style={{color: AMBER}}>logical or hybrid clocks</b> for ordering, or bounded clocks like <b style={{color: AMBER}}>TrueTime</b> if I need real-time order.”
        </P>
      </Box>
      <Spacer />
      <P size={32}>🔖 Save this. Chapter 9 video drops tomorrow, 11 am.</P>
      <P size={24} style={{color: '#8A90A2', marginTop: 20}}>Based on Designing Data-Intensive Applications, 2nd ed.</P>
    </Slide>
  ),
];

const s0108: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Two servers' clocks disagree by 50 ms. <Ac>Big deal?</Ac>
    </Hd>
    <P size={40} style={{marginTop: 30}}>It depends what you use them for 👀</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sat 9 Jan · Cheat sheet: fallacies of distributed computing (Ch9 at 11 am)
const p0109: React.FC[] = [
  () => (
    <Slide chip="CHEAT SHEET · DISTRIBUTED SYSTEMS" n={1} of={1}>
      <Hd size={60}>
        8 <Ac>false assumptions</Ac> about networks
      </Hd>
      <P size={30} style={{marginTop: 8}}>The “fallacies of distributed computing”, and what really happens.</P>
      <Spacer h={22} />
      <Grid
        cols="1fr 1fr"
        head={[
          ['We assume…', C.bad],
          ['In reality…', C.good],
        ]}
        rows={[
          ['the network is reliable', 'packets get lost, delayed or duplicated'],
          ['latency is zero', 'a call to another region takes 100+ ms'],
          ['bandwidth is infinite', 'big payloads queue up and slow everyone'],
          ['the network is secure', 'encrypt and authenticate everything'],
          ["topology doesn't change", 'servers come and go, routes change'],
          ['there is one administrator', 'many teams, many configs'],
          ['transport cost is zero', 'serialising and transferring data costs time and money'],
          ['the network is homogeneous', 'mixed hardware, clouds and protocols'],
        ]}
        size={25}
      />
      <Spacer />
      <Box tone="ink" style={{padding: '20px 28px'}}>
        <P size={28} style={{color: '#fff'}}>
          🔑 DDIA Ch 9: you can't tell a <b style={{color: AMBER}}>dead</b> node from a <b style={{color: AMBER}}>slow</b> one. All you have is a timeout.
        </P>
      </Box>
      <P size={22} style={{marginTop: 10}}>Fallacies first listed at Sun Microsystems (Deutsch and others). New today at 11 am: Ch 9.</P>
    </Slide>
  ),
];

const s0109: React.FC = () => (
  <Slide dark story chip="TODAY · 11 AM">
    <Hd size={88}>
      New video: <Ac>Chapter&nbsp;9</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>The trouble with distributed systems</Hd>
    <P size={40} style={{marginTop: 30}}>Lost packets, lying clocks and zombie leaders.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sun 10 Jan · This or That + recap
const p0110: React.FC[] = [
  () => (
    <Slide dark chip="THIS or THAT" n={1} of={2}>
      <Hd size={72}>
        What would you pick? <Ac>Comment</Ac> 👇
      </Hd>
      <Spacer />
      {[
        ['1', 'Measuring how long a request took', 'Time-of-day', 'Monotonic'],
        ['2', 'Ordering writes from two data centres', 'Wall-clock time', 'Logical clock'],
        ['3', 'Making sure only one node writes as leader', 'Lease only', 'Lease + fencing'],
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
      <P size={30}>Reply like “1-Monotonic, 2-Logical, 3-Fencing” + one line on why. Answers in tomorrow's story.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THIS WEEK" n={2} of={2}>
      <Hd size={64}>
        Week 5 <Ac>recap</Ac> 📚
      </Hd>
      <Spacer />
      {[
        ['Wed', 'Replicas copy your mistakes. Keep backups'],
        ['Thu', 'A leap second gave Cloudflare a negative duration'],
        ['Fri', "Timestamps can't safely order events"],
        ['Sat', '8 false assumptions about networks'],
      ].map(([d, t]) => (
        <div key={d} style={{display: 'flex', gap: 22, alignItems: 'center', marginBottom: 24}}>
          <Tag color={C.blue} style={{minWidth: 90, textAlign: 'center', fontSize: 28}}>{d}</Tag>
          <div style={{fontFamily: FH, fontWeight: 700, fontSize: 38, lineHeight: 1.2}}>{t}</div>
        </div>
      ))}
      <Spacer />
      <Box tone="blue">
        <P size={32} style={{color: C.ink}}>📺 Videos this week: Ch 6 · Part 1 (leaders and failover) and Ch 9 (the trouble with distributed systems). Link in bio. Next: is that node dead?</P>
      </Box>
    </Slide>
  ),
];

const s0110: React.FC = () => (
  <Slide dark story chip="ASK ME">
    <Hd size={88}>
      What confuses you most about <Ac>distributed systems</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Drop it below. The top answer becomes a post.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Mon 11 Jan · Concept: is that node dead? timeouts, pauses, fencing
const K = 7;
const p0111: React.FC[] = [
  () => (
    <Slide dark chip="CONCEPT" n={1} of={K}>
      <Spacer />
      <Hd size={96}>
        Is that node <Ac>dead</Ac>, or just slow?
      </Hd>
      <Spacer h={40} />
      <P size={40}>Timeouts, process pauses and fencing tokens.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="THE PROBLEM" n={2} of={K}>
      <Hd size={58}>
        No reply. But <Ac>why</Ac>?
      </Hd>
      <Spacer h={26} />
      <Step n="1" title="The request was lost">The network dropped it on the way</Step>
      <Spacer h={20} />
      <Step n="2" title="The node crashed">Before or after doing the work: you can't tell which</Step>
      <Spacer h={20} />
      <Step n="3" title="The node is slow">Overloaded, or paused, and will answer later</Step>
      <Spacer h={20} />
      <Step n="4" title="The reply was lost">The work is done, but you'll never hear about it</Step>
      <Spacer />
      <Box tone="amber">
        <P size={30} style={{color: C.ink}}>From the sender's side all four look <Ink>exactly the same</Ink>: silence.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="THE ONLY TOOL · TIMEOUTS" n={3} of={K}>
      <Hd size={58}>
        How long do you <Ac>wait</Ac>?
      </Hd>
      <Spacer />
      <div style={{display: 'flex', gap: 18}}>
        <Box tone="bad" style={{flex: 1}}>
          <Hd size={38}>Too short</Hd>
          <P size={28} style={{color: C.ink, marginTop: 8}}>A slow node is declared dead. Its work moves to others, adding load, which makes more nodes slow…</P>
        </Box>
        <Box tone="bad" style={{flex: 1}}>
          <Hd size={38}>Too long</Hd>
          <P size={28} style={{color: C.ink, marginTop: 8}}>Users wait, or see errors, while you're still hoping a dead node comes back.</P>
        </Box>
      </div>
      <Spacer />
      <P>
        Network delays have no upper limit, so there is no perfect value. Many systems <Ink>measure</Ink> response times and adjust the timeout automatically.
      </P>
    </Slide>
  ),
  () => (
    <Slide chip="PROCESS PAUSES" n={4} of={K}>
      <Hd size={56}>
        Your code can <Ac c={C.bad}>freeze</Ac> without knowing
      </Hd>
      <Spacer h={26} />
      <P>A running program can stop for seconds at any line, then carry on as if nothing happened:</P>
      <Spacer h={22} />
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 14}}>
        {['garbage collection', 'VM paused or moved', 'laptop lid closed', 'disk I/O stall', 'swapping memory'].map((t) => (
          <Chip key={t} color={C.ink} style={{fontSize: 28}}>{t}</Chip>
        ))}
      </div>
      <Spacer />
      <Box tone="bad">
        <P size={30} style={{color: C.ink}}>
          😱 The node itself doesn't notice. When it wakes, it still believes whatever it believed before, like “I'm the leader”.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="THE ZOMBIE LEADER" n={5} of={K}>
      <Hd size={56}>
        A lease that <Ac c={C.bad}>expired</Ac> mid-pause
      </Hd>
      <Spacer h={26} />
      <Code size={23}>{`node 1: gets a 10 s lease, "I'm the leader"\nnode 1: ⏸ GC pause for 15 s\n        lease expires → node 2 leads\nnode 1: ▶ wakes up, still thinks it leads\n        writes to storage  💥`}</Code>
      <Spacer />
      <P>Checking “is my lease still valid?” right before writing doesn't help: the pause can happen right after the check.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THE FIX · FENCING TOKENS" n={6} of={K}>
      <Hd size={56}>
        Let <Ac>storage</Ac> say no
      </Hd>
      <Spacer h={26} />
      <P>Every new lease comes with a higher number. Storage remembers the highest number it has seen and rejects anything older.</P>
      <Spacer h={22} />
      <div style={{display: 'flex', gap: 14}}>
        <Node title="node 2" sub="token 34 → ✓" color={C.good} filled />
        <Node title="node 1 (zombie)" sub="token 33 → ✗" color={C.bad} filled />
      </div>
      <Spacer />
      <Box tone="ink">
        <P size={30} style={{color: '#fff'}}>
          🔑 The rule from DDIA Ch 9: a node can't trust its own judgement. Decisions come from a <b style={{color: AMBER}}>majority</b> or a check at the <b style={{color: AMBER}}>resource</b>.
        </P>
      </Box>
    </Slide>
  ),
  () => <Cta n={7} of={K} kicker="DDIA · CHAPTER 9" title={<>The trouble with <Ac>distributed systems</Ac></>} when="Faults, clocks and zombie leaders" />,
];

const s0111: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Your service times out after 30 s. <Ac>Too long?</Ac>
    </Hd>
    <P size={40} style={{marginTop: 30}}>Too long, or about right?</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Tue 12 Jan · Quiz: last write wins with clock skew
const p0112: React.FC[] = [
  () => (
    <Slide dark chip="QUIZ · CLOCKS" n={1} of={1}>
      <Hd size={54}>
        A database keeps the write with the <Ac>newest timestamp</Ac>. Server A's clock is 3 s fast.
      </Hd>
      <Spacer h={24} />
      <Code size={28}>{`12:00:00  x = 1  via server A\n12:00:01  x = 2  via server B   (correct clock)`}</Code>
      <Spacer h={24} />
      <Hd size={46}>What value of x survives?</Hd>
      <Spacer h={22} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
        <Opt k="A">2: it was written last</Opt>
        <Opt k="B">1: the later write is lost</Opt>
        <Opt k="C">Both are kept as siblings</Opt>
        <Opt k="D">The database rejects the second write</Opt>
      </div>
      <Spacer />
      <Hd size={42} style={{color: SKY}}>Comment A, B, C or D 👇</Hd>
      <P size={28} style={{marginTop: 8}}>Answer and the fixes in the pinned comment.</P>
    </Slide>
  ),
];

const s0112: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Does your database use <Ac>last write wins</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Cassandra does by default. Did you know?</P>
    <Spacer />
  </Slide>
);

export const WEEK5: Post[] = [
  {id: '0106', slides: p0106, story: s0106},
  {id: '0107', slides: p0107, story: s0107},
  {id: '0108', slides: p0108, story: s0108},
  {id: '0109', slides: p0109, story: s0109},
  {id: '0110', slides: p0110, story: s0110},
  {id: '0111', slides: p0111, story: s0111},
  {id: '0112', slides: p0112, story: s0112},
];
