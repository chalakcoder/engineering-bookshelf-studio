// Week 6 (13–19 Jan 2027) Instagram feed posts + 9 am stories. English only.
// Videos this week: Ch10 (consistency and consensus) Wed 13 Jan 5 pm · Ch6 Part 2 (replication lag) Sat 16 Jan 11 am.
import React from 'react';
import {AMBER, Ac, Box, C, Chip, Code, Cta, FH, FM, Hd, Opt, P, SKY, Slide, Spacer, Step, Tag} from './kit';
import type {Post} from './w1';
import {Grid, Ink, Node} from './w3';

// ───────────────────────── Wed 13 Jan · Myth vs Fact: CAP "pick 2 of 3" (Ch10 at 5 pm)
const M = 5;
const p0113: React.FC[] = [
  () => (
    <Slide dark chip="MYTH vs FACT" n={1} of={M}>
      <Spacer />
      <Hd size={88}>
        “CAP theorem: <Ac>pick any 2</Ac> of consistency, availability, partition tolerance.”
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
        <Hd size={54} style={{marginTop: 20}}>You choose 2 of 3 when you design the system.</Hd>
      </Box>
      <Spacer />
      <Box tone="good">
        <Tag color={C.good}>FACT ✅</Tag>
        <Hd size={54} style={{marginTop: 20}}>
          Partitions <Ac c={C.good}>will</Ac> happen. CAP only says what to give up <Ac c={C.good}>while</Ac> one is happening.
        </Hd>
      </Box>
      <Spacer />
      <Box tone="blue">
        <P size={32} style={{color: C.ink}}>
          🔌 “Partition tolerance” isn't optional. A network you can't cut doesn't exist.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="DURING A PARTITION" n={3} of={M}>
      <Hd size={56}>
        The cable is cut. <Ac>Now</Ac> choose.
      </Hd>
      <Spacer h={30} />
      <div style={{display: 'flex', gap: 14}}>
        <Node title="Data centre A" sub="has a replica" color={C.blue} filled />
        <Node title="✂️" sub="no network" color={C.bad} />
        <Node title="Data centre B" sub="has a replica" color={C.blue} filled />
      </div>
      <Spacer />
      <Step n="C" title="Stay consistent" color={C.blue}>B refuses requests it can't confirm with A. Some users see errors</Step>
      <Spacer h={24} />
      <Step n="A" title="Stay available" color={C.amber}>Both sides keep answering. Their data drifts apart until the network heals</Step>
    </Slide>
  ),
  () => (
    <Slide chip="WHY DDIA SAYS SKIP CAP" n={4} of={M}>
      <Hd size={56}>
        CAP is <Ac>too narrow</Ac> to help much
      </Hd>
      <Spacer />
      <Step n={1} title="One kind of consistency">“C” means linearizability only, not the other models</Step>
      <Spacer h={24} />
      <Step n={2} title="One kind of fault">Network partitions only, not slow nodes or crashes</Step>
      <Spacer h={24} />
      <Step n={3} title="Ignores latency">Even with no partition, strong consistency costs speed</Step>
      <Spacer />
      <Box tone="ink">
        <P size={30} style={{color: '#fff'}}>
          🔑 Better question: <b style={{color: AMBER}}>which</b> guarantee do I need, and what does it cost in latency and availability?
        </P>
      </Box>
    </Slide>
  ),
  () => <Cta n={5} of={M} kicker="DDIA · CHAPTER 10" title={<>Consistency and <Ac>consensus</Ac></>} when="Out today, 5 pm, on YouTube" />,
];

const s0113: React.FC = () => (
  <Slide dark story chip="TODAY · 5 PM">
    <Hd size={96}>
      New video: <Ac>Chapter&nbsp;10</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>Consistency and consensus</Hd>
    <P size={40} style={{marginTop: 30}}>Linearizability, CAP done right, and how a cluster agrees on anything.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Thu 14 Jan · Real world: GitHub's 43-second partition (Oct 2018)
const R = 6;
const p0114: React.FC[] = [
  () => (
    <Slide dark chip="REAL WORLD" n={1} of={R}>
      <Spacer />
      <P size={40} style={{color: SKY, fontFamily: FM, fontWeight: 600}}>GitHub · MySQL · 21 Oct 2018</P>
      <Hd size={88} style={{marginTop: 20}}>
        43 seconds offline, <Ac>24 hours</Ac> to recover
      </Hd>
      <Spacer h={40} />
      <P size={40}>A short network cut, an automatic failover, and writes on both coasts.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="WHAT HAPPENED" n={2} of={R}>
      <Hd size={58}>
        A <Ac c={C.bad}>43-second</Ac> partition
      </Hd>
      <Spacer h={30} />
      <P>During routine network maintenance, the US East Coast data centre lost its link to the rest of the network for 43 seconds.</P>
      <Spacer h={26} />
      <div style={{display: 'flex', gap: 14}}>
        <Node title="East Coast" sub="primary databases" color={C.blue} filled />
        <Node title="✂️ 43 s" sub="no link" color={C.bad} />
        <Node title="West Coast" sub="replicas" color={C.blue} />
      </div>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>The failover tool saw the East primaries as gone and <Ink>promoted West Coast replicas</Ink> to primary.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="THE PROBLEM" n={3} of={R}>
      <Hd size={58}>
        Two sets of <Ac c={C.bad}>writes</Ac>
      </Hd>
      <Spacer h={30} />
      <Box tone="bad">
        <Hd size={40}>East had a few seconds of writes</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>They hadn't reached the West Coast before the cut.</P>
      </Box>
      <Spacer h={22} />
      <Box tone="bad">
        <Hd size={40}>West then took new writes</Hd>
        <P size={30} style={{color: C.ink, marginTop: 8}}>As the new primary, it accepted changes East never saw.</P>
      </Box>
      <Spacer />
      <P>Neither side had the full truth, and they couldn't simply fail back without losing someone's data.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THE CHOICE" n={4} of={R}>
      <Hd size={58}>
        GitHub chose <Ac c={C.good}>integrity</Ac> over uptime
      </Hd>
      <Spacer />
      <Step n={1} title="Pause side effects">Webhooks and Pages builds were held back</Step>
      <Spacer h={24} />
      <Step n={2} title="Restore and replay">Rebuilt databases from backups, then replayed the writes</Step>
      <Spacer h={24} />
      <Step n={3} title="Reconcile by hand">Writes that conflicted were checked one by one</Step>
      <Spacer />
      <Box tone="amber">
        <P size={30} style={{color: C.ink}}>
          ⏱️ The site was degraded for about <Ink>24 hours</Ink>, but the goal was to keep every user's writes, not throw any away.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="LESSONS" n={5} of={R}>
      <Hd size={58}>
        What this <Ac>teaches</Ac>
      </Hd>
      <Spacer />
      <Step n={1} title="Short partitions are the dangerous ones">Long enough to trigger failover, too short to notice</Step>
      <Spacer h={24} />
      <Step n={2} title="Async failover can lose writes">Any write not yet copied is at risk</Step>
      <Spacer h={24} />
      <Step n={3} title="Decide the trade-off before it happens">Consistency or availability: pick it in calm times</Step>
      <Spacer />
      <Box tone="ink">
        <P size={30} style={{color: '#fff'}}>
          💡 Afterwards GitHub <b style={{color: AMBER}}>stopped automatic promotion</b> of primaries across regions.
        </P>
      </Box>
    </Slide>
  ),
  () => <Cta n={6} of={R} kicker="DDIA · CHAPTER 10" title={<>Consistency and <Ac>consensus</Ac></>} when="Full video out now" />,
];

const s0114: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Database split in two. Keep serving, or <Ac>show errors</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Today's post: what GitHub chose 👀</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Fri 15 Jan · Interview: linearizable vs serializable
const I = 6;
const p0115: React.FC[] = [
  () => (
    <Slide dark chip="INTERVIEW QUESTION" n={1} of={I}>
      <Spacer />
      <Hd size={88}>
        “What's the difference between <Ac>linearizable</Ac> and <Ac>serializable</Ac>?”
      </Hd>
      <Spacer h={40} />
      <P size={40}>Two words that sound the same and promise different things 👉</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="LINEARIZABLE" n={2} of={I}>
      <Hd size={58}>
        Acts like <Ac>one copy</Ac>
      </Hd>
      <Spacer h={26} />
      <P>About a single object. Once a write finishes, every later read, from anyone, sees it or something newer.</P>
      <Spacer h={26} />
      <Code size={28}>{`10:00:01  Alice: x = 5  ✓ done\n10:00:02  Bob reads x → must get 5`}</Code>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>
          ⏱️ It's about <Ink>recency</Ink>: no one can read an old value after a newer one was confirmed.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="SERIALIZABLE" n={3} of={I}>
      <Hd size={58}>
        Acts like <Ac>one at a time</Ac>
      </Hd>
      <Spacer h={26} />
      <P>About transactions that touch many objects. The result is the same as if they ran one after another, in some order.</P>
      <Spacer h={26} />
      <Code size={28}>{`T1: move ₹100 from A to B\nT2: read A + B\n→ never sees money “in flight”`}</Code>
      <Spacer />
      <Box tone="amber">
        <P size={30} style={{color: C.ink}}>
          ⚠️ “Some order” may not be real-time order. A serializable database can still return <Ink>stale</Ink> reads.
        </P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="SIDE BY SIDE" n={4} of={I}>
      <Hd size={56}>
        Different <Ac>promises</Ac>
      </Hd>
      <Spacer />
      <Grid
        cols="200px 1fr 1fr"
        head={[
          ['', 'transparent'],
          ['Linearizable', C.blue],
          ['Serializable', C.good],
        ]}
        rows={[
          ['Scope', 'one object', 'whole transactions'],
          ['Guarantees', 'reads are up to date', 'no anomalies between transactions'],
          ['Chapter', 'Ch 10', 'Ch 8'],
        ]}
        size={30}
      />
      <Spacer />
      <P>You can have either one without the other.</P>
    </Slide>
  ),
  () => (
    <Slide chip="BOTH AT ONCE" n={5} of={I}>
      <Hd size={56}>
        Strict <Ac>serializability</Ac>
      </Hd>
      <Spacer h={26} />
      <P>Serializable, and the order matches real time. The strongest guarantee, and the most expensive.</P>
      <Spacer h={26} />
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 14}}>
        {['Google Spanner', 'FoundationDB', 'single-node 2PL'].map((t) => (
          <Chip key={t} color={C.ink} style={{fontSize: 28}}>{t}</Chip>
        ))}
      </div>
      <Spacer />
      <Box tone="good">
        <P size={30} style={{color: C.ink}}>✅ Most apps don't need it everywhere. Use it where a stale or out-of-order read costs real money.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide dark chip="MODEL ANSWER" n={6} of={I}>
      <Hd size={56}>Say it in 30 seconds:</Hd>
      <Spacer />
      <Box tone="ink">
        <P size={36} style={{color: '#fff', lineHeight: 1.5}}>
          “<b style={{color: AMBER}}>Linearizable</b> is about one object: it behaves like a single up-to-date copy.
          <b style={{color: AMBER}}> Serializable</b> is about transactions: they behave as if run one at a time, in some order.
          Both together is <b style={{color: AMBER}}>strict serializability</b>.”
        </P>
      </Box>
      <Spacer />
      <P size={32}>🔖 Save this. Full video: DDIA Chapter 10, link in bio.</P>
      <P size={24} style={{color: '#8A90A2', marginTop: 20}}>Based on Designing Data-Intensive Applications, 2nd ed.</P>
    </Slide>
  ),
];

const s0115: React.FC = () => (
  <Slide dark story chip="QUIZ">
    <Hd size={88}>
      Can a serializable database return a <Ac>stale</Ac> read?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Today's post has the answer 😉</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sat 16 Jan · Cheat sheet: replication lag anomalies (Ch6 P2 at 11 am)
const p0116: React.FC[] = [
  () => (
    <Slide chip="CHEAT SHEET · REPLICATION LAG" n={1} of={1}>
      <Hd size={60}>
        3 ways <Ac>lag</Ac> fools your users
      </Hd>
      <P size={30} style={{marginTop: 8}}>Reading from followers that are a little behind, and the fix for each.</P>
      <Spacer h={26} />
      <Grid
        cols="1fr 1.2fr 1.2fr"
        head={[
          ['Anomaly', C.ink],
          ['What the user sees', C.bad],
          ['Guarantee + fix', C.good],
        ]}
        rows={[
          ['Read after write', 'posts a comment, refreshes, it’s gone', 'read-your-writes: read own data from the leader'],
          ['Time going backwards', 'a comment appears, then vanishes on the next refresh', 'monotonic reads: always read a user from the same replica'],
          ['Answer before question', 'a reply shows up before the message it replies to', 'consistent prefix: keep related writes on one shard'],
        ]}
        size={27}
      />
      <Spacer />
      <Box tone="ink" style={{padding: '20px 28px'}}>
        <P size={28} style={{color: '#fff'}}>
          🔑 Eventual consistency only says replicas <b style={{color: AMBER}}>catch up eventually</b>. It says nothing about how long.
        </P>
      </Box>
      <P size={22} style={{marginTop: 10}}>New today at 11 am: DDIA Ch 6 · Part 2, replication lag.</P>
    </Slide>
  ),
];

const s0116: React.FC = () => (
  <Slide dark story chip="TODAY · 11 AM">
    <Hd size={88}>
      New video: <Ac>Ch 6 · Part 2</Ac>
    </Hd>
    <Hd size={60} style={{marginTop: 30, color: SKY}}>Replication lag and its anomalies</Hd>
    <P size={40} style={{marginTop: 30}}>Why your comment disappeared after you refreshed.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Sun 17 Jan · This or That + recap
const p0117: React.FC[] = [
  () => (
    <Slide dark chip="THIS or THAT" n={1} of={2}>
      <Hd size={72}>
        What would you pick? <Ac>Comment</Ac> 👇
      </Hd>
      <Spacer />
      {[
        ['1', 'A bank balance across two regions', 'Available', 'Consistent'],
        ['2', 'Like counts on a post', 'Linearizable', 'Eventual'],
        ['3', 'Size of a consensus cluster', '4 nodes', '5 nodes'],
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
      <P size={30}>Reply like “1-Consistent, 2-Eventual, 3-5 nodes” + one line on why. Answers in tomorrow's story.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THIS WEEK" n={2} of={2}>
      <Hd size={64}>
        Week 6 <Ac>recap</Ac> 📚
      </Hd>
      <Spacer />
      {[
        ['Wed', "CAP isn't “pick 2”, it's what to do in a partition"],
        ['Thu', 'GitHub: 43 s of partition, 24 h to recover'],
        ['Fri', 'Linearizable ≠ serializable'],
        ['Sat', '3 ways replication lag fools users'],
      ].map(([d, t]) => (
        <div key={d} style={{display: 'flex', gap: 22, alignItems: 'center', marginBottom: 24}}>
          <Tag color={C.blue} style={{minWidth: 90, textAlign: 'center', fontSize: 28}}>{d}</Tag>
          <div style={{fontFamily: FH, fontWeight: 700, fontSize: 38, lineHeight: 1.2}}>{t}</div>
        </div>
      ))}
      <Spacer />
      <Box tone="blue">
        <P size={32} style={{color: C.ink}}>📺 Videos this week: Ch 10 (consistency and consensus) and Ch 6 · Part 2 (replication lag). Link in bio. Next: how Raft picks a leader.</P>
      </Box>
    </Slide>
  ),
];

const s0117: React.FC = () => (
  <Slide dark story chip="ASK ME">
    <Hd size={88}>
      Which DDIA topic should get its own <Ac>deep dive</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Drop it below. The top answer becomes a video.</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Mon 18 Jan · Concept: how Raft agrees
const K = 7;
const p0118: React.FC[] = [
  () => (
    <Slide dark chip="CONCEPT" n={1} of={K}>
      <Spacer />
      <Hd size={96}>
        How a cluster <Ac>agrees</Ac>
      </Hd>
      <Spacer h={40} />
      <P size={40}>Consensus with Raft: terms, votes and majorities.</P>
      <Spacer />
    </Slide>
  ),
  () => (
    <Slide chip="THE PROBLEM" n={2} of={K}>
      <Hd size={58}>
        Many nodes, <Ac>one</Ac> decision
      </Hd>
      <Spacer h={26} />
      <P>Who's the leader? Which write came first? Is this username taken? Every node must reach the same answer, even when some crash.</P>
      <Spacer h={26} />
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 14}}>
        {['etcd (Kubernetes)', 'ZooKeeper', 'Consul', 'Kafka KRaft', 'CockroachDB'].map((t) => (
          <Chip key={t} color={C.ink} style={{fontSize: 28}}>{t}</Chip>
        ))}
      </div>
      <Spacer />
      <Box tone="blue">
        <P size={30} style={{color: C.ink}}>All of these run a consensus algorithm, usually <Ink>Raft</Ink> or a cousin of Paxos.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 1 · TERMS" n={3} of={K}>
      <Hd size={58}>
        Time is split into <Ac>terms</Ac>
      </Hd>
      <Spacer h={26} />
      <Code size={30}>{`term 1: leader = node A\nterm 2: A goes quiet → election\nterm 3: leader = node C`}</Code>
      <Spacer />
      <P>Each term has at most one leader. Every message carries its term number, and anything from an older term is ignored.</P>
      <Spacer />
      <Box tone="good">
        <P size={30} style={{color: C.ink}}>✅ A term number works just like a fencing token: an old leader can't sneak a write in.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 2 · ELECTION" n={4} of={K}>
      <Hd size={58}>
        Win a <Ac>majority</Ac> of votes
      </Hd>
      <Spacer h={26} />
      <Step n={1} title="Hear nothing from the leader">After a random timeout, a follower becomes a candidate</Step>
      <Spacer h={20} />
      <Step n={2} title="Ask for votes">Each node votes once per term, only for an up-to-date candidate</Step>
      <Spacer h={20} />
      <Step n={3} title="Majority wins">3 of 5 votes makes it leader for that term</Step>
      <Spacer />
      <Box tone="amber">
        <P size={30} style={{color: C.ink}}>🎲 Random timeouts mean nodes rarely start elections at the same moment, so split votes are rare.</P>
      </Box>
    </Slide>
  ),
  () => (
    <Slide chip="STEP 3 · LOG REPLICATION" n={5} of={K}>
      <Hd size={56}>
        Committed = on a <Ac>majority</Ac>
      </Hd>
      <Spacer h={26} />
      <Code size={27}>{`leader appends:  set x = 7\nsends to 4 followers\n2 reply OK → 3 of 5 have it\n→ committed ✓, apply and answer client`}</Code>
      <Spacer />
      <P>Any two majorities overlap. So the next leader is guaranteed to have every committed entry.</P>
    </Slide>
  ),
  () => (
    <Slide chip="THE MATHS" n={6} of={K}>
      <Hd size={56}>
        Why <Ac>odd</Ac> numbers?
      </Hd>
      <Spacer />
      <Grid
        cols="1fr 1fr 1fr"
        head={[
          ['Nodes', C.ink],
          ['Majority', C.blue],
          ['Can lose', C.good],
        ]}
        rows={[
          ['3', '2', '1'],
          ['4', '3', '1'],
          ['5', '3', '2'],
        ]}
        size={34}
      />
      <Spacer />
      <Box tone="ink">
        <P size={30} style={{color: '#fff'}}>
          🔑 A 4th node adds cost but <b style={{color: AMBER}}>no extra safety</b>. Lose the majority and the cluster stops accepting writes, by design.
        </P>
      </Box>
    </Slide>
  ),
  () => <Cta n={7} of={K} kicker="DDIA · CHAPTER 10" title={<>Consistency and <Ac>consensus</Ac></>} when="Linearizability, CAP and Raft" />,
];

const s0118: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Have you ever run <Ac>etcd or ZooKeeper</Ac> yourself?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Yes, or only through Kubernetes?</P>
    <Spacer />
  </Slide>
);

// ───────────────────────── Tue 19 Jan · Quiz: majority across two data centres
const p0119: React.FC[] = [
  () => (
    <Slide dark chip="QUIZ · CONSENSUS" n={1} of={1}>
      <Hd size={54}>
        A 5-node Raft cluster: <Ac>3 nodes</Ac> in data centre A, <Ac>2</Ac> in data centre B. Data centre A goes offline.
      </Hd>
      <Spacer h={24} />
      <Code size={28}>{`DC A: ■ ■ ■   offline\nDC B: ■ ■     still running`}</Code>
      <Spacer h={24} />
      <Hd size={46}>What happens to writes?</Hd>
      <Spacer h={22} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
        <Opt k="A">B elects a leader and carries on</Opt>
        <Opt k="B">Writes stop until A comes back</Opt>
        <Opt k="C">B accepts writes and merges later</Opt>
        <Opt k="D">The cluster shrinks to 2 nodes automatically</Opt>
      </div>
      <Spacer />
      <Hd size={42} style={{color: SKY}}>Comment A, B, C or D 👇</Hd>
      <P size={28} style={{marginTop: 8}}>Answer and the fix in the pinned comment.</P>
    </Slide>
  ),
];

const s0119: React.FC = () => (
  <Slide dark story chip="POLL">
    <Hd size={88}>
      Would you rather your database be <Ac>down</Ac> or <Ac>wrong</Ac>?
    </Hd>
    <P size={40} style={{marginTop: 30}}>Consensus systems pick “down”. Do you agree?</P>
    <Spacer />
  </Slide>
);

export const WEEK6: Post[] = [
  {id: '0113', slides: p0113, story: s0113},
  {id: '0114', slides: p0114, story: s0114},
  {id: '0115', slides: p0115, story: s0115},
  {id: '0116', slides: p0116, story: s0116},
  {id: '0117', slides: p0117, story: s0117},
  {id: '0118', slides: p0118, story: s0118},
  {id: '0119', slides: p0119, story: s0119},
];
