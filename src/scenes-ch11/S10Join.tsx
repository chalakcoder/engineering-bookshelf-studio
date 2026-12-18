import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, prog, spot} from '../common';
import {Box, M, Overlay, S11, T, Tag, Wire, a, cues} from './kit';

const UC: Record<string, string> = {u1: C.blue, u2: C.amber};
const EVENTS = [['u1', '/home'], ['u2', '/blog'], ['u1', '/faq'], ['u2', '/home']];
const USERS = [['u1', 'born 1990'], ['u2', 'born 2001']];

const Row: React.FC<{u: string; v: string; keyed: boolean; o: number; outline?: boolean; glow?: number}> = ({u, v, keyed, o, outline, glow = 0}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 56, marginTop: 8, padding: '0 12px', borderRadius: 12, border: outline ? `4px solid ${UC[u]}` : '4px solid transparent', backgroundColor: outline ? a(UC[u], 0.1) : 'transparent', opacity: o, fontFamily: MONO, fontWeight: 600, fontSize: 32, transform: `scale(${1 + glow * 0.05})`, transformOrigin: 'left center'}}>
    <span style={{backgroundColor: keyed ? UC[u] : C.line, color: keyed ? '#fff' : C.ink, borderRadius: 8, padding: '0 12px'}}>{u}</span>
    <span>{v}</span>
  </div>
);

export const S10Join: React.FC = () => {
  const c = cues(10);
  const f = useCurrentFrame();
  const keyed = f >= c.key;
  const BARS = [
    {u: '/home', a: 0.8, b: 0.5},
    {u: '/blog', a: 0.3, b: 0.7},
    {u: '/faq', a: 0.6, b: 0.2},
  ];
  return (
    <S11 n={10} kicker="Shuffle in action" title="Sort-merge join">
      <Box x={120} y={290} w={560} h={360} at={0} next={c.same} color={C.ink} seed={0}>
        <M>CLICKSTREAM EVENTS</M>
        {EVENTS.map(([u, v], i) => (
          <Row key={i} u={u} v={v} keyed={keyed} o={prog(f, 10 + i * 10)} glow={spot(f, c.key + i * 6, 0)} />
        ))}
      </Box>
      <Box x={120} y={690} w={560} h={270} at={20} next={c.same} color={C.ink} seed={1}>
        <M>USER PROFILES</M>
        {USERS.map(([u, v], i) => (
          <Row key={i} u={u} v={v} keyed={keyed} o={prog(f, 40 + i * 10)} glow={spot(f, c.key + 30 + i * 6, 0)} />
        ))}
      </Box>
      {['u1', 'u2'].map((u, r) => {
        const evs = EVENTS.filter((e) => e[0] === u);
        const prof = USERS.find((x) => x[0] === u)!;
        const s0 = c.same + 30 + r * 20;
        return (
          <Box key={u} x={800} y={r ? 650 : 290} w={540} h={r ? 310 : 320} at={30 + r * 10} hot={c.same + r * 20} color={UC[u]} seed={r + 2}>
            <M color={UC[u]}>REDUCER · {u}</M>
            <div style={{position: 'relative'}}>
              <Row u={u} v={prof[1]} keyed o={prog(f, s0)} outline glow={spot(f, c.first, 0.1)} />
              <div style={{position: 'absolute', right: 12, top: 13, opacity: prog(f, c.first)}}>
                <Tag color={UC[u]} size={30}>1st</Tag>
              </div>
            </div>
            {evs.map(([uu, v], i) => (
              <Row key={i} u={uu} v={v} keyed o={prog(f, s0 + 25 + i * 15)} />
            ))}
          </Box>
        );
      })}
      <Overlay>
        <Wire x1={688} y1={470} x2={792} y2={450} at={c.same} color={C.blue} width={4} flow period={40} />
        <Wire x1={688} y1={490} x2={792} y2={800} at={c.same + 10} color={C.amber} width={4} flow period={46} />
        <Wire x1={688} y1={810} x2={792} y2={470} at={c.same + 20} color={C.blue} width={4} flow period={52} />
        <Wire x1={688} y1={830} x2={792} y2={820} at={c.same + 25} color={C.amber} width={4} flow period={44} />
      </Overlay>
      <Box x={1380} y={290} w={420} h={250} at={40} hot={c.nonet} next={c.age} color={C.good} seed={4}>
        <M color={C.good}>IN THE REDUCER</M>
        <T size={44} style={{marginTop: 6}}>1 user in RAM</T>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 18, opacity: prog(f, c.nonet + 20)}}>
          <svg width={70} height={70}>
            <ellipse cx={35} cy={16} rx={26} ry={9} fill="none" stroke={C.muted} strokeWidth={4} />
            <path d="M9 16 V54 A26 9 0 0 0 61 54 V16" fill="none" stroke={C.muted} strokeWidth={4} />
            <line x1={4} y1={66} x2={66} y2={4} stroke={C.bad} strokeWidth={6} />
          </svg>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad}}>no network calls</div>
        </div>
      </Box>
      <Box x={1380} y={580} w={420} h={380} at={50} hot={c.age} color={C.blue} seed={5}>
        <M color={C.blue}>JOB 2 · BY URL</M>
        <T size={44} style={{marginTop: 6}}>views by age</T>
        {BARS.map((b, i) => {
          const p = prog(f, c.age + 20 + i * 15, 30);
          const w = (k: number) => 150 * k * p * (0.92 + 0.08 * Math.sin(f / 20 + i));
          return (
            <div key={b.u} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 14}}>
              <div style={{width: 100, fontFamily: MONO, fontWeight: 600, fontSize: 30}}>{b.u}</div>
              <div style={{height: 30, width: w(b.a), backgroundColor: C.blue, borderRadius: 6}} />
              <div style={{height: 30, width: w(b.b), backgroundColor: C.amber, borderRadius: 6}} />
            </div>
          );
        })}
        <div style={{display: 'flex', gap: 18, marginTop: 18, fontFamily: MONO, fontWeight: 600, fontSize: 30, opacity: prog(f, c.age + 60)}}>
          <span style={{color: C.blue}}>■ &lt;30</span>
          <span style={{color: C.amber}}>■ 30+</span>
        </div>
      </Box>
    </S11>
  );
};
