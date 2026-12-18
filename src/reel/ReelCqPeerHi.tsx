import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import data from '../reel-cq-peer-hi.json';
import {bump, createReel, prog} from './kit';
import {Bubble, OUT, Pill, SW, Sparkles, squash} from './cartoon/Toon';
import {Stars} from './cartoon/Props';
import {Barrier, Bus, BusStand, Farhan, Gurpreet, Isle, MAP, Mark, NetCloud, Office, Road, Sea, SvgText, TEAMS, ease, isle, qPoint, txt} from './cartoon/net/PeerArt';
import type {Pt} from './cartoon/net/PeerArt';

/** Curiosity reel · AWS Networking #5 · VPC Peering vs Transit Gateway. Cartoon style, new cast (Farhan + Gurpreet). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_PEER_FRAMES = R.FRAMES;

const YELLOW = '#FFD84A';
const MINT = '#7CE0A3';
const PINK = '#FF8CC4';
const CORAL = '#FF7B72';
const SKYB = '#8FD3FF';

/** Position along a polyline at t (0..1), by length. */
const walk = (pts: Pt[], t: number): Pt => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = segs.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const k = segs[i] ? Math.min(1, d / segs[i]) : 1;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    }
    d -= segs[i];
  }
  return pts[pts.length - 1];
};

const Card: React.FC<{at: number; until?: number; x: number; y: number; w: number; h?: number; bg?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, until, x, y, w, h, bg = '#fff', children, style}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: bg, border: `${SW}px solid ${OUT}`, borderRadius: 36, boxShadow: `0 12px 0 ${OUT}`, transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 18) * 0.5}deg)`, ...style}}>
      {children}
    </div>
  );
};

const Full: React.FC<{children: React.ReactNode; opacity?: number}> = ({children, opacity = 1}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity}}>
    {children}
  </svg>
);

/** Small chip that pops at `at`. */
const Chip: React.FC<{at: number; bg: string; size?: number; children: React.ReactNode}> = ({at: a, bg, size = 36, children}) => {
  const frame = useCurrentFrame();
  const on = frame >= a;
  const [sx, sy] = on ? squash(frame, a) : [0, 0];
  return (
    <span style={{display: 'inline-block', marginRight: 12, marginTop: 10, background: bg, border: `4px solid ${OUT}`, borderRadius: 999, padding: '4px 20px', ...txt(size), transform: `scale(${sx}, ${sy})`, opacity: on ? 1 : 0}}>{children}</span>
  );
};

const PAIRS: [number, number][] = [];
for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) PAIRS.push([i, j]);
const HUB: Pt = [MAP.cx, MAP.cy];

// ------------------------------------------------------------------ 1. Hook
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const das = at('दस');
  const vpc = at('VPC।');
  const pay = at('Payments');
  const hr = at('HR');
  const an = at('analytics');
  const sabko = at('सबको');
  const kya = at('क्या');
  const sadak = at('सड़क');
  const banao = at('बनाओगे');
  const s2 = segFrom(2);
  return (
    <Segment n={1}>
      <Full>
        {/* chatter between towns */}
        {frame >= sabko && frame < kya + 30
          ? [
              [0, 4],
              [1, 6],
              [2, 8],
              [3, 7],
              [5, 9],
              [6, 2],
            ].map(([i, j], k) => {
              const t = ((frame - sabko + k * 9) % 36) / 36;
              const [x, y] = qPoint(isle(i), isle(j), t, 80);
              return (
                <g key={k} transform={`translate(${x} ${y})`}>
                  <rect x={-20} y={-15} width={40} height={30} rx={10} fill={YELLOW} stroke={OUT} strokeWidth={4} />
                  <path d="M-8,14 L-12,24 L2,14" fill={YELLOW} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
                  <circle cx={-8} cy={0} r={3} fill={OUT} />
                  <circle cx={0} cy={0} r={3} fill={OUT} />
                  <circle cx={8} cy={0} r={3} fill={OUT} />
                </g>
              );
            })
          : null}
        {/* "a road from every VPC to every VPC?" */}
        {PAIRS.map(([i, j], k) => {
          const a = kya + 10 + k * 2;
          return <Road key={k} a={isle(i)} b={isle(j)} t={prog(frame, a, 10)} w={10} dash={false} color="#B9B3C9" />;
        })}
        {TEAMS.map((tm, i) => {
          const [x, y] = isle(i);
          const g = i === 0 ? bump(frame, pay, 40) : i === 1 ? bump(frame, hr, 40) : i === 2 ? bump(frame, an, 40) : 0;
          return <Isle key={i} x={x} y={y} name={tm.name} cidr={tm.cidr} roof={tm.roof} enter={das + i * 4} seed={i} glow={g} />;
        })}
        {[0, 1, 2, 3].map((k) => {
          const a = sadak + k * 5;
          if (frame < a) return null;
          const [sx] = squash(frame, a);
          const pos: Pt[] = [
            [400, 610],
            [680, 560],
            [560, 860],
            [380, 880],
          ];
          return (
            <text key={k} x={pos[k][0]} y={pos[k][1]} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={90 * sx} fill={CORAL} stroke={OUT} strokeWidth={6} paintOrder="stroke fill" transform={`rotate(${Math.sin(frame / 6 + k) * 10} ${pos[k][0]} ${pos[k][1]})`}>
              ?
            </text>
          );
        })}
      </Full>
      <Pill at={6} until={vpc - 4} y={258} bg="#fff" size={44}>
        1 company 🏢
      </Pill>
      <Pill at={vpc} until={s2 - 4} y={258} bg={YELLOW} size={44}>
        10 teams = 10 VPCs
      </Pill>
      <Farhan x={180} y={1890} s={0.62} enter={2} tablet={frame < sadak} mood={frame >= sadak ? 'shocked' : frame >= kya ? 'stressed' : 'smile'} clutch={ease(prog(frame, sadak, 10))} look="up" />
      <Pill at={8} until={sabko} x={560} y={1330} bg="#fff" size={36} rot={2}>
        Farhan · platform tech lead
      </Pill>
      <Bubble at={kya + 6} x={360} y={1290} tail={0.12} size={46}>
        A road from every VPC
        <br />
        to every VPC?! 😰
      </Bubble>
      <Sparkles at={banao} x={540} y={720} r={260} n={10} color={CORAL} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 2. VPC Peering
const Peering: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const join = at('जोड़ने', 2);
  const peer = at('Peering', 2);
  const priv = at('private', 2);
  const inet = at('internet', 2);
  const guz = at('गुज़रती', 2);
  const aws = at('AWS', 2);
  const shart = at('शर्त', 2);
  const addr = at('address', 2);
  const cidr = at('CIDR', 2);
  const aapas = at('आपस', 2);
  const over = at('overlap', 2);
  const hone = at('होने', 2);
  const L: Pt = [250, 610];
  const Rr: Pt = [830, 610];
  const busT = frame >= priv ? ((frame - priv) % 80) / 80 : -1;
  const busPos = busT >= 0 ? (busT < 0.5 ? busT * 2 : 2 - busT * 2) : 0;
  const clashL = prog(frame, aapas, over - aapas);
  const boxIn = ease(prog(frame, aws, 14));
  return (
    <Segment n={2}>
      <Full>
        {/* inside AWS boundary */}
        {boxIn > 0 ? (
          <g opacity={boxIn}>
            <rect x={96} y={478} width={888} height={320} rx={40} fill="rgba(255,185,56,0.18)" stroke="#FF9E1A" strokeWidth={7} strokeDasharray="22 14" strokeDashoffset={-frame * 0.6} />
            <rect x={118} y={456} width={210} height={46} rx={23} fill="#FF9E1A" stroke={OUT} strokeWidth={4} />
            <SvgText x={223} y={489} size={30} halo="#FF9E1A">
              Inside AWS
            </SvgText>
          </g>
        ) : null}
        <Road a={L} b={Rr} t={prog(frame, join, peer - join)} w={34} />
        {busT >= 0 ? <Bus x={L[0] + 120 + (Rr[0] - L[0] - 240) * busPos} y={596} s={0.8} flip={busT >= 0.5} color={YELLOW} /> : null}
        <Isle x={L[0]} y={L[1]} r={74} name="Payments" cidr="10.1.0.0/16" roof={TEAMS[0].roof} enter={a + 2} nameSize={32} glow={frame >= addr ? 0.6 + 0.4 * Math.sin(frame / 5) : 0} />
        <Isle x={Rr[0]} y={Rr[1]} r={74} name="HR" cidr="10.2.0.0/16" roof={TEAMS[1].roof} enter={a + 8} nameSize={32} glow={frame >= addr ? 0.6 + 0.4 * Math.sin(frame / 5 + 1) : 0} seed={2} />
        {frame >= priv ? (
          <g transform={`translate(540 548) scale(${squash(frame, priv)[0]})`}>
            <rect x={-78} y={-24} width={156} height={44} rx={10} fill={MINT} stroke={OUT} strokeWidth={4} />
            <text x={0} y={9} textAnchor="middle" fontFamily="inherit" fontWeight={700} fontSize={28} fill={OUT}>
              🔒 private
            </text>
          </g>
        ) : null}
        {/* not via internet */}
        <NetCloud x={540} y={372} s={0.85} enter={inet} />
        {frame >= guz ? <path d={`M540,418 L540,${418 + 56 * prog(frame, guz, 8)}`} stroke={OUT} strokeWidth={6} strokeDasharray="10 10" /> : null}
        <Mark x={650} y={440} at={guz + 6} s={0.8} />
        {frame >= addr ? (
          <SvgText x={540} y={835} size={32} color="#1E9E58">
            10.1 ≠ 10.2 ✓
          </SvgText>
        ) : null}
        {/* the clash pair */}
        <Road a={[330, 1130]} b={[540, 1130]} t={clashL} w={30} dash={false} />
        <Road a={[750, 1130]} b={[540, 1130]} t={clashL} w={30} dash={false} />
        <Isle x={250} y={1130} r={66} name="Search" cidr="10.1.0.0/16" roof={TEAMS[3].roof} enter={cidr} nameSize={30} clash={frame >= over ? 1 : 0} />
        <Isle x={830} y={1130} r={66} name="Mobile" cidr="10.1.0.0/16" roof={TEAMS[5].roof} enter={cidr + 6} nameSize={30} clash={frame >= over ? 1 : 0} seed={3} />
        {frame >= over ? (
          <g transform={`translate(540 1130) scale(${squash(frame, over)[0]}) rotate(${frame * 2})`}>
            <path d="M0,-80 L18,-30 L70,-46 L36,-6 L80,24 L26,30 L30,82 L0,40 L-30,82 L-26,30 L-80,24 L-36,-6 L-70,-46 L-18,-30 Z" fill={YELLOW} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          </g>
        ) : null}
        <Mark x={540} y={1130} at={over + 4} />
      </Full>
      <Pill at={peer} y={668} bg="#fff" size={44} rot={0}>
        VPC Peering
      </Pill>
      <Card at={shart} x={120} y={870} w={840} bg="#FFF6D6" style={{padding: '14px 26px', textAlign: 'center'}}>
        <div style={txt(42)}>
          Rule: CIDRs must <span style={{color: '#E0314B'}}>not overlap</span>
        </div>
      </Card>
      <Pill at={hone} y={1290} bg={CORAL} size={40} rot={2}>
        Same CIDR = no peering ✗
      </Pill>
      <Farhan x={180} y={1890} s={0.62} enter={a + 4} tablet={frame < over} mood={frame >= over ? 'shocked' : frame >= shart ? 'think' : 'smile'} look="up" />
      <Gurpreet x={900} y={1890} s={0.62} enter={peer} mirror mood={frame >= over ? 'wow' : 'laugh'} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 3. Not transitive + 45 roads
const Twist: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const A = at('A', 3);
  const B = at('B', 3);
  const C = at('C', 3);
  const kya = at('क्या', 3);
  const hokar = at('होकर', 3);
  const nahi = at('नहीं!', 3);
  const peer = at('Peering', 3);
  const jodi = at('जोड़ी', 3);
  const alag = at('अलग', 3);
  const das = at('दस', 3);
  const paint = at('पैंतालीस', 3);
  const sadke = at('सड़कें', 3);
  const route = at('route', 3);
  const PA: Pt = [200, 700];
  const PB: Pt = [540, 700];
  const PC: Pt = [880, 700];
  const out1 = das - 4;
  const abc = frame < out1 + 8;
  const abcO = 1 - prog(frame, out1, 8);
  // bus A -> B -> (blocked)
  const bus1 = (() => {
    if (frame < kya + 10) return null;
    const t1 = prog(frame, kya + 10, hokar - kya + 4);
    const t2 = prog(frame, hokar + 18, 16);
    const x = 270 + (PB[0] - 270) * ease(t1) + 70 * ease(t2);
    return {x: Math.min(x, 600), stopped: frame >= hokar + 34};
  })();
  const down = ease(prog(frame, hokar + 20, 10));
  // bus on the direct A-C road
  const t3 = prog(frame, at('चाहिए', 3), 40);
  const busC = qPoint(PA, PC, 0.08 + 0.84 * t3, 260);
  // web of 45 roads
  const webStart = das + 10;
  const per = (sadke - webStart) / 45;
  const drawn = frame < webStart ? 0 : Math.min(45, Math.floor((frame - webStart) / per) + 1);
  return (
    <Segment n={3}>
      {abc ? (
        <Full opacity={abcO}>
          <Road a={PA} b={PB} t={prog(frame, A + 4, B - A + 20)} w={30} />
          <Road a={PB} b={PC} t={prog(frame, C - 10, 26)} w={30} />
          <Road a={PA} b={PC} t={prog(frame, alag, 24)} w={26} bend={260} color="#9C96AE" />
          <Isle x={PA[0]} y={PA[1]} r={64} name="VPC A" cidr="10.1.0.0/16" roof={TEAMS[0].roof} enter={a + 4} badge="A" />
          <Isle x={PB[0]} y={PB[1]} r={64} name="VPC B" cidr="10.2.0.0/16" roof={TEAMS[1].roof} enter={a + 10} badge="B" seed={2} glow={frame >= hokar && frame < nahi + 30 ? 0.7 : 0} />
          <Isle x={PC[0]} y={PC[1]} r={64} name="VPC C" cidr="10.3.0.0/16" roof={TEAMS[2].roof} enter={a + 16} badge="C" seed={4} />
          {frame >= A + 30 ? <SvgText x={370} y={662} size={28} color="#1E9E58">peered ✓</SvgText> : null}
          {frame >= C + 20 ? <SvgText x={710} y={662} size={28} color="#1E9E58">peered ✓</SvgText> : null}
          {frame >= hokar + 18 ? <Barrier x={630} y={672} down={down} len={110} /> : null}
          {bus1 && frame < jodi ? <Bus x={bus1.x} y={680} s={0.8} label="A → C" stopped={bus1.stopped} color={YELLOW} /> : null}
          <Mark x={600} y={580} at={nahi} until={jodi} s={1.2} />
          {frame >= alag + 20 ? <Bus x={busC[0]} y={busC[1] - 16} s={0.8} label="A → C" color={MINT} /> : null}
          <Mark x={540} y={500} at={at('चाहिए', 3) + 38} ok />
        </Full>
      ) : null}
      {abc ? (
        <>
          <Pill at={a + 2} until={kya} y={300} bg={YELLOW} size={50}>
            The twist 🌀
          </Pill>
          <Pill at={kya} until={nahi} y={300} bg="#fff" size={46}>
            A → B → C ?
          </Pill>
          <Pill at={peer} until={out1} y={300} bg={CORAL} size={44}>
            Peering is NOT transitive
          </Pill>
          <Pill at={jodi} until={out1} y={950} bg="#fff" size={40} rot={1}>
            Every pair needs its own road
          </Pill>
        </>
      ) : (
        <>
          <Full>
            {PAIRS.map(([i, j], k) => (
              <Road key={k} a={isle(i)} b={isle(j)} t={prog(frame, webStart + k * per, 6)} w={9} dash={false} color={k === drawn - 1 ? '#FF4D5E' : '#A9A3BC'} />
            ))}
            {TEAMS.map((tm, i) => {
              const [x, y] = isle(i);
              return <Isle key={i} x={x} y={y} r={46} name={tm.name} roof={tm.roof} enter={das + i * 2} seed={i} nameSize={28} />;
            })}
          </Full>
          <Card at={webStart} x={380} y={560} w={320} bg="#fff" style={{padding: '12px 0', textAlign: 'center'}}>
            <div style={txt(34, '#6A6F85')}>Peering roads</div>
            <div style={{...txt(110, drawn >= 45 ? '#E0314B' : OUT), transform: `scale(${1 + 0.15 * bump(frame, sadke, 14)})`}}>{drawn}</div>
            <div style={{...txt(30, '#6A6F85'), opacity: frame >= paint ? 1 : 0}}>10 × 9 ÷ 2 = 45</div>
          </Card>
          <Card at={route} x={320} y={830} w={440} bg="#FFF6D6" style={{padding: '10px 18px'}}>
            <div style={txt(30)}>Payments route table</div>
            {['10.2.0.0/16 → pcx-HR', '10.3.0.0/16 → pcx-Analytics', '…9 entries per VPC'].map((r, i) => (
              <div key={i} style={{...txt(27, i === 2 ? '#E0314B' : '#2F6BE0'), opacity: prog(frame, route + 4 + i * 5, 5)}}>
                {r}
              </div>
            ))}
          </Card>
        </>
      )}
      <Farhan x={180} y={1890} s={0.62} enter={a + 6} tablet={frame < paint} mood={frame >= das ? 'stressed' : frame >= nahi ? 'shocked' : 'think'} clutch={ease(prog(frame, paint, 10))} sweat={frame >= das} look="up" />
      <Gurpreet x={900} y={1890} s={0.62} enter={a + 10} mirror mood={frame >= nahi && frame < das ? 'wow' : 'smile'} />
      <Bubble at={hokar} until={nahi} x={250} y={1340} tail={0.1} size={44} kind="thought">
        Via B? 🤔
      </Bubble>
      <Bubble at={sadke} x={260} y={1330} tail={0.1} size={44}>
        45 roads?! 😵
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 4. Transit Gateway
const Spoke: React.FC<{i: number; a: number}> = ({i, a}) => {
  const frame = useCurrentFrame();
  return <Road a={isle(i)} b={HUB} t={prog(frame, a, 14)} w={22} color="#9C96AE" />;
};

const Gateway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const transit = at('Transit', 4);
  const shahar = at('शहर', 4);
  const bus = at('bus', 4);
  const har = at('हर', 4);
  const judta = at('जुड़ता', 4);
  const koi = at('कोई', 4);
  const pahunch = at('पहुँच', 4);
  const das = at('दस', 4);
  const conn = at('connections', 4);
  const office = at('office', 4);
  const vpn = at('VPN', 4);
  const dx = at('Direct', 4);
  const spokeAt = (i: number) => har + 6 + i * ((judta - har) / 10);
  // demo bus: Payments -> hub -> Search
  const demo = prog(frame, koi, pahunch - koi);
  const demoP = walk([isle(0), HUB, isle(3)], demo);
  // ambient buses
  const routes: [number, number][] = [
    [7, 2],
    [5, 9],
    [1, 6],
    [8, 4],
    [3, 0],
    [9, 5],
  ];
  const OFF: Pt = [540, 1225];
  return (
    <Segment n={4}>
      <Full>
        {TEAMS.map((_, i) => (
          <Spoke key={i} i={i} a={spokeAt(i)} />
        ))}
        {/* office links */}
        {frame >= vpn ? <path d={`M515,1160 L515,${1160 - 290 * prog(frame, vpn, 14)}`} stroke="#FF9E1A" strokeWidth={10} strokeDasharray="20 12" strokeDashoffset={frame} strokeLinecap="round" /> : null}
        {frame >= dx ? (
          <g>
            <path d={`M560,1160 L560,${1160 - 290 * prog(frame, dx, 14)}`} stroke={OUT} strokeWidth={22} strokeLinecap="round" />
            <path d={`M560,1160 L560,${1160 - 290 * prog(frame, dx, 14)}`} stroke="#7C5CFF" strokeWidth={12} strokeLinecap="round" />
          </g>
        ) : null}
        {TEAMS.map((tm, i) => {
          const [x, y] = isle(i);
          return <Isle key={i} x={x} y={y} r={46} name={tm.name} roof={tm.roof} enter={a + 2 + i * 2} seed={i} nameSize={28} glow={(i === 0 || i === 3) && frame >= koi && frame < pahunch + 20 ? 0.8 : 0} />;
        })}
        {/* buses through the hub */}
        {frame >= koi + 20
          ? routes.map(([i, j], k) => {
              const per = 90;
              const t = ((frame - koi - 20 + k * 15) % per) / per;
              const p = walk([isle(i), HUB, isle(j)], t);
              const p2 = walk([isle(i), HUB, isle(j)], t + 0.01);
              return <Bus key={k} x={p[0]} y={p[1] - 12} s={0.45} flip={p2[0] < p[0]} color={[MINT, SKYB, PINK, YELLOW, CORAL, '#C9B5FF'][k]} seed={k} />;
            })
          : null}
        <BusStand x={HUB[0]} y={HUB[1]} s={0.92} enter={transit} busy={frame >= koi ? 1 : 0} />
        {frame >= koi && frame < pahunch + 30 ? <Bus x={demoP[0]} y={demoP[1] - 14} s={0.78} label="Payments → Search" flip={demo > 0.5 ? false : demoP[0] > 540} color={YELLOW} /> : null}
        {/* spoke counters */}
        {TEAMS.map((_, i) => {
          const a2 = das + 8 + i * 3;
          if (frame < a2) return null;
          const [x, y] = qPoint(isle(i), HUB, 0.3);
          const [sx] = squash(frame, a2);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${sx})`}>
              <circle r={22} fill={YELLOW} stroke={OUT} strokeWidth={4} />
              <text y={10} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={26} fill={OUT}>
                {i + 1}
              </text>
            </g>
          );
        })}
        {frame >= vpn + 6 ? (
          <SvgText x={425} y={1215} size={32} color="#C76A00" anchor="end">
            VPN
          </SvgText>
        ) : null}
        {frame >= dx + 6 ? (
          <SvgText x={655} y={1215} size={32} color="#5B3BE0" anchor="start">
            Direct Connect
          </SvgText>
        ) : null}
        <Office x={OFF[0]} y={OFF[1]} s={0.85} enter={office} />
        {frame >= vpn + 14 ? <Bus x={515} y={1160 - 290 * (((frame - vpn) % 50) / 50)} s={0.4} color="#FFB938" /> : null}
      </Full>
      <Pill at={transit} until={das - 4} y={258} bg={PINK} size={42}>
        Transit Gateway = bus stand 🚌
      </Pill>
      <Pill at={das} y={258} bg={MINT} size={42}>
        10 VPCs → just 10 connections
      </Pill>
      <Farhan x={180} y={1890} s={0.62} enter={a + 4} tablet={frame < conn} mood={frame >= das ? 'relieved' : frame >= koi ? 'smile' : 'stressed'} cheer={ease(prog(frame, conn, 10)) * (1 - prog(frame, office, 10))} look="up" />
      <Gurpreet x={900} y={1890} s={0.62} enter={shahar} mirror whistle={frame >= bus && frame < har + 10} punch={frame >= koi} mood="laugh" />
      <Bubble at={har + 10} until={koi} x={560} y={1330} tail={0.85} size={40}>
        One road each, ji!
      </Bubble>
      <Bubble at={koi + 4} until={das} x={460} y={1330} tail={0.9} size={40}>
        Any VPC → any VPC!
      </Bubble>
      <Sparkles at={conn} x={540} y={720} r={260} n={10} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 5. Choose
const MiniPeer: React.FC<{a: number}> = ({a}) => {
  const frame = useCurrentFrame();
  const P: Pt[] = [
    [110, 60],
    [40, 190],
    [180, 190],
  ];
  const t = ((frame - a) % 60) / 60;
  const bp = qPoint(P[1], P[2], t);
  return (
    <svg width={260} height={280} viewBox="-20 -10 240 260" style={{overflow: 'visible'}}>
      <Road a={P[0]} b={P[1]} t={prog(frame, a, 12)} w={14} />
      <Road a={P[1]} b={P[2]} t={prog(frame, a + 6, 12)} w={14} />
      <Road a={P[0]} b={P[2]} t={prog(frame, a + 12, 12)} w={14} />
      {P.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${squash(frame, a + i * 3)[0]})`}>
          <ellipse rx={38} ry={30} fill="#F2D38C" stroke={OUT} strokeWidth={5} />
          <ellipse rx={30} ry={22} cy={-3} fill="#86D46E" stroke={OUT} strokeWidth={3} />
          <path d="M-10,-4 L0,-14 L10,-4 Z M-8,-4 L8,-4 L8,8 L-8,8 Z" fill={TEAMS[i].roof} stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />
        </g>
      ))}
      {frame >= a + 20 ? <Bus x={bp[0]} y={bp[1] - 10} s={0.35} color={YELLOW} /> : null}
    </svg>
  );
};

const MiniHub: React.FC<{a: number; office: number}> = ({a, office}) => {
  const frame = useCurrentFrame();
  const n = 14;
  const pts: Pt[] = Array.from({length: n}).map((_, i) => {
    const ang = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [Math.cos(ang) * 150, Math.sin(ang) * 150];
  });
  return (
    <svg width={380} height={380} viewBox="-190 -190 380 380" style={{overflow: 'visible'}}>
      {pts.map((p, i) => (
        <Road key={i} a={p} b={[0, 0]} t={prog(frame, a + i, 10)} w={8} dash={false} color="#9C96AE" />
      ))}
      {pts.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${squash(frame, a + i)[0]})`}>
          <ellipse rx={20} ry={16} fill="#86D46E" stroke={OUT} strokeWidth={4} />
          <path d="M-7,-2 L0,-9 L7,-2 Z" fill={TEAMS[i % 10].roof} stroke={OUT} strokeWidth={2} />
        </g>
      ))}
      {frame >= office ? (
        <g transform={`translate(150 150) scale(${squash(frame, office)[0]})`}>
          <line x1={0} y1={0} x2={-120} y2={-120} stroke="#7C5CFF" strokeWidth={8} />
          <rect x={-26} y={-30} width={52} height={50} rx={6} fill="#E9ECF5" stroke={OUT} strokeWidth={4} />
          <rect x={-16} y={-20} width={12} height={10} fill={SKYB} stroke={OUT} strokeWidth={2} />
          <rect x={4} y={-20} width={12} height={10} fill={SKYB} stroke={OUT} strokeWidth={2} />
        </g>
      ) : null}
      {Array.from({length: 5}).map((_, k) => {
        if (frame < a + 20) return null;
        const t = ((frame - a + k * 18) % 70) / 70;
        const i = (k * 3) % n;
        const j = (k * 5 + 7) % n;
        const p = walk([pts[i], [0, 0], pts[j]], t);
        return <circle key={k} cx={p[0]} cy={p[1]} r={9} fill={[YELLOW, MINT, CORAL, SKYB, PINK][k]} stroke={OUT} strokeWidth={3} />;
      })}
      <g transform={`scale(${squash(frame, a)[0]})`}>
        <circle r={52} fill={PINK} stroke={OUT} strokeWidth={6} />
        <text y={11} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={32} fill={OUT}>
          TGW
        </text>
      </g>
    </svg>
  );
};

const Choose: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const sirf = at('सिर्फ़', 5);
  const peering = at('peering', 5);
  const sasti = at('सस्ती', 5);
  const sidhi = at('सीधी', 5);
  const darjan = at('दर्जनों', 5);
  const acc = at('accounts', 5);
  const office = at('office', 5);
  const tgw = at('Transit', 5);
  const hub = at('Hub', 5);
  const control = at('control', 5);
  return (
    <Segment n={5}>
      <Pill at={a + 2} y={262} bg={YELLOW} size={50}>
        Which one, when? 🤔
      </Pill>
      <Card at={a + 18} x={90} y={380} w={900} h={360} bg="#E6FFF0" style={{padding: '26px 34px'}}>
        <div style={{...txt(58), transformOrigin: '0 50%', transform: `scale(${1 + 0.12 * bump(frame, sirf, 16)})`}}>2–3 VPCs</div>
        <div style={{...txt(50, '#1E9E58'), marginTop: 8, opacity: frame >= peering ? 1 : 0}}>→ VPC Peering</div>
        <div style={{marginTop: 14, width: 520}}>
          <Chip at={sasti} bg={YELLOW}>
            cheap 💰
          </Chip>
          <Chip at={sidhi} bg="#fff">
            simple ✓
          </Chip>
        </div>
        <div style={{position: 'absolute', right: 40, top: 30}}>
          <MiniPeer a={a + 26} />
        </div>
      </Card>
      <Card at={darjan} x={90} y={780} w={900} h={500} bg="#FFE9F4" style={{padding: '26px 34px'}}>
        <div style={txt(54)}>Dozens of VPCs</div>
        <div style={{marginTop: 4, width: 520}}>
          <Chip at={acc} bg="#fff">
            many accounts
          </Chip>
          <Chip at={office} bg="#fff">
            office networks
          </Chip>
        </div>
        <div style={{...txt(48, '#B0186A'), marginTop: 16, opacity: frame >= tgw ? 1 : 0}}>→ Transit Gateway</div>
        <div style={{marginTop: 6, width: 520}}>
          <Chip at={hub} bg={PINK}>
            hub & spoke
          </Chip>
          <Chip at={control} bg={YELLOW}>
            central control
          </Chip>
        </div>
        <div style={{position: 'absolute', right: 10, top: 50}}>
          <MiniHub a={darjan + 4} office={office} />
        </div>
      </Card>
      <Farhan x={180} y={1890} s={0.62} enter={a + 4} point={ease(prog(frame, peering, 8)) * (1 - prog(frame, darjan, 8))} pointDeg={-80} mood={frame >= sasti ? 'relieved' : 'think'} tablet={frame >= darjan} />
      <Gurpreet x={900} y={1890} s={0.62} enter={a + 8} mirror thumb={ease(prog(frame, tgw, 8)) * (1 - prog(frame, control - 4, 6))} whistle={frame >= control} mood="laugh" />
      <Sparkles at={tgw} x={540} y={1010} r={220} n={9} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 6. Exam card
const Row: React.FC<{at: number; icon: string; children: React.ReactNode}> = ({at: a, icon, children}) => {
  const frame = useCurrentFrame();
  const pre = frame < a;
  const [sx, sy] = pre ? [1, 1] : squash(frame, a);
  const stamp = squash(frame, a + 8)[0];
  return (
    <div style={{display: 'flex', alignItems: 'center', height: 76, transform: `scale(${sx}, ${sy})`, transformOrigin: '0 50%', opacity: pre ? 0.18 + 0.06 * Math.sin(frame / 8) : 1, filter: pre ? 'blur(3px)' : undefined}}>
      <span style={{...txt(44), width: 64}}>{icon}</span>
      <span style={{...txt(44), flex: 1}}>{children}</span>
      <span style={{display: 'inline-block', width: 52, height: 52, borderRadius: 26, background: '#3BC47A', border: `4px solid ${OUT}`, ...txt(34, '#fff'), textAlign: 'center', lineHeight: '46px', transform: `scale(${stamp}) rotate(-12deg)`, opacity: frame >= a + 8 ? 1 : 0}}>✓</span>
    </div>
  );
};

const Exam: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const vpc = at('VPC', 6);
  const ek = at('एक-एक', 6);
  const tr1 = at('transitive', 6);
  const cidr = at('CIDR', 6);
  const tgw = at('Transit', 6);
  const hub = at('hub', 6);
  const routing = at('routing', 6);
  const hazar = at('हज़ारों', 6);
  return (
    <Segment n={6}>
      <Pill at={a + 2} y={262} bg={YELLOW} size={48}>
        SAA-C03 exam card 📝
      </Pill>
      <Card at={a + 10} x={90} y={385} w={900} bg="#E6FFF0" style={{padding: '20px 34px 16px'}}>
        <div style={{...txt(56, '#1E9E58'), marginBottom: 6, transformOrigin: '0 50%', transform: `scale(${1 + 0.12 * bump(frame, vpc, 16)})`}}>VPC Peering</div>
        <Row at={ek} icon="🤝">
          Pair by pair
        </Row>
        <Row at={tr1 - 2} icon="🚫">
          Not transitive
        </Row>
        <Row at={cidr} icon="⚠️">
          No CIDR overlap
        </Row>
      </Card>
      <Card at={a + 22} x={90} y={815} w={900} bg="#FFE9F4" style={{padding: '20px 34px 16px'}}>
        <div style={{...txt(56, '#B0186A'), marginBottom: 6, transformOrigin: '0 50%', transform: `scale(${1 + 0.12 * bump(frame, tgw, 16)})`}}>Transit Gateway</div>
        <Row at={hub} icon="🚌">
          Hub and spoke
        </Row>
        <Row at={routing - 8} icon="🔁">
          Transitive routing
        </Row>
        <Row at={hazar} icon="🏢">
          1000s of VPCs + on-prem
        </Row>
      </Card>
      <Farhan x={180} y={1890} s={0.62} enter={a + 4} tablet mood={frame >= tgw ? 'relieved' : 'smile'} look="up" />
      <Gurpreet x={900} y={1890} s={0.62} enter={a + 8} mirror punch mood="laugh" />
    </Segment>
  );
};

// ------------------------------------------------------------------ 7. CTA
const Outro: React.FC = () => {
  const a = segFrom(7);
  return (
    <Segment n={7}>
      <Farhan x={380} y={1880} s={0.42} enter={a + 8} wave mood="relieved" />
      <Gurpreet x={700} y={1880} s={0.42} enter={a + 14} wave mood="laugh" mirror />
    </Segment>
  );
};

// ------------------------------------------------------------------ backdrop
const Cork: React.FC = () => (
  <AbsoluteFill style={{background: '#D9A066', backgroundImage: 'radial-gradient(rgba(120,70,30,0.35) 3px, transparent 3px), radial-gradient(rgba(255,230,190,0.3) 2px, transparent 2px)', backgroundSize: '38px 38px, 26px 26px', backgroundPosition: '0 0, 13px 17px'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 26, background: '#8A5A30', borderBottom: `5px solid ${OUT}`}} />
  </AbsoluteFill>
);

const Ticket: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#FFE7A8'}}>
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(-45deg, rgba(255,62,154,0.08) 0 40px, transparent 40px 80px)', backgroundPosition: `${frame * 0.5}px 0`}} />
      {[40, 1040].map((x) => (
        <div key={x} style={{position: 'absolute', left: x - 6, top: 0, bottom: 0, width: 12, backgroundImage: `radial-gradient(circle, ${OUT} 5px, transparent 6px)`, backgroundSize: '12px 36px', opacity: 0.35}} />
      ))}
    </AbsoluteFill>
  );
};

const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const s5 = segFrom(5);
  const s6 = segFrom(6);
  const s7 = segFrom(7);
  const layers: {from: number; to: number; el: React.ReactNode}[] = [
    {from: -100, to: s5 + 12, el: <Sea />},
    {from: s5, to: s6 + 12, el: <Cork />},
    {from: s6, to: s7 + 12, el: <Ticket />},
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
        const o = i === 0 ? 1 : prog(frame, l.from, 10);
        return (
          <AbsoluteFill key={i} style={{opacity: o}}>
            {l.el}
          </AbsoluteFill>
        );
      })}
    </>
  );
};

export const ReelCqPeerHi: React.FC = () => (
  <R.Shell series="AWS NETWORKING · #5" glow={[]} noHook>
    <Backdrop />
    <Hook />
    <Peering />
    <Twist />
    <Gateway />
    <Choose />
    <Exam />
    <Outro />
    <div style={{position: 'absolute', left: 58, top: 180, width: 420, height: 54, borderRadius: 27, background: 'rgba(43,34,51,0.8)'}} />
    <R.Cta n={7} ask="How many family WhatsApp groups? Who's the bus stand?" sub="AWS Networking series · Part 5" subAt="Networking" />
  </R.Shell>
);

// ------------------------------------------------------------------ cover
const outlined = (size: number, color = '#fff'): React.CSSProperties => ({...txt(size, color), WebkitTextStroke: `${Math.round(size / 9)}px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 ${size / 11}px 0 ${OUT}`});

export const ReelCqPeerCover: React.FC = () => (
  <AbsoluteFill>
    <Sea />
    <Full>
      <g transform="translate(540 1000) scale(0.85) translate(-540 -720)">
        {TEAMS.map((_, i) => (
          <Road key={i} a={isle(i)} b={HUB} t={1} w={22} color="#9C96AE" />
        ))}
        {TEAMS.map((tm, i) => {
          const [x, y] = isle(i);
          return <Isle key={i} x={x} y={y} r={46} name={tm.name} roof={tm.roof} nameSize={28} seed={i} />;
        })}
        <Bus x={420} y={560} s={0.55} color={MINT} />
        <Bus x={680} y={880} s={0.55} color={CORAL} flip />
        <BusStand x={HUB[0]} y={HUB[1]} s={0.92} busy={1} />
      </g>
    </Full>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(43,34,51,0.6) 0%, rgba(43,34,51,0.25) 26%, transparent 34%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
      <div style={outlined(112)}>10 VPCs, 45 roads?</div>
      <div style={outlined(112, YELLOW)}>Or 1 bus stand?</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center'}}>
      <div style={{display: 'inline-block', transform: 'rotate(-3deg)', background: YELLOW, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '10px 44px', boxShadow: `0 12px 0 ${OUT}`, ...txt(56), fontStyle: 'italic'}}>Peering vs Transit Gateway 🚌</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1395, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '8px 34px', ...txt(42), boxShadow: `0 8px 0 ${OUT}`}}>AWS Networking #5 · SAA-C03</div>
    </div>
    <Farhan x={190} y={1890} s={0.6} mood="stressed" tablet look="up" />
    <Gurpreet x={890} y={1890} s={0.6} mirror mood="laugh" whistle />
  </AbsoluteFill>
);
