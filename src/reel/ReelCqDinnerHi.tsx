import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD} from '../common';
import data from '../reel-cq-dinner-hi.json';
import {bump, clamp, createReel, prog, springAt} from './kit';
import {Clouds, Ground, Sky, Skyline} from './cartoon/Scenery';
import {Bubble, FRIENDS, Friend, OUT, Pill, Poof, ShopSign, SW, Sparkles, Stopwatch, Title, Who, Wifi, squash} from './cartoon/Toon';

/** Curiosity reel · DDIA Ch10 · 5 friends, no boss: consensus and leader election. Cartoon style (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REELCQ_DINNER_FRAMES = R.FRAMES;

const FEET = 1480;
const S = 0.85;
const X: Record<Who, number> = {rahul: 200, priya: 370, neha: 540, aman: 710, kabir: 880};
const ORDER: Who[] = ['rahul', 'priya', 'neha', 'aman', 'kabir'];
const YELLOW = '#FFD84A';
const PINK = '#FF8FB8';
const MINT = '#7CE0A3';
const SKYB = '#8FD3FF';
const LILAC = '#C9B5FF';
const CORAL = '#FF7B72';

const Abs: React.FC<{x: number; y: number; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, style, children}) => <div style={{position: 'absolute', left: x, top: y, ...style}}>{children}</div>;

const txt = (size: number, color = OUT): React.CSSProperties => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.12});

/** White cartoon card (thick outline, hard shadow) that pops in. */
const Card: React.FC<{at: number; until?: number; x: number; y: number; w: number; bg?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, until, x, y, w, bg = '#fff', children, style}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', background: bg, border: `${SW}px solid ${OUT}`, borderRadius: 40, boxShadow: `0 12px 0 ${OUT}`, transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 18) * 0.6}deg)`, ...style}}>
      {children}
    </div>
  );
};

// ---------- 1. Hook ----------
const ChatCard: React.FC = () => {
  const frame = useCurrentFrame();
  const a = at('group');
  const q = at('सवाल');
  const net = at('network');
  const glitch = frame >= net && frame < at('सबको') && Math.floor(frame / 4) % 3 === 0;
  const typing = frame >= at('कहाँ') && frame < net;
  return (
    <Card at={a} x={130} y={500} w={820} style={{overflow: 'hidden', padding: 0, opacity: glitch ? 0.55 : 1}}>
      <div style={{background: '#5B6CFF', borderBottom: `${SW}px solid ${OUT}`, padding: '18px 28px', display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{display: 'flex'}}>
          {ORDER.map((w, i) => (
            <div key={w} style={{width: 46, height: 46, borderRadius: '50%', background: FRIENDS[w].shirt, border: `4px solid ${OUT}`, marginLeft: i ? -12 : 0, transform: `scale(${springAt(frame, a + 4 + i * 3, 8)})`}} />
          ))}
        </div>
        <div style={{...txt(46, '#fff')}}>Dinner Gang 🍽️</div>
      </div>
      <div style={{padding: '22px 28px', height: 170, position: 'relative'}}>
        {frame >= q ? (
          <div style={{display: 'inline-block', background: '#E7F7FF', border: `4px solid ${OUT}`, borderRadius: '28px 28px 28px 6px', padding: '12px 24px', transform: `scale(${squash(frame, q)[0]}, ${squash(frame, q)[1]})`, transformOrigin: '0% 100%'}}>
            <span style={txt(48)}>Where&apos;s dinner tonight? 🤔</span>
          </div>
        ) : null}
        {typing || frame >= net ? (
          <div style={{position: 'absolute', right: 28, bottom: 18, background: '#FFF2C2', border: `4px solid ${OUT}`, borderRadius: '28px 28px 6px 28px', padding: '8px 22px', display: 'flex', gap: 10}}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: OUT, transform: `translateY(${-Math.max(0, Math.sin(frame / 3 - i)) * 8}px)`}} />
            ))}
          </div>
        ) : null}
      </div>
    </Card>
  );
};

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const srvOn = at('Servers');
  const srvOff = at('करते') + 12;
  const server = prog(frame, srvOn, 14) * (1 - prog(frame, srvOff, 14));
  const net = at('network');
  const pin = at('सबको');
  const enters = [at('पाँच'), at('पाँच') + 7, at('दोस्त'), at('दोस्त') + 7, at('दोस्त') + 14];
  return (
    <Segment n={1}>
      <Title y={280} size={84} until={srvOn} lines={[{text: '5 friends,', at: 2}, {text: '1 big question!', at: at('सवाल'), color: YELLOW}]} />
      <Title y={280} size={80} lines={[{text: 'Servers solve this', at: srvOn}, {text: 'every day 🖥️', at: at('रोज़'), color: SKYB}]} />
      <ChatCard />
      <Pill at={at('boss')} x={290} y={870} bg={CORAL} size={54} rot={-4}>
        No boss 🙅
      </Pill>
      {frame >= net ? (
        <Card at={net} x={560} y={840} w={390} bg="#EAF6FF" style={{padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 8, borderRadius: 60}}>
          <Wifi size={92} />
          <div style={txt(38)}>
            Network
            <br />
            patchy 😬
          </div>
        </Card>
      ) : null}
      {frame >= pin && frame < srvOn + 6 ? (
        <div style={{opacity: 1 - prog(frame, srvOn, 6)}}>
          <Pill at={pin} y={1030} bg={MINT} size={52} rot={2}>
            📍 Everyone, same place?
          </Pill>
        </div>
      ) : null}
      {server > 0.5 ? (
        <svg width={1080} height={60} style={{position: 'absolute', left: 0, top: 1290}}>
          <line x1={X.rahul} y1={30} x2={X.kabir} y2={30} stroke={OUT} strokeWidth={8} strokeDasharray="18 14" strokeDashoffset={-frame * 3} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={X.rahul + (((frame * 9 + i * 230) % 680) + 0)} cy={30} r={12} fill={YELLOW} stroke={OUT} strokeWidth={4} />
          ))}
        </svg>
      ) : null}
      {ORDER.map((w, i) => (
        <Friend
          key={w}
          who={w}
          x={X[w]}
          y={FEET}
          s={S}
          enter={enters[i]}
          phone={frame >= net && frame < pin && (Math.floor(frame / 5) + i) % 4 === 0 ? 'off' : 'on'}
          server={server}
          mood={frame >= net && frame < pin ? (i % 2 ? 'confused' : 'shocked') : frame >= pin && frame < srvOn ? 'confused' : 'happy'}
          question={frame >= at('कहाँ') && frame < at('boss') && i % 2 === 0}
          sweat={frame >= net && frame < pin && i % 2 === 1}
        />
      ))}
    </Segment>
  );
};

// ---------- 2. Chaos ----------
const SIGNS: {who: Who; label: string; color: string; x: number; y: number; to: [number, number, number]}[] = [
  {who: 'rahul', label: 'PIZZA 🍕', color: CORAL, x: 80, y: 300, to: [205, 640, 0.5]},
  {who: 'neha', label: 'NOODLES 🍜', color: YELLOW, x: 415, y: 290, to: [540, 630, 0.5]},
  {who: 'kabir', label: 'BURGER 🍔', color: SKYB, x: 750, y: 300, to: [875, 640, 0.5]},
  {who: 'priya', label: 'BIRYANI 🍛', color: PINK, x: 80, y: 700, to: [205, 1050, 0.6]},
  {who: 'aman', label: 'DOSA 🥞', color: MINT, x: 750, y: 700, to: [875, 1050, 0.6]},
];

const BRAIN_HALF = 'M150,40 Q130,14 104,28 Q80,10 62,36 Q30,34 30,70 Q4,88 18,120 Q2,150 30,170 Q30,204 66,206 Q86,232 116,214 Q134,226 146,212 L132,180 L152,150 L130,120 L152,90 L134,62 Z';

const Brain: React.FC<{at: number; crack: number}> = ({at: a, crack}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  const sp = springAt(frame, crack, 9);
  const half = (side: -1 | 1) => (
    <g transform={`translate(${side * sp * 26} ${sp * 4}) rotate(${side * sp * 7} 150 220)`}>
      <g transform={side > 0 ? 'translate(300 0) scale(-1 1)' : undefined}>
        <path d={BRAIN_HALF} fill="#FFA3C8" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M56,74 q20,-14 36,2 q10,14 30,4 M36,128 q22,-12 38,4 q12,14 34,2 M74,182 q16,-12 30,2" stroke="#E0679A" strokeWidth={6} fill="none" strokeLinecap="round" />
        <ellipse cx={96} cy={112} rx={9} ry={frame >= crack ? 13 : 11} fill={OUT} />
        <circle cx={99} cy={107} r={3} fill="#fff" />
      </g>
    </g>
  );
  return (
    <svg width={300} height={250} viewBox="0 0 300 250" style={{position: 'absolute', left: 390, top: 700, overflow: 'visible', transform: `scale(${sx}, ${sy}) rotate(${frame >= crack ? Math.sin((frame - crack) * 0.9) * 6 * Math.max(0, 1 - (frame - crack) / 30) : 0}deg)`}}>
      {half(-1)}
      {half(1)}
      {frame >= crack ? (
        <g opacity={1 - prog(frame, crack + 10, 20)}>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M150,${90 + i * 30} l${(i % 2 ? 1 : -1) * (30 + (frame - crack) * 4)},${-16 + i * 10}`} stroke={YELLOW} strokeWidth={8} strokeLinecap="round" />
          ))}
        </g>
      ) : null}
    </svg>
  );
};

const Chaos: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const signAt = at('हर', 2);
  const walk0 = at('निकल', 2);
  const brain = at('Servers', 2);
  const aman = at('Aman', 2);
  const late = at('पहुँचा', 2);
  return (
    <Segment n={2}>
      <Bubble at={at('pizza', 2)} until={signAt} x={80} y={1040} tail={0.3}>
        Pizza! 🍕
      </Bubble>
      <Bubble at={at('biryani', 2)} until={signAt} x={250} y={890} tail={0.3}>
        Biryani! 🍛
      </Bubble>
      <Bubble at={aman + 6} until={late} x={560} y={1060} tail={0.72}>
        <span style={{letterSpacing: 6}}>{'.'.repeat(1 + (Math.floor(frame / 8) % 3))}</span>
        <span style={{opacity: 0}}>{'.'.repeat(3 - (1 + (Math.floor(frame / 8) % 3)))}</span> ⏳
      </Bubble>
      {frame >= aman && frame < late + 4 ? (
        <Abs x={interpolate(frame, [aman, late], [980, 760], clamp)} y={980} style={{fontSize: 70, transform: `translateY(${Math.abs(Math.sin(frame / 4)) * -6}px) scaleX(-1)`}}>
          🐌
        </Abs>
      ) : null}
      <Bubble at={late} until={signAt} x={520} y={1040} tail={0.8}>
        Dosa? 🥞 <span style={{...txt(34, CORAL)}}>(late!)</span>
      </Bubble>
      <Pill at={at('अलग', 2)} y={1180} bg={YELLOW} size={54} rot={-3}>
        5 friends → 5 places 😵
      </Pill>
      <Brain at={brain} crack={at('split', 2)} />
      <Pill at={at('brain', 2)} y={980} bg={CORAL} size={68} rot={2}>
        Split brain 🧠
      </Pill>
      {SIGNS.map((sg, i) => {
        const st = walk0 + i * 5;
        const t = interpolate(frame, [st, st + 90], [0, 1], {...clamp, easing: (v) => v * v * (3 - 2 * v)});
        const x0 = X[sg.who];
        const walking = frame >= st && frame < st + 90;
        const mood = sg.who === 'aman' && frame < late ? 'confused' : frame >= brain ? 'shocked' : 'happy';
        const talkWin: [number, number][] = sg.who === 'rahul' ? [[at('Rahul', 2), at('pizza', 2) + 22]] : sg.who === 'priya' ? [[at('Priya', 2), at('biryani', 2) + 22]] : sg.who === 'aman' ? [[late, late + 20]] : [];
        return (
          <Friend
            key={sg.who}
            who={sg.who}
            x={x0 + (sg.to[0] - x0) * t}
            y={FEET + (sg.to[1] - FEET) * t}
            s={S + (sg.to[2] - S) * t}
            enter={a + i * 2}
            walk={walking}
            mood={mood}
            talk={talkWin}
            question={sg.who === 'aman' && frame >= aman && frame < late}
            handUp={sg.who === 'rahul' ? bump(frame, at('pizza', 2), 30) : sg.who === 'priya' ? bump(frame, at('biryani', 2), 30) : 0}
          />
        );
      })}
      {SIGNS.map((sg, i) => (
        <ShopSign key={sg.label} at={signAt + i * 6} x={sg.x} y={sg.y} label={sg.label} color={sg.color} w={250} />
      ))}
    </Segment>
  );
};

// ---------- 3. Leader election ----------
const VoteBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const a = at('leader', 3);
  const neha = at('Neha', 3);
  const votes = [
    {who: 'rahul' as Who, at: at('दिया', 3)},
    {who: 'priya' as Who, at: at('दिया।', 3)},
    {who: 'neha' as Who, at: at('मिलाकर', 3)},
    {who: 'aman' as Who, at: 1e9},
    {who: 'kabir' as Who, at: 1e9},
  ];
  const n = votes.filter((v) => frame >= v.at).length;
  const three = at('तीन', 3);
  return (
    <Card at={a} x={170} y={440} w={740} bg="#FFF8E7" style={{padding: '22px 30px', textAlign: 'center'}}>
      <div style={txt(46)}>{frame < neha ? '🗳️ Who leads? 🤔' : '🗳️ Votes for Neha'}</div>
      <div style={{display: 'flex', justifyContent: 'center', gap: 22, marginTop: 18}}>
        {votes.map((v) => {
          const s = springAt(frame, v.at, 7);
          return (
            <div key={v.who} style={{width: 104, height: 104, borderRadius: 24, border: `${SW}px solid ${OUT}`, background: frame >= v.at ? FRIENDS[v.who].shirt : '#E9E4F2', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${frame >= v.at ? 0.7 + 0.3 * s : 1})`}}>
              {frame >= v.at ? <span style={{...txt(64, '#fff'), WebkitTextStroke: `3px ${OUT}`}}>✓</span> : <span style={txt(40, '#B7AECB')}>?</span>}
            </div>
          );
        })}
      </div>
      <div style={{...txt(78, frame >= three ? '#1E9E58' : OUT), marginTop: 12, transform: `scale(${1 + 0.25 * bump(frame, three, 16)})`}}>{n} / 5</div>
    </Card>
  );
};

const Election: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const neha = at('Neha', 3);
  const rahulV = at('Rahul', 3);
  const priyaV = at('Priya', 3);
  const crown = at('अब', 3) - 6;
  const hand = (w: Who) => {
    if (w === 'neha') return springAt(frame, neha, 9) * (1 - prog(frame, at('Rahul', 3) + 30, 12));
    if (w === 'rahul') return springAt(frame, rahulV, 9) * (1 - prog(frame, crown, 10));
    if (w === 'priya') return springAt(frame, priyaV, 9) * (1 - prog(frame, crown, 10));
    return 0;
  };
  return (
    <Segment n={3}>
      <Pill at={at('पहला', 3)} until={crown} y={300} bg={YELLOW} size={62}>
        Rule 1: pick a leader 👑
      </Pill>
      <Pill at={crown + 12} y={300} bg={YELLOW} size={72} rot={2}>
        Leader election 👑
      </Pill>
      <VoteBoard />
      <Pill at={at('majority', 3)} y={830} bg={MINT} size={60} rot={-2}>
        3 of 5 = majority ✓
      </Pill>
      <Bubble at={at('मुझे', 3)} until={at('Rahul', 3) + 30} x={380} y={930} tail={0.28} size={46}>
        Make me leader!
      </Bubble>
      <Bubble at={rahulV + 6} until={crown} x={80} y={960} tail={0.6} size={40} bg="#EAF6FF">
        I vote
        <br />
        Neha ✋
      </Bubble>
      <Bubble at={priyaV + 6} until={crown} x={300} y={960} tail={0.4} size={40} bg="#FFE7F1">
        I vote
        <br />
        Neha ✋
      </Bubble>
      {frame >= crown + 10 ? (
        <Pill at={crown + 14} x={X.neha} y={1060} bg="#FFF" size={34} rot={0}>
          ⭐ LEADER
        </Pill>
      ) : null}
      <Sparkles at={crown + 10} x={X.neha} y={1200} r={150} n={9} />
      <Sparkles at={crown + 26} x={X.neha} y={1200} r={130} n={6} loop />
      {ORDER.map((w, i) => (
        <Friend
          key={w}
          who={w}
          x={X[w]}
          y={FEET}
          s={S}
          enter={a + i * 3}
          handUp={hand(w)}
          wave={frame >= crown + 14 && w !== 'neha'}
          talk={w === 'neha' ? [[neha, at('दो!"', 3) + 14]] : w === 'rahul' ? [[rahulV, rahulV + 24]] : w === 'priya' ? [[priyaV, priyaV + 24]] : []}
          crown={w === 'neha' ? springAt(frame, crown, 8) : 0}
          mood={(w === 'aman' || w === 'kabir') && frame >= neha && frame < crown ? 'confused' : 'happy'}
          look={w === 'aman' || w === 'kabir' ? 'left' : undefined}
        />
      ))}
    </Segment>
  );
};

// ---------- 4. Why majority ----------
const StatusCard: React.FC<{off: number; ok: number; until: number}> = ({off, ok, until}) => {
  const frame = useCurrentFrame();
  return (
    <Card at={segFrom(4) + 8} until={until} x={230} y={430} w={620} bg="#fff" style={{padding: '18px 34px'}}>
      {ORDER.map((w) => {
        const dark = (w === 'aman' || w === 'kabir') && frame >= off;
        return (
          <div key={w} style={{display: 'flex', alignItems: 'center', gap: 18, height: 62, opacity: dark ? 0.55 : 1}}>
            <div style={{width: 40, height: 40, borderRadius: 20, background: FRIENDS[w].shirt, border: `4px solid ${OUT}`}} />
            <div style={{...txt(42), flex: 1}}>{FRIENDS[w].name}</div>
            <div style={txt(40, dark ? '#8C8399' : '#1E9E58')}>{dark ? '📵 off' : '📱 on'}</div>
          </div>
        );
      })}
      <div style={{...txt(44, '#1E9E58'), textAlign: 'center', marginTop: 8, opacity: prog(frame, ok, 8), transform: `scale(${0.8 + 0.2 * springAt(frame, ok, 8)})`}}>3 online → enough ✓</div>
    </Card>
  );
};

const BigX: React.FC<{at: number; x: number; y: number; size?: number}> = ({at: a, x, y, size = 220}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{position: 'absolute', left: x - size / 2, top: y, transform: `scale(${sx}, ${sy}) rotate(${Math.sin((frame - a) * 0.8) * 8 * Math.max(0, 1 - (frame - a) / 30)}deg)`}}>
      <path d="M22,12 L50,40 L78,12 L90,24 L62,52 L90,80 L78,92 L50,64 L22,92 L10,80 L38,52 L10,24 Z" fill="#FF4B5C" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    </svg>
  );
};

const Majority: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const off = at('off', 4);
  const rest = at('बाकी', 4);
  const split = at('और', 4);
  const both = at('दोनों', 4);
  const never = at('कभी', 4);
  const so = at('इसलिए', 4);
  const sp = interpolate(frame, [split, split + 24], [0, 1], {...clamp, easing: (v) => v * v * (3 - 2 * v)});
  const pos: Record<Who, number> = {
    rahul: X.rahul - 40 * sp,
    priya: X.priya - 30 * sp,
    neha: X.neha + 60 * sp,
    aman: X.aman + 60 * sp,
    kabir: X.kabir + 40 * sp,
  };
  const crownV = (w: Who) => (w === 'priya' || w === 'neha' ? Math.min(0.72, springAt(frame, both + (w === 'neha' ? 8 : 0), 9) * 0.72) * (1 - prog(frame, never + 6, 10)) : 0);
  const asleep = (w: Who) => (w === 'kabir' && frame >= off) || (w === 'aman' && frame >= off && frame < split);
  return (
    <Segment n={4}>
      <Pill at={at('Majority', 4)} until={at('majority', 4)} y={300} bg={LILAC} size={66}>
        Why majority? 🤔
      </Pill>
      <Pill at={at('majority', 4)} y={300} bg={YELLOW} size={70} rot={2}>
        Majority = 3 of 5
      </Pill>
      <StatusCard off={off} ok={at('फ़ैसला', 4)} until={split} />
      <Pill at={off + 4} until={split} x={795} y={1070} bg="#E9E4F2" size={40} rot={3}>
        📵 phone off
      </Pill>
      <Pill at={rest} until={split} x={370} y={1070} bg={MINT} size={40} rot={-2}>
        3 still decide ✓
      </Pill>
      {frame >= split + 6 ? (
        <svg width={120} height={1000} viewBox="0 0 120 1000" style={{position: 'absolute', left: 405, top: 520, opacity: prog(frame, split + 6, 10) * (1 - 0.75 * prog(frame, so, 10))}}>
          <path d={`M60,0 L30,${160} L80,${300} L36,${460} L84,${620} L40,${780} L70,1000`} stroke={OUT} strokeWidth={30} fill="none" strokeLinejoin="round" />
          <path d={`M60,0 L30,${160} L80,${300} L36,${460} L84,${620} L40,${780} L70,1000`} stroke={(Math.floor(frame / 4) % 2 ? YELLOW : '#FFB000')} strokeWidth={16} fill="none" strokeLinejoin="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - prog(frame, split + 6, 14))} />
        </svg>
      ) : null}
      <Pill at={at('groups', 4)} until={so} y={460} bg="#fff" size={44} rot={-1}>
        ⚡ Network split: 2 groups
      </Pill>
      <Pill at={at('majority', 4) + 4} until={so + 30} x={250} y={900} bg="#FFD1D6" size={44} rot={-3}>
        2 of 5 ✗
      </Pill>
      <Pill at={at('majority', 4) + 10} until={so + 30} x={700} y={900} bg="#FFD1D6" size={44} rot={3}>
        2 of 5 ✗
      </Pill>
      <BigX at={so} x={540} y={520} size={240} />
      <Pill at={at('time', 4)} y={790} bg={CORAL} size={60} rot={-2}>
        2 leaders? Impossible!
      </Pill>
      {ORDER.map((w, i) => (
        <Friend
          key={w}
          who={w}
          x={pos[w]}
          y={FEET}
          s={S}
          enter={a + i * 3}
          phone={asleep(w) ? 'off' : 'on'}
          mood={asleep(w) ? 'sleepy' : frame >= never && frame < so + 40 ? 'shocked' : frame >= both ? 'confused' : 'happy'}
          zzz={asleep(w)}
          crown={crownV(w)}
          walk={frame >= split && frame < split + 24 && w !== 'kabir'}
          sweat={frame >= never && !asleep(w)}
        />
      ))}
      {['priya', 'neha'].map((w) => (
        <BigX key={w} at={never + 6} x={pos[w as Who]} y={1060} size={110} />
      ))}
    </Segment>
  );
};

// ---------- 5. Decision ----------
const Stamp: React.FC<{at: number; until: number}> = ({at: a, until}) => {
  const frame = useCurrentFrame();
  if (frame < a || frame > until + 8) return null;
  const s = interpolate(frame, [a, a + 6], [2.4, 1], clamp) + 0.06 * bump(frame, a + 6, 8);
  const o = prog(frame, a, 4) * (1 - prog(frame, until, 8));
  return (
    <div style={{position: 'absolute', left: 540, top: 740, transform: `translateX(-50%) scale(${s}) rotate(-6deg)`, opacity: o}}>
      <div style={{border: `12px solid #1E9E58`, borderRadius: 30, padding: '10px 40px', background: 'rgba(255,255,255,0.85)', ...txt(100, '#1E9E58'), letterSpacing: 4, whiteSpace: 'nowrap', boxShadow: `0 10px 0 ${OUT}`, outline: `${SW}px solid ${OUT}`}}>DECIDED ✓</div>
    </div>
  );
};

const Decision: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const says = at('biryani', 5);
  const ok = at('"ok"', 5);
  const decided = at('पक्का', 5);
  const wake = at('हुआ', 5);
  const send = at('उसे', 5) - 16;
  const got = at('दिया।', 5);
  const gone = at('गायब', 5);
  const wait = at('थोड़ी', 5);
  const elect = at('नया', 5);
  const fly = interpolate(frame, [send, send + 26], [0, 1], clamp);
  const okWho: {w: Who; x: number; d: number}[] = [
    {w: 'rahul', x: 105, d: 0},
    {w: 'priya', x: 280, d: 8},
    {w: 'kabir', x: 785, d: 16},
  ];
  return (
    <Segment n={5}>
      <Pill at={a + 4} until={gone} y={300} bg={YELLOW} size={62}>
        Leader decides 👑
      </Pill>
      <Pill at={elect} y={300} bg={SKYB} size={70} rot={2}>
        New election 🗳️
      </Pill>
      <Bubble at={says} until={decided - 2} x={290} y={890} tail={0.52} size={58}>
        Biryani, 8 pm 🍛
      </Bubble>
      {okWho.map((o) => (
        <Bubble key={o.w} at={ok - 8 + o.d} until={wake - 10} x={o.x} y={1060} tail={0.5} size={42} bg="#E9FFF1">
          OK 👍
        </Bubble>
      ))}
      <Card at={at('Leader', 5) + 4} until={gone - 6} x={140} y={440} w={800} style={{overflow: 'hidden'}}>
        <div style={{background: '#5B6CFF', borderBottom: `${SW}px solid ${OUT}`, padding: '14px 28px', ...txt(42, '#fff')}}>Dinner Gang 🍽️</div>
        <div style={{padding: '20px 28px', height: 220}}>
          {frame >= says ? (
            <div style={{display: 'inline-block', background: '#FFF2C2', border: `4px solid ${OUT}`, borderRadius: '28px 28px 28px 6px', padding: '10px 24px', transform: `scale(${squash(frame, says)[0]}, ${squash(frame, says)[1]})`, transformOrigin: '0% 100%'}}>
              <span style={txt(46)}>👑 Neha: Biryani, 8 pm 🍛</span>
            </div>
          ) : null}
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 22}}>
            <span style={txt(40)}>OKs:</span>
            {okWho.map((o) => (
              <div key={o.w} style={{width: 64, height: 64, borderRadius: 32, border: `4px solid ${OUT}`, background: frame >= ok - 8 + o.d ? FRIENDS[o.w].shirt : '#EEE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, transform: `scale(${frame >= ok - 8 + o.d ? 0.8 + 0.2 * springAt(frame, ok - 8 + o.d, 7) : 1})`}}>
                {frame >= ok - 8 + o.d ? '👍' : ''}
              </div>
            ))}
            <span style={{...txt(44, '#1E9E58'), marginLeft: 10, opacity: prog(frame, ok + 8, 8)}}>= majority ✓</span>
          </div>
        </div>
      </Card>
      <Stamp at={decided} until={gone - 10} />
      {frame >= send && frame < send + 30 ? (
        <Abs x={X.neha + (X.aman - X.neha) * fly - 40} y={1110 - Math.sin(fly * Math.PI) * 220} style={{fontSize: 110, transform: `rotate(${(fly - 0.5) * 40}deg) scale(${1 + 0.2 * Math.sin(fly * Math.PI)})`}}>
          ✉️
        </Abs>
      ) : null}
      <Bubble at={got} until={gone - 4} x={600} y={1030} tail={0.66} size={46} bg="#FFF8D6">
        Got it! 👍
      </Bubble>
      <Poof at={gone - 2} x={X.neha} y={1250} />
      <Stopwatch at={wait} x={540} y={490} size={230} />
      <Pill at={wait + 8} until={elect} y={800} bg="#fff" size={48} rot={-2}>
        Leader gone? Wait… ⏳
      </Pill>
      <Bubble at={elect + 8} x={640} y={1000} tail={0.75} size={46}>
        Vote for me! ✋
      </Bubble>
      {ORDER.map((w, i) => {
        if (w === 'neha' && frame >= gone + 4) return null;
        const okD = okWho.find((o) => o.w === w);
        const awake = w !== 'aman' || frame >= wake;
        return (
          <Friend
            key={w}
            who={w}
            x={X[w]}
            y={FEET}
            s={S}
            enter={a + i * 3}
            crown={w === 'neha' ? 1 : 0}
            phone={awake ? 'on' : 'off'}
            mood={!awake ? 'sleepy' : frame >= gone + 6 && frame < elect ? 'confused' : w === 'aman' && frame >= wake && frame < wake + 20 ? 'shocked' : 'happy'}
            zzz={!awake}
            question={frame >= gone + 6 && frame < elect + 10 && w !== 'neha'}
            talk={w === 'neha' ? [[at('Leader', 5), says + 40]] : okD ? [[ok - 8 + okD.d, ok + 8 + okD.d]] : w === 'aman' ? [[got, got + 22]] : []}
            handUp={w === 'kabir' ? springAt(frame, elect, 9) : w === 'neha' ? bump(frame, says, 40) : 0}
            look={frame >= gone + 6 && frame < elect ? (i % 2 ? 'left' : 'right') : undefined}
          />
        );
      })}
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const Table: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <div style={{position: 'absolute', left: 40, right: 40, top: 1340, height: 260, background: '#FFF8E7', border: `${SW}px solid ${OUT}`, borderRadius: 30, backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,95,115,0.35) 0 40px, transparent 40px 80px), repeating-linear-gradient(0deg, rgba(255,95,115,0.35) 0 40px, transparent 40px 80px)', boxShadow: `0 14px 0 ${OUT}`}} />
      <svg width={300} height={240} viewBox="0 0 300 240" style={{position: 'absolute', left: 390, top: 1250, overflow: 'visible'}}>
        {[0, 1, 2].map((i) => {
          const t = ((frame + i * 14) % 42) / 42;
          return <path key={i} d={`M${110 + i * 40},${100 - t * 70} q-14,-18 0,-36 q14,-18 0,-36`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.9} />;
        })}
        <ellipse cx={150} cy={130} rx={120} ry={34} fill="#FFB547" stroke={OUT} strokeWidth={SW} />
        {Array.from({length: 14}).map((_, i) => (
          <ellipse key={i} cx={60 + ((i * 37) % 180)} cy={122 + ((i * 13) % 16)} rx={9} ry={5} fill={i % 3 ? '#FFF1C7' : '#E8762B'} />
        ))}
        <path d="M30,130 L44,214 Q150,240 256,214 L270,130 Q150,170 30,130 Z" fill="#C9623A" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M70,180 Q150,200 230,180" stroke="#FFD84A" strokeWidth={8} fill="none" />
      </svg>
    </>
  );
};

const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const agree = at('agree', 6);
  return (
    <Segment n={6}>
      <Pill at={at('consensus', 6)} y={290} bg={YELLOW} size={100} rot={-2}>
        Consensus 🤝
      </Pill>
      <Pill at={at('Raft', 6)} y={450} bg="#fff" size={44} rot={1}>
        Raft-style algorithms ⚙️
      </Pill>
      <Pill at={at('DDIA', 6)} y={545} bg={LILAC} size={40} rot={-1}>
        📘 DDIA · Chapter 10
      </Pill>
      <Pill at={at('boss', 6)} y={665} bg={PINK} size={50} rot={-2}>
        No boss + patchy network
      </Pill>
      <Pill at={at('majority', 6)} y={795} bg={MINT} size={58} rot={2}>
        Majority decides ✓
      </Pill>
      <Pill at={agree} y={925} bg={SKYB} size={58} rot={-1}>
        Everyone agrees 🎉
      </Pill>
      {ORDER.map((w, i) => (
        <Friend key={w} who={w} x={X[w]} y={1420} s={S} enter={a + i * 3} crown={w === 'neha' ? 1 : 0} handUp={frame >= agree ? springAt(frame, agree + i * 3, 8) : 0} wave={frame >= agree + 20} talk={frame < agree ? [[a + 30 + i * 40, a + 50 + i * 40]] : []} look={i < 2 ? 'right' : i > 2 ? 'left' : undefined} />
      ))}
      <Table />
      <Sparkles at={agree} x={540} y={1180} r={200} n={10} />
      <Sparkles at={agree + 20} x={540} y={1100} r={260} n={8} loop />
    </Segment>
  );
};

// ---------- 7. CTA ----------
const Outro: React.FC = () => {
  const a = segFrom(7);
  return (
    <Segment n={7}>
      {ORDER.map((w, i) => (
        <Friend key={w} who={w} x={220 + i * 160} y={1640} s={0.6} enter={a + 6 + i * 4} wave mood="happy" crown={w === 'neha' ? 1 : 0} />
      ))}
    </Segment>
  );
};

const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const city = 1 - prog(frame, segFrom(3) - 8, 16);
  const night = prog(frame, segFrom(7) - 8, 16);
  return (
    <>
      <Sky
        scenes={[
          {from: 0, colors: ['#7B6CF0', '#FF9EB5 55%', '#FFD49A']},
          {from: segFrom(2), colors: ['#FF9EB5', '#FFC79A 60%', '#FFE7A8']},
          {from: segFrom(3), colors: ['#7FD0FF', '#BDE8FF 55%', '#FFF3C4']},
          {from: segFrom(4), colors: ['#A996FF', '#E3CCFF 55%', '#FFE0EE']},
          {from: segFrom(5), colors: ['#FFB07A', '#FFD59E 55%', '#FFF1C2']},
          {from: segFrom(6), colors: ['#FFB4C8', '#FFD9C2 55%', '#FFF0D2']},
          {from: segFrom(7), colors: ['#24174D', '#3E2A78 60%', '#5B3D8F']},
        ]}
      />
      <Clouds opacity={1 - night} />
      {night > 0 ? (
        <AbsoluteFill style={{opacity: night}}>
          {Array.from({length: 26}).map((_, i) => {
            const x = (i * 397) % 1040 + 20;
            const y = (i * 263) % 1300 + 80;
            const tw = 0.4 + 0.6 * Math.abs(Math.sin(frame / 12 + i));
            return <div key={i} style={{position: 'absolute', left: x, top: y, width: 10, height: 10, borderRadius: 5, background: '#FFF4B8', opacity: tw, boxShadow: '0 0 10px #FFF4B8'}} />;
          })}
        </AbsoluteFill>
      ) : null}
      <Skyline opacity={city * 0.95} top={1000} />
      <div style={{position: 'absolute', left: 60, top: 180, width: 390, height: 54, borderRadius: 27, background: 'rgba(43,34,51,0.72)'}} />
      {frame < segFrom(6) - 4 || frame > segTo(6) + 4 ? <Ground y={FEET - 30} color={night > 0.5 ? '#3B2B6B' : '#F3C892'} edge={night > 0.5 ? '#2E2157' : '#E3A96B'} /> : <Ground y={FEET - 30} color="#E9B98A" edge="#D69A64" />}
    </>
  );
};

export const ReelCqDinnerHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 10" glow={[]} noHook>
    <Backdrop />
    <Hook />
    <Chaos />
    <Election />
    <Majority />
    <Decision />
    <Takeaway />
    <Outro />
    <R.Cta n={7} ask="Who's the real leader in your friend group?" />
  </R.Shell>
);

/** Cartoon-style cover (1080×1920 still). */
export const ReelCqDinnerCover: React.FC = () => (
  <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, #7B6CF0, #FF9EB5 55%, #FFD49A)'}}>
    <Clouds />
    <Skyline top={1000} />
    <Ground y={1450} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}>
      <div style={{...txt(130, '#fff'), WebkitTextStroke: `14px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 12px 0 ${OUT}`}}>5 friends.</div>
      <div style={{...txt(130, '#fff'), WebkitTextStroke: `14px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 12px 0 ${OUT}`}}>No boss.</div>
      <div style={{display: 'inline-block', marginTop: 30, transform: 'rotate(-3deg)', background: YELLOW, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '14px 56px', boxShadow: `0 12px 0 ${OUT}`, ...txt(96), fontStyle: 'italic'}}>Where&apos;s dinner? 🤔</div>
    </div>
    {ORDER.map((w, i) => (
      <Friend key={w} who={w} x={X[w]} y={1470} s={0.85} phone="on" mood={i % 2 ? 'shocked' : 'confused'} sweat={i === 3} look="down" />
    ))}
    <Bubble at={-40} x={90} y={1010} kind="thought" tail={0.5} size={56}>
      🍕?
    </Bubble>
    <Bubble at={-40} x={440} y={990} kind="thought" tail={0.5} size={56}>
      🍛?
    </Bubble>
    <Bubble at={-40} x={780} y={1010} kind="thought" tail={0.5} size={56}>
      🍔?
    </Bubble>
    <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '10px 40px', ...txt(46), boxShadow: `0 8px 0 ${OUT}`}}>How servers agree · DDIA Ch 10</div>
    </div>
  </AbsoluteFill>
);
