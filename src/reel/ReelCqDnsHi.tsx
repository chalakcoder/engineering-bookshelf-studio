import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import data from '../reel-cq-dns-hi.json';
import {bump, createReel, prog} from './kit';
import {Bubble, OUT, Pill, SW, Sparkles, Stopwatch, Title, squash} from './cartoon/Toon';
import {Stars} from './cartoon/Props';
import {Bhalla, CallCentre, CallFlow, Flag, Heartbeat, Outlet, PhoneBook, PizzaPie, Switchboard, WallMap, Zoya, pinAt} from './cartoon/net/DnsArt';

/** Curiosity reel · AWS Networking #8 · Route 53 routing policies. Cartoon style, new cast (Zoya the operator + Mr. Bhalla). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_DNS_FRAMES = R.FRAMES;

const YELLOW = '#FFD84A';
const MINT = '#7CE0A3';
const SKYB = '#8FD3FF';
const RED = '#E8413C';
const PURPLE = '#C9B5FF';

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

/** Small popping chip (inline). */
const Chip: React.FC<{at: number; children: React.ReactNode; bg?: string; size?: number; color?: string}> = ({at: a, children, bg = '#fff', size = 40, color = OUT}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  return (
    <span style={{display: 'inline-block', margin: 7, background: bg, border: `5px solid ${OUT}`, borderRadius: 999, padding: '4px 18px', boxShadow: `0 6px 0 ${OUT}`, ...txt(size, color), transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 13 + a) * 1.5}deg)`, whiteSpace: 'nowrap'}}>{children}</span>
  );
};

/** Rotated sticker centred at (x, y). */
const Sticker: React.FC<{at: number; until?: number; x: number; y: number; bg: string; color?: string; size?: number; rot?: number; children: React.ReactNode}> = ({at: a, until, x, y, bg, color = OUT, size = 34, rot = -8, children}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${sx}, ${sy}) rotate(${rot + Math.sin(frame / 9) * 2}deg)`, background: bg, border: `5px solid ${OUT}`, borderRadius: 16, padding: '4px 14px', boxShadow: `0 6px 0 ${OUT}`, ...txt(size, color), whiteSpace: 'nowrap'}}>
      {children}
    </div>
  );
};

// ------------------------------------------------------------------ 1. Hook
const MAP = {x: 255, y: 430, s: 0.95};
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const chain = at('chain');
  const dial = at('dial');
  const call = at('call');
  const near = at('पास');
  const outlet = at('outlet');
  const app = at('App');
  const type = at('type');
  const mum = at('Mumbai');
  const del = at('Delhi');
  const who = at('फ़ैसला');
  const route = at('Route');
  const delPin = pinAt('Delhi', MAP.x, MAP.y, MAP.s);
  const mumPin = pinAt('Mumbai', MAP.x, MAP.y, MAP.s);
  const hl = frame >= who ? [] : frame >= del ? (['Mumbai', 'Delhi'] as const) : frame >= mum ? (['Mumbai'] as const) : frame >= near ? (['Delhi'] as const) : [];
  return (
    <Segment n={1}>
      <Pill at={4} until={app - 3} y={290} bg="#fff" size={50} rot={-2}>
        One pizza number 📞
      </Pill>
      <Pill at={app} until={who - 3} y={290} bg={YELLOW} size={50} rot={2}>
        Same with an app 📱
      </Pill>
      <WallMap x={MAP.x} y={MAP.y} s={MAP.s} at={chain} hl={[...hl]} />
      {/* the call goes to the nearest outlet */}
      <CallFlow src={[250, 1540]} dests={[delPin]} pick={() => 0} start={call} end={app - 20} period={14} travel={30} arc={120} />
      <Sticker at={near} until={app - 3} x={delPin[0] + 210} y={delPin[1] - 95} bg={MINT} size={32} rot={6}>
        nearest outlet 📍
      </Sticker>
      <Outlet x={880} y={1290} w={220} at={outlet} until={app - 2} label="Delhi" />
      <Sparkles at={outlet} x={880} y={1150} r={120} n={8} />
      {/* app users */}
      <Card at={type} until={who - 3} x={680} y={1140} w={300} bg="#fff" style={{padding: '8px 16px', textAlign: 'center'}}>
        <div style={txt(30)}>📱 type</div>
        <div style={mono(38, '#1F6FD1')}>app.com</div>
      </Card>
      <CallFlow src={[100, 1000]} dests={[mumPin]} pick={() => 0} start={mum} end={who - 10} period={16} travel={28} arc={60} icon="📱" />
      <CallFlow src={[980, 430]} dests={[delPin]} pick={() => 0} start={del} end={who - 10} period={16} travel={28} arc={-40} icon="📱" />
      <Pill at={mum + 4} until={who - 3} x={330} y={1150} bg="#fff" size={30} rot={-2}>
        Mumbai user → Mumbai server
      </Pill>
      <Pill at={del + 4} until={who - 3} x={330} y={1235} bg="#fff" size={30} rot={2}>
        Delhi user → Delhi server
      </Pill>
      {/* who decides? */}
      <Title y={1150} size={88} until={route - 2} lines={[{text: 'Who decides? 🤔', at: who}]} />
      <Title y={1150} size={96} lines={[{text: 'Route 53!', at: route, color: YELLOW}]} />
      <Sparkles at={route} x={540} y={1200} r={240} n={10} />
      <Bhalla x={240} y={1880} s={0.72} enter={2} phone={frame < call ? 'dial' : 'ear'} mood={frame >= who && frame < route ? 'puzzled' : frame >= route ? 'wow' : frame < call ? 'hungry' : 'happy'} look={frame >= route ? 'right' : undefined} />
      <Bubble at={dial} until={call + 30} x={90} y={1325} tail={0.4} size={40}>
        1800-PIZZA 🍕
      </Bubble>
      <Bubble at={near + 6} until={app - 3} x={90} y={1325} tail={0.4} size={40}>
        Hello, Delhi outlet? 😋
      </Bubble>
      <Zoya x={850} y={1880} s={0.72} enter={route} plug={0.8} mood="delighted" talk={[[route + 6, route + 30]]} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 2. DNS is the phone book
const Basics: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const computer = at('Computer', 2);
  const nahi = at('नहीं', 2);
  const ip = at('IP', 2);
  const dns = at('DNS', 2);
  const name = at('दो,', 2) - 9;
  const num = at('लो', 2);
  const route = at('Route', 2);
  const service = at('service', 2);
  const notJust = at('नहीं,', 2);
  const smart = at('smart', 2);
  const routing = at('routing', 2);
  const policy = at('policy', 2);
  const deta = at('देता', 2);
  return (
    <Segment n={2}>
      <Pill at={a + 2} until={dns - 3} y={290} bg="#fff" size={52} rot={-2}>
        First, the basics 📚
      </Pill>
      {/* computer only knows numbers */}
      <Card at={computer} until={dns - 3} x={100} y={420} w={880} bg="#fff" style={{padding: '22px 26px', display: 'flex', alignItems: 'center', gap: 30}}>
        <svg width={280} height={250} viewBox="0 0 280 250" style={{flex: 'none', overflow: 'visible'}}>
          <rect x={10} y={10} width={260} height={180} rx={20} fill="#3A2F45" stroke={OUT} strokeWidth={6} />
          <rect x={28} y={28} width={224} height={144} rx={10} fill={frame >= ip ? '#C9F7D4' : '#FFE1E1'} />
          {frame >= ip ? (
            <path d="M100,90 Q140,130 180,90" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
          ) : (
            <path d="M104,120 Q140,96 176,120" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
          )}
          <circle cx={104} cy={70} r={10} fill={OUT} />
          <circle cx={176} cy={70} r={10} fill={OUT} />
          <rect x={120} y={190} width={40} height={30} fill="#8A7A9A" stroke={OUT} strokeWidth={5} />
          <rect x={80} y={218} width={120} height={20} rx={8} fill="#8A7A9A" stroke={OUT} strokeWidth={5} />
        </svg>
        <div>
          <div style={txt(44)}>
            <span style={mono(44, '#1F6FD1')}>app.com</span> {frame >= nahi ? <span style={{color: RED}}>✗</span> : '?'}
          </div>
          <div style={{...txt(34, '#6A6380'), marginTop: 6}}>names? no idea 🤷</div>
          {frame >= ip ? (
            <div style={{marginTop: 18, transform: `scale(${squash(frame, ip)[0]})`, transformOrigin: '0 50%'}}>
              <div style={txt(36, '#1E9E58')}>Only IP addresses ✓</div>
              <div style={mono(40)}>13.235.10.7</div>
            </div>
          ) : null}
        </div>
      </Card>
      {/* DNS phone book */}
      <Pill at={dns} until={smart - 3} y={290} bg={YELLOW} size={44} rot={-2}>
        DNS = the internet's phone book 📖
      </Pill>
      <PhoneBook
        x={150}
        y={420}
        w={780}
        at={dns + 2}
        until={smart - 3}
        rows={[
          ['app.com', '13.235.10.7'],
          ['shop.in', '52.66.1.20'],
          ['pizza.app', '3.6.0.9'],
        ]}
        hl={frame >= name ? 0 : -1}
        numAt={[num, -100, -100]}
        flipFrom={dns + 8}
        flips={4}
      />
      <Pill at={name} until={smart - 3} y={965} bg="#fff" size={40} rot={2}>
        Give a name → get a number
      </Pill>
      <Pill at={route} until={smart - 3} y={1060} bg={SKYB} size={40} rot={-2}>
        Route 53 = AWS's DNS service ☁️
      </Pill>
      <Sparkles at={service} x={540} y={1100} r={200} n={8} />
      <Sticker at={notJust} until={smart - 3} x={760} y={480} bg={RED} color="#fff" size={40} rot={10}>
        Not just a book!
      </Sticker>
      {/* smart operator */}
      <Pill at={smart} y={290} bg={YELLOW} size={46} rot={-2}>
        A smart operator 🎧
      </Pill>
      <Switchboard x={540} y={930} w={560} at={smart + 2} busy lit={Math.floor(frame / 10) % 18} />
      <div style={{position: 'absolute', left: 80, top: 970, width: 920, textAlign: 'center'}}>
        <Chip at={routing} bg={SKYB}>
          ⏱️ Latency
        </Chip>
        <Chip at={routing + 5} bg={MINT}>
          🌍 Geolocation
        </Chip>
        <Chip at={policy} bg={YELLOW}>
          ⚖️ Weighted
        </Chip>
        <Chip at={policy + 6} bg="#FFB3B3">
          🚨 Failover
        </Chip>
      </div>
      <Pill at={deta - 6} y={1170} bg="#fff" size={38} rot={1}>
        Answers by routing policy ✓
      </Pill>
      <Bhalla x={200} y={1880} s={0.72} enter={a + 4} phone="ear" mood={frame >= num ? 'happy' : frame >= computer ? 'puzzled' : 'hungry'} look="right" />
      <Bubble at={computer + 6} until={ip} x={80} y={1335} tail={0.4} size={40}>
        Just a name? 🤔
      </Bubble>
      <Bubble at={num + 4} until={smart - 3} x={80} y={1335} tail={0.4} size={40}>
        Name → number! 📖
      </Bubble>
      <Zoya x={850} y={1880} s={0.72} enter={a + 8} busy={frame < smart} plug={frame >= smart && frame < routing ? 0.8 : 0} wave={frame >= routing && frame < routing + 40} mood={frame >= smart ? 'delighted' : 'focus'} talk={[[smart, smart + 18]]} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 3. Latency + geolocation
const COLS = [210, 540, 870];
const REGIONS = [
  {name: 'Mumbai', ms: 30, color: RED},
  {name: 'Singapore', ms: 70, color: '#3D7BFF'},
  {name: 'Frankfurt', ms: 140, color: '#8A5CD6'},
];

const LatGeo: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const region = at('region', 3);
  const fast = at('तेज़', 3);
  const send = at('वहीं', 3);
  const geo = at('Geolocation', 3);
  const user = at('user', 3);
  const desh = at('देश', 3);
  const indian = at('Indian', 3);
  const prices = at('prices', 3);
  const server = at('server', 3);
  const dataW = at('data', 3);
  const andar = at('अंदर', 3);
  const geoEnd = geo - 3;
  return (
    <Segment n={3}>
      <Pill at={a + 2} until={geoEnd} y={290} bg={SKYB} size={52} rot={-2}>
        Latency routing ⏱️
      </Pill>
      <Card at={a + 6} until={geoEnd} x={330} y={385} w={420} bg="#fff" style={{padding: '6px 10px', textAlign: 'center'}}>
        <div style={txt(34)}>📱 User in Delhi</div>
      </Card>
      {REGIONS.map((r, i) => {
        const ms = Math.min(r.ms, Math.max(0, Math.round((frame - region) * 2)));
        const win = i === 0 && frame >= fast;
        const lose = i > 0 && frame >= fast;
        return (
          <React.Fragment key={r.name}>
            {frame < geoEnd ? <Stopwatch at={region + i * 3} x={COLS[i]} y={520} size={110} /> : null}
            <Card at={region + i * 3} until={geoEnd} x={COLS[i] - 120} y={680} w={240} bg={win ? MINT : '#fff'} style={{padding: '4px 0', textAlign: 'center', opacity: lose ? 0.55 : 1}}>
              <div style={txt(44, win ? OUT : '#E8413C')}>{frame >= region ? ms : 0} ms</div>
            </Card>
            <Outlet x={COLS[i]} y={1130} w={280} at={a + 10 + i * 5} until={geoEnd} label={r.name} color={r.color} busy={win ? send : 1e9} />
          </React.Fragment>
        );
      })}
      {[0, 1, 2].map((i) => (
        <CallFlow key={i} src={[540, 440]} dests={[[COLS[i], 900]]} pick={() => 0} start={region} end={send - 4} period={34} travel={[14, 30, 56][i]} arc={30} icon="📶" s={0.8} />
      ))}
      <CallFlow src={[540, 440]} dests={[[COLS[0], 900]]} pick={() => 0} start={send} end={geoEnd - 10} period={8} travel={20} arc={40} />
      <Sticker at={fast} until={geoEnd} x={COLS[0]} y={790} bg={YELLOW} size={34} rot={-10}>
        👑 Fastest
      </Sticker>
      <Pill at={send} until={geoEnd} y={1190} bg={MINT} size={40} rot={-1}>
        Send to the fastest region ✓
      </Pill>
      {/* geolocation */}
      <Pill at={geo} y={290} bg={MINT} size={50} rot={2}>
        Geolocation routing 🌍
      </Pill>
      <Card at={user} x={80} y={420} w={380} bg={frame >= indian ? '#FFF6D6' : '#fff'} style={{padding: '16px 18px'}}>
        <div style={txt(38)}>{frame >= desh ? <Flag kind="in" w={64} /> : '❓'} From India</div>
        <div style={{...txt(30, '#6A6380'), marginTop: 6}}>📱 Indian users</div>
      </Card>
      <Card at={user + 6} x={80} y={820} w={380} bg="#fff" style={{padding: '16px 18px'}}>
        <div style={txt(38)}>{frame >= desh ? <Flag kind="us" w={64} /> : '❓'} From USA</div>
        <div style={{...txt(30, '#6A6380'), marginTop: 6}}>📱 US users</div>
      </Card>
      <Outlet x={780} y={730} w={300} at={desh} label="Mumbai" color={RED} busy={indian} />
      <Outlet x={780} y={1110} w={300} at={desh + 6} label="US East" color="#3D7BFF" busy={indian} />
      <CallFlow src={[460, 520]} dests={[[660, 600]]} pick={() => 0} start={indian} period={12} travel={22} arc={30} />
      <CallFlow src={[460, 920]} dests={[[660, 980]]} pick={() => 0} start={indian + 6} period={12} travel={22} arc={30} />
      <Sticker at={prices} x={975} y={470} bg={YELLOW} size={44} rot={8}>
        ₹
      </Sticker>
      <Sticker at={prices + 6} x={975} y={850} bg={YELLOW} size={44} rot={-8}>
        $
      </Sticker>
      <Pill at={server} until={dataW - 2} y={1180} bg="#fff" size={38} rot={-1}>
        Indian users → Indian server, ₹ prices
      </Pill>
      <Pill at={dataW} y={1180} bg={MINT} size={40} rot={1}>
        🔒 Data stays in the country
      </Pill>
      <Sparkles at={andar} x={540} y={1190} r={220} n={9} />
      <Bhalla x={190} y={1880} s={0.72} enter={a + 4} phone="ear" mood={frame >= prices ? 'happy' : 'wow'} look="right" />
      <Bubble at={send + 4} until={geoEnd} x={70} y={1335} tail={0.4} size={40}>
        So quick! ⚡
      </Bubble>
      <Bubble at={prices + 8} x={70} y={1335} tail={0.4} size={40}>
        Prices in ₹! 😄
      </Bubble>
      <Zoya x={860} y={1880} s={0.6} enter={a + 6} busy={frame < fast || (frame >= geo && frame < indian)} plug={frame >= fast && frame < geo ? 0.8 : frame >= indian ? 0.6 : 0} mood={frame >= send ? 'delighted' : 'focus'} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 4. Weighted routing
const Weighted: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const launch = at('launch', 4);
  const dar = at('डर', 4);
  const weighted = at('Weighted', 4);
  const ninety = at('नब्बे', 4);
  const ten = at('दस', 4);
  const ok = at('ठीक', 4);
  const slowly = at('धीरे', 4);
  const raise = at('बढ़ाओ', 4);
  const bina = at('बिना', 4);
  const real = at('असली', 4);
  const fracAt = (f: number) => (f < ninety ? 0 : 0.1 + 0.4 * prog(f, slowly, raise - slowly + 30));
  const frac = fracAt(frame);
  const newPct = Math.round(frac * 100);
  const flowStart = ninety;
  const period = 7;
  return (
    <Segment n={4}>
      <Pill at={a + 2} until={weighted - 3} y={290} bg="#fff" size={50} rot={-2}>
        New version launch 🚀
      </Pill>
      <Pill at={weighted} y={290} bg={YELLOW} size={50} rot={2}>
        Weighted routing ⚖️
      </Pill>
      <Outlet x={270} y={1180} w={300} at={a + 6} label="v1 · old" color="#E88A2E" />
      <Outlet x={810} y={1180} w={300} at={launch} label="v2 · new" color="#2DB36A" />
      <Sparkles at={launch} x={810} y={1000} r={150} n={8} />
      <Sticker at={dar} until={weighted - 3} x={810} y={820} bg="#FFB3B3" size={36} rot={8}>
        Bugs? 😬
      </Sticker>
      <PizzaPie x={540} y={560} r={150} at={weighted} frac={frac} />
      {/* weight readouts */}
      <Card at={ninety} x={70} y={470} w={230} bg="#FFE9CC" style={{padding: '8px 0', textAlign: 'center'}}>
        <div style={txt(30)}>v1 · old</div>
        <div style={txt(68, '#C4621A')}>{100 - newPct}%</div>
      </Card>
      <Card at={ten} x={780} y={470} w={230} bg="#DDF7E2" style={{padding: '8px 0', textAlign: 'center'}}>
        <div style={txt(30)}>v2 · new</div>
        <div style={{...txt(68, '#1E9E58'), transform: `scale(${1 + 0.2 * bump(frame, slowly, 60)})`}}>{newPct}%</div>
      </Card>
      <CallFlow
        src={[540, 740]}
        dests={[
          [270, 900],
          [810, 900],
        ]}
        pick={(k) => {
          const t0 = flowStart + k * period;
          return ((k * 7) % 10) / 10 < fracAt(t0) ? 1 : 0;
        }}
        start={flowStart}
        period={period}
        travel={26}
        arc={40}
        s={0.85}
      />
      <Sticker at={ok} x={930} y={810} bg={MINT} size={34} rot={10}>
        All good ✓
      </Sticker>
      <Pill at={slowly} until={bina - 2} y={1225} bg="#fff" size={40} rot={-1}>
        10% → 25% → 50% … raise slowly 📈
      </Pill>
      <Pill at={bina} y={1225} bg={YELLOW} size={40} rot={1}>
        Quiet test on real users 🤫
      </Pill>
      <Bhalla x={190} y={1880} s={0.72} enter={a + 4} slice={frame >= real} mood={frame >= real ? 'eating' : 'hungry'} pat={frame < real} />
      <Bubble at={real + 6} x={70} y={1335} tail={0.4} size={40}>
        New recipe? Tasty! 😋
      </Bubble>
      <Zoya x={860} y={1880} s={0.6} enter={a + 6} mood={frame >= ok ? 'delighted' : frame >= dar && frame < weighted ? 'worried' : 'focus'} sweat={frame >= dar && frame < weighted} busy={frame >= weighted && frame < ok} thumb={frame >= ok} />
      <Bubble at={dar + 4} until={weighted - 3} x={560} y={1335} tail={0.7} size={40}>
        What if it breaks? 😬
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 5. Failover + health checks
const Failover: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const failover = at('failover', 5);
  const har = at('हर', 5);
  const health = at('health', 5);
  const down = at('गिरा', 5);
  const to = at('तो', 5);
  const secondary = at('secondary', 5);
  const users = at('Users', 5);
  const flash = frame >= down && frame < down + 14;
  return (
    <Segment n={5}>
      <Pill at={a + 2} until={failover - 3} y={290} bg="#fff" size={50} rot={-2}>
        Most important 🚨
      </Pill>
      <Pill at={failover} y={290} bg={RED} color="#fff" size={50} rot={2}>
        Failover routing 🚨
      </Pill>
      <Switchboard x={540} y={610} w={300} at={a + 6} busy lit={frame >= to ? 5 : 0} />
      <Heartbeat x={140} y={648} w={260} at={har} down={down} label="health" />
      <Heartbeat x={680} y={648} w={260} at={har + 4} label="health" />
      <Outlet x={270} y={1115} w={290} at={a + 8} label="Primary" color={RED} down={down} />
      <Outlet x={810} y={1115} w={290} at={a + 12} label="Secondary" color="#3D7BFF" busy={to} />
      <Pill at={a + 14} x={270} y={1130} bg="#fff" size={30} rot={-2}>
        Mumbai region
      </Pill>
      <Pill at={a + 18} x={810} y={1130} bg="#fff" size={30} rot={2}>
        Hyderabad region
      </Pill>
      {/* pings */}
      <CallFlow src={[540, 530]} dests={[[270, 710]]} pick={() => 0} start={har} end={down + 30} period={24} travel={18} arc={20} icon="💓" s={0.75} />
      <CallFlow src={[540, 530]} dests={[[810, 710]]} pick={() => 0} start={har + 12} period={24} travel={18} arc={20} icon="💓" s={0.75} />
      {/* calls */}
      <CallFlow src={[540, 610]} dests={[[270, 870]]} pick={() => 0} start={a + 20} end={down - 4} period={14} travel={26} arc={60} />
      <CallFlow src={[540, 610]} dests={[[810, 870]]} pick={() => 0} start={to} period={9} travel={24} arc={60} />
      <Pill at={health} until={down - 2} y={1215} bg={MINT} size={38} rot={-1}>
        Health check every few seconds 💓
      </Pill>
      <Pill at={down} until={secondary - 2} y={1215} bg={RED} color="#fff" size={40} rot={1}>
        Primary region down! 💥
      </Pill>
      <Pill at={secondary} until={users - 2} y={1215} bg={SKYB} size={40} rot={-1}>
        Auto-switch → secondary ✓
      </Pill>
      <Pill at={users} y={1215} bg={YELLOW} size={40} rot={1}>
        Users don't even notice 😌
      </Pill>
      {flash ? <AbsoluteFill style={{background: '#FF5D5D', opacity: 0.35 * bump(frame, down, 14)}} /> : null}
      <Bhalla x={190} y={1880} s={0.72} enter={a + 4} phone={frame < users ? 'ear' : undefined} slice={frame >= users} mood={frame >= users ? 'eating' : 'happy'} hop={frame >= users ? 6 : 0} />
      <Bubble at={users + 6} x={70} y={1335} tail={0.4} size={40}>
        Pizza on time! 😋
      </Bubble>
      <Zoya x={860} y={1880} s={0.6} enter={a + 6} mood={frame >= secondary ? 'delighted' : frame >= down ? 'worried' : 'focus'} busy={frame >= down && frame < secondary} plug={frame >= secondary && frame < users ? 0.8 : 0} thumb={frame >= users} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 6. Exam card
const Row: React.FC<{y: number; at: number; show?: number; ans: number; icon: string; clue: string; bg: string; children: React.ReactNode}> = ({y, at: a, show, ans, icon, clue, bg, children}) => {
  const frame = useCurrentFrame();
  const g = bump(frame, ans, 20);
  return (
    <Card at={Math.min(a, show ?? a)} x={80} y={y} w={920} h={148} bg="#fff" style={{padding: '0 18px', display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{fontSize: 52, flex: 'none', opacity: frame >= a ? 1 : 0.3}}>{icon}</div>
      <div style={{...txt(36), width: 380, flex: 'none', opacity: frame >= a ? 1 : 0.3}}>{clue}</div>
      <div style={{...txt(44), flex: 'none', opacity: prog(frame, a, 6)}}>→</div>
      <div style={{flex: 1, transform: `scale(${1 + 0.12 * g})`, transformOrigin: '0 50%'}}>
        {frame >= ans ? <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', transform: `scale(${squash(frame, ans)[0]})`, transformOrigin: '0 50%'}}>{children}</div> : null}
      </div>
      {frame >= ans ? <div style={{position: 'absolute', inset: -SW, borderRadius: 32, background: bg, opacity: 0.25, zIndex: -1}} /> : null}
    </Card>
  );
};
const Ans: React.FC<{bg: string; size?: number; children: React.ReactNode}> = ({bg, size = 40, children}) => (
  <span style={{display: 'inline-block', background: bg, border: `5px solid ${OUT}`, borderRadius: 999, padding: '4px 18px', boxShadow: `0 5px 0 ${OUT}`, ...txt(size), whiteSpace: 'nowrap'}}>{children}</span>
);

const Exam: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const exam = at('exam', 6);
  const r1 = at('सबसे', 6);
  const lat = at('latency', 6);
  const r2 = at('देश', 6);
  const geo = at('geolocation', 6);
  const r3 = at('थोड़ा', 6);
  const wt = at('weighted', 6);
  const r4 = at('Disaster', 6);
  const fo = at('failover', 6);
  const hc = at('health', 6);
  const r5 = at('resources', 6) - 18;
  const alias = at('alias', 6);
  return (
    <Segment n={6}>
      <Pill at={a + 2} y={280} bg={YELLOW} size={52} rot={-2}>
        SAA-C03 exam key 🔑
      </Pill>
      <Row y={400} at={r1} show={a + 12 + 0} ans={lat} icon="⏱️" clue="Fastest region" bg={SKYB}>
        <Ans bg={SKYB}>Latency</Ans>
      </Row>
      <Row y={562} at={r2} show={a + 12 + 6} ans={geo} icon="🌍" clue="By user's country" bg={MINT}>
        <Ans bg={MINT}>Geolocation</Ans>
      </Row>
      <Row y={724} at={r3} show={a + 12 + 12} ans={wt} icon="⚖️" clue="Shift traffic bit by bit" bg={YELLOW}>
        <Ans bg={YELLOW}>Weighted</Ans>
      </Row>
      <Row y={886} at={r4} show={a + 12 + 18} ans={fo} icon="🚨" clue="Disaster → other region" bg="#FFB3B3">
        <Ans bg="#FFB3B3">Failover</Ans>
        {frame >= hc ? (
          <div style={{...txt(28), marginTop: 6, transform: `scale(${squash(frame, hc)[0]})`, transformOrigin: '0 50%'}}>+ health checks 💓</div>
        ) : null}
      </Row>
      <Row y={1048} at={r5} show={a + 12 + 24} ans={alias} icon="☁️" clue="Point to AWS resources" bg={PURPLE}>
        <Ans bg={PURPLE}>Alias record</Ans>
        <div style={{...txt(26, '#6A6380'), marginTop: 6}}>e.g. ALB, CloudFront</div>
      </Row>
      <Pill at={exam} until={r1 + 10} y={1200} bg="#fff" size={36} rot={1}>
        Clue → routing policy 🎯
      </Pill>
      <Sparkles at={alias} x={760} y={1120} r={140} n={8} />
      <Bhalla x={210} y={1880} s={0.72} enter={a + 6} slice mood={frame >= alias ? 'happy' : 'eating'} />
      <Zoya x={850} y={1880} s={0.72} enter={a + 8} point={frame < alias ? -60 : undefined} wave={frame >= alias} mood={frame >= alias ? 'delighted' : 'smile'} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 7. CTA
const SERIES = ['#1 VPC', '#2 IGW vs NAT', '#3 SG vs NACL', '#4 ALB vs NLB', '#5 Peering vs TGW', '#6 Endpoints', '#7 VPN vs DX', '#8 Route 53'];
const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const series = at('पूरी', 7) - 20;
  return (
    <Segment n={7}>
      <div style={{position: 'absolute', left: 60, top: 1400, width: 960, textAlign: 'center'}}>
        {SERIES.map((s, i) => {
          const t = series + i * 4;
          if (frame < t) return <span key={s} style={{display: 'inline-block', height: 54, margin: 6}} />;
          const [sx, sy] = squash(frame, t);
          const last = i === SERIES.length - 1;
          return (
            <span key={s} style={{display: 'inline-block', margin: 6, background: last ? YELLOW : '#2E2550', border: `4px solid ${last ? OUT : '#8E7DD6'}`, borderRadius: 999, padding: '2px 16px', ...txt(28, last ? OUT : '#fff'), transform: `scale(${sx * (last ? 1 + 0.06 * Math.sin(frame / 5) : 1)}, ${sy})`, whiteSpace: 'nowrap'}}>
              {s}
            </span>
          );
        })}
      </div>
      <Zoya x={400} y={1895} s={0.5} enter={a + 8} wave mood="delighted" />
      <Bhalla x={690} y={1895} s={0.5} enter={a + 14} wave mood="happy" />
    </Segment>
  );
};

// ------------------------------------------------------------------ backdrop
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const s7 = segFrom(7);
  return (
    <>
      {frame < s7 + 12 ? <CallCentre /> : null}
      {frame >= s7 ? (
        <AbsoluteFill style={{opacity: prog(frame, s7, 10), backgroundImage: 'linear-gradient(180deg, #160F2E 0%, #24174D 55%, #3A2670 100%)'}}>
          <Stars n={30} />
        </AbsoluteFill>
      ) : null}
    </>
  );
};

export const ReelCqDnsHi: React.FC = () => (
  <R.Shell series="AWS NETWORKING · #8" glow={[]} noHook>
    <Backdrop />
    <Hook />
    <Basics />
    <LatGeo />
    <Weighted />
    <Failover />
    <Exam />
    <Outro />
    <div style={{position: 'absolute', left: 58, top: 180, width: 440, height: 54, borderRadius: 27, background: 'rgba(43,34,51,0.8)'}} />
    <R.Cta n={7} ask="Which is your favourite pizza outlet? 🍕" sub="AWS Networking series · Final part" subAt="Networking" />
  </R.Shell>
);

// ------------------------------------------------------------------ cover
const outlined = (size: number, color = '#fff'): React.CSSProperties => ({...txt(size, color), WebkitTextStroke: `${Math.round(size / 9)}px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 ${size / 11}px 0 ${OUT}`});

export const ReelCqDnsCover: React.FC = () => (
  <AbsoluteFill>
    <CallCentre neon={false} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(43,34,51,0.55) 0%, rgba(43,34,51,0.25) 40%, transparent 55%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
      <div style={outlined(112)}>Who picks your</div>
      <div style={outlined(112, YELLOW)}>nearest server?</div>
      <div style={{display: 'inline-block', marginTop: 26, transform: 'rotate(-3deg)', background: YELLOW, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '12px 44px', boxShadow: `0 12px 0 ${OUT}`, ...txt(62), fontStyle: 'italic'}}>One number, many outlets 🍕</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 730, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '8px 34px', ...txt(40), boxShadow: `0 8px 0 ${OUT}`}}>AWS Networking #8 · SAA-C03</div>
    </div>
    <WallMap x={560} y={880} s={0.58} at={-100} hl={['Delhi']} />
    <Switchboard x={300} y={1330} w={420} lit={3} busy />
    <Zoya x={300} y={1900} s={0.8} plug={0.8} mood="delighted" />
    <Bhalla x={790} y={1900} s={0.75} phone="ear" mood="hungry" look="left" />
  </AbsoluteFill>
);
