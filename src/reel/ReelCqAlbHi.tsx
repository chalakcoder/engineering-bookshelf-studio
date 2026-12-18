import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import data from '../reel-cq-alb-hi.json';
import {bump, createReel, prog, springAt} from './kit';
import {Bubble, OUT, Pill, SW, Sparkles, Stopwatch, Title, squash} from './cartoon/Toon';
import {Flow, ServerBot, Stars} from './cartoon/Props';
import {Concourse, EnquiryBooth, Fernandes, FernProps, GateBot, Magnifier, MetroHall, PacketStream, ParcelG, PlatformBoard, Route, Tara, Walker} from './cartoon/net/AlbArt';

/** Curiosity reel · AWS Networking #4 · Application vs Network Load Balancer. Cartoon style, new cast (Mrs. Fernandes + Tara + GateBot). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_ALB_FRAMES = R.FRAMES;

const YELLOW = '#FFD84A';
const MINT = '#7CE0A3';
const SKYB = '#8FD3FF';
const ORANGE = '#FF8A3D';
const ALBBLUE = '#3D7BFF';

const txt = (size: number, color = OUT): React.CSSProperties => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.12});
const mono = (size: number, color = OUT): React.CSSProperties => ({fontFamily: MONO, fontWeight: 600, fontSize: size, color, lineHeight: 1.2});

const Card: React.FC<{at: number; until?: number; x: number; y: number; w: number; h?: number; bg?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, until, x, y, w, h, bg = '#fff', children, style}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: bg, border: `${SW}px solid ${OUT}`, borderRadius: 32, boxShadow: `0 12px 0 ${OUT}`, transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 18 + x) * 0.6}deg)`, ...style}}>
      {children}
    </div>
  );
};

/** Booth with Mrs. Fernandes standing behind the desk. */
const Clerk: React.FC<{x: number; y: number; s: number; at?: number; until?: number; bell?: number; tag?: string; fern?: Partial<FernProps>}> = ({x, y, s, at: a, until, bell, tag, fern}) => (
  <EnquiryBooth x={x} y={y} s={s} at={a} until={until} bell={bell} tag={tag}>
    <Fernandes x={x} y={y - 27 * s} s={0.85 * s} enter={a} until={until} {...fern} />
  </EnquiryBooth>
);

/** Small chip/tag. */
const Chip: React.FC<{at: number; children: React.ReactNode; bg?: string; size?: number; hl?: number}> = ({at: a, children, bg = '#fff', size = 46, hl = -100}) => {
  const frame = useCurrentFrame();
  if (frame < a) return <span style={{display: 'inline-block', height: size * 1.6, margin: 9}} />;
  const [sx, sy] = squash(frame, a);
  const g = bump(frame, hl, 24);
  return (
    <span style={{display: 'inline-block', margin: 9, background: bg, border: `5px solid ${OUT}`, borderRadius: 999, padding: '4px 18px', boxShadow: `0 6px 0 ${OUT}`, ...txt(size), transform: `scale(${sx * (1 + 0.15 * g)}, ${sy * (1 + 0.15 * g)}) rotate(${Math.sin(frame / 13 + a) * 1.5}deg)`, whiteSpace: 'nowrap'}}>{children}</span>
  );
};

/** Ticket-shaped card centred at x. */
const TicketCard: React.FC<{at: number; until?: number; x: number; y: number; label: string; size?: number; rot?: number}> = ({at: a, until, x, y, label, size = 46, rot = -4}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translateX(-50%) scale(${sx}, ${sy}) rotate(${rot + Math.sin(frame / 10) * 2}deg)`}}>
      <div style={{position: 'relative', background: '#FFF6C9', border: `${SW}px solid ${OUT}`, borderRadius: 14, padding: '10px 30px 10px 58px', boxShadow: `0 8px 0 ${OUT}`, ...txt(size), whiteSpace: 'nowrap'}}>
        <div style={{position: 'absolute', left: 34, top: 6, bottom: 6, borderLeft: `4px dashed #E3A93A`}} />
        🎫 <span style={mono(size, '#B0122C')}>{label}</span>
      </div>
    </div>
  );
};

/** Metro sign board centred at x. */
const MetroSign: React.FC<{at: number; x: number; y: number; s?: number}> = ({at: a, x, y, s = 1}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translateX(-50%) scale(${sx * s}, ${sy * s}) rotate(${Math.sin(frame / 15) * 1.2}deg)`, transformOrigin: '50% 0%'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#2F67C9', border: `${SW}px solid ${OUT}`, borderRadius: 20, padding: '8px 26px 8px 12px', boxShadow: `0 8px 0 ${OUT}`, ...txt(48, '#fff'), whiteSpace: 'nowrap'}}>
        <span style={{display: 'inline-flex', width: 58, height: 58, borderRadius: 29, background: '#fff', border: `6px solid #E8243C`, alignItems: 'center', justifyContent: 'center', ...txt(36, '#2F67C9')}}>M</span>
        METRO ⚡
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ 1. Hook
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const railway = at('Railway');
  const two = at('दो');
  const one = at('एक');
  const enquiry = at('enquiry');
  const ticket = at('ticket');
  const read = at('पढ़कर');
  const tells = at('बताता');
  const platform = at('platform');
  const metro = at('metro');
  const nothing = at('कुछ');
  const just = at('बस');
  const lightning = at('बिजली');
  const aws = at('AWS');
  const load = at('load');
  const balancers = at('balancers');
  const taraX = -120 + 660 * prog(frame, 0, 40);
  const spin = frame >= just ? 24 : 6;
  return (
    <Segment n={1}>
      <Pill at={railway - 6} until={two - 3} y={300} bg="#fff" size={52} rot={-2}>
        Railway station 🚉
      </Pill>
      <Pill at={two} until={aws - 4} y={300} bg={YELLOW} size={54} rot={2}>
        2 ways in 👀
      </Pill>
      {/* left: enquiry counter */}
      <Clerk
        x={290}
        y={1180}
        s={0.78}
        at={one}
        bell={enquiry}
        fern={{mood: frame >= read && frame < platform ? 'reading' : frame >= platform && frame < platform + 30 ? 'delighted' : 'smile', read: frame >= read && frame < tells + 12, point: frame >= tells + 12 && frame < metro ? 160 : undefined, talk: [[tells, platform + 16]]}}
      />
      <TicketCard at={ticket} until={tells + 10} x={290} y={420} label="/payments" size={42} />
      {frame >= read && frame < tells + 10 ? <Magnifier x={250 + Math.sin(frame / 5) * 60} y={455} r={50} /> : null}
      <Bubble at={tells + 12} until={metro - 4} x={95} y={420} tail={0.6} size={42}>
        Platform 1 ➜
      </Bubble>
      <Walker
        keys={[
          [enquiry + 20, -60, 1300],
          [ticket, 150, 1300],
          [platform + 4, 150, 1300],
          [platform + 30, -80, 1300],
        ]}
        label="/payments"
        seed={2}
      />
      <Pill at={read} until={aws - 4} x={290} y={1215} bg="#fff" size={34} rot={-2}>
        Reads your ticket 🎫
      </Pill>
      {/* right: metro gate */}
      <MetroSign at={metro - 4} x={780} y={480} s={0.9} />
      <GateBot x={740} y={1180} w={220} enter={metro} spin={spin} mood={frame >= lightning ? 'zoom' : 'happy'} />
      <Route src={[1120, 1390]} dests={[{to: [640, 1390], label: ''}]} pick={() => 0} start={just} end={aws + 20} period={5} travel={26} s={1.1} />
      <Pill at={nothing} until={lightning - 2} x={780} y={1215} bg="#fff" size={34} rot={2}>
        Asks nothing 🤐
      </Pill>
      <Pill at={lightning} until={aws - 4} x={780} y={1215} bg={YELLOW} size={36} rot={-2}>
        ⚡ Lightning fast
      </Pill>
      {frame >= lightning && frame < lightning + 14 ? <AbsoluteFill style={{background: '#fff', opacity: 0.6 * bump(frame, lightning, 12)}} /> : null}
      <Sparkles at={lightning} x={760} y={850} r={170} n={9} />
      {/* AWS reveal */}
      <Title
        y={292}
        size={74}
        lines={[
          {text: 'AWS load balancers', at: aws},
          {text: 'come in 2 kinds!', at: aws + 8, color: YELLOW},
        ]}
      />
      <Pill at={load} x={290} y={1215} bg={ALBBLUE} color="#fff" size={44} rot={-3}>
        ALB 🧾
      </Pill>
      <Pill at={balancers} x={780} y={1215} bg={ORANGE} size={44} rot={3}>
        NLB ⚡
      </Pill>
      <Sparkles at={load + 2} x={290} y={1240} r={110} n={7} />
      <Sparkles at={balancers + 2} x={780} y={1240} r={110} n={7} />
      <Tara x={taraX} y={1840} s={0.7} walk={frame < 40} mood={frame >= aws ? 'wow' : frame >= just ? 'wow' : 'curious'} look={frame >= metro ? 'right' : frame >= one ? 'left' : undefined} />
      <Bubble at={railway + 14} until={one - 2} x={330} y={1300} tail={0.5} size={42} kind="thought">
        Which way? 🤔
      </Bubble>
      <Bubble at={balancers + 10} x={330} y={1300} tail={0.5} size={42}>
        Same in the cloud?! 😮
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 2. ALB reads every request
const ReqRow: React.FC<{on: boolean; children: React.ReactNode; size?: number}> = ({on, children, size = 34}) => (
  <div style={{...mono(size, on ? OUT : '#6A6380'), background: on ? YELLOW : 'transparent', border: `4px solid ${on ? OUT : 'transparent'}`, borderRadius: 14, padding: '4px 12px', marginTop: 8, whiteSpace: 'nowrap'}}>{children}</div>
);

const AlbReads: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const alb = at('ALB', 2);
  const counter = at('enquiry', 2);
  const layer = at('layer', 2);
  const http = at('HTTP', 2);
  const reads = at('पढ़ता', 2);
  const url = at('URL');
  const slash = at('slash');
  const pay = at('payments', 2);
  const so = at('तो', 2);
  const slash2 = at('Slash');
  const menu = at('menu', 2);
  const host = at('Host');
  const headers = at('headers');
  const all = at('सब', 2);
  const row = frame >= headers ? 2 : frame >= host ? 1 : 0;
  const reading = frame >= reads && (frame < so || frame >= host);
  const stamping = frame >= so && frame < host;
  const stamp = stamping ? Math.max(bump(frame, so + 4, 14), bump(frame, menu + 20, 14)) : undefined;
  return (
    <Segment n={2}>
      <Pill at={a + 3} y={290} bg={ALBBLUE} color="#fff" size={42} rot={-2}>
        ALB = Application Load Balancer
      </Pill>
      <Sparkles at={alb} x={540} y={330} r={200} n={8} />
      <Clerk x={270} y={940} s={0.76} at={a + 6} bell={counter} fern={{mood: reading ? 'reading' : frame >= all ? 'delighted' : 'smile', read: reading, stamp, talk: [[counter, counter + 24]]}} />
      <Pill at={layer} x={770} y={410} bg={YELLOW} size={44} rot={3}>
        Layer 7 📖
      </Pill>
      <Card at={http - 4} x={530} y={500} w={470} bg="#fff" style={{padding: '12px 18px 16px'}}>
        <div style={txt(38)}>🎫 HTTP request</div>
        <ReqRow on={frame >= url && frame < host}>GET {frame >= slash2 ? '/menu' : '/payments'}</ReqRow>
        <ReqRow on={row === 1}>Host: api.app.com</ReqRow>
        <ReqRow on={row === 2} size={30}>
          Header: device=mobile
        </ReqRow>
      </Card>
      {frame >= reads && frame < all + 20 ? <Magnifier x={700 + Math.sin(frame / 6) * 130} y={[598, 660, 718][frame >= url && frame < host ? 0 : row]} r={44} rot={30} /> : null}
      <Pill at={all} x={765} y={850} bg={MINT} size={36} rot={-2}>
        Reads it all → decides ✓
      </Pill>
      {/* platforms */}
      <PlatformBoard at={slash} x={290} y={1010} w={330} n={1} path="/payments" kind="payment servers" hl={so + 34} />
      <PlatformBoard at={slash2} x={790} y={1010} w={330} n={2} path="/menu" kind="menu servers" hl={menu + 46} accent={MINT} />
      {[205, 375].map((x, i) => (
        <ServerBot key={x} x={x} y={1335} w={110} enter={pay + i * 3} seed={i} color="#5B6CFF" load={0.4 + 0.1 * Math.sin(frame / 7 + i)} />
      ))}
      {[705, 875].map((x, i) => (
        <ServerBot key={x} x={x} y={1335} w={110} enter={menu + i * 3} seed={i + 2} color="#2DB3A6" load={0.4 + 0.1 * Math.sin(frame / 7 + i)} />
      ))}
      <Route
        src={[500, 1070]}
        dests={[
          {to: [250, 1400], label: '/payments'},
          {to: [750, 1400], label: '/menu'},
        ]}
        pick={(k) => [0, 1, 1, 0, 1, 0, 0, 1][k % 8]}
        start={menu + 40}
        period={22}
        travel={46}
        s={1.15}
        seed={3}
      />
      <Walker
        keys={[
          [so - 6, 500, 1070],
          [so + 34, 250, 1400],
        ]}
        label="/payments"
        seed={5}
        s={1.15}
      />
      <Walker
        keys={[
          [menu + 6, 500, 1070],
          [menu + 46, 750, 1400],
        ]}
        label="/menu"
        seed={6}
        s={1.15}
      />
      <Tara x={900} y={1890} s={0.58} mood={frame >= reads ? 'wow' : 'curious'} look="left" enter={a + 10} handUp={springAt(frame, reads + 6, 10) * (frame < url ? 1 : 0)} />
      <Bubble at={reads + 8} until={host - 6} x={330} y={1470} tail={0.9} size={40}>
        She reads ALL of it? 😮
      </Bubble>
      <Bubble at={host} x={360} y={1470} tail={0.9} size={40}>
        Host + headers too! 🔍
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 3. One ALB, many apps
const COLS = [185, 405, 675, 895];

const Containers: React.FC<{x: number; y: number; at: number}> = ({x, y, at: a}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const boxes = [
    [-62, -44, '#5BC0BE'],
    [0, -44, '#FF8FB8'],
    [62, -44, '#FFB938'],
    [-31, -96, '#8FD3FF'],
    [31, -96, '#C9B5FF'],
  ] as const;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {boxes.map(([dx, dy, c], i) => {
        const [sx, sy] = squash(frame, a + i * 3);
        const b = Math.sin(frame / 6 + i) * 2;
        return (
          <g key={i} transform={`translate(${x + dx} ${y + dy + 22 + b}) scale(${sx} ${sy})`}>
            <rect x={-28} y={-22} width={56} height={44} rx={6} fill={c} stroke={OUT} strokeWidth={4.5} />
            {[-14, 0, 14].map((lx) => (
              <line key={lx} x1={lx} y1={-14} x2={lx} y2={14} stroke={OUT} strokeWidth={3} opacity={0.5} />
            ))}
          </g>
        );
      })}
    </svg>
  );
};

const LambdaBadge: React.FC<{x: number; y: number; at: number}> = ({x, y, at: a}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  const pulse = 1 + 0.06 * Math.sin(frame / 4);
  return (
    <div style={{position: 'absolute', left: x - 60, top: y - 60, width: 120, height: 120, transform: `scale(${sx * pulse}, ${sy * pulse}) rotate(${Math.sin(frame / 9) * 6}deg)`}}>
      <div style={{width: 120, height: 120, borderRadius: 60, background: ORANGE, border: `${SW}px solid ${OUT}`, boxSizing: 'border-box', boxShadow: `0 8px 0 ${OUT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(76, '#fff')}}>λ</div>
    </div>
  );
};

const ManyApps: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const food = at('food');
  const each = at('अलग-अलग');
  const micro = at('microservices', 3);
  const tg = at('target');
  const cont = at('containers');
  const lambda = at('Lambda');
  const https = at('HTTPS', 3);
  const cert = at('certificate');
  const web = at('Websites');
  const def = at('default');
  const pops = [each, micro, cont, lambda];
  const start = micro + 8;
  const period = 14;
  const pick = (k: number) => {
    const f = start + k * period;
    const n = f >= lambda + 4 ? 4 : f >= cont + 4 ? 3 : 2;
    return [0, 1, 2, 3, 1, 0, 3, 2, 0, 2, 1, 3][k % 12] % n;
  };
  return (
    <Segment n={3}>
      <Pill at={a + 2} until={food - 2} y={290} bg={ALBBLUE} color="#fff" size={52} rot={-2}>
        Just ONE ALB 🧾
      </Pill>
      <Pill at={food} y={290} bg={YELLOW} size={48} rot={2}>
        One ALB · a whole food app 🍔
      </Pill>
      {/* food app phone */}
      <Card at={food + 2} x={80} y={420} w={230} bg="#FFF8EE" style={{padding: '12px 14px', textAlign: 'center'}}>
        <div style={{...txt(34, '#fff'), background: '#FF7A2F', borderRadius: 14, padding: '4px 0', border: `4px solid ${OUT}`}}>🍔 Food app</div>
        {['/payments', '/menu', '/orders', '/alerts'].map((p, i) => (
          <div key={p} style={{...mono(26, '#B0122C'), marginTop: 6, opacity: prog(frame, food + 8 + i * 4, 6)}}>
            {p}
          </div>
        ))}
      </Card>
      <Flow from={[[310, 560]]} to={[[440, 650]]} start={food + 10} per={3} period={24} color={YELLOW} r={10} arc={30} />
      {/* certificate */}
      <Card at={https} x={770} y={420} w={230} bg="#EFFFF4" style={{padding: '12px 10px', textAlign: 'center'}}>
        <div style={txt(56)}>🔒</div>
        <div style={txt(34, '#1E9E58')}>HTTPS</div>
        <div style={txt(28)}>certificate</div>
      </Card>
      {frame >= cert ? (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d="M770,560 Q720,560 690,600" stroke={OUT} strokeWidth={6} fill="none" strokeDasharray="12 10" strokeDashoffset={-frame * 2} opacity={prog(frame, cert, 8)} />
        </svg>
      ) : null}
      <Pill at={cert} x={885} y={690} bg={MINT} size={28} rot={4}>
        attached here ✓
      </Pill>
      <Clerk x={540} y={810} s={0.6} at={a + 4} tag="ALB" fern={{mood: frame >= def ? 'delighted' : 'smile', stamp: frame >= start ? Math.max(0, Math.sin(frame / 4.5)) : undefined, talk: [[food, food + 12]]}} />
      {COLS.map((x, i) => (
        <PlatformBoard key={i} at={pops[i]} x={x} y={950} w={205} n={i + 1} path={['/payments', '/menu', '/orders', '/alerts'][i]} kind={['servers', 'servers', 'containers', 'Lambda'][i]} accent={[YELLOW, MINT, SKYB, ORANGE][i]} />
      ))}
      {/* targets */}
      {[0, 1].map((c) =>
        [-44, 44].map((dx, k) => <ServerBot key={`${c}${k}`} x={COLS[c] + dx} y={1265} w={70} enter={pops[c] + 4 + k * 3} seed={c * 2 + k} color={c ? '#2DB3A6' : '#5B6CFF'} load={0.45 + 0.1 * Math.sin(frame / 6 + c + k)} />),
      )}
      <Containers x={COLS[2]} y={1262} at={cont + 4} />
      <LambdaBadge x={COLS[3]} y={1195} at={lambda + 4} />
      {/* target-group outlines */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {COLS.map((x, i) => {
          const t = Math.max(tg, pops[i] + 6) + i * 3;
          if (frame < t) return null;
          return <rect key={i} x={x - 100} y={1100} width={200} height={186} rx={22} fill="rgba(255,255,255,0.35)" stroke={OUT} strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-frame} opacity={prog(frame, t, 8)} />;
        })}
      </svg>
      {COLS.map((x, i) => (
        <Pill key={i} at={Math.max(tg, pops[i] + 6) + i * 3} x={x} y={1265} bg="#fff" size={26} rot={0}>
          target group
        </Pill>
      ))}
      {/* routes */}
      <Route src={[540, 830]} dests={COLS.map((x, i) => ({to: [x, 1310] as [number, number], label: ['/payments', '/menu', '/orders', '/alerts'][i]}))} pick={pick} start={start} period={period} travel={40} s={0.95} seed={1} />
      <Pill at={micro} until={def - 3} y={1365} bg={SKYB} size={38} rot={-1}>
        microservices → target groups
      </Pill>
      <Pill at={def} y={1365} bg={MINT} size={42} rot={-2}>
        Default for websites & APIs ✓
      </Pill>
      <Sparkles at={def + 2} x={540} y={1400} r={220} n={10} />
      <Tara x={140} y={1890} s={0.55} enter={a + 8} ticket="/menu" mood={frame >= def ? 'happy' : 'wow'} look="right" />
      <Bubble at={food + 10} until={web - 4} x={250} y={1470} tail={0.1} size={40}>
        One counter for ALL? 😮
      </Bubble>
      <Bubble at={web} x={250} y={1470} tail={0.1} size={40}>
        Websites, APIs ✓
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 4. NLB is the metro gate
const ZoneBox: React.FC<{x: number; y: number; w: number; h: number; at: number; label: string; ip: string; ipAt: number}> = ({x, y, w, h, at: a, label, ip, ipAt}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${sx}, ${sy})`}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <rect x={0} y={0} width={w} height={h} rx={28} fill="rgba(255,255,255,0.18)" stroke="#fff" strokeWidth={6} strokeDasharray="18 12" strokeDashoffset={-frame} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 10, textAlign: 'center', ...txt(30, '#fff'), WebkitTextStroke: `1px ${OUT}`}}>{label}</div>
      <GateBot x={80} y={h - 14} w={70} spin={18} seed={x} />
      {frame >= ipAt ? (
        <div style={{position: 'absolute', left: 150, top: h / 2 - 8, transform: `scale(${squash(frame, ipAt)[0]}) rotate(-2deg)`, transformOrigin: '0 50%', background: YELLOW, border: `5px solid ${OUT}`, borderRadius: 999, padding: '4px 16px', boxShadow: `0 6px 0 ${OUT}`, ...mono(28), whiteSpace: 'nowrap'}}>📌 {ip}</div>
      ) : null}
    </div>
  );
};

const NlbGate: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const nlb = at('NLB', 4);
  const metro = at('metro', 4);
  const layer = at('layer', 4);
  const tcp = at('TCP', 4);
  const udp = at('UDP', 4);
  const inside = at('अंदर', 4);
  const not = at('नहीं', 4);
  const so = at('इसलिए');
  const fast = at('बेहद');
  const second = at('second', 4);
  const lakh = at('लाखों');
  const latency = at('latency');
  const zone = at('zone');
  const fixed = at('fixed', 4);
  const ip = at('IP', 4);
  const partners = at('partners');
  const zoneStart = zone - 12;
  const spin = frame >= fast ? 26 : frame >= tcp ? 14 : 8;
  const count = Math.round(1000000 * prog(frame, second, lakh - second + 20));
  return (
    <Segment n={4}>
      <Pill at={a + 2} y={290} bg={ORANGE} size={42} rot={-2}>
        NLB = Network Load Balancer
      </Pill>
      <Sparkles at={nlb} x={540} y={330} r={200} n={8} />
      <GateBot x={190} y={900} w={140} face={false} enter={a + 6} spin={spin} seed={3} />
      <GateBot x={880} y={900} w={140} face={false} enter={a + 9} spin={spin} seed={5} />
      <GateBot x={520} y={900} w={230} enter={a + 3} spin={spin} mood={frame >= fast ? 'zoom' : frame >= metro && frame < metro + 20 ? 'wink' : 'happy'} />
      <Pill at={metro} until={layer - 2} x={820} y={430} bg="#fff" size={36} rot={3}>
        = metro gate 🚇
      </Pill>
      <Pill at={layer} x={820} y={430} bg={YELLOW} size={40} rot={3}>
        Layer 4 📦
      </Pill>
      <PacketStream x0={-80} x1={1160} y={790} start={tcp} period={frame >= fast ? 6 : 12} travel={frame >= fast ? 22 : 34} labels={['TCP']} colors={['#E8B16A']} />
      <PacketStream x0={-80} x1={1160} y={860} start={udp} period={frame >= fast ? 7 : 14} travel={frame >= fast ? 24 : 36} labels={['UDP']} colors={['#9FD7FF']} />
      {/* doesn't read inside */}
      <Card at={inside} until={so - 2} x={110} y={960} w={860} bg="#fff" style={{padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 24}}>
        <svg width={220} height={180} viewBox="-110 -90 220 180" style={{flex: 'none', overflow: 'visible'}}>
          <g transform={`rotate(${Math.sin(frame / 7) * 4})`}>
            <ParcelG x={0} y={10} s={2} color="#E8B16A" />
            <rect x={-60} y={-28} width={120} height={22} fill="#C9A6D8" stroke={OUT} strokeWidth={3} transform="rotate(-12)" />
            <text x={0} y={70} textAnchor="middle" fontSize={56}>
              🔒
            </text>
          </g>
        </svg>
        <div>
          <div style={txt(42)}>Sees only IP + port</div>
          <div style={{...txt(42, '#E8243C'), marginTop: 10, opacity: prog(frame, not, 8)}}>Never opens it 🙈</div>
        </div>
      </Card>
      {/* speed */}
      <Card at={fast} until={zoneStart - 2} x={110} y={960} w={860} bg="#FFF6D6" style={{padding: '16px 26px'}}>
        <div style={txt(46)}>⚡ Super fast</div>
        {frame >= second ? (
          <div style={{marginTop: 8}}>
            <span style={txt(64, '#E8243C')}>{count.toLocaleString('en-US')}+</span>
            <span style={{...txt(34), marginLeft: 14}}>requests / sec</span>
          </div>
        ) : null}
        {frame >= latency ? <div style={{...txt(42, '#1E9E58'), marginTop: 10, transform: `scale(${squash(frame, latency)[0]})`, transformOrigin: '0 50%'}}>⏱️ Very low latency</div> : null}
      </Card>
      {frame >= latency && frame < zoneStart - 2 ? <Stopwatch at={latency} x={860} y={1060} size={120} /> : null}
      {/* static IP per zone */}
      <ZoneBox x={80} y={960} w={440} h={200} at={zoneStart} label="Availability Zone A" ip="203.0.113.10" ipAt={ip} />
      <ZoneBox x={560} y={960} w={440} h={200} at={zoneStart + 6} label="Availability Zone B" ip="203.0.113.20" ipAt={ip + 6} />
      <Pill at={fixed} until={partners - 2} y={1200} bg={YELLOW} size={40} rot={-2}>
        1 fixed (static) IP per zone 📌
      </Pill>
      <Card at={partners} x={130} y={1180} w={820} bg="#EFFFF4" style={{padding: '10px 22px', textAlign: 'center'}}>
        <div style={txt(36)}>🏦 Partner firewall: allow</div>
        <div style={{...mono(30), marginTop: 4}}>203.0.113.10 ✓ 203.0.113.20 ✓</div>
      </Card>
      <Sparkles at={partners + 4} x={540} y={1230} r={200} n={8} />
      <Tara x={170} y={1890} s={0.7} enter={a + 10} mood={frame >= not ? 'wow' : 'curious'} look="right" />
      <Bubble at={not + 4} until={zoneStart} x={300} y={1390} tail={0.1} size={40}>
        No questions?! ⚡
      </Bubble>
      <Bubble at={partners + 6} x={300} y={1390} tail={0.1} size={40}>
        A fixed address! 📌
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 5. When to pick NLB
const UseCard: React.FC<{at: number; x: number; y: number; icon: string; title: string; sub: string; children?: React.ReactNode}> = ({at: a, x, y, icon, title, sub, children}) => {
  const frame = useCurrentFrame();
  return (
    <Card at={a} x={x} y={y} w={430} h={260} bg="#fff" style={{padding: '14px 20px'}}>
      <div style={txt(40)}>
        {icon} {title}
      </div>
      <div style={{...txt(30, '#6A6380'), marginTop: 4}}>{sub}</div>
      <div style={{position: 'absolute', left: 20, bottom: 16, width: 250, height: 80}}>{children}</div>
      {frame >= a + 12 ? (
        <div style={{position: 'absolute', right: 14, bottom: 14, transform: `scale(${squash(frame, a + 12)[0]}) rotate(-10deg)`, background: ORANGE, border: `5px solid ${OUT}`, borderRadius: 16, padding: '4px 12px', ...txt(30)}}>NLB ⚡</div>
      ) : null}
    </Card>
  );
};

const WhenNlb: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const nlb = at('NLB', 5);
  const game = at('Online');
  const video = at('Video');
  const stock = at('Stock');
  const bank = at('bank');
  const rest = at('बाक़ी');
  const alb = at('ALB', 5);
  const ping = 6 + (Math.floor(frame / 5) % 5);
  return (
    <Segment n={5}>
      <Pill at={a + 2} y={290} bg={ORANGE} size={54} rot={-2}>
        So… when NLB? ⚡
      </Pill>
      <UseCard at={game} x={80} y={400} icon="🎮" title="Online gaming" sub="every ms counts">
        <div style={{...mono(34, '#1E9E58'), marginTop: 22}}>ping {ping} ms</div>
      </UseCard>
      <UseCard at={video} x={570} y={400} icon="📹" title="Video calls" sub="UDP traffic">
        <svg width={250} height={80}>
          {Array.from({length: 12}).map((_, i) => {
            const h = 14 + Math.abs(Math.sin(frame / 3 + i * 0.9)) * 50;
            return <rect key={i} x={i * 20} y={70 - h} width={12} height={h} rx={6} fill="#8FD3FF" stroke={OUT} strokeWidth={3} />;
          })}
        </svg>
      </UseCard>
      <UseCard at={stock} x={80} y={690} icon="📈" title="Stock trading" sub="tiny latency">
        <svg width={250} height={80}>
          <polyline points={Array.from({length: 14}).map((_, i) => `${i * 18},${40 + Math.sin(i * 1.3 + frame / 6) * 22 - i * 1.4}`).join(' ')} fill="none" stroke="#1E9E58" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </UseCard>
      <UseCard at={bank} x={570} y={690} icon="🏦" title="Bank partner" sub="whitelists a fixed IP">
        <div style={{...mono(28), marginTop: 30}}>203.0.113.10 ✓</div>
      </UseCard>
      <Card at={rest} x={80} y={1000} w={920} bg={SKYB} style={{padding: '16px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div>
          <div style={txt(40)}>Rest of the web traffic</div>
          <div style={{...txt(56, ALBBLUE), marginTop: 4}}>→ ALB 🧾</div>
        </div>
        {frame >= alb ? <div style={{transform: `scale(${squash(frame, alb)[0]}) rotate(-8deg)`, background: '#fff', border: `5px solid ${OUT}`, borderRadius: 18, padding: '6px 16px', ...txt(40, '#1E9E58'), boxShadow: `0 6px 0 ${OUT}`}}>default ✓</div> : null}
      </Card>
      <Sparkles at={alb} x={540} y={1100} r={240} n={9} />
      <Tara x={190} y={1890} s={0.58} enter={a + 4} handUp={springAt(frame, nlb, 10) * (frame < game + 20 ? 1 : 0)} mood={frame >= rest ? 'happy' : 'curious'} look="right" />
      <Bubble at={nlb} until={game + 20} x={290} y={1460} tail={0.1} size={40}>
        When do I pick NLB? 🤔
      </Bubble>
      <Fernandes x={560} y={1890} s={0.55} enter={rest} mood={frame >= alb ? 'delighted' : 'smile'} wave={frame >= alb} />
      <GateBot x={870} y={1860} w={170} enter={a + 8} spin={22} mood="zoom" />
    </Segment>
  );
};

// ------------------------------------------------------------------ 6. Takeaway
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const sol = at('Solutions', 6);
  const http = at('HTTP', 6);
  const paths = at('paths');
  const hosts = at('hosts');
  const micro = at('microservices', 6);
  const alb = at('ALB', 6);
  const seven = at('layer', 6);
  const tcp = at('TCP', 6);
  const udp = at('UDP', 6);
  const ext = at('extreme');
  const stat = at('static');
  const nlb = at('NLB', 6);
  const four = at('four', 6);
  const find = at('सवाल');
  const answer = at('जवाब');
  const albB = bump(frame, alb, 20);
  const nlbB = bump(frame, nlb, 20);
  // magnifier sweeps the chips
  const t = prog(frame, find, answer - find + 20);
  const mx = 200 + 640 * t;
  const my = 760 + Math.sin(t * Math.PI * 4) * 110;
  return (
    <Segment n={6}>
      <Pill at={a + 2} y={290} bg={YELLOW} size={56} rot={-2}>
        SAA-C03 exam key 🔑
      </Pill>
      <Pill at={sol} until={http - 2} y={395} bg="#fff" size={36} rot={1}>
        AWS Solutions Architect exam
      </Pill>
      <Card at={http - 4} x={70} y={470} w={460} h={470} bg="#DDEBFF" style={{padding: '16px 14px', textAlign: 'center'}}>
        <div style={{...txt(84, ALBBLUE), transform: `scale(${1 + 0.15 * albB})`}}>ALB 🧾</div>
        <div style={{...txt(34), marginTop: 6, background: frame >= seven ? YELLOW : 'transparent', borderRadius: 12, display: 'inline-block', padding: '0 10px'}}>Layer 7 · reads it all</div>
        <div style={{marginTop: 30}}>
          <Chip at={http}>HTTP</Chip>
          <Chip at={paths}>/paths</Chip>
          <Chip at={hosts}>hosts</Chip>
          <Chip at={micro}>microservices</Chip>
        </div>
      </Card>
      <Card at={tcp - 4} x={550} y={470} w={460} h={470} bg="#FFE6D2" style={{padding: '16px 14px', textAlign: 'center'}}>
        <div style={{...txt(84, '#E06A20'), transform: `scale(${1 + 0.15 * nlbB})`}}>NLB ⚡</div>
        <div style={{...txt(34), marginTop: 6, background: frame >= four ? YELLOW : 'transparent', borderRadius: 12, display: 'inline-block', padding: '0 10px'}}>Layer 4 · just rushes</div>
        <div style={{marginTop: 30}}>
          <Chip at={tcp}>TCP</Chip>
          <Chip at={udp}>UDP</Chip>
          <Chip at={ext} size={34}>
            extreme performance
          </Chip>
          <Chip at={stat}>static IP</Chip>
        </div>
      </Card>
      <Sparkles at={alb} x={300} y={540} r={150} n={8} />
      <Sparkles at={nlb} x={780} y={540} r={150} n={8} />
      <Pill at={find} y={1000} bg={YELLOW} size={40} rot={-2}>
        Find the keyword → find the answer 🔍
      </Pill>
      {frame >= find ? <Magnifier x={mx} y={my} r={60} /> : null}
      <Fernandes x={290} y={1860} s={0.8} enter={a + 6} mood={frame >= alb ? 'delighted' : 'smile'} stamp={frame >= alb && frame < alb + 40 ? bump(frame, alb + 4, 16) : undefined} talk={[[answer, answer + 14]]} />
      <GateBot x={760} y={1830} w={260} enter={a + 10} spin={frame >= nlb ? 26 : 10} mood={frame >= nlb ? 'zoom' : 'happy'} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 7. CTA
const Outro: React.FC = () => {
  const a = segFrom(7);
  return (
    <Segment n={7}>
      <Fernandes x={380} y={1790} s={0.5} enter={a + 8} wave mood="delighted" />
      <Tara x={700} y={1790} s={0.5} enter={a + 14} wave mood="happy" />
    </Segment>
  );
};

// ------------------------------------------------------------------ backdrop
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const s4 = segFrom(4);
  const s6 = segFrom(6);
  const s7 = segFrom(7);
  const layers: {from: number; to: number; el: React.ReactNode}[] = [
    {from: -100, to: s4 + 12, el: <Concourse />},
    {from: s4, to: s6 + 12, el: <MetroHall speed={frame >= at('बेहद') ? 2.2 : 1} />},
    {from: s6, to: s7 + 12, el: <Concourse dim={0.3} />},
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

export const ReelCqAlbHi: React.FC = () => (
  <R.Shell series="AWS NETWORKING · #4" glow={[]} noHook>
    <Backdrop />
    <Hook />
    <AlbReads />
    <ManyApps />
    <NlbGate />
    <WhenNlb />
    <Takeaway />
    <Outro />
    <div style={{position: 'absolute', left: 58, top: 180, width: 440, height: 54, borderRadius: 27, background: 'rgba(43,34,51,0.8)'}} />
    <R.Cta n={7} ask="Enquiry queue or metro rush: which do you prefer?" sub="AWS Networking · Part 4" subAt="Networking" />
  </R.Shell>
);

// ------------------------------------------------------------------ cover
const outlined = (size: number, color = '#fff'): React.CSSProperties => ({...txt(size, color), WebkitTextStroke: `${Math.round(size / 9)}px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 ${size / 11}px 0 ${OUT}`});

export const ReelCqAlbCover: React.FC = () => (
  <AbsoluteFill>
    <Concourse clock={false} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(43,34,51,0.5) 0%, rgba(43,34,51,0.25) 38%, transparent 52%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
      <div style={outlined(116)}>Enquiry counter</div>
      <div style={outlined(116, YELLOW)}>or metro gate?</div>
      <div style={{display: 'inline-block', marginTop: 26, transform: 'rotate(-3deg)', background: YELLOW, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '12px 48px', boxShadow: `0 12px 0 ${OUT}`, ...txt(70), fontStyle: 'italic'}}>Which load balancer? 🤔</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 740, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '8px 34px', ...txt(40), boxShadow: `0 8px 0 ${OUT}`}}>AWS Networking #4 · SAA-C03</div>
    </div>
    <Clerk x={300} y={1480} s={0.85} tag="ALB" fern={{read: true, mood: 'reading'}} />
    <GateBot x={760} y={1480} w={250} spin={24} mood="zoom" label="NLB" />
    <MetroSign at={-100} x={780} y={880} s={0.85} />
    <Tara x={560} y={1900} s={0.72} ticket="/menu" mood="wow" look="right" />
  </AbsoluteFill>
);
