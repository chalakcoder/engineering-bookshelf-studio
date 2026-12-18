import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-cq-vpc-hi.json';
import {bump, createReel, prog} from './kit';
import {Bubble, OUT, Pill, SW, Sparkles, Title, squash} from './cartoon/Toon';
import {ServerBot, Stars} from './cartoon/Props';
import {
  Blueprint,
  BrickWall,
  DbCyl,
  Desk,
  Envelope,
  FloorBox,
  Globe,
  Kavya,
  Lock,
  MainDoor,
  ParkMap,
  Raju,
  RouteBoard,
  Safe,
  SiteSky,
  Stamp,
  StartupNook,
  SubnetTag,
  Visitor,
  ease,
  txt,
} from './cartoon/net/VpcArt';
import type {RouteRow} from './cartoon/net/VpcArt';

/** Curiosity reel · AWS Networking #1 · VPC, subnets, route tables. Cartoon style, new cast (Kavya + Raju). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_VPC_FRAMES = R.FRAMES;

const YELLOW = '#FFD84A';
const MINT = '#7CE0A3';
const SKYB = '#8FD3FF';
const LILAC = '#C9B5FF';
const CORAL = '#FF7B72';

type Pt = [number, number];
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

const Card: React.FC<{at: number; until?: number; x: number; y: number; w: number; bg?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, until, x, y, w, bg = '#fff', children, style}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', background: bg, border: `${SW}px solid ${OUT}`, borderRadius: 36, boxShadow: `0 12px 0 ${OUT}`, transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 18) * 0.6}deg)`, ...style}}>
      {children}
    </div>
  );
};

const Full: React.FC<{children: React.ReactNode; opacity?: number}> = ({children, opacity = 1}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity}}>
    {children}
  </svg>
);

/** Only render children in [a, b). */
const When: React.FC<{a: number; b?: number; children: React.ReactNode}> = ({a, b = 1e9, children}) => {
  const frame = useCurrentFrame();
  return frame >= a && frame < b ? <>{children}</> : null;
};

// ------------------------------------------------------------------ 1. Hook
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const kavya = at('Kavya');
  const app = at('app');
  const aws = at('AWS');
  const dala = at('डाला');
  const q = at('पहला');
  const srv = at('servers');
  const duniya = at('दुनिया');
  const lakh = at('लाखों');
  const dat = at('data');
  const alag = at('अलग');
  const jawab = at('जवाब');
  const vpc = at('VPC');
  const up = prog(frame, app, dala - app);
  const z = ease(prog(frame, jawab, 22));
  // orbiting data envelopes
  const ocx = 540;
  const ocy = 780 - 230 * z;
  const orx = 360 - 20 * z;
  const ory = 280 - 130 * z;
  const gR = 230 - 100 * z;
  const env = Array.from({length: 10}).map((_, i) => {
    const mine = i === 2 || i === 7;
    const ang = (i / 10) * Math.PI * 2 + frame / 40;
    const o: Pt = [ocx + Math.cos(ang) * orx, ocy + Math.sin(ang) * ory + 40];
    const box: Pt = [470 + (i === 2 ? 0 : 140), 1050];
    const k = mine ? ease(prog(frame, jawab + 4 + (i === 7 ? 4 : 0), 20)) : 0;
    const p: Pt = [o[0] + (box[0] - o[0]) * k, o[1] + (box[1] - o[1]) * k];
    return {p, mine, i};
  });
  return (
    <Segment n={1}>
      {/* upload card */}
      <Card at={2} until={duniya - 4} x={130} y={400} w={820} bg="#FFF8EE" style={{padding: '22px 30px'}}>
        <div style={{...txt(44), display: 'flex', justifyContent: 'space-between'}}>
          <span>🚀 my startup app</span>
          <span style={{opacity: frame >= aws ? 1 : 0.2, transform: `scale(${squash(frame, aws)[0] || 0.01})`, display: 'inline-block'}}>☁️ AWS</span>
        </div>
        <div style={{marginTop: 18, height: 50, borderRadius: 25, border: `${SW}px solid ${OUT}`, background: '#fff', overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${up * 100}%`, background: 'repeating-linear-gradient(45deg, #3BC47A 0 20px, #5FD39A 20px 40px)', backgroundPosition: `${frame * 2}px 0`}} />
        </div>
        <div style={{...txt(40, frame >= dala ? '#1E9E58' : OUT), marginTop: 14, textAlign: 'center'}}>{frame >= dala ? 'Live on AWS ✓' : frame >= app ? `Uploading… ${Math.round(up * 100)}%` : 'Ready to launch'}</div>
      </Card>
      <Sparkles at={dala} x={540} y={600} r={200} n={10} />
      <Pill at={kavya + 2} until={q - 2} x={600} y={940} bg={YELLOW} size={44} rot={-2}>
        Kavya · startup founder
      </Pill>
      <Bubble at={q + 4} until={srv - 2} x={500} y={1150} tail={0.15} size={56} kind="thought">
        Hmm… 🤔
      </Bubble>
      <Bubble at={srv} until={duniya + 6} x={470} y={1090} tail={0.1} size={52}>
        Where do my
        <br />
        servers live? 🤔
      </Bubble>
      {/* globe + customers */}
      <When a={duniya}>
        <Full>
          <g transform={`translate(${ocx} ${ocy}) scale(${squash(frame, duniya)[0]}) translate(${-ocx} ${-ocy})`}>
            <Globe cx={ocx} cy={ocy} r={gR} id="hookGlobe" pins={Math.min(40, Math.max(0, (frame - lakh) * 1.2))} />
          </g>
        </Full>
      </When>
      <Pill at={lakh} until={jawab - 2} y={290} bg={SKYB} size={48} rot={-2}>
        Millions of customers 🌍
      </Pill>
      <When a={dat}>
        <Full>
          {env.map(({p, mine, i}) => {
            const sc = squash(frame, dat + i * 2)[0];
            if (sc <= 0.01) return null;
            return (
              <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${sc * (mine ? 0.9 : 0.7)}) translate(${-p[0]} ${-p[1]})`}>
                <Envelope x={p[0]} y={p[1]} color={mine ? YELLOW : ['#D7DDEA', '#FF9EC4', '#BDE5FF', '#C9F2D6'][i % 4]} label={mine ? 'Kavya' : undefined} labelColor="#fff" seed={i} mood={mine && frame >= jawab + 20 ? 'happy' : frame >= alag && mine ? 'confused' : 'happy'} />
              </g>
            );
          })}
        </Full>
      </When>
      <Bubble at={alag} until={jawab} x={400} y={1150} tail={0.1} size={46} kind="thought">
        How is my data
        <br />
        kept apart? 🔐
      </Bubble>
      {/* walled box around Kavya's data */}
      <When a={jawab}>
        <BrickWall x={380} y={900} w={320} h={180} draw={prog(frame, jawab + 10, 18)} gate={0} thick={20} />
      </When>
      <Title y={1120} size={110} lines={[{text: 'Answer: VPC ✨', at: vpc, color: YELLOW}]} />
      <Sparkles at={vpc + 2} x={540} y={1180} r={260} n={10} />
      <Kavya
        x={frame >= duniya ? 220 : 290}
        y={1880}
        s={frame >= duniya ? 0.95 : 1.1}
        enter={2}
        laptop={frame < duniya}
        mood={frame >= vpc ? 'excited' : frame >= alag ? 'worried' : frame >= duniya ? 'wow' : frame >= q ? 'curious' : 'smile'}
        look={frame >= duniya ? 'up' : undefined}
        point={frame >= vpc ? ease(prog(frame, vpc, 10)) : 0}
        pointDeg={-50}
        hop={bump(frame, dala, 14) + bump(frame, vpc + 2, 14)}
      />
    </Segment>
  );
};

// ------------------------------------------------------------------ 2. Region = tech park, plot = VPC
const PLOT = {x: 162, y: 523, w: 756, h: 594};

const Plot: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const region = at('region', 2);
  const tech = at('tech', 2);
  const kav = at('Kavya', 2);
  const plot = at('प्लॉट', 2);
  const wall = at('दीवार', 2);
  const addr = at('address', 2);
  const ten = at('ten', 2);
  const sixteen = at('sixteen', 2);
  const vpc = at('VPC', 2);
  const virt = at('Virtual', 2);
  const priv = at('Private', 2);
  const cloud = at('Cloud', 2);
  const andar = at('अंदर', 2);
  const kaun = at('कौन', 2);
  const sab = at('सब', 2);
  const z = ease(prog(frame, plot + 8, 24));
  const cidr = '10.0.0.0/16';
  const typed = Math.max(0, Math.min(cidr.length, Math.floor(((frame - ten) / (sixteen + 8 - ten)) * cidr.length)));
  // visitors at the gate
  const gate: Pt = [540, PLOT.y + PLOT.h];
  const kinds = ['ok', 'ok', 'no', 'ok', 'no', 'ok'];
  const visitors = Array.from({length: 6}).map((_, k) => {
    const sp = andar + k * 14;
    const t = frame - sp;
    if (t < 0) return null;
    const fromLeft = k % 2 === 0;
    const start: Pt = [fromLeft ? 40 : 1040, 1190];
    const ok = kinds[k] === 'ok';
    let p: Pt;
    let mood: 'happy' | 'ouch' = 'happy';
    let o = 1;
    if (t < 30) p = walk([start, [gate[0] + (fromLeft ? -40 : 40), 1190]], t / 30);
    else if (ok) {
      const u = (t - 30) / 26;
      p = walk([[gate[0] + (fromLeft ? -40 : 40), 1190], [gate[0], 1110], [gate[0] + (fromLeft ? -110 : 110), 1060]], u);
      o = 1 - prog(t, 46, 10);
    } else {
      const u = Math.min(1, (t - 30) / 30);
      p = [gate[0] + (fromLeft ? -40 : 40) + (fromLeft ? -1 : 1) * u * 300, 1190 - Math.sin(u * Math.PI) * 60];
      mood = 'ouch';
      o = 1 - prog(t, 52, 8);
    }
    if (o <= 0) return null;
    return {p, ok, mood, o, k, t};
  });
  return (
    <Segment n={2}>
      <ParkMap zoom={1 + 1.7 * z} fx={540} fy={820} hi={prog(frame, plot, 8)} enter={a} dimOthers={z} />
      <Pill at={region} until={tech - 2} y={290} bg={YELLOW} size={52} rot={-2}>
        AWS Region 📍
      </Pill>
      <Pill at={tech} until={plot + 6} y={290} bg={YELLOW} size={48} rot={2}>
        AWS Region = huge tech park 🏙️
      </Pill>
      <Pill at={plot} until={vpc - 2} y={290} bg="#fff" size={50} rot={-2}>
        Kavya takes one plot 🚩
      </Pill>
      <Pill at={vpc} y={290} bg={YELLOW} size={50} rot={-1}>
        Walled plot = your VPC 🧱
      </Pill>
      <BrickWall x={PLOT.x} y={PLOT.y} w={PLOT.w} h={PLOT.h} draw={prog(frame, wall, 24)} gate={160} />
      <Pill at={wall + 8} until={addr - 2} x={540} y={420} bg="#fff" size={40} rot={2}>
        Walls on all four sides
      </Pill>
      {/* address board */}
      <Card at={addr} x={250} y={570} w={580} bg="#FFF4D6" style={{padding: '12px 20px', textAlign: 'center'}}>
        <div style={txt(38, '#8A5A22')}>📮 Address range</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 70, color: OUT, minHeight: 84}}>
          {cidr.slice(0, typed)}
          <span style={{opacity: typed < cidr.length && Math.floor(frame / 6) % 2 ? 1 : 0}}>|</span>
        </div>
      </Card>
      <When a={vpc}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center'}}>
          <span style={{display: 'inline-block', transform: `scale(${squash(frame, vpc)[0]})`, ...txt(110, '#fff'), WebkitTextStroke: `12px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 9px 0 ${OUT}`}}>VPC</span>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', display: 'flex', justifyContent: 'center', gap: 16}}>
          {[
            ['V', 'irtual', virt],
            ['P', 'rivate', priv],
            ['C', 'loud', cloud],
          ].map(([h, rest, w]) => {
            const s = squash(frame, w as number)[0];
            return (
              <span key={h as string} style={{display: 'inline-block', transform: `scale(${s})`, background: '#fff', border: `5px solid ${OUT}`, borderRadius: 18, padding: '2px 14px', ...txt(46)}}>
                <span style={{color: '#E8742A'}}>{h}</span>
                {rest}
              </span>
            );
          })}
        </div>
      </When>
      {/* gate visitors */}
      <Full>
        {visitors.map((v) =>
          v ? (
            <g key={v.k} opacity={v.o}>
              <Visitor x={v.p[0]} y={v.p[1]} s={0.9} seed={v.k} mood={v.mood} />
              {v.t >= 28 ? (
                <g transform={`translate(${v.p[0]} ${v.p[1] - 150}) scale(${squash(frame, andar + v.k * 14 + 28)[0]})`}>
                  <circle r={24} fill={v.ok ? '#3BC47A' : '#FF4B5C'} stroke={OUT} strokeWidth={4} />
                  <text y={11} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={32} fill="#fff">
                    {v.ok ? '✓' : '✗'}
                  </text>
                </g>
              ) : null}
            </g>
          ) : null,
        )}
      </Full>
      <Pill at={kaun} y={1240} bg={MINT} size={42} rot={-2}>
        Kavya decides who gets in ✓ ✗
      </Pill>
      <Bubble at={sab} x={70} y={1340} tail={0.25} size={40}>
        My plot, my rules! 😎
      </Bubble>
      <Kavya x={220} y={1880} s={0.6} enter={kav} mood={frame >= sab ? 'proud' : frame >= plot ? 'excited' : 'smile'} point={frame >= kaun ? ease(prog(frame, kaun, 10)) : 0} pointDeg={-40} hop={bump(frame, plot + 4, 14)} look="up" />
      <Raju x={850} y={1880} s={0.6} enter={kav + 6} mood={frame >= sab ? 'laugh' : 'smile'} point={frame < addr ? ease(prog(frame, plot, 10)) : 0} pointDeg={-95} tape={frame >= addr ? ease(prog(frame, addr, 20)) * (1 - prog(frame, vpc, 10)) : 0} talk={[[kav + 8, plot]]} />
    </Segment>
  );
};

// ------------------------------------------------------------------ building wing (floors = subnets)
const WING_W = 420;
const UP_Y = 410;
const UP_H = 330;
const GR_Y = 746;
const GR_H = 334;

type WingT = {shell: number; ground: number; upper: number; desk: number; visitors: number; pubTag: number; web: number; lock: number; staff: number; privTag: number; db: number; pay: number};
const Wing: React.FC<{x: number; t: WingT; pubCidr: string; privCidr: string; litG?: number; litU?: number}> = ({x, t, pubCidr, privCidr, litG = 0, litU = 0}) => {
  const frame = useCurrentFrame();
  if (frame < t.shell) return null;
  const [sx, sy] = squash(frame, t.shell);
  return (
    <>
      <div style={{position: 'absolute', left: x, top: 372, width: WING_W, height: GR_Y + GR_H - 372, transformOrigin: '50% 100%', transform: `scale(${sx}, ${sy})`}}>
        <div style={{position: 'absolute', left: -14, top: 0, width: WING_W + 28, height: 40, background: '#FF8A3D', border: `${SW}px solid ${OUT}`, borderRadius: 12}} />
        <div style={{position: 'absolute', left: 0, top: 38, width: WING_W, height: GR_Y + GR_H - 410, background: '#F4EBDD', border: `${SW}px solid ${OUT}`, borderRadius: 10}} />
      </div>
      <FloorBox x={x} y={UP_Y} w={WING_W} h={UP_H} kind="private" at={t.upper} lit={litU}>
        <svg width={WING_W} height={UP_H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {frame >= t.lock ? (
            <g transform={`translate(0 0)`}>
              <rect x={12} y={176} width={64} height={136} rx={6} fill="#5A4A7A" stroke={OUT} strokeWidth={5} />
              <g transform={`translate(44 246) scale(${squash(frame, t.lock)[0]}) rotate(${Math.sin(frame / 6) * 6})`}>
                <Lock x={0} y={0} s={0.8} />
              </g>
            </g>
          ) : null}
          {frame >= t.staff ? (
            <g transform={`translate(120 312) scale(${squash(frame, t.staff)[0]})`}>
              <Visitor x={0} y={0} s={1.05} seed={3} walking={false} />
              <rect x={-9} y={-62} width={18} height={22} rx={3} fill="#fff" stroke={OUT} strokeWidth={3} />
              <path d="M-12,-74 L0,-62 L12,-74" stroke="#3D7BFF" strokeWidth={4} fill="none" />
            </g>
          ) : null}
          {frame >= t.db ? (
            <g transform={`translate(250 316) scale(${squash(frame, t.db)[0]})`}>
              <DbCyl x={0} y={0} s={0.9} />
            </g>
          ) : null}
          {frame >= t.pay ? (
            <g transform={`translate(355 316) scale(${squash(frame, t.pay)[0]})`}>
              <Safe x={0} y={0} s={0.85} />
            </g>
          ) : null}
        </svg>
        {frame >= t.staff ? (
          <div style={{position: 'absolute', left: 262, top: 90, transform: `scale(${squash(frame, t.staff)[0]}) rotate(3deg)`, background: '#FF4B5C', border: `4px solid ${OUT}`, borderRadius: 10, padding: '2px 10px', ...txt(26, '#fff')}}>Staff only</div>
        ) : null}
        <SubnetTag x={14} y={84} at={t.privTag} kind="private" name="Private subnet" cidr={privCidr} size={28} />
      </FloorBox>
      <FloorBox x={x} y={GR_Y} w={WING_W} h={GR_H} kind="public" at={t.ground} lit={litG}>
        <div style={{position: 'absolute', left: -6, top: 180, width: 22, height: 136, background: '#FFF4B8', borderTop: `5px solid ${OUT}`, borderBottom: `5px solid ${OUT}`}} />
        <svg width={WING_W} height={GR_H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {frame >= t.desk ? (
            <g transform={`translate(170 318) scale(${squash(frame, t.desk)[0]})`}>
              <Desk x={0} y={0} s={0.75} />
            </g>
          ) : null}
          {Array.from({length: 3}).map((_, i) => {
            const st = t.visitors + i * 10;
            if (frame < st) return null;
            const u = ease(prog(frame, st, 30));
            const px = -60 + (40 + i * 34 + 60) * u;
            return <Visitor key={i} x={px} y={318} s={0.8} seed={i} walking={u < 1} />;
          })}
        </svg>
        {[285, 360].map((sx2, i) => (
          <ServerBot key={i} x={sx2} y={318} w={58} enter={t.web + i * 4} seed={i + 1} color="#2DB3A6" />
        ))}
        {frame >= t.web ? <div style={{position: 'absolute', left: 262, top: 150, transform: `scale(${squash(frame, t.web)[0]})`, background: '#fff', border: `4px solid ${OUT}`, borderRadius: 10, padding: '0 10px', ...txt(26)}}>web 🌐</div> : null}
        <SubnetTag x={14} y={84} at={t.pubTag} kind="public" name="Public subnet" cidr={pubCidr} size={28} />
      </FloorBox>
    </>
  );
};

const AzBand: React.FC<{x: number; at: number; label: string}> = ({x, at: a, label}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  return (
    <div style={{position: 'absolute', left: x - 10, top: 1096, width: WING_W + 20, height: 62, transform: `scale(${sx}, ${sy})`, background: SKYB, border: `${SW}px solid ${OUT}`, borderRadius: 31, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32)}}>
      {label}
    </div>
  );
};

const Floors: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const bld = at('building', 3);
  const flo = at('floors', 3);
  const subs = at('subnets', 3);
  const ground = at('Ground', 3);
  const recep = at('reception', 3);
  const bahar = at('बाहर', 3);
  const pub = at('public', 3);
  const web = at('website', 3);
  const upar = at('ऊपर', 3);
  const locked = at('locked', 3);
  const staff = at('staff', 3);
  const priv = at('private', 3);
  const db = at('database', 3);
  const pay = at('payments', 3);
  const avail = at('Availability', 3);
  const zone = at('Zone', 3);
  const two = at('zones', 3);
  const dodo = at('दो-', 3);
  const slide = ease(prog(frame, avail - 4, 20));
  const xA = 330 - 235 * slide;
  const tA: WingT = {shell: bld, ground: flo, upper: flo + 6, desk: recep, visitors: bahar, pubTag: pub, web, lock: locked, staff, privTag: priv, db, pay};
  const b0 = two;
  const tB: WingT = {shell: b0, ground: b0 + 4, upper: b0 + 8, desk: b0 + 10, visitors: b0 + 12, pubTag: dodo, web: b0 + 14, lock: b0 + 12, staff: b0 + 14, privTag: dodo + 6, db: b0 + 16, pay: b0 + 18};
  const litG = Math.max(bump(frame, subs, 24), prog(frame, ground, 8) * (1 - prog(frame, upar, 8)));
  const litU = Math.max(bump(frame, subs + 8, 24), prog(frame, upar, 8) * (1 - prog(frame, avail - 4, 8)));
  return (
    <Segment n={3}>
      <BrickWall x={60} y={340} w={960} h={850} draw={1} gate={120} thick={22} />
      <Pill at={a + 2} y={282} bg={YELLOW} size={40} rot={-1}>
        VPC · 10.0.0.0/16
      </Pill>
      <Wing x={xA} t={tA} pubCidr="10.0.1.0/24" privCidr="10.0.3.0/24" litG={litG} litU={litU} />
      <When a={zone + 4} b={two + 4}>
        <div style={{position: 'absolute', left: 565, top: 410, width: WING_W, height: 670, boxSizing: 'border-box', border: '6px dashed rgba(43,34,51,0.45)', borderRadius: 14, opacity: prog(frame, zone + 4, 8) * (0.7 + 0.3 * Math.sin(frame / 4)), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(46, 'rgba(43,34,51,0.55)'), textAlign: 'center'}}>
          2nd zone?
        </div>
      </When>
      <Wing x={565} t={tB} pubCidr="10.0.2.0/24" privCidr="10.0.4.0/24" />
      <AzBand x={xA} at={zone} label="Availability Zone A" />
      <AzBand x={565} at={two} label="Availability Zone B" />
      <Pill at={subs} until={avail - 4} y={1222} bg={MINT} size={46} rot={-2}>
        Floors = Subnets 🏢
      </Pill>
      <Pill at={avail} until={dodo - 2} y={1222} bg={SKYB} size={46} rot={2}>
        1 subnet lives in 1 AZ
      </Pill>
      <Pill at={dodo} y={1222} bg={YELLOW} size={44} rot={-1}>
        2 AZs × (public + private)
      </Pill>
      <Bubble at={pub + 10} until={upar - 2} x={60} y={1340} tail={0.3} size={38}>
        Visitors welcome! 👋
      </Bubble>
      <Bubble at={staff + 6} until={avail} x={60} y={1340} tail={0.3} size={38}>
        Staff only up there 🔒
      </Bubble>
      <Kavya x={200} y={1890} s={0.7} enter={a + 4} mood={frame >= dodo ? 'excited' : frame >= locked ? 'wow' : 'smile'} look="up" hop={bump(frame, dodo + 4, 14)} />
      <Raju x={880} y={1890} s={0.7} enter={a + 8} mirror mood={frame >= dodo ? 'laugh' : 'smile'} point={ease(prog(frame, flo, 10))} pointDeg={frame >= upar ? -65 : -40} />
    </Segment>
  );
};

// ------------------------------------------------------------------ corridor (route tables) shared by 4 and 5
const PRIV = {x: 100, y: 400, w: 680, h: 380};
const PUB = {x: 100, y: 800, w: 680, h: 392};
const WALK_PUB = 1172;
const WALK_PRIV = 765;
const GLOBE: Pt = [888, 610];
const DOOR = {x: 752, y: 984, w: 96, h: 196};

type CorT = {
  at: number;
  boards: number;
  row1: number;
  row2: number;
  hl1Pub?: number;
  hl1Priv?: number;
  hl2?: number;
  missing?: number;
  door: number;
  doorOpen: number;
  doorGlow?: number;
  igwLabel: number;
  globe: number;
  privName?: string;
  privFlip?: number;
  litPub?: number;
};

const Ladder: React.FC<{top: number; bottom: number; x: number}> = ({top, bottom, x}) => (
  <svg width={80} height={bottom - top} style={{position: 'absolute', left: x, top, overflow: 'visible'}}>
    {Array.from({length: Math.floor((bottom - top) / 50)}).map((_, i) => (
      <rect key={i} x={0} y={bottom - top - (i + 1) * 50} width={70} height={14} rx={4} fill="#B9A27A" stroke={OUT} strokeWidth={4} />
    ))}
    <path d={`M0,0 L0,${bottom - top} M70,0 L70,${bottom - top}`} stroke={OUT} strokeWidth={6} />
  </svg>
);

const Corridor: React.FC<{t: CorT}> = ({t}) => {
  const frame = useCurrentFrame();
  const rowsPriv: RouteRow[] = [{dest: '10.0.0.0/16', target: 'local', at: t.row1, hl: t.hl1Priv}];
  if (t.missing !== undefined) rowsPriv.push({dest: '0.0.0.0/0', target: '✗ none', at: t.missing, missing: true});
  return (
    <>
      <BrickWall x={60} y={360} w={760} h={860} draw={1} gate={0} thick={22} />
      <FloorBox x={PRIV.x} y={PRIV.y} w={PRIV.w} h={PRIV.h} kind="private" at={t.at}>
        <Ladder top={WALK_PRIV - 30 - PRIV.y} bottom={PRIV.h} x={12} />
        <SubnetTag x={16} y={22} at={t.at + 4} kind="private" name={t.privName ?? 'Private subnet'} cidr="10.0.3.0/24" size={28} flip={t.privFlip} />
      </FloorBox>
      <FloorBox x={PUB.x} y={PUB.y} w={PUB.w} h={PUB.h} kind="public" at={t.at + 3} lit={t.litPub}>
        <Ladder top={-24} bottom={WALK_PUB - PUB.y} x={12} />
        <SubnetTag x={16} y={22} at={t.at + 7} kind="public" name="Public subnet" cidr="10.0.1.0/24" size={28} />
      </FloorBox>
      <Full>
        {frame >= t.at + 10 ? (
          <g transform={`translate(690 ${WALK_PRIV}) scale(${squash(frame, t.at + 10)[0]}) translate(-690 ${-WALK_PRIV})`}>
            <DbCyl x={690} y={WALK_PRIV} s={1} />
          </g>
        ) : null}
        {frame >= t.globe ? (
          <g transform={`translate(${GLOBE[0]} ${GLOBE[1]}) scale(${squash(frame, t.globe)[0]}) translate(${-GLOBE[0]} ${-GLOBE[1]})`}>
            <Globe cx={GLOBE[0]} cy={GLOBE[1]} r={70} id="corGlobe" />
          </g>
        ) : null}
      </Full>
      {frame >= t.globe + 4 ? (
        <div style={{position: 'absolute', left: GLOBE[0], top: GLOBE[1] + 78, transform: `translateX(-50%) scale(${squash(frame, t.globe + 4)[0]})`, background: '#fff', border: `5px solid ${OUT}`, borderRadius: 999, padding: '2px 14px', ...txt(28)}}>Internet</div>
      ) : null}
      <ServerBot x={560} y={WALK_PUB} w={62} enter={t.at + 10} seed={2} color="#2DB3A6" />
      {frame >= t.door ? <MainDoor x={DOOR.x} y={DOOR.y} w={DOOR.w} h={DOOR.h} open={t.doorOpen} glow={t.doorGlow} /> : null}
      <RouteBoard x={345} y={424} w={425} at={t.boards} rows={rowsPriv} title="Route table" />
      <RouteBoard
        x={330}
        y={824}
        w={450}
        at={t.boards + 4}
        title="Route table"
        rows={[
          {dest: '10.0.0.0/16', target: 'local', at: t.row1, hl: t.hl1Pub},
          {dest: '0.0.0.0/0', target: 'Internet Gateway', at: t.row2, hl: t.hl2},
        ]}
      />
      {frame >= t.igwLabel ? (
        <div style={{position: 'absolute', left: 890, top: 1010, transform: `translateX(-50%) scale(${squash(frame, t.igwLabel)[0]}) rotate(${Math.sin(frame / 14) * 1.5}deg)`, background: YELLOW, border: `5px solid ${OUT}`, borderRadius: 16, padding: '4px 12px', boxShadow: `0 6px 0 ${OUT}`, ...txt(26), textAlign: 'center'}}>
          Internet
          <br />
          Gateway
        </div>
      ) : null}
    </>
  );
};

const Routes: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const packets = at('packets', 4);
  const raasta = at('रास्ता', 4);
  const route = at('route', 4);
  const sign = at('signboard', 4);
  const likha = at('लिखा', 4);
  const andar = at('अंदर', 4);
  const extra = at('extra', 4);
  const zero = at('zero', 4);
  const door = at('दरवाज़े', 4);
  const igw = at('Internet', 4);
  const t: CorT = {
    at: a,
    boards: route,
    row1: likha + 4,
    row2: extra,
    hl1Pub: bump(frame, andar + 22, 34),
    hl1Priv: bump(frame, andar + 90, 30),
    hl2: Math.max(bump(frame, extra, 30), frame >= door - 6 ? prog(frame, door - 6, 8) : 0),
    door: a + 8,
    doorOpen: ease(prog(frame, door, 14)),
    doorGlow: prog(frame, door, 10),
    igwLabel: igw,
    globe: zero,
  };
  // three confused packets before the boards exist
  const lost = Array.from({length: 3}).map((_, i) => {
    const t0 = packets + i * 5;
    if (frame < t0 || frame > likha + 14) return null;
    const x = 330 + i * 120 + Math.sin((frame - t0) / 14 + i * 2) * 50;
    const o = 1 - prog(frame, likha + 4, 10);
    return {x, i, o, s: squash(frame, t0)[0]};
  });
  // packet A: to the database (local)
  const A0 = andar;
  const aPath: Pt[] = [
    [560, WALK_PUB],
    [420, WALK_PUB],
    [420, WALK_PUB],
    [150, WALK_PUB],
    [150, WALK_PRIV],
    [600, WALK_PRIV],
  ];
  const aT = (f: number) => {
    const u = f - A0;
    if (u < 0) return 0;
    if (u < 18) return (u / 18) * 0.2;
    if (u < 40) return 0.2; // reading
    return Math.min(1, 0.2 + ((u - 40) / 110) * 0.8);
  };
  const aU = aT(frame);
  const aPos = aU <= 0.2 ? walk([aPath[0], aPath[1]], aU / 0.2) : walk([aPath[2], aPath[3], aPath[4], aPath[5]], (aU - 0.2) / 0.8);
  const aDone = frame >= A0 + 150;
  // packet B: to the internet
  const B0 = door - 6;
  const bT = Math.max(0, Math.min(1, (frame - B0) / 70));
  const bPos = walk([[600, WALK_PUB], [860, WALK_PUB], [GLOBE[0], GLOBE[1] + 60]], bT);
  return (
    <Segment n={4}>
      <Corridor t={t} />
      <Full>
        {lost.map((l) =>
          l ? (
            <g key={l.i} opacity={l.o} transform={`translate(${l.x} ${WALK_PUB}) scale(${l.s * 0.85}) translate(${-l.x} ${-WALK_PUB})`}>
              <Envelope x={l.x} y={WALK_PUB} mood="confused" walking seed={l.i * 3} color={['#fff', '#FFE7A8', '#D7F0FF'][l.i]} />
            </g>
          ) : null,
        )}
        {frame >= A0 && frame < A0 + 175 ? (
          <g opacity={1 - prog(frame, A0 + 160, 12)} transform={`translate(${aPos[0]} ${aPos[1]}) scale(${squash(frame, A0)[0] * 0.85}) translate(${-aPos[0]} ${-aPos[1]})`}>
            <Envelope x={aPos[0]} y={aPos[1]} label="to 10.0.3.25" walking={!(frame >= A0 + 18 && frame < A0 + 40) && !aDone} mood={frame >= A0 + 18 && frame < A0 + 40 ? 'reading' : 'happy'} seed={1} />
          </g>
        ) : null}
        {frame >= zero && frame < B0 + 80 ? (
          <g opacity={1 - prog(frame, B0 + 62, 10)} transform={`translate(${bPos[0]} ${bPos[1]}) scale(${squash(frame, zero)[0] * 0.85 * (1 - 0.5 * prog(frame, B0 + 40, 30))}) translate(${-bPos[0]} ${-bPos[1]})`}>
            <Envelope x={bPos[0]} y={bPos[1]} label="to internet" labelColor={SKYB} walking={frame >= B0} mood={frame < B0 ? 'reading' : 'happy'} seed={4} color="#FFF4B8" />
          </g>
        ) : null}
      </Full>
      <Sparkles at={A0 + 150} x={640} y={WALK_PRIV - 80} r={90} n={7} />
      <Pill at={raasta} until={route - 2} y={282} bg="#fff" size={46} rot={-2}>
        Who shows packets the way? 🤔
      </Pill>
      <Pill at={route} until={andar - 2} y={282} bg={YELLOW} size={44} rot={1}>
        Every subnet → a route table
      </Pill>
      <Pill at={andar} until={extra - 2} y={282} bg={MINT} size={40} rot={-1}>
        10.0.0.0/16 = inside the VPC → local
      </Pill>
      <Pill at={extra} until={zero - 2} y={282} bg={YELLOW} size={44} rot={2}>
        Public board: one extra line ✨
      </Pill>
      <Pill at={zero} until={igw - 2} y={282} bg={SKYB} size={44} rot={-2}>
        0.0.0.0/0 = everything else 🌍
      </Pill>
      <Pill at={igw} y={282} bg={YELLOW} size={44} rot={1}>
        Everything else → main door 🚪
      </Pill>
      <Sparkles at={extra + 2} x={530} y={1000} r={150} n={8} />
      <Bubble at={sign} until={likha + 30} x={560} y={1320} tail={0.75} size={38}>
        Read the board! 🪧
      </Bubble>
      <Kavya x={200} y={1890} s={0.7} enter={a + 4} mood={frame >= igw ? 'excited' : frame >= route ? 'curious' : 'worried'} look="up" />
      <Raju x={880} y={1890} s={0.7} enter={a + 8} mirror mood={frame >= igw ? 'laugh' : 'smile'} point={ease(prog(frame, route, 10))} pointDeg={-60} talk={[[sign, sign + 30]]} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 5. What makes a subnet public
const Secret: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const raaz = at('राज़', 5);
  const sub = at('Subnet', 5);
  const naam = at('नाम', 5);
  const wo = at('वो', 5);
  const route = at('route', 5);
  const gw = at('Gateway', 5);
  const jis = at('जिस', 5);
  const privW = at('private', 5);
  const db = at('database', 5);
  const bahar = at('बाहर', 5);
  const pahunch = at('पहुँच', 5);
  const flipOn = prog(frame, naam, 12);
  const flipOff = prog(frame, jis, 12);
  const renamed = flipOn >= 0.5 && flipOff < 0.5;
  const flip = frame >= jis ? flipOff : flipOn;
  const t: CorT = {
    at: a - 30,
    boards: a - 30,
    row1: a - 30,
    row2: a - 30,
    hl2: frame >= route ? prog(frame, route, 8) * (1 - prog(frame, jis + 10, 8)) : 0,
    missing: jis + 8,
    door: a - 30,
    doorOpen: 1,
    doorGlow: frame >= route ? prog(frame, route, 8) * (1 - prog(frame, jis + 10, 8)) : 0,
    igwLabel: a - 30,
    globe: a - 30,
    privName: renamed ? 'public 😎' : 'Private subnet',
    privFlip: flip > 0 && flip < 1 ? flip : 0,
    litPub: frame >= gw ? prog(frame, gw, 8) * (1 - prog(frame, jis + 10, 8)) : 0,
  };
  // outsiders trying to reach the private floor
  const bounce = (t0: number, seed: number) => {
    const u = frame - t0;
    if (u < 0 || u > 50) return null;
    const hitAt = 20;
    const target: Pt = [820, 640];
    let p: Pt;
    if (u < hitAt) p = walk([[GLOBE[0], GLOBE[1] - 40], target], u / hitAt);
    else {
      const v = (u - hitAt) / 30;
      p = [target[0] + v * 160, target[1] - Math.sin(v * Math.PI) * 120 + v * 40];
    }
    return (
      <g key={seed} opacity={1 - prog(u, 40, 10)}>
        <g transform={`translate(${p[0]} ${p[1]}) scale(0.75) rotate(${u >= hitAt ? (u - hitAt) * 8 : 0}) translate(${-p[0]} ${-p[1]})`}>
          <Envelope x={p[0]} y={p[1]} color="#FFB3AC" mood={u >= hitAt ? 'ouch' : 'happy'} seed={seed} />
        </g>
        {u >= hitAt ? (
          <g transform={`translate(${target[0] - 10} ${target[1] - 60}) scale(${squash(frame, t0 + hitAt)[0]})`}>
            <circle r={30} fill="#FF4B5C" stroke={OUT} strokeWidth={5} />
            <text y={13} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={38} fill="#fff">
              ✗
            </text>
          </g>
        ) : null}
      </g>
    );
  };
  return (
    <Segment n={5}>
      <Corridor t={t} />
      <Full>
        {bounce(wo - 6, 1)}
        {bounce(bahar - 6, 2)}
        {bounce(bahar + 16, 3)}
        {frame >= db ? (
          <g transform={`translate(690 ${WALK_PRIV - 60}) scale(${squash(frame, db)[0]})`}>
            <circle r={100 + 4 * Math.sin(frame / 5)} fill="#7FD3FF" opacity={0.25} stroke="#3D7BFF" strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={frame} />
            <path d="M-26,-112 L0,-124 L26,-112 L26,-90 Q26,-70 0,-60 Q-26,-70 -26,-90 Z" fill="#3D7BFF" stroke={OUT} strokeWidth={4} transform="translate(80 40)" />
          </g>
        ) : null}
      </Full>
      {/* magnifier on the public tag while the narrator says "Subnet public" */}
      <When a={sub} b={naam}>
        <Full>
          <g transform={`translate(${200 + Math.sin(frame / 8) * 20} ${930}) scale(${squash(frame, sub)[0]})`}>
            <circle r={70} fill="rgba(255,255,255,0.25)" stroke={OUT} strokeWidth={10} />
            <circle r={70} fill="none" stroke="#FFD84A" strokeWidth={5} />
            <path d="M50,50 L100,100" stroke={OUT} strokeWidth={20} strokeLinecap="round" />
          </g>
        </Full>
      </When>
      <Stamp x={430} y={1092} at={gw} color="#1E9E58" size={38} rot={-6}>
        PUBLIC ✓
      </Stamp>
      <Stamp x={420} y={712} at={privW} color="#7C5CFF" size={38} rot={6}>
        PRIVATE 🔒
      </Stamp>
      <Pill at={raaz} until={naam - 2} y={282} bg={YELLOW} size={50} rot={-2}>
        The real secret 🤫
      </Pill>
      <Pill at={naam} until={route - 2} y={282} bg={CORAL} size={44} rot={2}>
        A name tag doesn’t make it public ✗
      </Pill>
      <Pill at={route} until={jis - 2} y={282} bg={MINT} size={44} rot={-1}>
        Route to the IGW = public ✓
      </Pill>
      <Pill at={jis} until={db - 2} y={282} bg={LILAC} size={44} rot={1}>
        No IGW route = private 🔒
      </Pill>
      <Pill at={db} y={282} bg={SKYB} size={42} rot={-1}>
        No direct way in to the database 🛡️
      </Pill>
      <Bubble at={wo + 16} until={route} x={60} y={1330} tail={0.3} size={36}>
        Renamed it… still blocked?! 😮
      </Bubble>
      <Bubble at={pahunch} x={500} y={1330} tail={0.8} size={38}>
        Safe and sound! 🛡️
      </Bubble>
      <Kavya x={200} y={1890} s={0.7} enter={a + 2} mood={frame >= db ? 'proud' : frame >= naam ? 'wow' : 'curious'} look="up" point={frame >= naam && frame < route ? ease(prog(frame, naam, 10)) : 0} pointDeg={-80} />
      <Raju x={880} y={1890} s={0.7} enter={a + 6} mirror mood={frame >= pahunch ? 'laugh' : frame >= route ? 'proud' : 'smile'} point={frame >= route && frame < db ? ease(prog(frame, route, 10)) : 0} pointDeg={-65} thumb={frame >= pahunch ? ease(prog(frame, pahunch, 10)) : 0} talk={[[pahunch, pahunch + 30]]} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 6. Exam card
const RowCard: React.FC<{at: number; y: number; icon: React.ReactNode; children: React.ReactNode; bg: string}> = ({at: a, y, icon, children, bg}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  return (
    <div style={{position: 'absolute', left: 90, top: y, width: 900, height: 150, transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 17 + y) * 0.6}deg)`, background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 30, boxShadow: `0 10px 0 ${OUT}`, display: 'flex', alignItems: 'center', boxSizing: 'border-box', padding: '0 24px', gap: 22}}>
      <div style={{width: 118, height: 118, borderRadius: 24, background: bg, border: `5px solid ${OUT}`, flexShrink: 0, position: 'relative', overflow: 'hidden'}}>
        <svg width={118} height={118} viewBox="0 0 118 118" style={{position: 'absolute', left: 0, top: 0}}>
          {icon}
        </svg>
      </div>
      <div style={{...txt(52), whiteSpace: 'nowrap'}}>{children}</div>
    </div>
  );
};

const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const bar = at('बार', 6);
  const vpc = at('VPC', 6);
  const sub = at('subnet', 6);
  const pub = at('public', 6);
  const web = at('Web', 6);
  const dbW = at('database', 6);
  const B = (s: string) => <span style={{color: '#E8742A'}}>{s}</span>;
  return (
    <Segment n={6}>
      <Pill at={a + 3} y={290} bg={YELLOW} size={54} rot={-2}>
        SAA-C03 exam card 📝
      </Pill>
      <When a={bar} b={vpc + 20}>
        <Stamp x={540} y={440} at={bar} color="#FF4B5C" size={40} rot={-5}>
          Asked again and again!
        </Stamp>
      </When>
      {[470, 650, 830, 1010].map((yy, i) => (
        <When key={yy} a={a + 6 + i * 4}>
          <div style={{position: 'absolute', left: 90, top: yy, width: 900, height: 150, boxSizing: 'border-box', border: '5px dashed rgba(255,255,255,0.45)', borderRadius: 30, opacity: prog(frame, a + 6 + i * 4, 8), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(60, 'rgba(255,255,255,0.35)')}}>?</div>
        </When>
      ))}
      <When a={web}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(378px, 1083px) scale(0.3)`, opacity: prog(frame, web, 8)}}>
          <BrickWall x={60} y={340} w={960} h={850} draw={1} gate={120} thick={22} />
          <Wing x={95} t={ALL} pubCidr="10.0.1.0/24" privCidr="10.0.3.0/24" />
          <Wing x={565} t={ALL} pubCidr="10.0.2.0/24" privCidr="10.0.4.0/24" />
        </div>
      </When>
      <RowCard
        at={vpc}
        y={470}
        bg="#B8E28A"
        icon={
          <g>
            {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={12 + c * 33} y={12 + r * 33} width={28} height={28} rx={4} fill={r === 1 && c === 1 ? YELLOW : '#fff'} stroke={OUT} strokeWidth={3} />))}
          </g>
        }
      >
        {B('VPC')} = 1 Region
      </RowCard>
      <RowCard
        at={sub}
        y={650}
        bg={SKYB}
        icon={
          <g>
            <rect x={20} y={16} width={78} height={40} rx={4} fill={LILAC} stroke={OUT} strokeWidth={4} />
            <rect x={20} y={60} width={78} height={40} rx={4} fill={MINT} stroke={OUT} strokeWidth={4} />
            <text x={59} y={92} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={22} fill={OUT}>
              AZ
            </text>
          </g>
        }
      >
        {B('Subnet')} = 1 AZ
      </RowCard>
      <RowCard
        at={pub}
        y={830}
        bg={MINT}
        icon={
          <g>
            <rect x={10} y={20} width={64} height={40} rx={6} fill="#1F7A55" stroke={OUT} strokeWidth={4} />
            <path d="M22,40 L60,40 M50,32 L60,40 L50,48" stroke="#FFE45C" strokeWidth={5} fill="none" />
            <path d="M80,104 L80,58 Q80,44 94,44 Q108,44 108,58 L108,104 Z" fill="#3D7BFF" stroke={OUT} strokeWidth={4} />
          </g>
        }
      >
        {B('Public')} = route to IGW
      </RowCard>
      <RowCard
        at={web}
        y={1010}
        bg={LILAC}
        icon={
          <g>
            <rect x={14} y={30} width={40} height={60} rx={8} fill="#2DB3A6" stroke={OUT} strokeWidth={4} />
            <g transform="translate(84 98) scale(0.55)">
              <DbCyl x={0} y={0} />
            </g>
          </g>
        }
      >
        <span style={{fontSize: 44}}>
          Web → public · {frame >= dbW ? <span style={{color: '#7C5CFF'}}>DB → private</span> : <span style={{opacity: 0.2}}>DB → private</span>}
        </span>
      </RowCard>
      <Sparkles at={dbW + 4} x={540} y={1085} r={200} n={9} />
      <Kavya x={220} y={1890} s={0.7} enter={a + 6} laptop mood={frame >= dbW ? 'excited' : 'proud'} />
      <Raju x={860} y={1890} s={0.7} enter={a + 10} mirror mood={frame >= web ? 'laugh' : 'proud'} thumb={ease(prog(frame, vpc, 10))} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 7. CTA
const Outro: React.FC = () => {
  const a = segFrom(7);
  return (
    <Segment n={7}>
      <Kavya x={380} y={1800} s={0.5} enter={a + 8} wave mood="excited" />
      <Raju x={700} y={1800} s={0.5} enter={a + 14} wave mood="laugh" mirror />
    </Segment>
  );
};

// ------------------------------------------------------------------ backdrop
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const duniya = at('दुनिया');
  const s2 = segFrom(2);
  const s3 = segFrom(3);
  const s6 = segFrom(6);
  const s7 = segFrom(7);
  const layers: {from: number; to: number; el: React.ReactNode}[] = [
    {from: -100, to: s2 + 12, el: <StartupNook dim={0.3 * prog(frame, duniya, 14)} />},
    {from: s2, to: s3 + 12, el: <AbsoluteFill style={{background: '#9FD86B'}} />},
    {from: s3, to: s6 + 12, el: <SiteSky />},
    {from: s6, to: s7 + 12, el: <Blueprint />},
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

export const ReelCqVpcHi: React.FC = () => (
  <R.Shell series="AWS NETWORKING · #1" glow={[]} noHook>
    <Backdrop />
    <Hook />
    <Plot />
    <Floors />
    <Routes />
    <Secret />
    <Takeaway />
    <Outro />
    <div style={{position: 'absolute', left: 58, top: 180, width: 420, height: 54, borderRadius: 27, background: 'rgba(43,34,51,0.8)'}} />
    <R.Cta n={7} ask="Which floor at your office is the most locked?" sub="AWS Networking series · Part 1" subAt="Networking" />
  </R.Shell>
);

// ------------------------------------------------------------------ cover
const outlined = (size: number, color = '#fff'): React.CSSProperties => ({...txt(size, color), WebkitTextStroke: `${Math.round(size / 9)}px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 ${size / 11}px 0 ${OUT}`});
const ALL: WingT = {shell: -100, ground: -100, upper: -100, desk: -100, visitors: -100, pubTag: -100, web: -100, lock: -100, staff: -100, privTag: -100, db: -100, pay: -100};

export const ReelCqVpcCover: React.FC = () => (
  <AbsoluteFill>
    <SiteSky />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: 'translate(183px, 536px) scale(0.66)', transformOrigin: '0 0'}}>
      <BrickWall x={60} y={340} w={960} h={850} draw={1} gate={120} thick={22} />
      <Wing x={95} t={ALL} pubCidr="10.0.1.0/24" privCidr="10.0.3.0/24" />
      <Wing x={565} t={ALL} pubCidr="10.0.2.0/24" privCidr="10.0.4.0/24" />
    </div>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(43,34,51,0.5) 0%, rgba(43,34,51,0.15) 30%, transparent 40%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
      <div style={outlined(118)}>Where do my</div>
      <div style={outlined(118, YELLOW)}>servers live?</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center'}}>
      <div style={{display: 'inline-block', transform: 'rotate(-3deg)', background: YELLOW, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '10px 44px', boxShadow: `0 12px 0 ${OUT}`, ...txt(60), fontStyle: 'italic'}}>The secret is a signboard 🪧</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1350, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '8px 34px', ...txt(42), boxShadow: `0 8px 0 ${OUT}`}}>AWS Networking #1 · SAA-C03</div>
    </div>
    <Kavya x={230} y={1890} s={0.78} laptop mood="curious" look="up" />
    <Raju x={860} y={1890} s={0.78} mirror mood="laugh" point={1} pointDeg={-60} />
  </AbsoluteFill>
);
