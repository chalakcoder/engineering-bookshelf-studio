import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD} from '../common';
import data from '../reel-cq-endpoint-hi.json';
import {bump, createReel, prog, springAt} from './kit';
import {Bubble, OUT, Pill, Poof, SW, Sparkles, Stopwatch, Title, squash} from './cartoon/Toon';
import {ServerBot, Stars} from './cartoon/Props';
import {Mark} from './cartoon/net/NatArt';
import {
  Ananya,
  BACK,
  Babu,
  COR_PTS_DDB,
  COR_PTS_S3,
  Coin,
  DDB_PT,
  FileTok,
  IGW,
  IN_SERVER,
  InteriorWorld,
  KIOSK_X,
  KIOSK_Y,
  Kiosk,
  MiniRider,
  ParkWorld,
  S3,
  SERVER,
  SVC_Y,
  ServiceHut,
} from './cartoon/net/EndpointArt';

/** Curiosity reel · AWS Networking #6 · VPC Endpoints (Gateway vs Interface). Cartoon style, new cast (Ananya + Babu) in a tech park. */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_ENDPOINT_FRAMES = R.FRAMES;

const YELLOW = '#FFD84A';
const MINT = '#7CE0A3';
const SKYB = '#8FD3FF';
const CORAL = '#FF7B72';
const LILAC = '#C9B5FF';
const CYAN = '#4FD8FF';

const txt = (size: number, color = OUT): React.CSSProperties => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.12});
const ease = (v: number) => v * v * (3 - 2 * v);

type Pt = [number, number];
/** k-th (0-based) word of segment `seg` containing `needle`. */
const nth = (needle: string, seg: number, k: number) => {
  const ws = data.words.filter((w) => w.seg === seg && w.t.includes(needle));
  if (!ws[k]) throw new Error(`word ${needle} #${k} not in segment ${seg}`);
  return Math.round(ws[k].s * 30);
};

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

/** Position from frame keyframes; null outside [first, last + hold]. */
const keyed = (f: number, K: [number, Pt][], hold = 0): Pt | null => {
  if (f < K[0][0] || f > K[K.length - 1][0] + hold) return null;
  for (let i = 0; i < K.length - 1; i++) {
    if (f <= K[i + 1][0]) {
      const u = ease((f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0]));
      return [K[i][1][0] + (K[i + 1][1][0] - K[i][1][0]) * u, K[i][1][1] + (K[i + 1][1][1] - K[i][1][1]) * u];
    }
  }
  return K[K.length - 1][1];
};

const FullSvg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>
    {children}
  </svg>
);

/** Dashed path that draws itself in. */
const Route: React.FC<{d: string; at: number; until?: number; color?: string; w?: number}> = ({d, at: a, until = 1e9, color = YELLOW, w = 8}) => {
  const frame = useCurrentFrame();
  if (frame < a || frame > until + 8) return null;
  const draw = prog(frame, a, 18);
  const o = 1 - prog(frame, until, 8);
  return (
    <g opacity={o}>
      <path d={d} stroke={OUT} strokeWidth={w + 6} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} />
      <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="18 14" strokeDashoffset={-frame * 2} opacity={draw > 0.98 ? 1 : 0} />
      <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`} opacity={draw > 0.98 ? 0 : 1} />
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

const Line: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, children, style}) => {
  const frame = useCurrentFrame();
  if (frame < a) return <div style={{...style, visibility: 'hidden'}}>{children}</div>;
  const [sx, sy] = squash(frame, a);
  return <div style={{...style, transform: `scale(${sx}, ${sy})`, transformOrigin: '0% 50%'}}>{children}</div>;
};

/** Numbered route badge. */
const Badge: React.FC<{x: number; y: number; n: string; at: number; until?: number; bg?: string}> = ({x, y, n, at: a, until, bg = YELLOW}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
      <circle r={26} fill={bg} stroke={OUT} strokeWidth={5} />
      <text x={0} y={11} textAnchor="middle" style={{fontFamily: HEAD, fontWeight: 700, fontSize: 32, fill: OUT}}>
        {n}
      </text>
    </g>
  );
};

// ------------------------------------------------------------------ timings
const T = {
  server1: at('server'),
  priv: at('private'),
  s3a: at('S3'),
  files: at('files'),
  s3b: nth('S3', 1, 1),
  aws1: at('AWS'),
  server2: nth('server', 1, 1),
  aws2: nth('AWS', 1, 1),
  think: at('[thoughtful]'),
  traffic: at('traffic'),
  bahar: at('बाहर'),
  bill: at('bill'),
  // 2
  setup: at('setup', 2),
  req: at('request', 2),
  nat2: at('NAT', 2),
  igw2: at('Internet', 2),
  pub2: at('public', 2),
  s3_2: at('S3', 2),
  jaise: at('जैसे', 2),
  bank: at('बैंक', 2),
  main: at('main', 2),
  sadak: at('सड़क', 2),
  usi: at('उसी', 2),
  wapas: at('वापस', 2),
  slow: at('धीमा', 2),
  nat2b: nth('NAT', 2, 1),
  gb: at('GB', 2),
  // 3
  hal: at('हल', 3),
  vpce: at('VPC', 3),
  park3: at('park', 3),
  cor3: at('corridor', 3),
  s3c: at('S3', 3),
  ddb: at('DynamoDB', 3),
  gw: at('Gateway', 3),
  route: at('route', 3),
  entry: at('entry', 3),
  s3go: nth('S3', 3, 1),
  isCor: nth('corridor', 3, 1),
  traffic3: at('Traffic', 3),
  network3: at('network', 3),
  achhi: at('अच्छी', 3),
  free: at('free', 3),
  // 4
  baki: at('बाक़ी', 4),
  secrets: at('Secrets', 4),
  sqs: at('SQS', 4),
  company: at('company', 4),
  iface: at('Interface', 4),
  plink: at('PrivateLink', 4),
  subnet4: at('subnet', 4),
  chhota: at('छोटा', 4),
  card: at('card', 4),
  privIp: at('private', 4),
  server4: at('Server', 4),
  bagal: at('बगल', 4),
  ghanta: at('घंटे', 4),
  // 5
  security: at('security', 5),
  epol: at('Endpoint', 5),
  cor5: at('corridor', 5),
  sirf: at('सिर्फ़', 5),
  company5: at('company', 5),
  khule: at('खुले', 5),
  bpol: nth('bucket', 5, 1),
  likho: at('लिखो', 5),
  sirf2: nth('सिर्फ़', 5, 1),
  ep5: at('endpoint', 5),
  requests: at('requests', 5),
  data5: at('Data', 5),
  // 6
  exam: at('exam', 6),
  priv6: at('private', 6),
  bina: at('बिना', 6),
  sasta: at('सस्ता', 6),
  gw6: at('Gateway', 6),
  baki6: at('बाक़ी', 6),
  if6: at('Interface', 6),
  nat6: at('NAT', 6),
  yahi: at('यही', 6),
};

// ------------------------------------------------------------------ trips (absolute frames)
const ROAD_LANE = 1234;
const DOOR: Pt = [220, 930];
const AT_NAT: Pt = [220, 1004];
const AT_S3: Pt = [842, 1084];
const TRIP_A: [number, Pt][] = [
  [T.req, SERVER],
  [T.req + 14, DOOR],
  [T.nat2 - 2, AT_NAT],
  [T.igw2 - 14, AT_NAT],
  [T.igw2 + 4, IGW],
  [T.pub2 - 4, [220, ROAD_LANE]],
  [T.s3_2 - 12, [842, ROAD_LANE]],
  [T.s3_2 - 2, BACK],
  [T.s3_2 + 10, AT_S3],
];
const TRIP_B: [number, Pt][] = [
  [T.main - 18, SERVER],
  [T.main - 6, DOOR],
  [T.main + 4, AT_NAT],
  [T.main + 16, IGW],
  [T.sadak - 4, [220, ROAD_LANE]],
  [T.usi - 2, [842, ROAD_LANE]],
  [T.wapas - 6, BACK],
  [T.wapas + 8, AT_S3],
];
const TRIP_C: [number, Pt][] = COR_PTS_S3.map((p, i) => [T.isCor - 6 + i * 8, p] as [number, Pt]);
const TRIP_D: [number, Pt][] = COR_PTS_DDB.map((p, i) => [T.traffic3 + 6 + i * 8, p] as [number, Pt]);

const meterAt = (f: number) => {
  const a = Math.max(0, Math.min(f, T.igw2 - 14) - (T.nat2 - 2)) * 1.2;
  const b = Math.max(0, Math.min(f, T.main + 10) - (T.main + 2)) * 1.2;
  const c = Math.max(0, Math.min(f, segFrom(3)) - T.nat2b) * 3.2;
  return a + b + c;
};

// ------------------------------------------------------------------ persistent park layer
const AwsBox: React.FC<{a: number; b: number; color?: string; label?: string}> = ({a, b, color = '#3D7BFF', label = 'AWS'}) => {
  const frame = useCurrentFrame();
  const o = prog(frame, a, 10) * (1 - prog(frame, b, 10));
  if (o <= 0) return null;
  return (
    <FullSvg>
      <rect x={30} y={486} width={1020} height={624} rx={30} fill="none" stroke={color} strokeWidth={10} strokeDasharray="28 16" strokeDashoffset={-frame * 1.6} opacity={o} />
      <g opacity={o} transform={`translate(700 490) rotate(-3)`}>
        <rect x={-80} y={-28} width={160} height={52} rx={26} fill={color} stroke={OUT} strokeWidth={5} />
        <text x={0} y={12} textAnchor="middle" style={{fontFamily: HEAD, fontWeight: 700, fontSize: label.length > 6 ? 22 : 32, fill: '#fff'}}>
          {label}
        </text>
      </g>
    </FullSvg>
  );
};

const ParkLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const s4 = segFrom(4);
  const s5 = segFrom(5);
  if (frame >= s4 + 14 && frame < s5 - 2) return null;
  if (frame >= segFrom(7) + 12) return null;
  const serverGlow = Math.max(bump(frame, T.server1, 60), bump(frame, T.req - 6, 26), bump(frame, T.server2, 30));
  const boothArm = Math.max(prog(frame, T.igw2 - 16, 8) * (1 - prog(frame, T.igw2 + 8, 8)), prog(frame, T.main, 4) * (1 - prog(frame, T.main + 18, 8)));
  const ticking = (frame >= T.nat2 - 2 && frame < T.igw2 - 14) || (frame >= T.main + 2 && frame < T.main + 10) || (frame >= T.nat2b && frame < segFrom(3));
  const jam = frame >= segFrom(2) && frame < segFrom(3) ? 1 : 0.3;
  const roadDim = Math.max(prog(frame, T.traffic3, 14) * (1 - prog(frame, segFrom(4), 10)), prog(frame, s5, 10));
  const gateGlow = Math.max(bump(frame, T.igw2 - 6, 40), bump(frame, T.main, 46));
  const backGlow = Math.max(bump(frame, T.s3_2 - 12, 30), bump(frame, T.usi - 6, 50));
  const corridor = frame >= T.park3 ? prog(frame, T.park3, 30) : 0;
  return (
    <AbsoluteFill>
      <ParkWorld
        serverGlow={serverGlow}
        meter={meterAt(frame)}
        meterHot={ticking ? 1 : 0}
        boothArm={boothArm}
        boothOff={frame >= T.traffic3 ? 1 : 0}
        jam={jam}
        roadDim={roadDim}
        gateGlow={gateGlow}
        backGlow={backGlow}
        corridor={corridor}
      />
      <AwsBox a={T.aws1} b={T.traffic} />
      <AwsBox a={T.traffic3} b={T.achhi} color="#1FA35A" label="AWS network" />
      <AwsBox a={T.data5} b={segFrom(6)} color="#1FA35A" label="AWS network" />
      <Pill at={T.priv} until={segFrom(6) - 4} x={220} y={606} bg={LILAC} size={28} rot={-2}>
        Private subnet
      </Pill>
      <Pill at={T.nat2} until={segFrom(6) - 4} x={500} y={1010} bg="#FFE9A0" size={24} rot={2}>
        Public subnet
      </Pill>
      <Pill at={T.igw2} until={segFrom(6) - 4} x={480} y={1084} bg={LILAC} size={24} rot={-2}>
        Internet Gateway
      </Pill>
      <Pill at={T.pub2} until={segFrom(6) - 4} x={540} y={1300} bg="#fff" size={28} rot={-1}>
        Public internet 🚗
      </Pill>
      <Pill at={T.gw} until={segFrom(6) - 4} x={500} y={722} bg={CYAN} size={26} rot={-3}>
        Gateway Endpoint
      </Pill>
    </AbsoluteFill>
  );
};

/** Travelling riders and tokens over the park (segments 1–5). */
const ParkTokens: React.FC = () => {
  const frame = useCurrentFrame();
  const rider = (K: [number, Pt][], hold: number, tag?: string, tagBg?: string, tired?: boolean, key?: string) => {
    const p = keyed(frame, K, hold);
    if (!p) return null;
    // pothole bounce on the road
    const onRoad = Math.abs(p[1] - ROAD_LANE) < 2;
    const hole = onRoad ? Math.max(bump(Math.abs(p[0] - 470), 0, 40), bump(Math.abs(p[0] - 650), 0, 40)) * 22 : 0;
    const next = keyed(frame + 1, K, hold) ?? p;
    return <MiniRider key={key} x={p[0]} y={p[1] - hole} s={0.95} mirror={next[0] < p[0] - 0.1} tag={tag} tagBg={tagBg} tired={tired} />;
  };
  return (
    <FullSvg>
      {/* segment 1: the question path */}
      <Route d="M220,850 L220,1234 L842,1234 L842,1084" at={T.bahar} until={segFrom(2) - 4} color={CORAL} w={7} />
      {frame >= T.bahar + 10 && frame < segFrom(2) - 2 ? (
        <g transform={`translate(540 ${1170 + Math.sin(frame / 6) * 6}) scale(${squash(frame, T.bahar + 10)[0]})`}>
          <circle r={34} fill="#fff" stroke={OUT} strokeWidth={5} />
          <text x={0} y={16} textAnchor="middle" style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, fill: '#E8243C'}}>
            ?
          </text>
        </g>
      ) : null}
      {[0, 1, 2, 3].map((i) =>
        frame >= T.files + i * 5 && frame < T.s3b ? <FileTok key={i} x={S3[0] - 90 + i * 60} y={830 - Math.abs(Math.sin((frame - T.files) / 6 + i)) * 40} c={[CORAL, YELLOW, MINT, SKYB][i]} rot={Math.sin(frame / 8 + i) * 12} /> : null,
      )}
      {/* segment 2: the long way */}
      <Route d="M220,850 L220,1234 L842,1234 L842,1084" at={T.req} until={segFrom(3) - 4} color={YELLOW} w={8} />
      <Badge x={140} y={1004} n="1" at={T.nat2} until={segFrom(3) - 4} />
      <Badge x={110} y={1112} n="2" at={T.igw2} until={segFrom(3) - 4} />
      <Badge x={330} y={1180} n="3" at={T.pub2} until={segFrom(3) - 4} />
      <Badge x={930} y={1090} n="4" at={T.s3_2} until={segFrom(3) - 4} bg={MINT} />
      {rider(TRIP_A, 14, 'GET file', '#fff', false, 'a')}
      {rider(TRIP_B, 16, undefined, undefined, true, 'b')}
      {/* NAT ₹ per GB: coins hop from the server to the booth */}
      {frame >= T.nat2b && frame < segFrom(3) - 4
        ? [0, 1, 2].map((i) => {
            const t = ((frame - T.nat2b + i * 10) % 30) / 30;
            const x = 220 + 80 * t;
            const y = 850 + 140 * t - Math.sin(t * Math.PI) * 60;
            return <Coin key={i} x={x} y={y} s={1.1} />;
          })
        : null}
      {/* segment 3: through the corridor */}
      {rider(TRIP_C, 20, 'GET file', MINT, false, 'c')}
      {rider(TRIP_D, 20, undefined, undefined, false, 'd')}
      {frame >= T.traffic3 + 50 && frame < segFrom(4) + 4
        ? [0, 1, 2, 3].map((i) => {
            const t = ((frame + i * 14) % 56) / 56;
            const p = along(i % 2 ? COR_PTS_DDB : COR_PTS_S3, t);
            return <FileTok key={i} x={p[0]} y={p[1] - 6} s={0.8} c={[YELLOW, MINT, SKYB, CORAL][i]} />;
          })
        : null}
      <Mark x={S3[0] + 120} y={S3[1] - 110} at={T.s3c} ok r={34} until={T.route} />
      <Mark x={DDB_PT[0] + 130} y={DDB_PT[1] - 210} at={T.ddb} ok r={34} until={T.route} />
      <Mark x={540} y={1212} at={T.network3 + 30} r={44} until={segFrom(4)} />
    </FullSvg>
  );
};

/** Ananya and Babu in front of the park for segments 1–6. */
const CastLayer: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= segFrom(7) + 4) return null;
  const out = segFrom(7) - 6;
  const aMood = (() => {
    if (frame < T.server1) return 'calm';
    if (frame < T.think) return 'curious';
    if (frame < segFrom(2)) return 'worried';
    if (frame >= T.slow && frame < segFrom(3)) return 'worried';
    if (frame >= T.hal && frame < T.gw) return 'aha';
    if (frame >= T.free && frame < segFrom(4)) return 'happy';
    if (frame >= T.baki && frame < T.iface) return 'curious';
    if (frame >= T.bagal && frame < segFrom(5)) return 'happy';
    if (frame >= T.data5 && frame < segFrom(6)) return 'happy';
    if (frame >= T.yahi) return 'happy';
    return 'calm';
  })() as 'calm' | 'curious' | 'worried' | 'happy' | 'aha';
  const bMood = (() => {
    if (frame >= T.main && frame < segFrom(3)) return 'tired';
    if (frame >= T.traffic && frame < segFrom(2)) return 'surprised';
    if (frame >= T.free && frame < segFrom(4)) return 'proud';
    if (frame >= T.data5 && frame < segFrom(6)) return 'proud';
    return 'happy';
  })() as 'happy' | 'tired' | 'surprised' | 'proud';
  const think = springAt(frame, T.think, 12) * (1 - springAt(frame, segFrom(2) + 10, 12));
  const point = Math.max(
    springAt(frame, T.s3a, 10) * (1 - springAt(frame, T.aws1, 10)),
    springAt(frame, T.park3, 10) * (1 - springAt(frame, T.s3c + 30, 10)),
    springAt(frame, T.iface, 10) * (1 - springAt(frame, T.subnet4, 10)),
    springAt(frame, T.epol, 10) * (1 - springAt(frame, T.sirf, 10)),
  );
  const cheer = springAt(frame, T.free, 10) * (1 - springAt(frame, segFrom(4) - 4, 10));
  const wipe = springAt(frame, T.sadak, 10) * (1 - springAt(frame, T.slow + 20, 10));
  const thumbs = Math.max(springAt(frame, T.free + 6, 10) * (1 - springAt(frame, segFrom(4) - 4, 10)), springAt(frame, T.data5 + 6, 10) * (1 - springAt(frame, segFrom(6) - 4, 10)), springAt(frame, T.yahi, 10));
  const bPoint = Math.max(springAt(frame, T.traffic, 10) * (1 - springAt(frame, T.bill, 10)), springAt(frame, T.bpol, 10) * (1 - springAt(frame, T.requests, 10)));
  return (
    <>
      <Ananya x={230} y={1880} s={0.74} enter={2} until={out} mood={aMood} tote think={think} point={point} cheer={cheer} look="right" talk={[]} />
      <Babu x={830} y={1880} s={0.74} enter={T.aws1 - 10} until={out} mood={bMood} cycle={frame < segFrom(6)} tiffin={frame >= segFrom(6)} wipe={wipe} thumbs={thumbs} point={bPoint} look="left" />
    </>
  );
};

// ------------------------------------------------------------------ 1. Hook
const Hook: React.FC = () => {
  return (
    <Segment n={1}>
      <Pill at={T.server1} until={T.priv - 2} y={300} bg="#fff" size={58} rot={-2}>
        Your server 🖥️
      </Pill>
      <Pill at={T.priv} until={T.s3a - 6} y={300} bg={LILAC} size={56} rot={2}>
        in a Private subnet 🔒
      </Pill>
      <Pill at={T.s3a - 4} until={T.s3b - 2} y={300} bg={YELLOW} size={56} rot={-2}>
        needs files from S3 📁
      </Pill>
      <Sparkles at={T.s3a} x={S3[0]} y={940} r={150} n={8} />
      <Pill at={T.s3b} until={T.traffic - 2} y={300} bg={SKYB} size={56} rot={2}>
        S3 = AWS ✓
      </Pill>
      <Pill at={T.server2} until={T.traffic - 2} y={410} bg={SKYB} size={50} rot={-2}>
        Server = AWS ✓
      </Pill>
      <FullSvg>
        <Mark x={S3[0] + 120} y={880} at={T.s3b + 6} ok r={30} until={T.traffic} />
        <Mark x={330} y={720} at={T.server2 + 4} ok r={30} until={T.traffic} />
      </FullSvg>
      <Title
        y={282}
        size={78}
        lines={[
          {text: 'Why go outside? 🌐', at: T.bahar},
          {text: 'Who pays the bill? 💸', at: T.bill, color: YELLOW},
        ]}
      />
      <Bubble at={T.bill + 6} x={600} y={1310} tail={0.7} size={40}>
        Bill?! 🧾
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 2. The long way
const LongWay: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  return (
    <Segment n={2}>
      <Pill at={a + 2} until={T.req - 22} y={300} bg="#fff" size={56} rot={-2}>
        No setup? Default path 🛣️
      </Pill>
      <Pill at={T.req - 20} until={T.nat2 - 2} y={300} bg={LILAC} size={56} rot={2}>
        Private server → request 📨
      </Pill>
      <Pill at={T.nat2} until={T.igw2 - 2} y={300} bg={YELLOW} size={60} rot={-2}>
        ① NAT Gateway
      </Pill>
      <Pill at={T.igw2} until={T.pub2 - 2} y={300} bg={LILAC} size={60} rot={2}>
        ② Internet Gateway
      </Pill>
      <Pill at={T.pub2} until={T.s3_2 - 2} y={300} bg="#fff" size={60} rot={-2}>
        ③ Public internet 🚗
      </Pill>
      <Pill at={T.s3_2} until={T.jaise - 2} y={300} bg={MINT} size={60} rot={2}>
        ④ …finally S3 😮‍💨
      </Pill>
      <Pill at={T.jaise} until={T.main - 2} y={300} bg="#fff" size={52} rot={-2}>
        S3 is in YOUR park 🏦
      </Pill>
      <Pill at={T.bank} until={T.main - 2} y={410} bg={YELLOW} size={44} rot={2}>
        …but you go out the main gate?
      </Pill>
      <Pill at={T.main} until={T.sadak - 2} y={300} bg={LILAC} size={56} rot={2}>
        Out the main gate 🚪
      </Pill>
      <Pill at={T.sadak} until={T.usi - 2} y={300} bg="#fff" size={56} rot={-2}>
        Round the busy road 🚗🚗
      </Pill>
      <Pill at={T.usi} until={T.slow - 2} y={300} bg={SKYB} size={50} rot={2}>
        …back into the same park 🔄
      </Pill>
      <Pill at={T.slow} until={T.nat2b - 2} y={300} bg={CORAL} size={64} rot={-2}>
        Slow 🐢
      </Pill>
      <Stopwatch at={T.slow} x={540} y={560} size={190} />
      <Card at={T.nat2b} x={130} y={282} w={820} bg="#2B2D6B" style={{padding: '16px 28px 20px', textAlign: 'center'}}>
        <div style={txt(46, YELLOW)}>NAT Gateway bill 💸</div>
        <Line at={T.gb} style={{...txt(44, '#fff'), marginTop: 10, transformOrigin: '50% 50%'}}>
          ₹ for every GB it carries
        </Line>
        {frame >= T.gb ? <div style={{...txt(36, MINT), marginTop: 10, fontVariantNumeric: 'tabular-nums'}}>meter: ₹ {Math.floor(meterAt(frame)).toString().padStart(4, '0')}</div> : null}
      </Card>
      <Bubble at={T.sadak + 4} until={T.slow + 30} x={560} y={1350} tail={0.75} size={38}>
        Phew… so far! 😓
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 3. Gateway Endpoint
const RouteTable: React.FC = () => {
  const frame = useCurrentFrame();
  const hot = frame >= T.s3go;
  return (
    <Card at={T.route} until={T.traffic3 - 4} x={90} y={282} w={900} bg="#2B2D6B" style={{padding: '14px 28px 20px'}}>
      <div style={txt(38, YELLOW)}>📋 Private subnet route table</div>
      <Line at={T.route + 10} style={{...txt(40, '#fff'), marginTop: 12, whiteSpace: 'nowrap'}}>
        10.0.0.0/16 → local
      </Line>
      <Line
        at={T.entry}
        style={{...txt(40, '#fff'), marginTop: 8, whiteSpace: 'nowrap', background: hot ? 'rgba(79,216,255,0.22)' : 'transparent', borderRadius: 14, padding: '2px 10px', marginLeft: -10, border: hot ? `3px solid ${CYAN}` : '3px solid transparent'}}
      >
        S3 prefix list (pl-…) → <span style={{color: hot ? CYAN : '#fff'}}>vpce-0a1b…</span>
      </Line>
    </Card>
  );
};

const GatewayEp: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  return (
    <Segment n={3}>
      <Pill at={a + 2} until={T.vpce - 2} y={300} bg="#fff" size={58} rot={-2}>
        The fix? ✨
      </Pill>
      <Pill at={T.vpce} until={T.s3c - 2} y={300} bg={CYAN} size={66} rot={2}>
        VPC Endpoint
      </Pill>
      <Pill at={T.park3} until={T.s3c - 2} y={420} bg="#fff" size={44} rot={-2}>
        = a corridor inside the park
      </Pill>
      <Sparkles at={T.park3 + 20} x={500} y={880} r={170} n={9} />
      <Pill at={T.s3c} until={T.gw - 2} y={300} bg={MINT} size={56} rot={-2}>
        for S3 & DynamoDB
      </Pill>
      <Pill at={T.gw} until={T.route - 2} y={300} bg={CYAN} size={64} rot={2}>
        Gateway Endpoint 🚪
      </Pill>
      <RouteTable />
      <Pill at={T.traffic3} until={T.achhi - 2} y={300} bg={MINT} size={46} rot={-2}>
        Never leaves the AWS network ✓
      </Pill>
      <Pill at={T.network3 + 10} until={T.achhi - 2} y={410} bg="#fff" size={40} rot={2}>
        No NAT · no road · no jam
      </Pill>
      <Pill at={T.achhi} until={T.free - 2} y={300} bg="#fff" size={56} rot={2}>
        Best part… 🤫
      </Pill>
      {frame >= T.free ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center'}}>
          <div style={{display: 'inline-block', transform: `scale(${squash(frame, T.free)[0]}, ${squash(frame, T.free)[1]}) rotate(-6deg)`, background: '#3BC47A', border: `${SW}px solid ${OUT}`, borderRadius: 30, padding: '10px 60px', boxShadow: `0 12px 0 ${OUT}`, ...txt(96, '#fff'), WebkitTextStroke: `3px ${OUT}`}}>FREE ✓</div>
        </div>
      ) : null}
      <Sparkles at={T.free} x={540} y={360} r={220} n={10} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 4. Interface Endpoint (office interior)
const SVC_X = [230, 540, 850];
const tubeD = (k: number) => {
  const kx = KIOSK_X[k];
  const sx = SVC_X[k];
  return `M${kx},${KIOSK_Y - 200} C${kx},${KIOSK_Y - 330} ${sx},${SVC_Y + 160} ${sx},${SVC_Y + 54}`;
};
const tubePts = (k: number): Pt[] => {
  const kx = KIOSK_X[k];
  const sx = SVC_X[k];
  return Array.from({length: 11}).map((_, i) => {
    const t = i / 10;
    const p0: Pt = [kx, KIOSK_Y - 200];
    const p1: Pt = [kx, KIOSK_Y - 330];
    const p2: Pt = [sx, SVC_Y + 160];
    const p3: Pt = [sx, SVC_Y + 54];
    const u = 1 - t;
    return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]] as Pt;
  });
};

const Tube: React.FC<{k: number; a: number}> = ({k, a}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const d = prog(frame, a, 18);
  const D = tubeD(k);
  return (
    <g>
      <path d={D} stroke={CYAN} strokeWidth={46} fill="none" opacity={0.25 + 0.1 * Math.sin(frame / 6)} pathLength={1} strokeDasharray={`${d} 1`} strokeLinecap="round" />
      <path d={D} stroke={OUT} strokeWidth={30} fill="none" pathLength={1} strokeDasharray={`${d} 1`} strokeLinecap="round" />
      <path d={D} stroke="#D8FAFF" strokeWidth={20} fill="none" pathLength={1} strokeDasharray={`${d} 1`} strokeLinecap="round" />
      {d > 0.98 ? <path d={D} stroke={CYAN} strokeWidth={6} fill="none" strokeDasharray="12 14" strokeDashoffset={-frame * 2} /> : null}
    </g>
  );
};

const InterfaceEp: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const ips = ['10.0.2.45', '10.0.2.46', '10.0.2.47'];
  return (
    <Segment n={4}>
      <InteriorWorld />
      <FullSvg>
        <ServiceHut x={SVC_X[0]} y={SVC_Y} kind="secrets" enter={T.secrets} glow={bump(frame, T.secrets, 30)} />
        <ServiceHut x={SVC_X[1]} y={SVC_Y} kind="sqs" enter={T.sqs} glow={bump(frame, T.sqs, 30)} />
        <ServiceHut x={SVC_X[2]} y={SVC_Y} kind="partner" enter={T.company} glow={bump(frame, T.company, 30)} />
        {[0, 1, 2].map((k) => (
          <Tube key={k} k={k} a={T.plink + k * 6} />
        ))}
        {[0, 1, 2].map((k) => (
          <Kiosk key={k} x={KIOSK_X[k]} y={KIOSK_Y} enter={T.iface + k * 6} cardAt={T.chhota + k * 6} ip={ips[k]} ipAt={T.privIp + k * 5} glow={frame >= T.plink ? 1 : 0} />
        ))}
        {/* traffic through the tunnels once the server uses them */}
        {frame >= T.server4
          ? [0, 1, 2].map((k) =>
              [0, 1].map((j) => {
                const t = ((frame - T.server4 + j * 22 + k * 9) % 44) / 44;
                const p = along(tubePts(k), j ? 1 - t : t);
                return <circle key={`${k}${j}`} cx={p[0]} cy={p[1]} r={10} fill={j ? MINT : YELLOW} stroke={OUT} strokeWidth={4} />;
              }),
            )
          : null}
        {/* server → kiosk: just next door */}
        {frame >= T.server4 ? <path d={`M250,1090 Q320,1060 ${KIOSK_X[0] - 66},1110`} stroke={OUT} strokeWidth={6} fill="none" strokeDasharray="10 10" strokeDashoffset={-frame * 2} strokeLinecap="round" /> : null}
      </FullSvg>
      <ServerBot x={IN_SERVER[0]} y={1162} w={124} enter={a + 6} seed={4} color="#5B6CFF" mood={frame >= T.server4 ? 'happy' : 'happy'} />
      <Pill at={a + 2} x={540} y={830} bg="#fff" size={26} rot={0}>
        Your VPC · private subnet
      </Pill>
      <Pill at={a + 4} until={T.iface - 2} y={300} bg="#fff" size={56} rot={-2}>
        Other services? 🤔
      </Pill>
      <Pill at={T.company} until={T.iface - 2} y={410} bg={MINT} size={42} rot={2}>
        …even another company’s
      </Pill>
      <Pill at={T.iface} until={T.subnet4 - 2} y={300} bg={LILAC} size={62} rot={2}>
        Interface Endpoint
      </Pill>
      <Pill at={T.plink} until={T.subnet4 - 2} y={410} bg={CYAN} size={48} rot={-2}>
        a.k.a. PrivateLink 🔗
      </Pill>
      <Pill at={T.subnet4} until={T.privIp - 2} y={300} bg={MINT} size={50} rot={-2}>
        A network card in YOUR subnet
      </Pill>
      <Pill at={T.card} until={T.privIp - 2} y={410} bg="#fff" size={44} rot={2}>
        ENI = Elastic Network Interface
      </Pill>
      <Sparkles at={T.chhota + 4} x={KIOSK_X[1]} y={KIOSK_Y - 240} r={200} n={9} />
      <Pill at={T.privIp} until={T.server4 - 2} y={300} bg={YELLOW} size={52} rot={2}>
        with a private IP 🏷️
      </Pill>
      <Bubble at={T.server4 + 2} until={T.ghanta - 4} x={40} y={880} kind="thought" tail={0.3} size={34}>
        It’s right next to me! 😄
      </Bubble>
      <Pill at={T.server4} until={T.ghanta - 2} y={300} bg="#fff" size={50} rot={-2}>
        Feels local, stays private ✓
      </Pill>
      <Card at={T.ghanta - 6} x={150} y={282} w={780} bg="#2B2D6B" style={{padding: '14px 28px 18px', textAlign: 'center'}}>
        <div style={txt(44, YELLOW)}>Small charge ⏱️</div>
        <div style={{...txt(40, '#fff'), marginTop: 8}}>₹ per hour (+ per GB)</div>
      </Card>
    </Segment>
  );
};

// ------------------------------------------------------------------ 5. Lock it down
const TRIP_OK: [number, Pt][] = COR_PTS_S3.map((p, i) => [T.sirf - 4 + i * 8, p] as [number, Pt]);
const TRIP_BAD: [number, Pt][] = [
  [T.khule - 14, SERVER],
  [T.khule, [362, 850]],
];
const TRIP_ROAD: [number, Pt][] = [
  [T.sirf2 - 30, [-60, ROAD_LANE]],
  [T.ep5 + 6, [842, ROAD_LANE]],
  [T.ep5 + 18, [842, 1128]],
];
const TRIP_VPCE: [number, Pt][] = COR_PTS_S3.map((p, i) => [T.ep5 + 4 + i * 7, p] as [number, Pt]);

const LockDown: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const rider = (K: [number, Pt][], hold: number, tag: string, tagBg: string, key: string) => {
    const p = keyed(frame, K, hold);
    if (!p) return null;
    return <MiniRider key={key} x={p[0]} y={p[1]} s={0.95} tag={tag} tagBg={tagBg} />;
  };
  const lockS = squash(frame, T.security);
  return (
    <Segment n={5}>
      <FullSvg>
        {frame >= T.security ? (
          <g transform={`translate(430 ${930 + Math.sin(frame / 8) * 3}) scale(${lockS[0]} ${lockS[1]})`}>
            <path d="M-18,-10 L-18,-30 Q-18,-50 0,-50 Q18,-50 18,-30 L18,-10" stroke={OUT} strokeWidth={8} fill="none" />
            <rect x={-30} y={-12} width={60} height={46} rx={8} fill={YELLOW} stroke={OUT} strokeWidth={5} />
            <circle cx={0} cy={8} r={6} fill={OUT} />
          </g>
        ) : null}
        {rider(TRIP_OK, 26, 'our bucket', MINT, 'ok')}
        {rider(TRIP_BAD, 16, 'other bucket', CORAL, 'bad')}
        <Mark x={362} y={760} at={T.khule + 2} r={38} until={T.bpol} />
        <Mark x={S3[0] + 120} y={S3[1] - 110} at={TRIP_OK[TRIP_OK.length - 1][0]} ok r={34} until={T.bpol} />
        {rider(TRIP_ROAD, 26, 'from internet', '#fff', 'road')}
        {rider(TRIP_VPCE, 26, 'via vpce', CYAN, 'vpce')}
        <Mark x={842} y={1010} at={T.ep5 + 18} r={40} until={T.data5} />
        <Mark x={S3[0] + 120} y={S3[1] - 110} at={TRIP_VPCE[TRIP_VPCE.length - 1][0]} ok r={34} until={T.data5} />
        <Mark x={540} y={1212} at={T.data5 + 20} r={50} />
      </FullSvg>
      <Poof at={T.khule + 8} x={362} y={830} />
      <Pill at={a + 2} until={T.epol - 2} y={300} bg={YELLOW} size={60} rot={-2}>
        Lock it down 🔒
      </Pill>
      <Card at={T.epol} until={T.bpol - 4} x={110} y={282} w={860} bg="#fff" style={{padding: '14px 28px 18px'}}>
        <div style={txt(44, '#3D4BCB')}>📜 Endpoint policy</div>
        <Line at={T.company5} style={{...txt(40, '#1E9E58'), marginTop: 8}}>
          ✓ only our-company-bucket
        </Line>
        <Line at={T.khule} style={{...txt(40, '#E8243C'), marginTop: 6}}>
          ✗ any other bucket
        </Line>
      </Card>
      <Card at={T.bpol} until={T.data5 - 4} x={90} y={282} w={900} bg="#FFF4E0" style={{padding: '14px 26px 18px'}}>
        <div style={txt(44, '#C8572E')}>🪣 S3 bucket policy</div>
        <Line at={T.likho} style={{...txt(38), marginTop: 8}}>
          Accept requests only if
        </Line>
        <Line at={T.sirf2 + 6} style={{...txt(36, '#3D4BCB'), marginTop: 6, whiteSpace: 'nowrap'}}>
          aws:SourceVpce = vpce-0a1b…
        </Line>
      </Card>
      <Title
        y={290}
        size={74}
        lines={[
          {text: 'Data never on', at: T.data5},
          {text: 'the public road ✓', at: T.data5 + 14, color: MINT},
        ]}
      />
    </Segment>
  );
};

// ------------------------------------------------------------------ 6. Takeaway
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const row: React.CSSProperties = {...txt(40), marginTop: 8, whiteSpace: 'nowrap'};
  return (
    <Segment n={6}>
      <Pill at={a + 2} y={285} bg={YELLOW} size={58} rot={-2}>
        SAA-C03 pattern 📝
      </Pill>
      <Card at={T.priv6} x={90} y={420} w={900} bg="#E6FBFF" style={{padding: '18px 28px'}}>
        <div style={txt(44, '#1679A8')}>Private subnet → S3 / DynamoDB</div>
        <div style={{display: 'flex', gap: 24}}>
          <Line at={T.bina} style={row}>
            🚫🌐 no internet
          </Line>
          <Line at={T.sasta} style={row}>
            💰 cheapest
          </Line>
        </div>
        <Line at={T.gw6} style={{...row, ...txt(48, '#1E7A45'), marginTop: 12}}>
          → Gateway Endpoint (free)
        </Line>
      </Card>
      <Card at={T.baki6} x={90} y={740} w={900} bg="#F3EEFF" style={{padding: '18px 28px'}}>
        <div style={txt(44, '#5A3FC0')}>Other services · PrivateLink</div>
        <Line at={T.if6} style={{...row, ...txt(48, '#1E7A45'), marginTop: 12}}>
          → Interface Endpoint
        </Line>
        <Line at={T.if6 + 12} style={{...row, fontSize: 34, color: '#6B6380'}}>
          ENI + private IP · ₹ per hour
        </Line>
      </Card>
      <Card at={T.nat6} x={90} y={1062} w={900} bg="#FFF6D6" style={{padding: '16px 28px', textAlign: 'center'}}>
        <div style={txt(42)}>“Reduce NAT costs?”</div>
        <Line at={T.yahi} style={{...txt(46, '#1E7A45'), marginTop: 6, transformOrigin: '50% 50%'}}>
          → same answer: VPC Endpoint ✓
        </Line>
      </Card>
      <Sparkles at={T.yahi + 4} x={540} y={1150} r={200} n={9} />
      {frame < T.priv6 ? (
        <Pill at={T.exam - 10} until={T.priv6 - 2} y={410} bg="#fff" size={40} rot={1}>
          AWS Solutions Architect exam
        </Pill>
      ) : null}
    </Segment>
  );
};

// ------------------------------------------------------------------ 7. CTA
const Outro: React.FC = () => {
  const a = segFrom(7);
  return (
    <Segment n={7}>
      <Ananya x={390} y={1800} s={0.5} enter={a + 8} wave mood="happy" />
      <Babu x={690} y={1800} s={0.5} enter={a + 14} wave mood="proud" />
    </Segment>
  );
};

// ------------------------------------------------------------------ backdrops for 6–7
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const s6 = segFrom(6);
  const s7 = segFrom(7);
  return (
    <>
      {frame >= s6 && frame < s7 + 12 ? <AbsoluteFill style={{background: 'rgba(43,34,51,0.55)', opacity: prog(frame, s6, 10)}} /> : null}
      {frame >= s7 ? (
        <AbsoluteFill style={{opacity: prog(frame, s7, 10), backgroundImage: 'linear-gradient(180deg, #160F2E 0%, #24174D 55%, #3A2670 100%)'}}>
          <Stars n={30} />
        </AbsoluteFill>
      ) : null}
    </>
  );
};

export const ReelCqEndpointHi: React.FC = () => (
  <R.Shell series="AWS NETWORKING · #6" glow={[]} noHook>
    <ParkLayer />
    <ParkTokens />
    <Hook />
    <LongWay />
    <GatewayEp />
    <InterfaceEp />
    <LockDown />
    <Backdrop />
    <Takeaway />
    <CastLayer />
    <Outro />
    <div style={{position: 'absolute', left: 58, top: 180, width: 430, height: 54, borderRadius: 27, background: 'rgba(43,34,51,0.8)'}} />
    <R.Cta n={7} ask="What's the shortcut corridor in your office?" sub="AWS Networking · Part 6" subAt="Networking" />
  </R.Shell>
);

// ------------------------------------------------------------------ cover
const outlined = (size: number, color = '#fff'): React.CSSProperties => ({...txt(size, color), WebkitTextStroke: `${Math.round(size / 9)}px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 ${size / 11}px 0 ${OUT}`});

export const ReelCqEndpointCover: React.FC = () => (
  <AbsoluteFill>
    <ParkWorld jam={1} meter={420} meterHot={0} gateGlow={0.6} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M220,850 L220,1234 L842,1234 L842,1084" stroke={OUT} strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M220,850 L220,1234 L842,1234 L842,1084" stroke={CORAL} strokeWidth={8} fill="none" strokeDasharray="18 14" strokeLinejoin="round" strokeLinecap="round" />
      <MiniRider x={560} y={1234} s={1.05} tag="GET file" tired />
      <Coin x={330} y={1000} s={1.3} />
      <Coin x={360} y={960} s={1.1} />
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(43,34,51,0.75) 0%, rgba(43,34,51,0.6) 30%, transparent 44%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
      <div style={outlined(112)}>S3 is next door,</div>
      <div style={outlined(112, YELLOW)}>why go outside?</div>
      <div style={{display: 'inline-block', marginTop: 26, transform: 'rotate(-3deg)', background: YELLOW, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '12px 50px', boxShadow: `0 12px 0 ${OUT}`, ...txt(66), fontStyle: 'italic'}}>Who pays the toll? 🤔</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1360, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '8px 34px', ...txt(42), boxShadow: `0 8px 0 ${OUT}`}}>AWS Networking #6 · SAA-C03</div>
    </div>
    <Ananya x={230} y={1900} s={0.8} mood="curious" tote look="right" />
    <Babu x={830} y={1900} s={0.8} mood="tired" cycle look="left" />
  </AbsoluteFill>
);
