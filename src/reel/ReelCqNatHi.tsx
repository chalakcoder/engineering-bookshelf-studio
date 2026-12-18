import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD} from '../common';
import data from '../reel-cq-nat-hi.json';
import {bump, clamp, createReel, prog, springAt} from './kit';
import {Bubble, OUT, Pill, Poof, SW, Sparkles, Title, squash} from './cartoon/Toon';
import {Flow, ServerBot, Stars} from './cartoon/Props';
import {ArrowBadge, HB, HospitalWorld, Imran, Letter, Mark, NAT_X, NatBooth, PC_Y, PCS, Parcel, Pc, PcMood, Rekha, Stranger, Truck} from './cartoon/net/NatArt';

/** Curiosity reel · AWS Networking #2 · Internet Gateway vs NAT Gateway. Cartoon style, new cast (Sister Rekha + Imran) in a hospital cutaway. */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_NAT_FRAMES = R.FRAMES;

const YELLOW = '#FFD84A';
const MINT = '#7CE0A3';
const SKYB = '#8FD3FF';
const CORAL = '#FF7B72';
const LILAC = '#C9B5FF';

const txt = (size: number, color = OUT): React.CSSProperties => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.12});
const ease = (v: number) => v * v * (3 - 2 * v);

type Pt = [number, number];
const along = (pts: Pt[], t: number): Pt => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = segs.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const u = segs[i] ? Math.min(1, d / segs[i]) : 1;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u];
    }
    d -= segs[i];
  }
  return pts[pts.length - 1];
};

const FullSvg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>
    {children}
  </svg>
);

/** A token travelling along a polyline between frames a and a + d (render inside an svg). */
const Trip: React.FC<{pts: Pt[]; a: number; d: number; hold?: number; render: (x: number, y: number, t: number) => React.ReactNode}> = ({pts, a, d, hold = 0, render}) => {
  const frame = useCurrentFrame();
  if (frame < a || frame > a + d + hold) return null;
  const t = ease(Math.min(1, (frame - a) / d));
  const [x, y] = along(pts, t);
  return <>{render(x, y, t)}</>;
};

/** Dashed path that draws itself in. */
const Route: React.FC<{d: string; at: number; until?: number; color?: string; w?: number}> = ({d, at: a, until = 1e9, color = YELLOW, w = 8}) => {
  const frame = useCurrentFrame();
  if (frame < a || frame > until + 8) return null;
  const draw = prog(frame, a, 16);
  const o = 1 - prog(frame, until, 8);
  return (
    <g opacity={o}>
      <path d={d} stroke={OUT} strokeWidth={w + 6} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />
      <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray="18 14" strokeDashoffset={-frame * 2} opacity={draw > 0.98 ? 1 : 0} />
      <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} opacity={draw > 0.98 ? 0 : 1} />
    </g>
  );
};

const Card: React.FC<{at: number; until?: number; x: number; y: number; w: number; bg?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, until, x, y, w, bg = '#fff', children, style}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', background: bg, border: `${SW}px solid ${OUT}`, borderRadius: 34, boxShadow: `0 12px 0 ${OUT}`, transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 18) * 0.6}deg)`, ...style}}>
      {children}
    </div>
  );
};

/** Line of text that pops in at its own frame. */
const Line: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, children, style}) => {
  const frame = useCurrentFrame();
  if (frame < a) return <div style={{...style, visibility: 'hidden'}}>{children}</div>;
  const [sx, sy] = squash(frame, a);
  return <div style={{...style, transform: `scale(${sx}, ${sy})`, transformOrigin: '0% 50%'}}>{children}</div>;
};

// ------------------------------------------------------------------ shared geometry
const NATW: Pt = [NAT_X, 1182];
const TRUCK_GROUND = 1415;
const HAND: Pt = [175, 1300];
const pcTop = (k: number): Pt => [PCS[k], PC_Y - 72];
const PC_DOWN = (k: number): Pt[] => [pcTop(k), [PCS[k] - 60, 905], [640, 1060], NATW];
const NAT_OUT: Pt[] = [NATW, [600, 1100], [360, 1200], [300, 1240], HAND];
const IN_PATH: Pt[] = [[235, 1180], [300, 1240], [600, 1110], NATW];

// ------------------------------------------------------------------ timings used by several layers
const T = (() => {
  const t = {
    records: at('records'),
    patients: at('Patients'),
    priv: at('private'),
    outside1: at('बाहर'),
    inside1: at('अंदर'),
    paye: at('पाए'),
    computers: at('computers'),
    week: at('हफ़्ते'),
    updates: at('updates'),
    internet: at('internet'),
    to1: at('तो'),
    door1: at('दरवाज़ा'),
    band: at('बंद'),
    saman: at('सामान'),
    aws1: at('AWS'),
    // 2
    vpc: at('VPC', 2),
    igw: at('Internet', 2),
    both: at('दोनों', 2),
    opens: at('खुलता', 2),
    pubsub: at('Public', 2),
    server: at('server', 2),
    ip: at('IP', 2),
    goOut: at('जा', 2),
    comeIn: at('लोग', 2),
    website: at('Website', 2),
    records2: at('records', 2),
    danger: at('ख़तरनाक', 2),
    // 3
    nat: at('NAT', 3),
    putPub: at('public', 3),
    privSub: at('private', 3),
    route: at('route', 3),
    says: at('कहती', 3),
    inet3: at('internet', 3),
    natGo: at('NAT', 3) + 0,
    jao: at('जाओ', 3),
    request: at('request', 3),
    apne: at('अपने', 3),
    send: at('भेजता', 3),
    reply: at('जवाब', 3),
    deliver: at('पहुँचा', 3),
    // 4
    diff: at('फ़र्क़', 4),
    comp4: at('computer', 4),
    update4: at('update', 4),
    stranger: at('अनजान', 4),
    direct: at('सीधे', 4),
    natNo: at('NAT', 4),
    notKnow: at('पहचानता', 4),
    request4: at('request', 4),
    khatam: at('ख़त्म', 4),
    matlab: at('मतलब', 4),
    shuru: at('शुरू', 4),
    outsider: at('वाला', 4),
  };
  return t;
})();
// 'NAT' of "NAT के पास जाओ" is the second NAT in segment 3
const NAT_GO = (() => {
  const ws = data.words.filter((w) => w.seg === 3 && w.t.includes('NAT'));
  return Math.round(ws[1].s * 30);
})();

// seg 3 trip timing
const S3 = {up: T.request - 14, stamp: T.apne, outA: T.apne + 20, back: T.reply, toPc: T.reply + 26};
// seg 4 trip timing
const S4 = {up: T.comp4, stamp: T.comp4 + 26, outA: T.comp4 + 38, back: T.update4 + 6, toPc: T.update4 + 26};
const S4_SHIELD = S4.toPc + 20;
const TRUCK_LEAVE4 = T.stranger - 10;
const STR_IN = T.stranger + 4;
const STR_SEND = T.direct;
const STR_OUT = T.khatam + 18;

const truckX = (f: number) => {
  const K: Pt[] = [
    [-1e9, -340],
    [T.internet, -340],
    [T.internet + 30, 150],
    [segFrom(2) + 2, 150],
    [segFrom(2) + 32, -340],
    [segFrom(3) + 4, -340],
    [segFrom(3) + 34, 150],
    [TRUCK_LEAVE4, 150],
    [TRUCK_LEAVE4 + 30, -340],
  ];
  for (let i = K.length - 1; i >= 0; i--) {
    if (f >= K[i][0]) {
      if (i === K.length - 1) return {x: K[i][1], v: 0};
      const [f0, x0] = K[i];
      const [f1, x1] = K[i + 1];
      const u = ease(Math.min(1, (f - f0) / Math.max(1, f1 - f0)));
      return {x: x0 + (x1 - x0) * u, v: Math.sign(x1 - x0) * (u > 0 && u < 1 ? 1 : 0)};
    }
  }
  return {x: -340, v: 0};
};

const pcMood = (k: number, f: number): PcMood => {
  if (f < T.computers) return 'sleep';
  if (f < T.updates) return 'happy';
  if (f < segFrom(2)) return 'alert';
  if (f >= T.danger && f < segFrom(3)) return 'alert';
  if (f >= T.direct && f < T.khatam) return 'alert';
  if (k === 1 && f >= T.deliver && f < segFrom(4)) return 'proud';
  if (k === 0 && f >= S4_SHIELD && f < T.direct) return 'proud';
  if (f >= T.khatam + 4) return 'proud';
  return 'happy';
};

// ------------------------------------------------------------------ persistent hospital layer (segments 1–4)
const Spotlight: React.FC<{a: number; b: number}> = ({a, b}) => {
  const frame = useCurrentFrame();
  const o = prog(frame, a, 10) * (1 - prog(frame, b, 10));
  if (o <= 0) return null;
  const {x0, x1, top, slab} = HB;
  return (
    <FullSvg>
      <path d={`M0,0 H1080 V1920 H0 Z M${x0 + 10},${top - 6} H${x1 - 10} V${slab + 6} H${x0 + 10} Z`} fillRule="evenodd" fill="rgba(26,18,40,0.55)" opacity={o} />
      <rect x={x0 + 10} y={top - 6} width={x1 - x0 - 20} height={slab - top + 12} rx={16} fill="none" stroke={YELLOW} strokeWidth={8} strokeDasharray="20 14" strokeDashoffset={-frame * 2} opacity={o} />
    </FullSvg>
  );
};

const HospitalLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const end = segFrom(5) + 12;
  if (frame >= end) return null;
  const doorOpen =
    frame < T.band ? prog(frame, T.internet + 10, 10) * (1 - prog(frame, T.band, 4)) : frame < segFrom(2) ? 0 : prog(frame, T.opens, 12);
  const lockGlow = Math.max(bump(frame, T.priv, 50), bump(frame, T.band, 40));
  const tr = truckX(frame);
  const shieldK = (k: number) => (k === 1 ? springAt(frame, T.deliver, 10) : k === 0 ? springAt(frame, S4_SHIELD, 10) : 0);
  const bar = (k: number) => (k === 1 && frame >= S3.toPc && frame < T.deliver + 10 ? prog(frame, S3.toPc + 10, 20) : k === 0 && frame >= S4.toPc && frame < S4_SHIELD + 10 ? prog(frame, S4.toPc + 6, 14) : undefined);
  const stamp = Math.max(bump(frame, S3.stamp, 16), bump(frame, S4.stamp, 12));
  const no = frame >= T.natNo && frame < T.khatam + 8 ? 1 : 0;
  // stranger windows
  const strX = frame < STR_OUT ? interpolate(frame, [STR_IN, STR_IN + 24], [-90, 215], clamp) : interpolate(frame, [STR_OUT, STR_OUT + 26], [215, -120], clamp);
  return (
    <AbsoluteFill>
      <HospitalWorld doorOpen={doorOpen} lockGlow={lockGlow} />
      <FullSvg>
        {PCS.map((x, k) => (
          <Pc key={k} x={x} y={PC_Y} w={118} seed={k * 3} mood={pcMood(k, frame)} shield={shieldK(k)} bar={bar(k)} />
        ))}
        {frame >= T.nat ? <NatBooth x={NAT_X} y={HB.ground} s={0.88} enter={T.nat} mood={no ? 'no' : 'ok'} stamp={stamp} no={no} /> : null}
        <Truck x={tr.x} y={TRUCK_GROUND} s={0.9} mirror={tr.v < 0} spin={tr.v !== 0 ? 1.5 : 0} honk={Math.max(bump(frame, T.internet + 28, 16), bump(frame, T.saman, 20), bump(frame, segFrom(3) + 34, 16))} />
      </FullSvg>
      {frame >= T.server ? <ServerBot x={540} y={HB.ground - 8} w={112} enter={T.server} seed={2} color="#FF8A3D" mood={frame >= T.danger && frame < segFrom(3) ? 'shocked' : 'happy'} /> : null}
      {/* floor tags */}
      <Pill at={T.records} x={770} y={612} bg="#fff" size={28} rot={-1}>
        Records room 📁
      </Pill>
      <Pill at={T.pubsub} x={540} y={962} bg={MINT} size={28} rot={1}>
        Public subnet
      </Pill>
      <Pill at={T.privSub} x={455} y={612} bg={LILAC} size={28} rot={1}>
        Private subnet
      </Pill>
      {/* stranger */}
      <Stranger x={205} y={1400} s={0.5} enter={T.outside1} until={T.computers - 26} mood={frame >= T.paye ? 'dizzy' : 'sly'} knock={frame >= T.inside1 && frame < T.paye ? 1 : 0} />
      <Stranger x={215} y={1400} s={0.5} enter={T.records2 - 4} until={segFrom(3) - 6} mood="sly" knock={frame >= T.danger ? 1 : 0} />
      {frame >= STR_IN - 2 && frame < STR_OUT + 30 ? <Stranger x={strX} y={1400} s={0.5} mood={frame >= T.khatam ? 'sad' : 'sly'} letter={frame < STR_SEND} mirror={frame >= STR_OUT} /> : null}
      <Spotlight a={T.records} b={T.computers - 4} />
    </AbsoluteFill>
  );
};

/** Rekha and Imran in front of the hospital for segments 1–4. */
const CastLayer: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= segFrom(5) + 4) return null;
  const out = segFrom(5) - 6;
  const rMood = (() => {
    if (frame >= T.outside1 && frame < T.computers) return frame >= T.paye ? 'proud' : 'alarmed';
    if (frame >= T.to1 && frame < segFrom(2)) return 'worried';
    if (frame >= T.danger && frame < segFrom(3)) return 'alarmed';
    if (frame >= T.deliver && frame < segFrom(4)) return 'proud';
    if (frame >= T.direct && frame < T.khatam) return 'worried';
    if (frame >= T.khatam) return 'proud';
    return 'calm';
  })();
  const stop = Math.max(springAt(frame, T.outside1, 10) * (1 - springAt(frame, T.computers - 10, 12)), springAt(frame, T.direct, 10) * (1 - springAt(frame, T.khatam + 6, 12)));
  const iMood = (() => {
    if (frame >= T.updates && frame < segFrom(2)) return 'nervous';
    if (frame >= T.danger && frame < segFrom(3)) return 'shock';
    return 'happy';
  })();
  const pointI = Math.max(springAt(frame, T.igw, 10) * (1 - springAt(frame, T.pubsub, 10)), springAt(frame, T.nat, 10) * (1 - springAt(frame, T.route, 10)), springAt(frame, T.matlab, 10) * (1 - springAt(frame, out - 30, 10)));
  const thumbs = Math.max(springAt(frame, T.deliver, 10) * (1 - springAt(frame, segFrom(4), 10)), springAt(frame, S4_SHIELD, 10) * (1 - springAt(frame, T.stranger, 10)));
  return (
    <>
      <Rekha x={235} y={1880} s={0.72} enter={4} until={out} mood={rMood} clip={stop < 0.05} tick={frame >= T.says && frame < T.jao + 10} stop={stop} look="right" />
      <Imran x={850} y={1880} s={0.72} enter={T.computers} until={out} kit={frame < segFrom(2)} mood={iMood} point={pointI} thumbs={thumbs} look="left" talk={[[T.vpc, T.opens], [T.nat, T.putPub + 30], [T.matlab, T.outsider + 20]]} />
    </>
  );
};

// ------------------------------------------------------------------ 1. Hook
const Folder: React.FC<{x: number; y: number; c: string; r: number}> = ({x, y, c, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-30,-20 L-10,-20 L-4,-28 L30,-28 L30,22 L-30,22 Z" fill={c} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-22} y={-14} width={44} height={10} rx={3} fill="#fff" opacity={0.7} />
  </g>
);

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Segment n={1}>
      <Pill at={T.records} until={T.patients - 2} y={300} bg="#fff" size={56} rot={-2}>
        Hospital records room
      </Pill>
      <Pill at={T.patients} until={T.priv - 2} y={300} bg={SKYB} size={56} rot={2}>
        All patient data 📁
      </Pill>
      <Pill at={T.priv} until={T.week - 2} y={300} bg={CORAL} size={66} rot={-2}>
        PRIVATE 🔒
      </Pill>
      <Pill at={T.outside1 + 6} until={T.computers - 6} y={420} bg="#fff" size={40} rot={2}>
        No outsiders inside ✋
      </Pill>
      <FullSvg>
        {[0, 1, 2, 3].map((i) => (
          <Trip key={i} pts={[[235, 1450], [300 + i * 30, 1100], [i % 2 ? 420 : 340, 700 + (i % 2) * 40]]} a={T.patients + i * 6} d={22} render={(x, y, t) => <Folder x={x} y={y} c={['#FF7B72', '#FFD84A', '#7CE0A3', '#8FD3FF'][i]} r={t * 360} />} />
        ))}
        <Mark x={300} y={690} at={T.paye} r={52} until={T.computers - 6} />
      </FullSvg>
      <Pill at={T.week} until={T.to1 - 4} y={300} bg={MINT} size={46} rot={-1}>
        Every week: security updates 🛡️
      </Pill>
      <Bubble at={T.updates + 4} until={T.to1 - 2} x={600} y={1330} tail={0.75} size={40}>
        Updates due! 🛠️
      </Bubble>
      <Pill at={T.internet} until={T.to1 - 4} x={300} y={1080} bg={YELLOW} size={32} rot={-3}>
        from the internet 🌐
      </Pill>
      <Title
        y={282}
        size={82}
        until={T.aws1 - 2}
        lines={[
          {text: 'Door shut 🔒', at: T.door1},
          {text: '...but updates in? 📦', at: T.saman, color: YELLOW},
        ]}
      />
      <Pill at={T.aws1} y={330} bg={YELLOW} size={60} rot={-2}>
        How does AWS do it? 🤔
      </Pill>
      <FullSvg>
        <Trip pts={[[150, 1260], [240, 1180], [292, 1230]]} a={T.saman + 4} d={14} hold={T.aws1 - T.saman + 40} render={(x, y) => <Parcel x={x - bump((frame - T.saman - 18) % 24, 0, 14) * 26} y={y} s={1.1} />} />
      </FullSvg>
      <Sparkles at={T.computers} x={720} y={760} r={170} n={8} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 2. Internet Gateway
const PubGlow: React.FC<{a: number; b: number; color: string; floor: 'pub' | 'priv'}> = ({a, b, color, floor}) => {
  const frame = useCurrentFrame();
  const o = prog(frame, a, 8) * (1 - prog(frame, b, 8));
  if (o <= 0) return null;
  const y0 = floor === 'pub' ? HB.slab2 : HB.top + 10;
  const y1 = floor === 'pub' ? HB.ground : HB.slab;
  return <rect x={HB.x0 + 18} y={y0} width={HB.x1 - HB.x0 - 36} height={y1 - y0} fill={color} opacity={o * (0.22 + 0.1 * Math.sin(frame / 5))} />;
};

const InternetGateway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  return (
    <Segment n={2}>
      <FullSvg>
        <PubGlow a={T.pubsub} b={T.website} color={YELLOW} floor="pub" />
        <PubGlow a={T.records2} b={segFrom(3)} color="#FF4B5C" floor="priv" />
        {frame >= T.vpc ? (
          <rect x={222} y={492} width={786} height={846} rx={30} fill="none" stroke="#3D7BFF" strokeWidth={9} strokeDasharray="26 16" strokeDashoffset={-frame * 1.5} opacity={prog(frame, T.vpc, 10)} />
        ) : null}
        {frame >= T.both ? <ArrowBadge x={300} y={1048} kind="two" s={squash(frame, T.both)[0]} color={YELLOW} /> : null}
        <Mark x={610} y={1120} at={T.website + 4} ok r={34} until={T.records2} />
        <Mark x={300} y={690} at={T.danger} r={50} />
        <Route d="M260,1180 Q320,900 300,700" at={T.records2 + 2} color={CORAL} w={7} />
      </FullSvg>
      <Pill at={a + 2} until={T.vpc - 2} y={300} bg="#fff" size={52} rot={-2}>
        Part 1 recap ⏪
      </Pill>
      <Pill at={T.vpc} until={T.igw - 2} y={300} bg={SKYB} size={56} rot={2}>
        VPC = the building 🏥
      </Pill>
      <Pill at={T.vpc + 6} until={segFrom(3)} x={150} y={470} bg="#3D7BFF" color="#fff" size={32} rot={-3}>
        VPC
      </Pill>
      <Pill at={T.igw} until={T.pubsub - 2} y={300} bg={YELLOW} size={52} rot={-2}>
        Internet Gateway = main door
      </Pill>
      <Pill at={T.both + 4} until={T.pubsub - 2} y={410} bg="#fff" size={42} rot={2}>
        opens both ways ⇄
      </Pill>
      <Pill at={T.pubsub} until={T.goOut - 2} y={300} bg={MINT} size={52} rot={-1}>
        Public subnet = ground floor
      </Pill>
      <Pill at={T.server + 4} until={segFrom(3)} x={540} y={1030} bg="#fff" size={28} rot={-2}>
        Website 🌐
      </Pill>
      <Pill at={T.ip} until={segFrom(3)} x={540} y={1086} bg={YELLOW} size={28} rot={2}>
        Public IP
      </Pill>
      <Pill at={T.goOut} until={T.website - 2} y={300} bg="#fff" size={50} rot={-2}>
        Server → out ✓
      </Pill>
      <Pill at={T.comeIn} until={T.website - 2} y={404} bg="#fff" size={50} rot={2}>
        Outsiders → in ✓
      </Pill>
      <Flow from={[[540, 1200]]} to={[[120, 1250]]} start={T.goOut} end={T.records2} per={3} period={34} color={YELLOW} r={12} arc={40} />
      <Flow from={[[100, 1260]]} to={[[530, 1210]]} start={T.comeIn} end={T.records2} per={3} period={34} color={MINT} r={12} arc={50} />
      <Pill at={T.website} until={T.records2 - 2} y={300} bg={MINT} size={56} rot={-2}>
        Website: great ✓
      </Pill>
      <Pill at={T.records2} y={300} bg={CORAL} size={52} rot={2}>
        Records room: dangerous ✗
      </Pill>
      <Bubble at={T.danger + 2} x={70} y={1330} tail={0.3} size={40}>
        Not for records! 😰
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 3. NAT Gateway
const RouteTable: React.FC = () => {
  const frame = useCurrentFrame();
  const hot = frame >= NAT_GO;
  return (
    <Card at={T.route} until={T.request - 4} x={110} y={282} w={860} bg="#2B2D6B" style={{padding: '14px 30px 20px'}}>
      <div style={txt(38, YELLOW)}>📋 Private subnet route table</div>
      <Line at={T.says} style={{...txt(42, '#fff'), marginTop: 12, whiteSpace: 'nowrap'}}>
        10.0.0.0/16 → local
      </Line>
      <Line
        at={T.inet3}
        style={{...txt(42, '#fff'), marginTop: 8, whiteSpace: 'nowrap', background: hot ? 'rgba(255,216,74,0.25)' : 'transparent', borderRadius: 14, padding: '2px 10px', marginLeft: -10, border: hot ? `3px solid ${YELLOW}` : '3px solid transparent'}}
      >
        0.0.0.0/0 → <span style={{color: hot ? YELLOW : '#fff'}}>NAT Gateway</span>
      </Line>
    </Card>
  );
};

const NatGateway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const stamped = frame >= S3.stamp + 8;
  return (
    <Segment n={3}>
      <FullSvg>
        <PubGlow a={T.putPub} b={T.privSub} color={YELLOW} floor="pub" />
        <PubGlow a={T.privSub} b={T.route + 10} color={LILAC} floor="priv" />
        <Route d={`M${PCS[1]},${PC_Y - 60} Q620,980 ${NATW[0] - 30},${NATW[1] - 10}`} at={NAT_GO} until={T.request - 6} />
        <Trip pts={PC_DOWN(1)} a={S3.up} d={30} hold={0} render={(x, y) => <Letter x={x} y={y} tag="from 10.0.2.15" tagBg={LILAC} />} />
        <Trip pts={[NATW, NATW]} a={S3.up + 30} d={S3.outA - S3.up - 30} render={(x, y) => <Letter x={x} y={y - 10} tag={stamped ? 'from NAT IP' : 'from 10.0.2.15'} tagBg={stamped ? YELLOW : LILAC} seal={stamped ? '#3BC47A' : '#E8243C'} />} />
        <Trip pts={NAT_OUT} a={S3.outA} d={T.reply - S3.outA - 4} render={(x, y) => <Letter x={x} y={y} tag="from NAT IP" tagBg={YELLOW} seal="#3BC47A" />} />
        <Trip pts={[...NAT_OUT].reverse()} a={S3.back} d={24} render={(x, y) => <Parcel x={x} y={y} s={1.1} />} />
        <Trip pts={[...PC_DOWN(1)].reverse()} a={S3.toPc} d={26} render={(x, y) => <Parcel x={x} y={y} s={1.1} />} />
        <Mark x={PCS[1] + 80} y={PC_Y - 150} at={T.deliver} ok r={34} />
      </FullSvg>
      <Pill at={a + 6} until={T.nat - 2} y={300} bg="#fff" size={52} rot={-2}>
        So, a new helper… ✨
      </Pill>
      <Pill at={T.nat} until={T.putPub - 2} y={300} bg={YELLOW} size={66} rot={-2}>
        NAT Gateway 📮
      </Pill>
      <Sparkles at={T.nat + 2} x={NAT_X} y={1150} r={170} n={9} />
      <Pill at={T.putPub} until={T.route - 2} y={300} bg={MINT} size={50} rot={2}>
        lives in the Public subnet
      </Pill>
      <RouteTable />
      <Pill at={T.request} until={T.apne - 2} y={300} bg="#fff" size={48} rot={-2}>
        Private PC → NAT 📨
      </Pill>
      <Pill at={T.apne} until={T.reply - 2} y={300} bg={YELLOW} size={48} rot={2}>
        NAT sends it with its own IP 🏷️
      </Pill>
      <Pill at={T.reply} y={300} bg={MINT} size={48} rot={-2}>
        Reply → the right PC ✓
      </Pill>
      <Sparkles at={T.deliver} x={PCS[1]} y={PC_Y - 80} r={140} n={8} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 4. Out yes, in no
const OutInNo: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  return (
    <Segment n={4}>
      <Pill at={a + 4} until={T.matlab - 2} x={320} y={300} bg={MINT} size={56} rot={-3}>
        OUT ✓
      </Pill>
      <Pill at={T.diff} until={T.matlab - 2} x={760} y={300} bg={CORAL} size={56} rot={3}>
        IN ✗
      </Pill>
      <FullSvg>
        <Trip pts={PC_DOWN(0)} a={S4.up} d={24} render={(x, y) => <Letter x={x} y={y} tag="get update" tagBg={MINT} />} />
        <Trip pts={[NATW, NATW]} a={S4.up + 24} d={S4.outA - S4.up - 24} render={(x, y) => <Letter x={x} y={y - 10} tag="from NAT IP" tagBg={YELLOW} seal="#3BC47A" />} />
        <Trip pts={NAT_OUT} a={S4.outA} d={S4.back - S4.outA - 2} render={(x, y) => <Letter x={x} y={y} tag="from NAT IP" tagBg={YELLOW} seal="#3BC47A" />} />
        <Trip pts={[...NAT_OUT].reverse()} a={S4.back} d={20} render={(x, y) => <Parcel x={x} y={y} s={1.1} />} />
        <Trip pts={[...PC_DOWN(0)].reverse()} a={S4.toPc} d={20} render={(x, y) => <Parcel x={x} y={y} s={1.1} />} />
        <Mark x={PCS[0] + 80} y={PC_Y - 150} at={S4_SHIELD} ok r={34} until={T.direct} />
        {/* the stranger's unsolicited request */}
        <Route d="M240,1170 Q420,1000 760,1150" at={T.direct - 4} until={T.khatam} color={CORAL} w={6} />
        <Trip pts={IN_PATH} a={STR_SEND} d={T.natNo - STR_SEND + 4} hold={T.khatam - T.natNo + 2} render={(x, y) => <Letter x={x} y={y - (frame > T.natNo + 4 ? 10 : 0)} tag="to: records PC" tagBg={CORAL} seal="#6F6A8E" />} />
        <Mark x={NATW[0] - 10} y={NATW[1] - 40} at={T.request4} r={46} until={T.matlab} />
      </FullSvg>
      <Poof at={T.khatam} x={NATW[0] - 10} y={NATW[1] - 20} />
      <Pill at={S4.up} until={T.stranger - 4} y={420} bg="#fff" size={42} rot={-2}>
        PC starts it → update ✓
      </Pill>
      <Pill at={T.stranger} until={T.natNo - 2} y={420} bg="#fff" size={42} rot={2}>
        Stranger → straight to the PC?
      </Pill>
      <Pill at={T.natNo} until={T.request4 - 2} y={420} bg={YELLOW} size={42} rot={-2}>
        NAT: “Who are you?” 🤨
      </Pill>
      <Pill at={T.request4} until={T.matlab - 2} y={420} bg={CORAL} size={46} rot={2}>
        Request dropped ✗
      </Pill>
      <Bubble at={T.direct + 2} until={T.khatam + 4} x={70} y={1330} tail={0.3} size={40}>
        Not so fast! ✋
      </Bubble>
      <Card at={T.matlab} x={110} y={282} w={860} bg="#fff" style={{padding: '18px 26px', textAlign: 'center'}}>
        <div style={txt(46)}>Only the private server</div>
        <div style={{...txt(46, '#1E9E58'), marginTop: 6}}>can start the conversation ✓</div>
        <Line at={T.outsider} style={{...txt(40, '#E8243C'), marginTop: 10, transformOrigin: '50% 50%'}}>
          Outsider can’t ✗
        </Line>
      </Card>
      <Sparkles at={T.shuru} x={PCS[1]} y={PC_Y - 90} r={150} n={8} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 5. One NAT per AZ
const W5 = {top: 650, slab: 904, slab2: 926, ground: 1262};
const WINGS = [110, 570];
const WW = 400;
const wingNat = (i: number): Pt => [WINGS[i] + WW / 2, W5.ground - 92];
const wingPc = (i: number, k: number): Pt => [WINGS[i] + 110 + k * 180, W5.slab - 18];

const Wing: React.FC<{i: number; fall: number; natEnter?: number; natOff?: number; pcMoods: PcMood[]}> = ({i, fall, natEnter, natOff = 0, pcMoods}) => {
  const frame = useCurrentFrame();
  const x = WINGS[i];
  const cx = x + WW / 2;
  const shake = fall > 0 && fall < 0.25 ? Math.sin(frame * 2.5) * 6 : 0;
  const drop = Math.max(0, fall - 0.2) / 0.8;
  return (
    <g transform={`translate(${cx + shake} ${W5.ground}) rotate(${drop * 9}) translate(${-cx} ${-W5.ground + drop * 150})`}>
      <rect x={x - 12} y={W5.top - 36} width={WW + 24} height={40} rx={8} fill={i ? '#8FD3FF' : '#FFB938'} stroke={OUT} strokeWidth={SW} />
      <rect x={x} y={W5.top} width={WW} height={W5.ground - W5.top} fill="#F4EEF8" stroke={OUT} strokeWidth={SW} />
      <rect x={x + 14} y={W5.top + 10} width={WW - 28} height={W5.slab - W5.top - 10} fill="#E3EEFF" stroke={OUT} strokeWidth={4} />
      <rect x={x + 14} y={W5.slab2} width={WW - 28} height={W5.ground - W5.slab2} fill="#FFF1D9" stroke={OUT} strokeWidth={4} />
      <rect x={x} y={W5.slab} width={WW} height={W5.slab2 - W5.slab} fill="#B8AFC9" stroke={OUT} strokeWidth={5} />
      <rect x={x + 40} y={W5.slab - 34} width={WW - 80} height={14} rx={5} fill="#C98B5E" stroke={OUT} strokeWidth={4} />
      {[0, 1].map((k) => (
        <Pc key={k} x={wingPc(i, k)[0]} y={W5.slab - 34} w={100} seed={i * 2 + k} mood={pcMoods[k]} />
      ))}
      {natEnter !== undefined && frame >= natEnter ? <NatBooth x={cx} y={W5.ground} s={0.56} enter={natEnter} off={natOff} mood={natOff > 0.5 ? 'off' : 'ok'} label={false} /> : null}
      {fall > 0.2 ? (
        <g opacity={Math.min(1, drop * 2)}>
          <rect x={x} y={W5.top - 36} width={WW} height={W5.ground - W5.top + 36} fill="#5E5873" opacity={0.45} />
          <path d={`M${x + 120},${W5.top} L${x + 160},${W5.top + 120} L${x + 120},${W5.top + 200} L${x + 180},${W5.top + 330} M${x + 300},${W5.ground} L${x + 270},${W5.ground - 140} L${x + 320},${W5.ground - 230}`} stroke={OUT} strokeWidth={7} fill="none" strokeLinejoin="round" />
        </g>
      ) : null}
    </g>
  );
};

const ZoneScene: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const natSay = at('NAT', 5);
  const az = at('Availability', 5);
  const falls = at('गिरा', 5);
  const other = at('दूसरे', 5);
  const noUpd = at('नहीं', 5);
  const fix = at('इसलिए', 5);
  const every = at('हर', 5);
  const natB = at('अपना', 5);
  const free = at('free', 5);
  const hour = at('घंटे', 5);
  const gbs = at('GB', 5);
  const fallA = frame < fix ? prog(frame, falls - 10, 24) : 1 - springAt(frame, fix + 4, 12);
  const down = frame >= falls + 6 && frame < fix + 10;
  const aMoods: PcMood[] = down ? ['off', 'off'] : ['happy', 'happy'];
  const bMoods: PcMood[] = frame >= other && frame < natB + 6 ? ['sad', 'sad'] : frame >= natB + 6 ? ['proud', 'proud'] : ['happy', 'happy'];
  const shared = frame < natB + 6;
  const lineFor = (i: number, k: number) => {
    const p = wingPc(i, k);
    const n = shared ? wingNat(0) : wingNat(i);
    return `M${p[0]},${p[1] - 70} Q${(p[0] + n[0]) / 2},${(p[1] + n[1]) / 2 - 40} ${n[0]},${n[1]}`;
  };
  const broken = (i: number) => down && (shared || i === 0);
  const meterRupee = Math.floor(Math.max(0, frame - hour) * 0.9);
  return (
    <Segment n={5}>
      <FullSvg>
        {[0, 1].map((i) => (
          <Wing key={i} i={i} fall={i === 0 ? fallA : 0} natEnter={i === 0 ? a + 4 : natB + 2} natOff={i === 0 ? (down ? 1 : 0) : 0} pcMoods={i === 0 ? aMoods : bMoods} />
        ))}
        {[0, 1].map((i) =>
          [0, 1].map((k) => {
            if (i === 0 && down) return null;
            return <path key={`${i}${k}`} d={lineFor(i, k)} stroke={broken(i) ? '#8C8399' : YELLOW} strokeWidth={7} fill="none" strokeDasharray={broken(i) ? '6 18' : '18 12'} strokeDashoffset={-frame * 2} strokeLinecap="round" opacity={0.95} />;
          }),
        )}
        {[0, 1].map((k) => (
          <Mark key={k} x={(wingPc(1, k)[0] + wingNat(0)[0]) / 2 + 40} y={1010 + k * 40} at={noUpd + k * 3} r={30} until={fix + 6} />
        ))}
        <Mark x={WINGS[1] + WW / 2 + 120} y={W5.ground - 230} at={natB + 10} ok r={32} />
      </FullSvg>
      <Flow from={shared ? [wingPc(0, 0), wingPc(0, 1), wingPc(1, 0), wingPc(1, 1)].map((p) => [p[0], p[1] - 70] as Pt) : []} to={[wingNat(0)]} start={a + 6} end={falls} per={2} period={30} color={MINT} r={10} arc={30} />
      <Flow from={[wingPc(0, 0), wingPc(0, 1)].map((p) => [p[0], p[1] - 70] as Pt)} to={[wingNat(0)]} start={natB + 12} per={2} period={30} color={MINT} r={10} arc={30} />
      <Flow from={[wingPc(1, 0), wingPc(1, 1)].map((p) => [p[0], p[1] - 70] as Pt)} to={[wingNat(1)]} start={natB + 12} per={2} period={30} color={MINT} r={10} arc={30} />
      <Pill at={az} x={WINGS[0] + WW / 2} y={560} bg="#FFB938" size={30} rot={-2}>
        Availability Zone A
      </Pill>
      <Pill at={az + 6} x={WINGS[1] + WW / 2} y={560} bg={SKYB} size={30} rot={2}>
        Availability Zone B
      </Pill>
      <Pill at={a + 6} x={WINGS[0] + WW / 2} y={1006} bg={YELLOW} size={28} rot={-3}>
        NAT
      </Pill>
      <Pill at={natB + 6} x={WINGS[1] + WW / 2} y={1006} bg={YELLOW} size={28} rot={3}>
        NAT
      </Pill>
      <Pill at={a + 2} until={natSay - 2} y={300} bg="#fff" size={56} rot={-2}>
        One more thing ☝️
      </Pill>
      <Pill at={natSay} until={falls - 2} y={300} bg={YELLOW} size={48} rot={2}>
        NAT Gateway lives in ONE zone
      </Pill>
      <Pill at={falls} until={other - 2} y={300} bg={CORAL} size={56} rot={-2}>
        Zone A down 💥
      </Pill>
      <Poof at={falls + 4} x={WINGS[0] + WW / 2} y={1150} />
      <Pill at={other} until={fix - 2} y={300} bg={CORAL} size={46} rot={2}>
        Zone B stuck: no updates ✗
      </Pill>
      <Pill at={every} until={free - 2} y={300} bg={MINT} size={52} rot={-2}>
        One NAT Gateway per AZ ✓
      </Pill>
      <Sparkles at={natB + 4} x={WINGS[1] + WW / 2} y={1150} r={170} n={9} />
      <Card at={free} x={150} y={282} w={780} bg="#2B2D6B" style={{padding: '14px 28px 18px', textAlign: 'center'}}>
        <div style={txt(44, YELLOW)}>Not free 💸</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 22, marginTop: 10}}>
          <Line at={hour} style={{...txt(42, '#fff'), background: 'rgba(255,255,255,0.12)', borderRadius: 18, padding: '6px 18px'}}>
            ₹ per hour ⏱️
          </Line>
          <Line at={gbs} style={{...txt(42, '#fff'), background: 'rgba(255,255,255,0.12)', borderRadius: 18, padding: '6px 18px'}}>
            + ₹ per GB 📦
          </Line>
        </div>
        {frame >= hour ? <div style={{...txt(34, MINT), marginTop: 10, fontVariantNumeric: 'tabular-nums'}}>meter: ₹ {meterRupee.toString().padStart(4, '0')}</div> : null}
      </Card>
      <Imran x={230} y={1880} s={0.7} enter={a + 6} mood={down ? 'shock' : frame >= natB ? 'happy' : 'explain'} kit look="right" cheer={springAt(frame, natB + 8, 10) * (1 - springAt(frame, free, 10))} />
      <Rekha x={860} y={1880} s={0.7} enter={a + 10} mood={down ? 'alarmed' : frame >= natB + 6 ? 'proud' : 'calm'} clip tick={frame >= hour} look="left" />
    </Segment>
  );
};

// ------------------------------------------------------------------ 6. Takeaway
const DoorIcon: React.FC = () => (
  <svg width={170} height={190} viewBox="-85 -170 170 190">
    <path d="M-60,10 L-60,-100 Q-60,-160 0,-160 Q60,-160 60,-100 L60,10 Z" fill="#4A3A5E" stroke={OUT} strokeWidth={6} />
    <path d="M-46,10 L-46,-98 Q-46,-146 0,-146 L0,10 Z" fill="#8A5A3C" stroke={OUT} strokeWidth={4} />
    <path d="M46,10 L46,-98 Q46,-146 0,-146 L0,10 Z" fill="#8A5A3C" stroke={OUT} strokeWidth={4} />
    <ArrowBadge x={0} y={-60} kind="two" s={0.8} color={YELLOW} />
  </svg>
);

const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const exam = at('exam', 6);
  const igw = at('Internet', 6);
  const both = at('दोनों', 6);
  const pub = at('public', 6);
  const nat = at('NAT', 6);
  const only = at('सिर्फ़', 6);
  const priv = at('private', 6);
  const pub2 = (() => {
    const ws = data.words.filter((w) => w.seg === 6 && w.t.includes('public'));
    return Math.round(ws[1].s * 30);
  })();
  const zone = at('zone', 6);
  const row: React.CSSProperties = {...txt(42), marginTop: 10, whiteSpace: 'nowrap'};
  return (
    <Segment n={6}>
      <Pill at={a + 2} y={285} bg={YELLOW} size={58} rot={-2}>
        SAA-C03 pattern 📝
      </Pill>
      <Pill at={exam} until={igw - 2} y={410} bg="#fff" size={38} rot={1}>
        AWS Solutions Architect exam
      </Pill>
      <Card at={igw} x={90} y={420} w={900} bg="#FFF8E7" style={{padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 20}}>
        <DoorIcon />
        <div>
          <div style={txt(52, '#3D4BCB')}>Internet Gateway</div>
          <Line at={both} style={row}>
            ⇄ two-way door
          </Line>
          <Line at={pub} style={row}>
            🟢 for Public subnets
          </Line>
        </div>
      </Card>
      <Card at={nat} x={90} y={720} w={900} bg="#EFFFF4" style={{padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 20}}>
        <svg width={170} height={230} viewBox="-100 -260 200 270">
          <NatBooth x={0} y={0} s={0.6} label={false} stamp={bump(frame, nat + 10, 14)} />
          <ArrowBadge x={0} y={-235} kind="out" s={0.75} color={MINT} />
        </svg>
        <div>
          <div style={txt(52, '#1E7A45')}>NAT Gateway</div>
          <Line at={only} style={row}>
            → outbound only
          </Line>
          <Line at={priv} style={row}>
            🔒 for Private subnets
          </Line>
          <Line at={pub2} style={row}>
            🏠 sits in a Public subnet
          </Line>
          <Line at={zone} style={{...row, color: '#E8243C'}}>
            ✌️ one per AZ
          </Line>
        </div>
      </Card>
      <Sparkles at={zone + 4} x={540} y={1060} r={200} n={9} />
      <Rekha x={250} y={1880} s={0.72} enter={a + 6} mood={frame >= zone ? 'proud' : 'calm'} clip tick={frame >= both} look="right" />
      <Imran x={840} y={1880} s={0.72} enter={a + 12} mood="happy" thumbs={springAt(frame, zone, 10)} look="left" />
    </Segment>
  );
};

// ------------------------------------------------------------------ 7. CTA
const Outro: React.FC = () => {
  const a = segFrom(7);
  return (
    <Segment n={7}>
      <Rekha x={390} y={1800} s={0.5} enter={a + 8} wave mood="proud" />
      <Imran x={690} y={1800} s={0.5} enter={a + 14} wave mood="happy" />
    </Segment>
  );
};

// ------------------------------------------------------------------ backdrop for 5–7
const Campus: React.FC = () => (
  <AbsoluteFill>
    <svg width={1080} height={1920}>
      <defs>
        <linearGradient id="natSky5" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7FC8F8" />
          <stop offset="1" stopColor="#D8F1FF" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#natSky5)" />
      <rect x={0} y={W5.ground} width={1080} height={110} fill="#6E6A86" stroke={OUT} strokeWidth={5} />
      {Array.from({length: 7}).map((_, i) => (
        <rect key={i} x={i * 160} y={W5.ground + 50} width={80} height={10} rx={5} fill="#FFE45C" />
      ))}
      <rect x={0} y={W5.ground + 110} width={1080} height={1920} fill="#9FD9A0" />
      <rect x={0} y={W5.ground + 110} width={1080} height={26} fill="#D9D2E3" stroke={OUT} strokeWidth={4} />
    </svg>
  </AbsoluteFill>
);

const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const s5 = segFrom(5);
  const s6 = segFrom(6);
  const s7 = segFrom(7);
  const layers: {from: number; to: number; el: React.ReactNode}[] = [
    {from: s5, to: s6 + 12, el: <Campus />},
    {from: s6, to: s7 + 12, el: <HospitalWorld dim={0.82} internet={false} />},
    {
      from: s7,
      to: 1e9,
      el: (
        <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, #160F2E 0%, #24174D 55%, #3A2670 100%)'}}>
          <Stars n={30} />
        </AbsoluteFill>
      ),
    },
  ];
  return (
    <>
      {layers.map((l, i) => {
        if (frame < l.from || frame >= l.to) return null;
        return (
          <AbsoluteFill key={i} style={{opacity: prog(frame, l.from, 10)}}>
            {l.el}
          </AbsoluteFill>
        );
      })}
    </>
  );
};

export const ReelCqNatHi: React.FC = () => (
  <R.Shell series="AWS NETWORKING · #2" glow={[]} noHook>
    <HospitalLayer />
    <Backdrop />
    <Hook />
    <InternetGateway />
    <NatGateway />
    <OutInNo />
    <CastLayer />
    <ZoneScene />
    <Takeaway />
    <Outro />
    <div style={{position: 'absolute', left: 58, top: 180, width: 430, height: 54, borderRadius: 27, background: 'rgba(43,34,51,0.8)'}} />
    <R.Cta n={7} ask="When did your phone last update?" sub="AWS Networking series · Part 2" subAt="Networking" />
  </R.Shell>
);

// ------------------------------------------------------------------ cover
const outlined = (size: number, color = '#fff'): React.CSSProperties => ({...txt(size, color), WebkitTextStroke: `${Math.round(size / 9)}px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 ${size / 11}px 0 ${OUT}`});

export const ReelCqNatCover: React.FC = () => (
  <AbsoluteFill>
    <HospitalWorld lockGlow={0.8} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {PCS.map((x, k) => (
        <Pc key={k} x={x} y={PC_Y} w={118} seed={k} mood="alert" />
      ))}
      <NatBooth x={NAT_X} y={HB.ground} s={0.88} />
      <Truck x={150} y={TRUCK_GROUND} s={0.9} spin={0} />
      <Parcel x={240} y={1230} s={1.2} rot={-8} />
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(43,34,51,0.7) 0%, rgba(43,34,51,0.55) 32%, transparent 44%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
      <div style={outlined(124)}>Door shut,</div>
      <div style={outlined(124, YELLOW)}>but updates in?</div>
      <div style={{display: 'inline-block', marginTop: 26, transform: 'rotate(-3deg)', background: YELLOW, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '12px 50px', boxShadow: `0 12px 0 ${OUT}`, ...txt(72), fontStyle: 'italic'}}>Out yes, in no? 🤔</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 740, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '8px 34px', ...txt(42), boxShadow: `0 8px 0 ${OUT}`}}>AWS Networking #2 · SAA-C03</div>
    </div>
    <Rekha x={250} y={1900} s={0.82} mood="worried" clip look="right" />
    <Imran x={830} y={1900} s={0.82} mood="nervous" kit look="left" />
  </AbsoluteFill>
);
