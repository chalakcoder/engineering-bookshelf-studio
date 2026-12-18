import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Box, M, Overlay, S8, T, Tag, Wire, a, cues, pulse} from './kit';

const Doc: React.FC<{x: number; name: string; col: string; c: Record<string, number>; off: number}> = ({x, name, col, c, off}) => {
  const f = useCurrentFrame();
  return (
    <Box x={x} y={410} w={420} h={270} at={c.check - 40 + off} hot={c.check + off} next={c.skew} color={col} seed={x}>
      <T color={col}>{name}</T>
      <M style={{marginTop: 4}}>feeling sick</M>
      <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14}}>
        <div style={{opacity: prog(f, c.check + 30 + off)}}>
          <Tag color={C.good}>count on call → 2 ✓</Tag>
        </div>
        <div style={{opacity: prog(f, c.write + off)}}>
          <Tag color={C.bad}>set me off call</Tag>
        </div>
      </div>
    </Box>
  );
};

const SLOTS = ['11:00', '12:00', '13:00'];

export const S08WriteSkew: React.FC = () => {
  const c = cues(8);
  const f = useCurrentFrame();
  const offAt = c.write + 70;
  const count = f < offAt ? 2 : 0;
  const bump = spot(f, offAt, 0.3);
  // dot running around the check → decide → write loop
  const loop = f > c.pattern ? ((f - c.pattern) / 120) % 1 : 0;
  const pts = [
    [1170, 410],
    [1430, 410],
    [1690, 410],
    [1690, 540],
    [1170, 540],
    [1170, 410],
  ];
  const seg = loop * 5;
  const si = Math.min(4, Math.floor(seg));
  const fr = seg - si;
  const dot = [pts[si][0] + (pts[si + 1][0] - pts[si][0]) * fr, pts[si][1] + (pts[si + 1][1] - pts[si][1]) * fr];
  return (
    <S8 n={8} kicker="Race 2" title="Write skew and phantoms">
      <Box x={120} y={290} w={880} h={95} at={c.doctors} color={C.amber} bg={C.amberSoft} seed={0} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '10px 24px'}}>
        <M color={C.amber}>RULE</M>
        <T size={44}>at least 1 doctor on call</T>
      </Box>
      <Doc x={120} name="Alice" col={C.blue} c={c} off={0} />
      <Doc x={580} name="Bob" col={C.good} c={c} off={20} />
      <Box x={120} y={710} w={880} h={250} at={c.doctors + 20} hot={offAt} color={count ? C.ink : C.bad} seed={1}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div>
            <M>ON CALL NOW</M>
            <div style={{display: 'flex', gap: 14, marginTop: 14}}>
              {['Alice', 'Bob'].map((n) => (
                <Tag key={n} color={count ? C.good : C.muted} bg={count ? undefined : '#EEECE4'} size={34} style={{textDecoration: count ? undefined : 'line-through'}}>
                  {n}
                </Tag>
              ))}
            </div>
          </div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 120, lineHeight: 1, color: count ? C.ink : C.bad, transform: `scale(${1 + bump * 0.2})`}}>{count}</div>
        </div>
        <div style={{marginTop: 14, opacity: prog(f, c.skew)}}>
          <Tag color={C.bad} size={32}>
            WRITE SKEW · snapshot misses it
          </Tag>
        </div>
      </Box>

      {/* pattern loop */}
      <div style={{position: 'absolute', left: 1060, top: 290, opacity: prog(f, c.pattern)}}>
        <M color={C.blue}>THE PATTERN</M>
      </div>
      {['Check', 'Decide', 'Write'].map((s, i) => (
        <Box key={s} x={1060 + i * 260} y={350} w={220} h={110} at={c.pattern + i * 15} next={c.phantom} color={i === 2 ? C.bad : C.blue} seed={i + 3} dy={0} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 8}}>
          <T>{s}</T>
        </Box>
      ))}
      <Overlay>
        <g opacity={prog(f, c.pattern + 45) * (f > c.phantom ? 0.5 : 1)}>
          <polyline points="1690,470 1690,540 1170,540 1170,476" fill="none" stroke={C.bad} strokeWidth={5} strokeDasharray="12 10" />
          <polygon points="1158,486 1182,486 1170,466" fill={C.bad} />
          {f > c.pattern && <circle cx={dot[0]} cy={dot[1]} r={11} fill={C.bad} stroke="#fff" strokeWidth={3} />}
        </g>
        <Wire x1={1285} y1={405} x2={1315} y2={405} at={c.pattern + 15} color={C.blue} width={5} />
        <Wire x1={1545} y1={405} x2={1575} y2={405} at={c.pattern + 30} color={C.blue} width={5} />
      </Overlay>
      <div style={{position: 'absolute', left: 1210, top: 552, opacity: prog(f, c.pattern + 45) * (f > c.phantom ? 0.5 : 1)}}>
        <M color={C.bad}>write changes the answer</M>
      </div>

      {/* phantom */}
      <Box x={1060} y={620} w={740} h={340} at={c.phantom} color={C.amber} seed={6}>
        <T>Phantom</T>
        <M style={{marginTop: 4}}>ROOM 123 BOOKINGS</M>
        <div style={{display: 'flex', gap: 16, marginTop: 18}}>
          {SLOTS.map((s, i) => {
            const empty = i === 1;
            return (
              <div key={s} style={{width: 210, height: 110, borderRadius: 14, boxSizing: 'border-box', border: `4px ${empty ? 'dashed' : 'solid'} ${empty ? C.amber : C.line}`, backgroundColor: empty ? a(C.amber, 0.08 + 0.15 * pulse(f, 10)) : '#EEECE4', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30}}>
                <div>{s}</div>
                <div style={{color: empty ? C.amber : C.muted}}>{empty ? 'no row' : 'booked'}</div>
              </div>
            );
          })}
        </div>
        <M color={C.amber} style={{marginTop: 14, opacity: prog(f, c.phantom + 40)}}>
          no row yet, so nothing to lock
        </M>
      </Box>
    </S8>
  );
};
