import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD} from '../common';
import data from '../reel-cq-vpn-hi.json';
import {bump, createReel, prog, springAt} from './kit';
import {Bubble, OUT, Pill, Poof, SW, Sparkles, Title, squash} from './cartoon/Toon';
import {Flow, Stars, inr} from './cartoon/Props';
import {Calendar, Crate, GateSign, Gauge, Highway, Lakshmi, LockBadge, Lorry, NetCloud, OldServer, Rail, Router, Station, Tenzin, Train, Tunnel, VW, VpnWorld, Worker, vtxt} from './cartoon/net/VpnArt';

/** Curiosity reel · AWS Networking #7 · Site-to-Site VPN vs Direct Connect. Cartoon style, new cast (Lakshmi + Tenzin) at a Pune factory. */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_VPN_FRAMES = R.FRAMES;

const YELLOW = '#FFD84A';
const MINT = '#7CE0A3';
const SKYB = '#8FD3FF';
const CORAL = '#FF7B72';
const LILAC = '#C9B5FF';

const txt = (size: number, color = OUT): React.CSSProperties => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.12});
const ease = (v: number) => v * v * (3 - 2 * v);
const lin = (f: number, a: number, b: number, v0: number, v1: number) => (f <= a ? v0 : f >= b ? v1 : v0 + ((v1 - v0) * (f - a)) / (b - a));

const FullSvg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>
    {children}
  </svg>
);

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

const Mark: React.FC<{x: number; y: number; at: number; ok?: boolean; r?: number; until?: number}> = ({x, y, at: a, ok, r = 50, until}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${sx * (1 + 0.15 * bump(frame, a, 16))} ${sy})`}>
      <circle r={r} fill={ok ? '#3BC47A' : '#FF4B5C'} stroke={OUT} strokeWidth={SW} />
      {ok ? (
        <path d={`M${-r * 0.45},0 L${-r * 0.1},${r * 0.35} L${r * 0.5},${-r * 0.35}`} stroke="#fff" strokeWidth={r * 0.22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d={`M${-r * 0.38},${-r * 0.38} L${r * 0.38},${r * 0.38} M${r * 0.38},${-r * 0.38} L${-r * 0.38},${r * 0.38}`} stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" />
      )}
    </g>
  );
};

// ------------------------------------------------------------------ timings
const T = {
  // 1
  pune: at('Pune'),
  night: at('रात'),
  crore: at('करोड़ों'),
  aws1: at('AWS'),
  office: at('office'),
  servers: at('servers'),
  cloud1: at('cloud'),
  data1: at('Data'),
  public1: at('public'),
  ya: at('या'),
  sadak: at('सड़क'),
  // 2
  s2: segFrom(2),
  s2s: at('Site-to-Site', 2),
  hw2: at('highway', 2),
  armour: at('बख़्तरबंद', 2),
  router: at('router', 2),
  aws2: at('AWS', 2),
  ipsec: at('IPsec', 2),
  setup: at('Setup', 2),
  hours: at('घंटों', 2),
  cost: at('खर्च', 2),
  side: at('तरफ़', 2),
  vgw: at('Virtual', 2),
  tgw: at('Transit', 2),
  // 3
  s3: segFrom(3),
  hw3: at('highway', 3),
  jam: at('Traffic', 3),
  speed3: at('speed', 3),
  latency3: at('Latency', 3),
  low3: at('कम', 3),
  high3: at('ज़्यादा', 3),
  tb: at('terabytes', 3),
  same: at('जैसी', 3),
  vpnNo: at('VPN', 3),
  // 4
  s4: segFrom(4),
  dx: at('Direct', 4),
  rail4: at('private', 4),
  fac4: at('Factory', 4),
  loc: at('location', 4),
  fibre: at('physical', 4),
  aws4: at('AWS', 4),
  inet4: at('Internet', 4),
  noInet: at('नहीं', 4),
  steady: at('Steady', 4),
  lat4: at('latency', 4),
  big: at('बड़े', 4),
  cost4: at('खर्च', 4),
  // 5
  s5: segFrom(5),
  time5: at('समय', 5),
  weeks: at('हफ़्ते', 5),
  months: at('महीने', 5),
  exam5: at('exam', 5),
  dx5: at('Direct', 5),
  notEnc: at('encrypted', 5),
  encNeed: at('Encryption', 5),
  over: at('ऊपर', 5),
  vpn5: at('VPN', 5),
  brk: at('टूट', 5),
  isliye: at('इसलिए', 5),
  backup5: at('backup', 5),
  // 6
  s6: segFrom(6),
  quick: at('जल्दी', 6),
  enc6: at('encrypted', 6),
  s2s6: at('Site-to-Site', 6),
  steady6: at('Steady', 6),
  priv6: at('private', 6),
  lots6: at('सारा', 6),
  dx6: at('Direct', 6),
  most6: at('सबसे', 6),
  primary6: at('primary', 6),
  vpn6: at('VPN', 6),
  backup6: at('backup', 6),
  s7: segFrom(7),
};
// "एक ही line" — the line word after "railway line" in seg 5
const ONE_LINE = (() => {
  const ws = data.words.filter((w) => w.seg === 5 && w.t.startsWith('line'));
  return Math.round(ws[ws.length - 1].s * 30);
})();
const BUILD_END = T.exam5 - 20;
const lastIn6 = (needle: string) => {
  const ws = data.words.filter((w) => w.seg === 6 && w.t.includes(needle));
  return Math.round(ws[ws.length - 1].s * 30);
};
const DX_PRIMARY = lastIn6('Direct');
const VPN_BACKUP = lastIn6('VPN');

// ------------------------------------------------------------------ motion integrals (crates in the tunnel, lorries on the road)
const crateSpeed = (f: number) => {
  if (f < T.armour + 40) return 0;
  if (f < T.jam) return 4.2;
  if (f < T.s4) return Math.max(0.2, 1.4 + 1.3 * Math.sin(f / 9) * Math.sin(f / 23)); // jammy, wobbly
  if (f < T.backup5 - 10) return 0.6;
  return 4.2;
};
const lorrySpeed = (f: number) => {
  if (f < T.jam) return 3;
  if (f < T.jam + 20) return lin(f, T.jam, T.jam + 20, 3, 0.1);
  if (f < T.s4) return (Math.floor(f / 25) % 3 === 0 ? 0.9 : 0.05);
  if (f < T.backup5) return 0.15;
  return 2.2;
};
const integrate = (fn: (f: number) => number) => {
  const out: number[] = [0];
  for (let f = 1; f < R.FRAMES + 2; f++) out.push(out[f - 1] + fn(f));
  return out;
};
const CRATE_D = integrate(crateSpeed);
const LORRY_D = integrate(lorrySpeed);
const dAt = (arr: number[], f: number) => arr[Math.max(0, Math.min(arr.length - 1, f))];

// train: front x position per frame (null = no train)
const TRAIN_X0 = 250;
const TRAIN_X1 = 900;
const trainState = (f: number): {x: number; stopped?: boolean} | null => {
  // seg 4: first trip with a station pass, then steady trips
  if (f >= T.fac4 && f < T.s5 + 4) {
    if (f < T.loc) return {x: lin(f, T.fac4, T.loc, TRAIN_X0, 600)};
    if (f < T.aws4 + 12) return {x: lin(f, T.loc, T.aws4 + 12, 600, TRAIN_X1)};
    const k = (f - (T.aws4 + 12)) % 96;
    return {x: lin(k, 0, 96, TRAIN_X0, TRAIN_X1)};
  }
  // seg 5: after the build, trips until the line breaks
  if (f >= BUILD_END && f < T.s6) {
    const runs = [BUILD_END, BUILD_END + 100, BUILD_END + 200];
    const lastStart = T.brk - 80;
    if (f >= lastStart) return {x: TRAIN_X0 + (640 - TRAIN_X0) * ease(Math.min(1, (f - lastStart) / 80)), stopped: f >= T.brk};
    for (let i = runs.length - 1; i >= 0; i--) {
      if (f >= runs[i]) {
        const x = lin(f, runs[i], runs[i] + 96, TRAIN_X0, TRAIN_X1);
        return x >= TRAIN_X1 ? null : {x};
      }
    }
  }
  return null;
};

// ------------------------------------------------------------------ persistent world (segments 1–5)
const WorldLayer: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= T.s6 + 12) return null;
  const night = prog(frame, T.night, 20) * (1 - prog(frame, T.s2, 20));
  const gate: 'vgw' | 'tgw' | 'none' = frame < T.vgw ? 'none' : frame >= T.tgw && frame < T.s3 ? 'tgw' : 'vgw';
  const gateGlow = Math.max(bump(frame, T.aws2, 30), bump(frame, T.vgw, 30), bump(frame, T.tgw, 30));
  // highway + tunnel
  const showRoad = frame >= T.public1;
  const roadPop = squash(frame, T.public1)[1];
  const tunnelP = ease(prog(frame, T.armour, 40));
  const inSeg45 = frame >= T.s4 && frame < T.backup5 - 6;
  const dimRoad = inSeg45 ? 1 : 0;
  const tunnelGlow = Math.max(bump(frame, T.ipsec, 40), frame >= T.backup5 - 6 && frame < T.s6 ? 0.7 + 0.3 * Math.sin(frame / 5) : 0);
  // rail
  const railP = frame < T.s4 ? 0 : frame < T.s5 ? ease(prog(frame, T.rail4, 36)) : lin(frame, T.s5 + 4, BUILD_END, 0.12, 1);
  const building = frame >= T.s5 && frame < BUILD_END + 6;
  const broken = frame >= T.brk && frame < T.s6 ? 1 : 0;
  const fibre = frame >= T.fibre && frame < T.s5 ? prog(frame, T.fibre, 12) : frame >= BUILD_END && frame < T.s6 ? 1 : 0;
  const ghost = frame >= T.ya && frame < T.s2;
  const tr = trainState(frame);
  const armour = prog(frame, T.over, 14);
  const lorryColors = ['#3BC47A', '#E8475F', '#2F8CFF', '#B04BFF'];
  const honk = frame >= T.jam && frame < T.s4 ? (Math.floor(frame / 18) % 2 ? 1 : 0) : 0;
  return (
    <AbsoluteFill>
      <VpnWorld night={night} gate="none" gateGlow={gateGlow} />
      <FullSvg>
        <defs>
          <clipPath id="vpnRoadClip">
            <rect x={VW.fx} y={1100} width={VW.ax - VW.fx - 4} height={240} />
          </clipPath>
          <clipPath id="vpnRailClip">
            <rect x={VW.fx} y={820} width={VW.ax - VW.fx + 2} height={180} />
          </clipPath>
        </defs>
        {/* ghost "own road?" line in the hook */}
        {ghost ? (
          <g opacity={prog(frame, T.ya, 10)}>
            <line x1={VW.fx} y1={VW.railY} x2={VW.ax} y2={VW.railY} stroke={OUT} strokeWidth={10} strokeDasharray="26 18" strokeDashoffset={-frame * 2} strokeLinecap="round" />
            <line x1={VW.fx} y1={VW.railY} x2={VW.ax} y2={VW.railY} stroke={YELLOW} strokeWidth={5} strokeDasharray="26 18" strokeDashoffset={-frame * 2} strokeLinecap="round" />
            <text x={550} y={VW.railY - 24} textAnchor="middle" {...vtxt(64)} transform={`rotate(${Math.sin(frame / 6) * 6} 550 ${VW.railY - 40})`}>
              ?
            </text>
          </g>
        ) : null}
        {/* rail (Direct Connect) */}
        {railP > 0 ? (
          <g>
            {frame >= T.loc || frame >= T.s5 ? <Station s={frame < T.s5 ? squash(frame, T.loc)[0] : 1} /> : null}
            <Rail p={railP} fibre={fibre} broken={broken} scaffold={building ? 1 : 0} />
            {tr ? (
              <g clipPath="url(#vpnRailClip)">
                <Train x={tr.x} armour={frame >= T.s5 ? armour : 0} stopped={tr.stopped} />
              </g>
            ) : null}
            {building ? (
              <>
                <Worker x={VW.fx + (VW.ax - VW.fx) * railP - 40} y={VW.railY - 6} s={0.62} seed={1} />
                <Worker x={VW.fx + (VW.ax - VW.fx) * railP - 110} y={VW.railY - 6} s={0.62} seed={4} hat="#FFE45C" />
              </>
            ) : null}
          </g>
        ) : null}
        {gate !== 'none' ? <GateSign gate={gate} /> : null}
        {/* highway (Site-to-Site VPN) */}
        {showRoad ? (
          <g opacity={1 - dimRoad * 0.5} transform={`translate(0 ${VW.ground}) scale(1 ${roadPop}) translate(0 ${-VW.ground})`}>
            <Highway jam={frame >= T.jam && frame < T.backup5 ? 1 : 0} />
            <Tunnel p={tunnelP} glow={tunnelGlow} />
            <g clipPath="url(#vpnRoadClip)">
              {frame >= T.armour + 40
                ? [0, 1, 2, 3, 4].map((i) => {
                    const x = VW.fx - 20 + ((dAt(CRATE_D, frame) + i * 104) % 520);
                    return <Crate key={i} x={x} y={VW.tubeY + 4} s={0.85} lock={frame >= T.ipsec} color={i % 2 ? '#8FD3FF' : '#FFB938'} rot={Math.sin(frame / 6 + i) * 4} />;
                  })
                : null}
              {[0, 1, 2, 3].map((i) => {
                const x = VW.fx - 60 + ((dAt(LORRY_D, frame) + i * 150) % 600);
                return <Lorry key={i} x={x} y={VW.laneB} color={lorryColors[i]} seed={i} honk={honk && i % 2 === Math.floor(frame / 36) % 2 ? 1 : 0} spin={lorrySpeed(frame) > 0.5 ? 1 : 0} />;
              })}
            </g>
            {frame >= T.router ? <Router x={VW.fx + 4} y={VW.tubeY - 62} s={squash(frame, T.router)[0] * 0.8} pulse={bump(frame, T.router, 16)} /> : null}
            {frame >= T.ipsec ? <LockBadge x={550} y={VW.tubeY - 50} s={0.7 * squash(frame, T.ipsec)[0]} /> : null}
          </g>
        ) : null}
      </FullSvg>
    </AbsoluteFill>
  );
};

/** Lakshmi and Tenzin in the factory yard for segments 1–5. */
const CastLayer: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= T.s6 + 4) return null;
  const out = T.s6 - 6;
  const lMood = (() => {
    if (frame >= T.jam && frame < T.s4) return 'worried';
    if (frame >= T.brk && frame < T.isliye) return 'alarmed';
    if (frame >= T.notEnc && frame < T.over) return 'worried';
    if ((frame >= T.steady && frame < T.s5) || frame >= T.backup5) return 'proud';
    return 'calm';
  })();
  const tMood = (() => {
    if (frame >= T.jam && frame < T.vpnNo) return 'worried';
    if (frame >= T.brk && frame < T.isliye) return 'shock';
    return 'happy';
  })();
  const radio = Math.max(springAt(frame, T.night, 10) * (1 - springAt(frame, T.office, 10)), springAt(frame, T.weeks, 10) * (1 - springAt(frame, T.exam5, 10)));
  const lPoint = Math.max(springAt(frame, T.public1, 10) * (1 - springAt(frame, T.s2, 10)), springAt(frame, T.dx, 10) * (1 - springAt(frame, T.fibre, 10)));
  const tPoint = Math.max(springAt(frame, T.armour, 10) * (1 - springAt(frame, T.setup, 10)), springAt(frame, T.over, 10) * (1 - springAt(frame, ONE_LINE, 10)));
  const thumbs = Math.max(springAt(frame, T.big, 10) * (1 - springAt(frame, T.s5, 10)), springAt(frame, T.backup5, 10));
  const hips = springAt(frame, T.steady, 10) * (1 - springAt(frame, T.s5, 10));
  return (
    <>
      <Lakshmi x={240} y={1890} s={0.8} enter={4} until={out} mood={lMood} radio={radio} point={lPoint} hips={hips} look="right" talk={[[T.night + 6, T.office - 6]]} />
      <Tenzin
        x={840}
        y={1890}
        s={0.8}
        enter={T.servers}
        until={out}
        mood={tMood}
        point={tPoint}
        thumbs={thumbs}
        cheer={springAt(frame, T.aws4, 10) * (1 - springAt(frame, T.inet4, 10))}
        look="left"
        talk={[
          [T.s2s, T.armour - 4],
          [T.setup, T.cost + 30],
          [T.encNeed, T.vpn5 + 20],
        ]}
      />
    </>
  );
};

// ------------------------------------------------------------------ 1. Hook
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const count = Math.floor(240_00_000 * ease(prog(frame, T.crore, 150)));
  return (
    <Segment n={1}>
      <Pill at={T.pune} until={T.night - 2} y={300} bg="#fff" size={58} rot={-2}>
        A factory in Pune 🏭
      </Pill>
      <Pill at={T.night} until={T.office - 2} y={300} bg={LILAC} size={58} rot={2}>
        Every night 🌙
      </Pill>
      <Card at={T.crore} until={T.data1 - 6} x={130} y={440} w={820} bg="#2B2D6B" style={{padding: '14px 26px 18px', textAlign: 'center'}}>
        <div style={txt(38, YELLOW)}>📡 Sensor readings tonight</div>
        <div style={{...txt(64, '#fff'), marginTop: 6, fontVariantNumeric: 'tabular-nums'}}>{inr(count)}+</div>
        <Line at={T.aws1} style={{...txt(38, MINT), marginTop: 6, transformOrigin: '50% 50%'}}>
          → must reach AWS ☁️
        </Line>
      </Card>
      <Flow from={[[110, 1040], [228, 1040]]} to={[[908, 640]]} start={T.crore + 10} end={T.data1} per={4} period={40} color={YELLOW} r={10} arc={90} />
      <Pill at={T.office} until={T.data1 - 6} y={300} bg={SKYB} size={50} rot={-2}>
        Old office servers ↔ cloud
      </Pill>
      <FullSvg>
        {frame >= T.office ? <OldServer x={91} y={VW.ground - 2} s={0.82 * squash(frame, T.office)[0]} talk={frame >= T.cloud1 && frame < T.data1 ? 1 : 0} /> : null}
        {frame >= T.cloud1 && frame < T.data1 ? (
          <path d="M150,1190 Q520,760 880,700" stroke={MINT} strokeWidth={8} fill="none" strokeDasharray="20 14" strokeDashoffset={-frame * 2} opacity={prog(frame, T.cloud1, 10)} />
        ) : null}
      </FullSvg>
      <Title
        y={282}
        size={80}
        lines={[
          {text: 'Public internet? 🌐', at: T.public1},
          {text: 'Or your own road? 🛤️', at: T.ya, color: YELLOW},
        ]}
      />
      <Bubble at={T.sadak} x={60} y={1300} tail={0.3} size={38}>
        Which way? 🤔
      </Bubble>
      <Sparkles at={T.pune + 4} x={160} y={940} r={150} n={8} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 2. Site-to-Site VPN
const SiteToSite: React.FC = () => {
  const a = T.s2;
  return (
    <Segment n={2}>
      <Pill at={a + 4} until={T.s2s - 2} y={300} bg="#fff" size={56} rot={-2}>
        Road #1 🛣️
      </Pill>
      <Pill at={T.s2s} until={T.setup - 2} y={300} bg={YELLOW} size={64} rot={-2}>
        Site-to-Site VPN 🔒
      </Pill>
      <Pill at={T.hw2} until={T.router - 2} y={452} bg="#fff" size={42} rot={2}>
        armoured tunnel on the public highway
      </Pill>
      <Pill at={T.router} until={T.ipsec - 2} y={452} bg={SKYB} size={42} rot={-2}>
        factory router ⇄ AWS
      </Pill>
      <Pill at={T.ipsec} until={T.setup - 2} y={452} bg={MINT} size={46} rot={2}>
        IPsec encryption 🔐
      </Pill>
      <Pill at={T.router + 4} until={T.s3} x={420} y={1070} bg="#fff" size={28} rot={-3}>
        Router
      </Pill>
      <Card at={T.setup} until={T.side - 4} x={110} y={290} w={860} bg="#fff" style={{padding: '16px 26px', display: 'flex', justifyContent: 'center', gap: 26}}>
        <Line at={T.hours} style={{...txt(44), whiteSpace: 'nowrap', background: '#E6F7FF', borderRadius: 20, padding: '6px 18px'}}>
          ⏱️ ready in hours
        </Line>
        <Line at={T.cost} style={{...txt(44, '#1E7A45'), whiteSpace: 'nowrap', background: '#EFFFF4', borderRadius: 20, padding: '6px 18px'}}>
          ₹ low cost
        </Line>
      </Card>
      <Pill at={T.side} until={T.s3} y={300} bg="#fff" size={44} rot={-1}>
        AWS end of the tunnel:
      </Pill>
      <Pill at={T.vgw} until={T.s3} y={410} bg={YELLOW} size={46} rot={2}>
        Virtual Private Gateway
      </Pill>
      <Pill at={T.tgw} until={T.s3} y={520} bg={LILAC} size={44} rot={-2}>
        …or Transit Gateway
      </Pill>
      <Sparkles at={T.armour + 30} x={550} y={VW.tubeY} r={170} n={9} />
      <Sparkles at={T.ipsec + 4} x={550} y={VW.tubeY - 50} r={110} n={7} />
    </Segment>
  );
};

// ------------------------------------------------------------------ dashboard (seg 3 wobbly, seg 4 steady)
const Dashboard: React.FC<{at: number; mode: 'wobbly' | 'steady'; latAt: number}> = ({at: a, mode, latAt}) => {
  const frame = useCurrentFrame();
  const lat = (f: number) => (mode === 'wobbly' ? 0.5 + 0.42 * Math.sin(f / 4.1) * Math.sin(f / 11.3 + 1) + 0.06 * Math.sin(f * 1.7) : 0.22 + 0.015 * Math.sin(f / 3));
  const v = mode === 'wobbly' ? lin(frame, a, a + 16, 0.85, 0.22) + 0.08 * Math.sin(frame / 5) : 0.84 + 0.01 * Math.sin(frame / 7);
  const W = 470;
  const H = 150;
  const draw = prog(frame, latAt, 20);
  const n = 44;
  const pts = Array.from({length: n}).map((_, k) => {
    const f = frame - (n - 1 - k) * 3;
    return `${(k / (n - 1)) * W},${H - lat(f) * H}`;
  });
  const shown = pts.slice(0, Math.max(2, Math.round(n * draw)));
  return (
    <Card at={a} x={100} y={420} w={880} bg="#2B2D6B" style={{padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 18}}>
      <svg width={250} height={170} viewBox="-125 -110 250 170">
        <Gauge x={0} y={0} v={v} s={1.15} label="" />
        <text x={0} y={50} textAnchor="middle" {...vtxt(30, '#fff')}>
          speed
        </text>
      </svg>
      <div>
        <div style={txt(30, YELLOW)}>Latency {mode === 'wobbly' ? '📉📈' : '— flat ✓'}</div>
        <svg width={W} height={H + 8} viewBox={`0 -4 ${W} ${H + 8}`} style={{marginTop: 6}}>
          <rect x={0} y={0} width={W} height={H} rx={10} fill="rgba(255,255,255,0.08)" />
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1={0} y1={H * g} x2={W} y2={H * g} stroke="rgba(255,255,255,0.15)" strokeWidth={2} />
          ))}
          {frame >= latAt ? <polyline points={shown.join(' ')} fill="none" stroke={mode === 'wobbly' ? CORAL : MINT} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" /> : null}
        </svg>
      </div>
    </Card>
  );
};

// ------------------------------------------------------------------ 3. VPN catch
const VpnCatch: React.FC = () => {
  const frame = useCurrentFrame();
  const a = T.s3;
  return (
    <Segment n={3}>
      <Pill at={a + 4} until={T.jam - 2} y={300} bg="#fff" size={52} rot={-2}>
        But the highway is public 😬
      </Pill>
      <Pill at={T.jam} until={T.tb - 2} y={300} bg={CORAL} size={56} rot={2}>
        Traffic jam → speed drops
      </Pill>
      <Dashboard at={T.speed3} mode="wobbly" latAt={T.latency3} />
      <Pill at={T.tb} until={T.same - 2} y={300} bg={YELLOW} size={50} rot={-2}>
        Terabytes every day? 📦📦
      </Pill>
      <Pill at={T.same} until={T.vpnNo - 2} y={300} bg={SKYB} size={50} rot={2}>
        Same speed every time?
      </Pill>
      <Pill at={T.vpnNo} y={300} bg={CORAL} size={52} rot={-2}>
        VPN: not reliable here ✗
      </Pill>
      <FullSvg>
        {/* backlog of crates piling at the factory door */}
        {Array.from({length: 7}).map((_, i) => {
          const t = T.tb + i * 6;
          if (frame < t) return null;
          const [sx] = squash(frame, t);
          const col = i % 3;
          const row = Math.floor(i / 3);
          return <Crate key={i} x={192 + col * 30 + row * 14} y={1300 - row * 30} s={0.75 * sx} color={['#FFB938', '#8FD3FF', '#FF9AA6'][i % 3]} rot={Math.sin(frame / 8 + i) * 4} />;
        })}
        <Mark x={550} y={VW.tubeY - 60} at={T.vpnNo + 4} r={44} />
      </FullSvg>
      <Bubble at={T.jam + 8} until={T.tb - 4} x={540} y={1340} tail={0.75} size={38}>
        Stuck again! 😩
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 4. Direct Connect
const DirectConnect: React.FC = () => {
  const frame = useCurrentFrame();
  const a = T.s4;
  return (
    <Segment n={4}>
      <Pill at={a + 4} until={T.dx - 2} y={300} bg="#fff" size={56} rot={-2}>
        Road #2 🛤️
      </Pill>
      <Pill at={T.dx} until={T.fac4 - 2} y={300} bg={MINT} size={64} rot={-2}>
        Direct Connect 🚄
      </Pill>
      <Pill at={T.rail4} until={T.fac4 - 2} y={452} bg="#fff" size={44} rot={2}>
        your own private railway
      </Pill>
      <Pill at={T.fac4} until={T.fibre - 2} y={300} bg="#fff" size={46} rot={2}>
        Factory → Direct Connect location
      </Pill>
      <Pill at={T.fibre} until={T.aws4 - 2} y={300} bg={SKYB} size={48} rot={-2}>
        physical fibre cable ⚡
      </Pill>
      <Pill at={T.aws4} until={T.inet4 - 2} y={300} bg={MINT} size={52} rot={2}>
        …then straight into AWS
      </Pill>
      <Pill at={T.inet4} until={T.steady - 2} y={300} bg={CORAL} size={52} rot={-2}>
        No internet in between 🚫
      </Pill>
      <FullSvg>{frame >= T.inet4 && frame < T.steady ? <NetCloud x={640} y={660} s={1.3 * squash(frame, T.inet4)[0]} no={springAt(frame, T.noInet, 10)} /> : null}</FullSvg>
      <Dashboard at={T.steady} mode="steady" latAt={T.lat4} />
      <Pill at={T.steady} until={T.big - 2} y={300} bg={MINT} size={52} rot={2}>
        Steady speed, low latency
      </Pill>
      <Pill at={T.big} y={300} bg={YELLOW} size={50} rot={-2}>
        Big data transfer → cheaper ₹↓
      </Pill>
      <Sparkles at={T.aws4 + 6} x={820} y={920} r={140} n={8} />
      <Bubble at={T.steady + 6} until={T.s5 - 4} x={60} y={1340} tail={0.3} size={38}>
        Smooth every time! 😎
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 5. Direct Connect catch
const CAL_PAGES = (() => {
  const w = T.weeks;
  const m = T.months;
  return [
    [T.time5, 'Week 1'],
    [w - 6, 'Week 2'],
    [w + 8, 'Week 4'],
    [w + 18, 'Week 6'],
    [m, 'Month 2'],
    [m + 12, 'Month 3'],
  ] as [number, string][];
})();

const DxCatch: React.FC = () => {
  const frame = useCurrentFrame();
  const a = T.s5;
  let page = CAL_PAGES[0];
  for (const p of CAL_PAGES) if (frame >= p[0]) page = p;
  const flip = frame >= page[0] && frame < page[0] + 6 ? (frame - page[0]) / 6 : 0;
  return (
    <Segment n={5}>
      <Pill at={a + 4} until={T.weeks - 2} y={300} bg="#fff" size={52} rot={-2}>
        But building it takes time 🏗️
      </Pill>
      <Pill at={T.weeks} until={T.exam5 - 2} y={300} bg={YELLOW} size={52} rot={2}>
        weeks… even months 🗓️
      </Pill>
      <FullSvg>
        {frame >= T.time5 && frame < T.exam5 + 4 ? (
          <g transform={`translate(540 560) scale(${squash(frame, T.time5, T.exam5 - 4)[0]})`}>
            <Calendar x={0} y={0} label={page[1]} flip={flip} />
          </g>
        ) : null}
        <Mark x={692} y={VW.railY - 90} at={T.brk + 2} r={40} until={T.backup5} />
      </FullSvg>
      <Pill at={T.exam5} until={T.dx5 - 2} y={300} bg={LILAC} size={52} rot={-2}>
        Exam favourite ⭐
      </Pill>
      <Pill at={T.dx5} until={T.encNeed - 2} y={300} bg={CORAL} size={48} rot={2}>
        Direct Connect: NOT encrypted ⚠️
      </Pill>
      <Pill at={T.notEnc} until={T.encNeed - 2} y={452} bg="#fff" size={40} rot={-2}>
        (not by default)
      </Pill>
      <Pill at={T.encNeed} until={ONE_LINE - 2} y={300} bg={MINT} size={48} rot={-2}>
        Need encryption? Run VPN on top 🔒
      </Pill>
      <Pill at={T.vpn5} until={ONE_LINE - 2} y={452} bg="#fff" size={38} rot={2}>
        IPsec VPN over Direct Connect
      </Pill>
      <Pill at={ONE_LINE} until={T.isliye - 2} y={300} bg={CORAL} size={52} rot={2}>
        Only one line… it can break 💥
      </Pill>
      <Pill at={T.notEnc} until={T.over} x={400} y={1050} bg={CORAL} size={30} rot={-3}>
        🔓 plain data
      </Pill>
      <Pill at={T.over} until={T.brk} x={400} y={1050} bg={MINT} size={30} rot={3}>
        🔒 IPsec on top
      </Pill>
      <Poof at={T.brk} x={692} y={VW.railY - 10} />
      <Pill at={T.isliye} y={300} bg={MINT} size={52} rot={-2}>
        Keep VPN as backup ✓
      </Pill>
      <Sparkles at={T.backup5} x={550} y={VW.tubeY} r={180} n={10} />
      <Bubble at={T.brk + 4} until={T.backup5 + 10} x={540} y={1340} tail={0.75} size={38}>
        Line's down! 😱
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 6. Takeaway
const Failover: React.FC = () => {
  const frame = useCurrentFrame();
  const a = T.most6;
  const cut = T.primary6 + 10;
  const down = frame >= cut;
  const fy = 1100; // DX line
  const vy = 1250; // VPN line
  const L = 230;
  const Rx = 850;
  const dots = (y: number, on: number) =>
    on > 0
      ? Array.from({length: 5}).map((_, i) => {
          const t = (((frame - a) * 0.022 + i / 5) % 1 + 1) % 1;
          return <circle key={i} cx={L + 60 + t * (Rx - L - 120)} cy={y} r={11} fill={YELLOW} stroke={OUT} strokeWidth={3.5} opacity={on} />;
        })
      : null;
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${sx}, ${sy})`, transformOrigin: '540px 1180px'}}>
      <FullSvg>
        <rect x={80} y={1000} width={920} height={330} rx={30} fill="#FFF8E7" stroke={OUT} strokeWidth={SW} />
        {/* factory box */}
        <rect x={110} y={1110} width={120} height={120} rx={14} fill="#F2B45A" stroke={OUT} strokeWidth={5} />
        <text x={170} y={1182} textAnchor="middle" {...vtxt(28)}>
          Factory
        </text>
        {/* AWS box */}
        <rect x={850} y={1110} width={120} height={120} rx={14} fill="#FF9F1C" stroke={OUT} strokeWidth={5} />
        <text x={910} y={1182} textAnchor="middle" {...vtxt(32)}>
          AWS
        </text>
        {/* DX line */}
        <path d={`M${L},1150 Q${L + 40},${fy} ${L + 100},${fy} L${Rx - 100},${fy} Q${Rx - 40},${fy} ${Rx},1150`} stroke={down ? '#9AA3B8' : '#1E9E58'} strokeWidth={12} fill="none" strokeDasharray={down ? '10 16' : undefined} />
        {/* VPN line */}
        <path d={`M${L},1190 Q${L + 40},${vy} ${L + 100},${vy} L${Rx - 100},${vy} Q${Rx - 40},${vy} ${Rx},1190`} stroke={down ? '#2F8CFF' : '#9FB8E8'} strokeWidth={down ? 12 : 8} fill="none" strokeDasharray={down ? undefined : '18 12'} />
        {dots(fy, down ? 0 : 1)}
        {dots(vy, down ? prog(frame, cut + 4, 8) : 0)}
        {down ? <Mark x={770} y={fy} at={cut} r={30} /> : null}
        <text x={540} y={fy - 22} textAnchor="middle" {...vtxt(30, '#1E7A45')} opacity={frame >= DX_PRIMARY ? 1 : 0}>
          Direct Connect · PRIMARY
        </text>
        <text x={540} y={vy + 50} textAnchor="middle" {...vtxt(30, '#1F5FD1')} opacity={frame >= VPN_BACKUP ? 1 : 0}>
          Site-to-Site VPN · BACKUP
        </text>
      </FullSvg>
    </div>
  );
};

const VpnIcon: React.FC = () => (
  <svg width={130} height={110} viewBox="-65 -55 130 110">
    <rect x={-60} y={-24} width={120} height={48} rx={10} fill="rgba(170,235,255,0.8)" stroke={OUT} strokeWidth={5} />
    {[-40, 0, 40].map((x) => (
      <rect key={x} x={x - 6} y={-30} width={12} height={60} rx={4} fill="#8C93A8" stroke={OUT} strokeWidth={3} />
    ))}
    <LockBadge x={0} y={-10} s={0.55} />
  </svg>
);

const DxIcon: React.FC = () => (
  <svg width={130} height={110} viewBox="-65 -60 130 110">
    <line x1={-62} y1={26} x2={62} y2={26} stroke={OUT} strokeWidth={6} />
    <g transform="translate(40 0) scale(0.5)">
      <Train x={0} y={50} crates />
    </g>
  </svg>
);

const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = T.s6;
  const row: React.CSSProperties = {...txt(36), marginTop: 6, whiteSpace: 'nowrap'};
  return (
    <Segment n={6}>
      <Pill at={a + 2} until={T.most6 - 2} y={285} bg={YELLOW} size={56} rot={-2}>
        SAA-C03 exam pattern 📝
      </Pill>
      <Pill at={T.most6} y={285} bg={MINT} size={50} rot={2}>
        Most resilient pattern 🛡️
      </Pill>
      <Card at={a + 20} x={90} y={395} w={900} bg="#EAF6FF" style={{padding: '14px 22px', display: 'flex', alignItems: 'center', gap: 18}}>
        <VpnIcon />
        <div>
          <div style={txt(46, '#1F5FD1')}>Site-to-Site VPN</div>
          <Line at={T.quick} style={row}>
            ⚡ quick to set up & cheap
          </Line>
          <Line at={T.enc6} style={row}>
            🔒 encrypted (IPsec), over internet
          </Line>
        </div>
      </Card>
      <Card at={a + 40} x={90} y={650} w={900} bg="#EFFFF4" style={{padding: '14px 22px', display: 'flex', alignItems: 'center', gap: 18}}>
        <DxIcon />
        <div>
          <div style={txt(46, '#1E7A45')}>Direct Connect</div>
          <Line at={T.steady6} style={row}>
            📈 steady & fast
          </Line>
          <Line at={T.priv6} style={row}>
            🛤️ private line · 📦 lots of data
          </Line>
        </div>
      </Card>
      <Failover />
      <Sparkles at={T.primary6 + 14} x={620} y={1175} r={80} n={7} />
      <Lakshmi x={240} y={1880} s={0.66} enter={a + 6} mood={frame >= T.backup6 ? 'proud' : 'calm'} radio={0} hips={1} look="right" />
      <Tenzin x={840} y={1880} s={0.66} enter={a + 12} mood="happy" thumbs={springAt(frame, T.dx6, 10)} look="left" />
    </Segment>
  );
};

// ------------------------------------------------------------------ 7. CTA
const Outro: React.FC = () => {
  const a = T.s7;
  return (
    <Segment n={7}>
      <Lakshmi x={390} y={1800} s={0.5} enter={a + 8} wave mood="proud" />
      <Tenzin x={690} y={1800} s={0.5} enter={a + 14} wave mood="happy" />
    </Segment>
  );
};

// ------------------------------------------------------------------ backdrop for 6–7
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const layers: {from: number; to: number; el: React.ReactNode}[] = [
    {from: T.s6, to: T.s7 + 12, el: <VpnWorld dim={0.8} railPortal />},
    {
      from: T.s7,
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

export const ReelCqVpnHi: React.FC = () => (
  <R.Shell series="AWS NETWORKING · #7" glow={[]} noHook>
    <WorldLayer />
    <Backdrop />
    <Hook />
    <SiteToSite />
    <VpnCatch />
    <DirectConnect />
    <DxCatch />
    <CastLayer />
    <Takeaway />
    <Outro />
    <div style={{position: 'absolute', left: 58, top: 180, width: 430, height: 54, borderRadius: 27, background: 'rgba(43,34,51,0.8)'}} />
    <R.Cta n={7} ask="How steady is your home internet?" sub="AWS Networking series · Part 7" subAt="Networking" />
  </R.Shell>
);

// ------------------------------------------------------------------ cover
const outlined = (size: number, color = '#fff'): React.CSSProperties => ({...txt(size, color), WebkitTextStroke: `${Math.round(size / 9)}px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 ${size / 11}px 0 ${OUT}`});

export const ReelCqVpnCover: React.FC = () => (
  <AbsoluteFill>
    <VpnWorld />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <Station />
      <Rail fibre={1} />
      <GateSign gate="vgw" />
      <g transform="translate(470 1062)">
        <rect x={-118} y={-26} width={236} height={50} rx={25} fill="#fff" stroke={OUT} strokeWidth={5} />
        <text x={0} y={11} textAnchor="middle" {...vtxt(30)}>
          Direct Connect
        </text>
      </g>
      <Train x={470} />
      <Highway jam={1} />
      <Tunnel glow={0.6} />
      {[360, 500, 640, 770].map((x, i) => (
        <Lorry key={x} x={x} y={VW.laneB} color={['#3BC47A', '#E8475F', '#2F8CFF', '#B04BFF'][i]} spin={0} honk={i === 1 ? 1 : 0} />
      ))}
      {[380, 480, 600, 700].map((x, i) => (
        <Crate key={x} x={x} y={VW.tubeY + 4} s={0.85} lock color={i % 2 ? '#8FD3FF' : '#FFB938'} />
      ))}
    </svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(43,34,51,0.75) 0%, rgba(43,34,51,0.55) 34%, transparent 46%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
      <div style={outlined(112)}>Public internet,</div>
      <div style={outlined(112, YELLOW)}>or own road?</div>
      <div style={{display: 'inline-block', marginTop: 26, transform: 'rotate(-3deg)', background: YELLOW, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '12px 44px', boxShadow: `0 12px 0 ${OUT}`, ...txt(60), fontStyle: 'italic'}}>VPN or Direct Connect? 🤔</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 735, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '8px 34px', ...txt(40), boxShadow: `0 8px 0 ${OUT}`}}>AWS Networking #7 · SAA-C03</div>
    </div>
    <Lakshmi x={250} y={1900} s={0.8} mood="calm" radio={1} look="right" />
    <Tenzin x={830} y={1900} s={0.8} mood="happy" point={1} look="left" />
  </AbsoluteFill>
);
