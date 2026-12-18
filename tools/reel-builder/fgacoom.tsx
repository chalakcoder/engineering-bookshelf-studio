const SERIES = 'AWS GLUE · LAKE FORMATION';
const COVER = {kicker: 'GLUE + LAKE FORMATION FGAC', l1: 'System driver', l2: 'out of memory?', sub: 'FGAC’s two drivers, explained'};
const UC = VI; // user side
const SC = OR; // system side
const T_VI = '#E6DFFF';
const T_OR = '#FBE1D3';

/** Driver card with bullet lines that light on cue. */
const DriverCard: React.FC<{who: 'USER' | 'SYSTEM'; at: number; lines: {t: string; at: number; no?: boolean}[]; v?: number; h?: number; dead?: boolean}> = ({who, at: a, lines, v, h = 600, dead}) => {
  const frame = useCurrentFrame();
  const c = who === 'USER' ? UC : SC;
  return (
    <div style={{...card(dead ? CR : INK), borderWidth: 3, height: h, overflow: 'hidden', backgroundColor: dead ? T_CR : W}}>
      <div style={{height: 70, backgroundColor: frame >= a ? c : TRACK, borderBottom: `2px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px'}}>
        <div style={{fontSize: 34}}>{who === 'USER' ? '🧑‍💻' : '🛡️'}</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: frame >= a ? W : MUT, whiteSpace: 'nowrap'}}>{who} driver</div>
      </div>
      <div style={{padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 22}}>
        {lines.map((l) => (
          <div key={l.t} style={{display: 'flex', alignItems: 'center', gap: 10, opacity: 0.25 + 0.75 * prog(frame, l.at, 8)}}>
            <Tick at={l.at} color={l.no ? CR : c} mark={l.no ? '✕' : '✓'} size={40} />
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: INK, lineHeight: 1.15}}>{l.t}</div>
          </div>
        ))}
        {v !== undefined ? <MemBar v={v} label="memory" color={c} /> : null}
      </div>
    </div>
  );
};

/** 20 worker cells split user driver | system driver | user executors | system executors. */
const Split: React.FC<{n?: number; ud: number; sd: number; ue: number; se: number; uexec?: number; cell?: number; cols?: number}> = ({n = 20, ud, sd, ue, se, uexec = 2, cell = 76, cols = 10}) => {
  const frame = useCurrentFrame();
  const kind = (i: number) => (i === 0 ? 'ud' : i === 1 ? 'sd' : i < 2 + uexec ? 'ue' : 'se');
  const at = {ud, sd, ue, se};
  const col = {ud: UC, sd: SC, ue: T_VI, se: T_OR};
  const lab = {ud: 'UD', sd: 'SD', ue: 'ue', se: 'se'};
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, width: cols * (cell + 8)}}>
      {Array.from({length: n}, (_, i) => {
        const k = kind(i) as 'ud' | 'sd' | 'ue' | 'se';
        const t = at[k] + (k === 'se' ? (i - 2 - uexec) * 2 : 0);
        const on = frame >= t;
        return (
          <div key={i} style={{width: cell, height: cell, borderRadius: 10, border: `2px solid ${INK}`, backgroundColor: on ? col[k] : W, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: cell * 0.3, color: on ? (k === 'ud' || k === 'sd' ? W : INK) : GREY, transform: `scale(${1 + 0.12 * bounce(frame, t)})`, boxSizing: 'border-box'}}>
            {on ? lab[k] : i + 1}
          </div>
        );
      })}
    </div>
  );
};

const Legend: React.FC = () => (
  <div style={{display: 'flex', flexWrap: 'wrap', gap: 14}}>
    {[
      {c: UC, t: 'UD = user driver'},
      {c: SC, t: 'SD = system driver'},
      {c: T_VI, t: 'ue = user executor'},
      {c: T_OR, t: 'se = system executor'},
    ].map((l) => (
      <div key={l.t} style={{display: 'flex', alignItems: 'center', gap: 8}}>
        <div style={{width: 24, height: 24, borderRadius: 6, backgroundColor: l.c, border: `2px solid ${INK}`}} />
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, color: INK}}>{l.t}</div>
      </div>
    ))}
  </div>
);

const CoverVisual: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 26, top: 26, width: 390}}>
      <DriverCard who="USER" at={-100} lines={[{t: 'your code', at: -100}, {t: 'builds the plan', at: -100}]} h={240} />
    </div>
    <div style={{position: 'absolute', left: 464, top: 26, width: 390}}>
      <DriverCard who="SYSTEM" at={-100} lines={[{t: 'reads S3 + filters', at: -100}]} v={0.97} h={240} dead />
    </div>
    <div style={{position: 'absolute', left: 26, top: 296, width: 828}}>
      <CodeCard title="system driver">
        <div style={{padding: '10px 16px', fontFamily: MONO, fontSize: 24, color: '#FF8FA0', whiteSpace: 'nowrap'}}>java.lang.OutOfMemoryError: Java heap space</div>
      </CodeCard>
    </div>
  </>
);

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const glue = atW('Glue', 1);
  const lake = atW('Lake', 1);
  const on = atW('चालू', 1);
  const err = atW('error', 1);
  const sys = atW('system', 1);
  const q = atW('system', 1, 1);
  const logs = atW('logs', 1);
  const flip = springAt(frame, on, 10);
  return (
    <Segment n={1}>
      <Box>
        <Pop at={10}>
          <Panel title="Glue job · settings" right={frame < err ? <Spinner size={30} color={TE} /> : <span style={{fontFamily: HEAD, fontWeight: 800, fontSize: 26, color: CR}}>FAILED</span>} style={{height: 250}}>
            <div style={{padding: '16px 18px'}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: frame >= err ? CR : TE, opacity: prog(frame, glue, 8)}}>{frame >= err ? '✕ job failed' : 'running fine…'}</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 20, opacity: 0.3 + 0.7 * prog(frame, lake, 8)}}>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 25, color: INK, backgroundColor: PAPER2, borderRadius: 8, padding: '6px 10px', whiteSpace: 'nowrap'}}>--enable-lakeformation-fine-grained-access</div>
                <div style={{width: 96, height: 50, borderRadius: 25, border: `2px solid ${INK}`, backgroundColor: flip > 0.5 ? TE : TRACK, position: 'relative', flexShrink: 0}}>
                  <div style={{position: 'absolute', top: 4, left: 4 + 46 * flip, width: 38, height: 38, borderRadius: 19, backgroundColor: W, border: `2px solid ${INK}`}} />
                </div>
              </div>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: TE, marginTop: 10, opacity: prog(frame, on, 8)}}>= true</div>
            </div>
          </Panel>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 280, width: 880}}>
          <Ghost show={on} at={err}>
            <CodeCard title="error" border={frame >= err ? CR : INK} style={{height: 230}}>
              <div style={{padding: '14px 20px', fontFamily: MONO, fontSize: 30, lineHeight: 1.45, color: '#FF8FA0'}}>
                <span style={{color: '#FFB48A', opacity: prog(frame, sys, 8)}}>system driver: </span>
                {typed('java.lang.OutOfMemoryError: Java heap space', frame, sys + 10, 40)}
                <Caret />
              </div>
            </CodeCard>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 540, width: 880}}>
          <Ghost show={err + 20} at={q}>
            <div style={{...card(OR), borderWidth: 3, height: 170, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{width: 80, height: 80, borderRadius: 40, backgroundColor: OR, border: `2px solid ${INK}`, color: W, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 800, fontSize: 50, transform: `rotate(${8 * Math.sin(frame / 10)}deg)`}}>?</div>
              <Big size={46} color={INK}>
                What is a “system driver”?
              </Big>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 740, width: 880}}>
          <Ghost show={err + 30} at={logs}>
            <div style={{...card(GREY), borderWidth: 3, height: 320, padding: '16px 22px', backgroundColor: PAPER2, position: 'relative', overflow: 'hidden'}}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: MUT}}>system driver logs</div>
              {Array.from({length: 5}, (_, i) => (
                <div key={i} style={{height: 22, width: `${60 + ((i * 17) % 35)}%`, backgroundColor: GREY, borderRadius: 6, marginTop: 16, opacity: 0.6, filter: 'blur(2px)'}} />
              ))}
              <div style={{position: 'absolute', right: 40, top: 80, fontSize: 120, transform: `rotate(${frame >= logs ? wiggle(frame, logs, 6) : 0}deg)`}}>🔒</div>
              <div style={{position: 'absolute', right: 30, bottom: 20, opacity: prog(frame, logs + 10, 8)}}>
                <span style={{backgroundColor: INK, color: CREAM, borderRadius: 8, padding: '4px 12px', fontFamily: HEAD, fontWeight: 700, fontSize: 26}}>you can’t see them all</span>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Two drivers ----------
const TwoDrivers: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const glue = atW('Glue', 2);
  const do2 = atW('दो', 2);
  const user = atW('User', 2);
  const code = atW('code', 2);
  const light = atW('हल्का', 2);
  const s3no = atW('S', 2);
  const plan = atW('plan', 2);
  const sys = atW('system', 2);
  const full = atW('पूरा', 2);
  const s3 = atW('S', 2, 1);
  const row = atW('row', 2);
  const ex = atW('executors', 2);
  const sec = atW('secure', 2);
  return (
    <Segment n={2}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(), borderWidth: 3, height: 110, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 16}}>
              <Big size={38} color={INK}>
                Glue 5.0 + FGAC →
              </Big>
              <span style={{opacity: 0.3 + 0.7 * prog(frame, do2, 8), transform: `scale(${1 + 0.1 * bounce(frame, do2)})`, display: 'inline-block'}}>
                <span style={{backgroundColor: OR, color: W, border: `2px solid ${INK}`, borderRadius: 10, padding: '4px 16px', fontFamily: HEAD, fontWeight: 800, fontSize: 38}}>2 drivers</span>
              </span>
              <span style={{marginLeft: 'auto', opacity: prog(frame, glue, 8)}}>
                <Spinner size={34} color={OR} />
              </span>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 140, width: 425}}>
          <Ghost show={a + 10} at={user}>
            <DriverCard
              who="USER"
              at={user}
              h={520}
              lines={[
                {t: 'runs your code', at: code},
                {t: 'lean Spark', at: light},
                {t: 'no S3 access', at: s3no, no: true},
                {t: 'builds the plan', at: plan},
              ]}
            />
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 455, top: 140, width: 425}}>
          <Ghost show={a + 20} at={sys}>
            <DriverCard
              who="SYSTEM"
              at={sys}
              h={520}
              lines={[
                {t: 'full Spark', at: full},
                {t: 'reads S3', at: s3},
                {t: 'applies row & column filters', at: row},
                {t: 'requests executors', at: ex},
              ]}
            />
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 690, width: 880}}>
          <Ghost show={a + 40} at={sec}>
            <div style={{...card(), borderWidth: 3, height: 300, position: 'relative', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 24, top: 16, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: MUT}}>SECURE CHANNEL</div>
              <div style={{position: 'absolute', left: 30, top: 110, width: 200, height: 90, borderRadius: 12, backgroundColor: UC, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: W}}>USER</div>
              <div style={{position: 'absolute', right: 30, top: 110, width: 200, height: 90, borderRadius: 12, backgroundColor: SC, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: W}}>SYSTEM</div>
              <div style={{position: 'absolute', left: 230, right: 230, top: 150, height: 10, backgroundColor: TRACK, border: `2px solid ${INK}`, borderRadius: 5}} />
              <Packets x1={240} y1={155} x2={640} y2={155} from={plan} color={UC} n={3} size={30} square />
              <div style={{position: 'absolute', left: 405, top: 102, width: 70, height: 70, borderRadius: 35, backgroundColor: W, border: `3px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, transform: `scale(${1 + 0.15 * bounce(frame, sec)})`}}>🔒</div>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 28, color: INK, opacity: prog(frame, plan, 8)}}>plan → system driver</div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Workers split ----------
const Workers: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const w = atW('Workers', 3);
  const ud = atW('user', 3);
  const sd = atW('system', 3);
  const das = atW('दस', 3);
  const ue = atW('user', 3, 1);
  const se = atW('बाक़ी', 3, 1);
  const chaar = atW('चार', 3);
  const bees = atW('बीस', 3);
  const N = [
    {n: '1', t: 'user driver', at: atW('एक', 3, 2), c: UC},
    {n: '1', t: 'system driver', at: atW('एक', 3, 3), c: SC},
    {n: '2', t: 'user executors', at: atW('दो', 3), c: UC},
    {n: '16', t: 'system executors', at: atW('सोलह', 3), c: SC},
  ];
  return (
    <Segment n={3}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={w}>
            <Panel title="20 workers · who gets what" right={frame >= das ? <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 24, color: UC}}>10% of the rest → user</span> : undefined} style={{height: 400}}>
              <div style={{padding: '18px 18px 0'}}>
                <Split ud={ud} sd={sd} ue={ue} se={se} />
              </div>
              <div style={{padding: '18px 18px 0'}}>
                <Legend />
              </div>
            </Panel>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 430, width: 880}}>
          <Ghost show={a + 30} at={chaar}>
            <div style={{...card(OR), borderWidth: 3, height: 220, padding: '16px 22px', display: 'flex', alignItems: 'center', gap: 26}}>
              <Split n={4} ud={chaar} sd={chaar + 4} ue={chaar + 8} se={chaar + 12} uexec={1} cell={90} cols={4} />
              <div>
                <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                  SO, AT LEAST
                </Mono>
                <Big size={56} color={OR}>
                  4 workers
                </Big>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 680, width: 880}}>
          <Ghost show={a + 50} at={bees}>
            <div style={{...card(), borderWidth: 3, height: 380, padding: '16px 22px'}}>
              <Big size={40} color={INK}>
                20 workers =
              </Big>
              <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 16}}>
                {N.map((x) => (
                  <div key={x.t} style={{width: 195, height: 240, borderRadius: 14, border: `3px solid ${INK}`, backgroundColor: frame >= x.at ? (x.c === UC ? T_VI : T_OR) : PAPER2, boxShadow: SH, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, transform: `translateY(${frame >= bees ? 5 * Math.sin(frame / 8 + x.t.length) : 0}px) scale(${1 + 0.1 * bounce(frame, x.at)})`, opacity: 0.35 + 0.65 * prog(frame, x.at, 8)}}>
                    <Big size={86} color={x.c} font={MONO}>
                      {x.n}
                    </Big>
                    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 26, color: INK, textAlign: 'center', lineHeight: 1.15}}>{x.t}</div>
                  </div>
                ))}
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Why the system driver fills up ----------
const Causes: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const sys = atW('system', 4);
  const prot = atW('protected', 4);
  const files = atW('list', 4);
  const task = atW('task', 4);
  const filt = atW('filters', 4);
  const lakhon = atW('लाखों', 4);
  const part = atW('partition', 4);
  const kai = atW('कई', 4);
  const bojh = atW('बोझ', 4);
  const mushkil = atW('मुश्किल', 4);
  const logs = atW('logs', 4);
  const ITEMS = [
    {t: 'file list', at: files, kg: 0.12},
    {t: 'task tracking', at: task, kg: 0.08},
    {t: 'row/column filters', at: filt, kg: 0.08},
    {t: 'lakhs of small files', at: lakhon, kg: 0.14},
    {t: 'no partition filter → every file listed', at: part, kg: 0.14},
    {t: 'several big tables in one job', at: kai, kg: 0.12},
  ];
  const v = 0.3 + ITEMS.reduce((s, it) => s + it.kg * prog(frame, it.at, 14), 0);
  const dead = frame >= bojh;
  return (
    <Segment n={4}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={sys}>
            <div style={{...card(dead ? CR : INK), borderWidth: 3, height: 210, padding: '14px 20px', backgroundColor: dead ? T_CR : W}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <div style={{fontSize: 36}}>🛡️</div>
                <Big size={38} color={INK} font={MONO}>
                  SYSTEM driver
                </Big>
                <span style={{marginLeft: 'auto', fontFamily: HEAD, fontWeight: 700, fontSize: 26, color: MUT, opacity: prog(frame, prot, 8)}}>plans every protected read</span>
              </div>
              <div style={{marginTop: 18}}>
                <MemBar v={v} label="memory" color={SC} h={44} jit={0.02} />
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 240, width: 880}}>
          <Ghost show={a + 20} at={prot}>
            <Panel title="Common causes" right={<span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 22, color: MUT}}>our reading of it</span>} style={{height: 600}}>
              <div style={{padding: 16, display: 'flex', flexDirection: 'column', gap: 10}}>
                {ITEMS.map((it, k) => {
                  const on = frame >= it.at;
                  return (
                    <div key={it.t} style={{height: 78, borderRadius: 12, border: `2px solid ${on ? SC : TRACK}`, backgroundColor: on ? T_OR : W, display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', opacity: 0.3 + 0.7 * prog(frame, it.at, 8), transform: `translateY(${on ? (1 - springAt(frame, it.at, 12)) * -40 : 0}px)`}}>
                      <div style={{width: 46, height: 46, borderRadius: 8, backgroundColor: on ? SC : GREY, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 18, color: W, flexShrink: 0}}>kg</div>
                      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: k >= 4 ? 30 : 32, color: INK}}>{it.t}</div>
                      {on ? <div style={{marginLeft: 'auto', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: CR, transform: `translateY(${3 * Math.sin(frame / 6 + k)}px)`}}>↓ load</div> : null}
                    </div>
                  );
                })}
              </div>
            </Panel>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 870, width: 880}}>
          <Ghost show={a + 40} at={mushkil}>
            <div style={{...card(GREY), borderWidth: 3, height: 180, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 18, backgroundColor: PAPER2}}>
              <div style={{fontSize: 70, transform: `rotate(${frame >= logs ? wiggle(frame, logs, 6) : 0}deg)`}}>🔒</div>
              <Big size={36} color={INK}>
                And the system driver’s Spark logs are <span style={{color: CR}}>not fully visible</span> to you.
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. Fixes ----------
const Fixes: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const F = [
    {f: 'Filter on partition columns', s: 'fewer files to list', at: atW('Partition', 5), done: atW('list', 5)},
    {f: 'Compact small files', s: 'fewer, bigger files', at: atW('छोटी', 5), done: atW('compact', 5)},
    {f: 'No collect() on big results', s: 'write them out instead', at: atW('बड़े', 5), done: atW('collect', 5)},
    {f: 'Split one big job', s: 'smaller jobs, smaller plans', at: atW('एक', 5), done: atW('तोड़ो', 5)},
    {f: 'Bigger worker type (G.2X)', s: 'each driver gets a whole worker', at: atW('worker', 5), done: atW('two', 5)},
  ];
  const sub5 = atW('हर', 5);
  return (
    <Segment n={5}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880, display: 'flex', flexDirection: 'column', gap: 16}}>
          {F.map((r, k) => (
            <Ghost key={r.f} show={a + 4 + k * 4} at={r.at}>
              <div style={{...card(), borderWidth: 3, height: 190, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 18, backgroundColor: frame >= r.done ? T_TE : W}}>
                <div style={{width: 64, height: 64, borderRadius: 32, backgroundColor: OR, border: `2px solid ${INK}`, color: W, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 32, flexShrink: 0, transform: `translateY(${frame >= r.at ? 6 * Math.sin(frame / 7 + k * 1.3) : 0}px)`}}>{k + 1}</div>
                <div style={{flex: 1}}>
                  <Big size={40} color={INK}>
                    {r.f}
                  </Big>
                  <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 28, color: TE, marginTop: 6, opacity: prog(frame, k === 4 ? sub5 : r.done, 8)}}>{r.s}</div>
                </div>
                <div style={{transform: `scale(${frame >= r.done + 12 ? 1 + 0.07 * Math.sin(frame / 6 + k) : 1})`}}>
                  <Tick at={r.done} size={56} />
                </div>
              </div>
            </Ghost>
          ))}
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. One more knob ----------
const Knob: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const kam = atW('कम', 6);
  const max = atW('max', 6);
  const ratio = atW('ratio', 6);
  const shift = atW('user', 6, 1);
  const r = frame < shift ? 0.1 : 0.1 + 0.2 * (0.5 - 0.5 * Math.cos((frame - shift) / 12));
  return (
    <Segment n={6}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(UC), borderWidth: 3, height: 170, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 18, backgroundColor: frame >= kam ? T_VI : W}}>
              <div style={{fontSize: 56}}>🧑‍💻</div>
              <Big size={40} color={INK}>
                User executors running short?
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 200, width: 880}}>
          <Ghost show={a + 10} at={max}>
            <CodeCard title="job parameter" style={{height: 200}}>
              <div style={{padding: '22px 20px', fontFamily: MONO, fontSize: 30, color: CREAM, whiteSpace: 'nowrap'}}>
                {typed('spark.dynamicAllocation.', frame, max - 6, 50)}
                <span style={{color: '#FFB48A'}}>{typed('maxExecutorsRatio', frame, max + 8, 40)}</span>
                <Caret />
              </div>
            </CodeCard>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 440, width: 880}}>
          <Ghost show={a + 20} at={ratio}>
            <div style={{...card(), borderWidth: 3, height: 520, padding: '18px 24px'}}>
              <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                EXECUTOR SPLIT
              </Mono>
              <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 16, fontFamily: MONO, fontWeight: 700, fontSize: 34}}>
                <span style={{color: UC}}>user {Math.round(r * 100)}%</span>
                <span style={{color: SC}}>system {100 - Math.round(r * 100)}%</span>
              </div>
              <div style={{display: 'flex', height: 120, marginTop: 12, borderRadius: 14, border: `3px solid ${INK}`, overflow: 'hidden'}}>
                <div style={{width: `${r * 100}%`, backgroundColor: UC}} />
                <div style={{flex: 1, backgroundColor: SC}} />
              </div>
              <div style={{position: 'relative', height: 90, marginTop: 30}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: 36, height: 14, borderRadius: 7, backgroundColor: TRACK, border: `2px solid ${INK}`}} />
                <div style={{position: 'absolute', left: `calc(${r * 100}% - 30px)`, top: 12, width: 60, height: 60, borderRadius: 30, backgroundColor: W, border: `3px solid ${INK}`, boxShadow: `3px 3px 0 ${INK}`}} />
              </div>
              <Big size={40} color={INK} style={{marginTop: 20, opacity: prog(frame, shift, 8)}}>
                shift the user / system split
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 7. CTA ----------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const do2 = atW('दो', 7);
  const gire = atW('गिरे', 7);
  const kaun = atW('कौन', 7);
  const q = atW('आपने', 7);
  const comment = atW('Comment', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(), borderWidth: 3, height: 480, padding: '20px 24px'}}>
              <Big size={46} color={INK}>
                With FGAC, your job has <span style={{color: OR}}>two brains</span>.
              </Big>
              <div style={{display: 'flex', gap: 20, marginTop: 24}}>
                {[
                  {t: 'USER driver', c: UC, bg: T_VI, icon: '🧑‍💻'},
                  {t: 'SYSTEM driver', c: SC, bg: T_OR, icon: '🛡️'},
                ].map((b, k) => (
                  <div key={b.t} style={{flex: 1, height: 200, borderRadius: 14, border: `3px solid ${k === 1 && frame >= kaun ? CR : INK}`, backgroundColor: b.bg, boxShadow: SH, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: 0.3 + 0.7 * prog(frame, do2 + k * 8, 8), transform: `translateY(${4 * Math.sin(frame / 9 + k)}px)`}}>
                    <div style={{fontSize: 60}}>{b.icon}</div>
                    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: b.c}}>{b.t}</div>
                  </div>
                ))}
              </div>
              <Big size={38} color={TE} style={{marginTop: 22, opacity: 0.3 + 0.7 * prog(frame, gire, 8)}}>
                When one runs out, check <span style={{opacity: prog(frame, kaun, 8)}}>which one.</span>
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 510, width: 880}}>
          <Ghost show={a + 30} at={q}>
            <div style={{...card(OR), borderWidth: 3, height: 320, padding: '22px 24px'}}>
              <Big size={48} color={INK}>
                What FGAC error have you seen?
              </Big>
              <CodeCard title="your error here" style={{marginTop: 18, height: 100}}>
                <div style={{padding: '6px 16px', fontFamily: MONO, fontSize: 26, color: '#FF8FA0'}}>
                  {typed('> …', frame, q, 6)}
                  <Caret />
                </div>
              </CodeCard>
              <Big size={36} color={OR} style={{marginTop: 18, opacity: prog(frame, comment, 8)}}>
                Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 10 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
              </Big>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 900, width: 880, display: 'flex', justifyContent: 'center'}}>
          <Ghost show={a + 50} at={follow}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, backgroundColor: INK, border: `3px solid ${INK}`, boxShadow: `6px 6px 0 ${OR}`, borderRadius: 999, padding: '18px 40px 18px 22px', transform: `scale(${breathe})`}}>
              <LogoMark size={86} bg />
              <Big size={46} color={CREAM}>
                Follow →
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

export const ReelCqFgacoomHi: React.FC = () => (
  <R.Shell series="" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <TwoDrivers />
      <Workers />
      <Causes />
      <Fixes />
      <Knob />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
