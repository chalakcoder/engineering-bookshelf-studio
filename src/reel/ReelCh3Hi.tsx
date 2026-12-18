import React from 'react';
import {useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch3-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RuleCard, RuleHead, Slot, Stagger, Step, bump, createReel, prog, springAt} from './kit';

/** Reel · DDIA Ch3 · Tables, documents or graphs? (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REEL3_FRAMES = R.FRAMES;

// ---------- 1. Hook: three shapes ----------
const TableIcon: React.FC<{color: string}> = ({color}) => (
  <svg width={150} height={120} viewBox="0 0 150 120">
    {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={c * 50 + 2} y={r * 30 + 2} width={46} height={26} rx={5} fill={r === 0 ? color : 'none'} stroke={color} strokeWidth={3} />))}
  </svg>
);
const DocIcon: React.FC<{color: string}> = ({color}) => (
  <div style={{fontFamily: MONO, fontSize: 96, fontWeight: 600, color, lineHeight: '120px'}}>{'{ }'}</div>
);
const GraphIcon: React.FC<{color: string}> = ({color}) => (
  <svg width={150} height={120} viewBox="0 0 150 120">
    {[
      [25, 25, 120, 30],
      [25, 25, 60, 95],
      [120, 30, 60, 95],
      [120, 30, 130, 100],
    ].map(([a, b, c, d], i) => (
      <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={color} strokeWidth={4} />
    ))}
    {[
      [25, 25],
      [120, 30],
      [60, 95],
      [130, 100],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={14} fill={INK} stroke={color} strokeWidth={5} />
    ))}
  </svg>
);
const ShapeCard: React.FC<{a: number; label: string; color: string; children: React.ReactNode}> = ({a, label, color, children}) => {
  const frame = useCurrentFrame();
  const float = Math.sin(frame / 16 + a) * 6;
  return (
    <Pop at={a}>
      <div style={{width: 270, height: 300, boxSizing: 'border-box', border: `6px solid ${color}`, borderRadius: 30, backgroundColor: CARD, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, transform: `translateY(${float}px)`, boxShadow: `0 0 ${36 * bump(frame, a + 4, 24)}px ${color}66`}}>
        {children}
        <Big size={40} color={color}>
          {label}
        </Big>
      </div>
    </Pop>
  );
};
const Hook: React.FC = () => (
  <Segment n={1}>
    <div style={{position: 'absolute', left: 80, top: 300, width: 880}}>
      <Big size={96}>
        <Stagger text="What shape is your data?" at={at('data')} />
      </Big>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 60}}>
        <ShapeCard a={at('Tables')} label="Tables" color={AMBER}>
          <TableIcon color={AMBER} />
        </ShapeCard>
        <ShapeCard a={at('documents')} label="Documents" color={BLUE}>
          <DocIcon color={BLUE} />
        </ShapeCard>
        <ShapeCard a={at('graph')} label="Graph" color={GREEN}>
          <GraphIcon color={GREEN} />
        </ShapeCard>
      </div>
      <div style={{marginTop: 70}}>
        <Big size={70} color={PALE}>
          <Stagger text="One choice shapes your whole app." at={at('choice')} gap={3} color={(w) => (w === 'whole' || w === 'app.' ? AMBER : undefined)} />
        </Big>
      </div>
    </div>
  </Segment>
);

// ---------- 2. Document ----------
const Document: React.FC = () => {
  const frame = useCurrentFrame();
  const s0 = at('profile', 2);
  const user = at('user', 2);
  const jobs = at('jobs', 2);
  const schools = at('schools', 2);
  const tree = at('tree', 2);
  const read = at('read', 2);
  const LINES: [string, number, string][] = [
    ['{', s0, DIM],
    ['  "name": "Priya",', user, PALE],
    ['  "jobs": [', jobs, BLUE],
    ['    {"title": "Engineer", "org": "Acme"},', jobs + 6, PALE],
    ['    {"title": "Lead", "org": "Nova"}', jobs + 12, PALE],
    ['  ],', jobs + 12, BLUE],
    ['  "schools": [', schools, BLUE],
    ['    {"name": "State University"}', schools + 6, PALE],
    ['  ]', schools + 6, BLUE],
    ['}', schools + 10, DIM],
  ];
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={96} color={BLUE}>
          Document
        </Big>
        <div style={{marginTop: 24}}>
          <Frame label="profiles/priya.json" color={BLUE} height={540} glow={bump(frame, tree, 26) + bump(frame, read, 26)}>
            {LINES.map(([t, a, c], i) => {
              const s = springAt(frame, a, 13);
              return (
                <div key={i} style={{fontFamily: MONO, fontSize: 30, lineHeight: '42px', whiteSpace: 'pre', color: c, opacity: Math.min(1, s * 1.5), transform: `translateX(${(1 - s) * 40}px)`}}>
                  {t}
                </div>
              );
            })}
          </Frame>
        </div>
        <Slot height={190}>
          <Step from={user} until={tree} tag="ONE PROFILE" text="A user, many jobs, many schools" color={BLUE} />
          <Step from={tree} until={at('Document', 2)} tag="SHAPE" text="It's a tree" color={GREEN} />
          <div style={{position: 'absolute', left: 0, top: 0, right: 0}}>
            <Badge at={at('Document', 2)} color={BLUE} size={54}>
              📄 Whole profile, one document
            </Badge>
            <div style={{marginTop: 20}}>
              <Badge at={read} color={GREEN} size={54}>
                ✓ One read, everything
              </Badge>
            </div>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. Relational ----------
const MiniTable: React.FC<{a: number; name: string; cols: string[]; rows: string[][]; color: string; hot: number; style: React.CSSProperties}> = ({a, name, cols, rows, color, hot, style}) => (
  <Pop at={a} style={{position: 'absolute', width: 420, ...style}}>
    <div style={{border: `5px solid ${color}`, borderRadius: 22, backgroundColor: CARD, padding: '14px 18px', boxShadow: `0 0 ${30 * hot}px ${color}66`}}>
      <Mono size={30} color={color}>
        {name}
      </Mono>
      {[cols, ...rows].map((r, i) => (
        <div key={i} style={{display: 'flex', borderTop: i === 1 ? `3px solid ${LINE}` : undefined, marginTop: i === 0 ? 8 : 0}}>
          {r.map((t, j) => (
            <div key={j} style={{width: j === 0 ? 150 : 230, fontFamily: MONO, fontSize: 28, lineHeight: '44px', color: i === 0 ? DIM : j === 0 && hot > 0.05 && t === '1' ? GREEN : PALE, whiteSpace: 'nowrap', overflow: 'hidden'}}>
              {t}
            </div>
          ))}
        </div>
      ))}
    </div>
  </Pop>
);
const Relational: React.FC = () => {
  const frame = useCurrentFrame();
  const joins = at('joins', 3);
  const power = at('ताकत', 3);
  const draw = prog(frame, joins, 18);
  const hot = Math.max(bump(frame, joins + 6, 30), prog(frame, power, 10) * 0.6);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={96} color={AMBER}>
          Relational
        </Big>
        <div style={{position: 'relative', height: 560, marginTop: 24}}>
          <svg width={880} height={560} style={{position: 'absolute', left: 0, top: 0}}>
            {[
              [440, 215, 210, 330],
              [440, 215, 670, 330],
            ].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={GREEN} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
            ))}
            {draw > 0.6 ? (
              <text x={440} y={290} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={600} fill={GREEN} opacity={prog(frame, joins + 10)}>
                JOIN
              </text>
            ) : null}
          </svg>
          <MiniTable a={at('users', 3)} name="users" cols={['id', 'name']} rows={[['1', 'Priya'], ['2', 'Arjun']]} color={AMBER} hot={hot} style={{left: 230, top: 0}} />
          <MiniTable a={at('jobs', 3)} name="jobs" cols={['user_id', 'title']} rows={[['1', 'Engineer'], ['1', 'Lead']]} color={AMBER} hot={hot} style={{left: 0, top: 330}} />
          <MiniTable a={at('schools', 3)} name="schools" cols={['user_id', 'school']} rows={[['1', 'State Univ.'], ['2', 'City College']]} color={AMBER} hot={hot} style={{left: 460, top: 330}} />
        </div>
        <Slot height={150}>
          <Step from={at('बँट', 3)} until={joins} tag="SPLIT" text="Same data, three tables" color={AMBER} />
          <Step from={joins} until={power} tag="JOIN" text="Joins rebuild the profile" color={GREEN} />
          <div style={{position: 'absolute', left: 0, top: 10}}>
            <Badge at={power} color={GREEN} size={56}>
              🔗 Joins are the power
            </Badge>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 4. Graph ----------
type GNode = {id: string; x: number; y: number; kind: 'person' | 'place' | 'org'};
const GN: GNode[] = [
  {id: 'Priya', x: 170, y: 100, kind: 'person'},
  {id: 'Arjun', x: 700, y: 100, kind: 'person'},
  {id: 'Meera', x: 700, y: 390, kind: 'person'},
  {id: 'Delhi', x: 170, y: 420, kind: 'place'},
  {id: 'Mumbai', x: 450, y: 560, kind: 'place'},
  {id: 'Acme', x: 435, y: 250, kind: 'org'},
];
const node = (id: string) => GN.find((n) => n.id === id) as GNode;
type GEdge = {a: string; b: string; label: string; phase: 'knows' | 'lives' | 'works'};
const GE: GEdge[] = [
  {a: 'Priya', b: 'Arjun', label: 'knows', phase: 'knows'},
  {a: 'Arjun', b: 'Meera', label: 'knows', phase: 'knows'},
  {a: 'Priya', b: 'Delhi', label: 'lives in', phase: 'lives'},
  {a: 'Meera', b: 'Mumbai', label: 'lives in', phase: 'lives'},
  {a: 'Priya', b: 'Acme', label: 'works at', phase: 'works'},
  {a: 'Arjun', b: 'Acme', label: 'works at', phase: 'works'},
];
const WALK = ['Priya', 'Arjun', 'Meera', 'Mumbai'];
const HOP = 16;
const Graph: React.FC = () => {
  const frame = useCurrentFrame();
  const born = at('जुड़ा', 4);
  const phaseAt = {knows: at('जानता', 4), lives: at('रहता', 4), works: at('graph', 4)};
  const vert = at('Vertices', 4);
  const edges = at('edges', 4);
  const walk = at('रास्ता', 4);
  const t = (frame - walk) / HOP;
  const visited = (id: string) => {
    const i = WALK.indexOf(id);
    return i >= 0 && t >= i;
  };
  let dot: [number, number] | null = null;
  if (t >= 0 && t < WALK.length - 1) {
    const i = Math.floor(t);
    const u = t - i;
    const p = node(WALK[i]);
    const q = node(WALK[i + 1]);
    dot = [p.x + (q.x - p.x) * u, p.y + (q.y - p.y) * u];
  }
  const onWalk = (e: GEdge) => {
    const i = WALK.indexOf(e.a);
    return i >= 0 && WALK[i + 1] === e.b && t >= i + 1;
  };
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={96} color={GREEN}>
          Graph
        </Big>
        <svg width={880} height={640} viewBox="0 0 880 640" style={{display: 'block', marginTop: 10}}>
          {GE.map((e) => {
            const p = node(e.a);
            const q = node(e.b);
            const d = prog(frame, phaseAt[e.phase], 16);
            const lit = onWalk(e);
            const glow = bump(frame, edges, 24);
            return (
              <g key={e.a + e.b}>
                <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={lit ? AMBER : GREEN} strokeOpacity={lit ? 1 : 0.55 + 0.45 * glow} strokeWidth={lit ? 10 : 5 + 4 * glow} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - d} />
                <text x={(p.x + q.x) / 2 + (Math.abs(q.x - p.x) < 60 ? 16 : 0)} y={(p.y + q.y) / 2 - 12} textAnchor={Math.abs(q.x - p.x) < 60 ? 'start' : 'middle'} fontFamily={MONO} fontSize={24} fontWeight={600} fill={DIM} opacity={prog(frame, phaseAt[e.phase] + 10)}>
                  {e.label}
                </text>
              </g>
            );
          })}
          {GN.map((n, i) => {
            const s = springAt(frame, born + i * 4, 11) * (1 + 0.12 * bump(frame, vert + i * 2, 12));
            const col = n.kind === 'person' ? BLUE : n.kind === 'place' ? AMBER : GREEN;
            const v = visited(n.id);
            return (
              <g key={n.id} transform={`translate(${n.x} ${n.y}) scale(${s})`}>
                {n.kind === 'person' ? <circle r={58} fill={v ? AMBER : CARD} stroke={v ? AMBER : col} strokeWidth={6} /> : <rect x={-80} y={-40} width={160} height={80} rx={18} fill={v ? AMBER : CARD} stroke={v ? AMBER : col} strokeWidth={6} />}
                <text y={10} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={600} fill={v ? INK : PALE}>
                  {n.id}
                </text>
              </g>
            );
          })}
          {dot ? <circle cx={dot[0]} cy={dot[1]} r={16} fill="#fff" stroke={AMBER} strokeWidth={6} /> : null}
        </svg>
        <Slot height={150}>
          <Step from={born} until={vert} tag="CONNECTIONS" text="Who knows whom, who lives where" color={GREEN} />
          <div style={{position: 'absolute', left: 0, top: 0}}>
            <Badge at={vert} color={GREEN} size={54}>
              Vertices + edges
            </Badge>
          </div>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: frame >= walk ? 1 : 0}}>
            <Badge at={at('follow', 4)} color={AMBER} size={54}>
              🕸 The query follows the path
            </Badge>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 5. Rule of thumb ----------
const Rule: React.FC = () => (
  <Segment n={5}>
    <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 30}}>
      <RuleHead at={segFrom(5)} />
      <RuleCard at={at('Tree', 5)} label="Tree-shaped data?" pick="Document" color={BLUE} pickSize={74} />
      <RuleCard at={at('Joins', 5)} label="Joins, many-to-many?" pick="Relational" color={AMBER} pickSize={74} from="right" />
      <RuleCard at={at('connections', 5)} label="Connections are the data?" pick="Graph" color={GREEN} pickSize={74} />
    </div>
  </Segment>
);

export const ReelCh3Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 3" glow={[AMBER, BLUE, AMBER, GREEN, GREEN, AMBER]}>
    <Hook />
    <Document />
    <Relational />
    <Graph />
    <Rule />
    <R.Cta />
  </R.Shell>
);

