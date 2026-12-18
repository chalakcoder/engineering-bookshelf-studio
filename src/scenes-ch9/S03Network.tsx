import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, drift, prog, spot} from '../common';
import {Box, M, Overlay, S9, T, Tag, a, cues, pulse} from './kit';

const TILES = [
  {t: 'Request lost', icon: '✗', col: C.bad, k: 'lost', d: 0},
  {t: 'Stuck in a queue', icon: '⋯', col: C.amber, k: 'lost', d: 45},
  {t: 'Server crashed', icon: '☠', col: C.bad, k: 'dead', d: 0},
  {t: 'GC pause', icon: '⏸', col: C.amber, k: 'dead', d: 45},
  {t: 'Reply lost', icon: '✗', col: C.bad, k: 'reply', d: 0},
  {t: 'Reply late', icon: '⋯', col: C.amber, k: 'reply', d: 45},
] as const;

const X1 = 430;
const X2 = 1490;
const Y = 375;

export const S03Network: React.FC = () => {
  const c = cues(3);
  const f = useCurrentFrame();
  const phase = f >= c.same ? 4 : f >= c.reply ? 3 : f >= c.dead ? 2 : f >= c.lost ? 1 : 0;
  const t = (f % 80) / 80;
  // packet position for the current failure case
  let out: number | null = t * 1.25;
  let back: number | null = null;
  let cross = false;
  if (phase === 1) {
    out = Math.min(t * 1.6, 0.5);
    cross = t * 1.6 >= 0.5;
  } else if (phase === 3) {
    out = t < 0.4 ? t / 0.4 : null;
    back = t >= 0.4 ? Math.min((t - 0.4) / 0.4, 0.5) : null;
    cross = t >= 0.6;
  }
  if (out !== null && out > 1) out = null;
  const serverBad = phase === 2;
  const sameS = spot(f, c.same, 0.3);
  return (
    <S9 n={3} kicker="Hazard 1" title="Unreliable networks">
      <Box x={120} y={300} w={300} h={150} at={c.send} color={C.blue} seed={0} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <T color={C.blue}>You</T>
      </Box>
      <Box x={1500} y={300} w={300} h={150} at={c.send + 10} hot={c.dead} color={serverBad ? C.bad : C.ink} bg={serverBad ? C.badSoft : C.card} seed={1} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <T color={serverBad ? C.bad : C.ink}>{serverBad ? (Math.floor(f / 40) % 2 ? '⏸ Server' : '☠ Server') : 'Server'}</T>
      </Box>
      <Overlay>
        <line x1={X1} y1={Y} x2={X2} y2={Y} stroke={C.line} strokeWidth={8} strokeDasharray="18 14" opacity={prog(f, c.send)} />
        {out !== null && <circle cx={X1 + (X2 - X1) * out} cy={Y - 16} r={16} fill={C.blue} stroke="#fff" strokeWidth={4} />}
        {back !== null && <circle cx={X2 - (X2 - X1) * back} cy={Y + 16} r={16} fill={C.good} stroke="#fff" strokeWidth={4} />}
        {cross && (
          <text x={(X1 + X2) / 2} y={Y + 18} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={64} fill={C.bad}>
            ✗
          </text>
        )}
      </Overlay>
      <div style={{position: 'absolute', left: X1, width: X2 - X1, top: Y - 100, textAlign: 'center', opacity: prog(f, c.same)}}>
        <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: C.ink, backgroundColor: C.bg, padding: '0 20px', display: 'inline-block', transform: `scale(${1 + sameS * 0.1})`}}>…silence…</span>
      </div>
      <div style={{position: 'absolute', left: X1, width: X2 - X1, top: Y + 40, textAlign: 'center', opacity: prog(f, c.send + 30) * (1 - prog(f, c.same))}}>
        <M>no reply yet</M>
      </div>

      {TILES.map((x, i) => {
        const at = c[x.k] + x.d;
        const p = prog(f, at, 16);
        const s = spot(f, at, 0.15);
        const q = prog(f, c.same + i * 8, 14);
        const qs = spot(f, c.same + i * 8, 0.2);
        return (
          <div
            key={x.t}
            style={{
              position: 'absolute',
              left: 120 + i * 283,
              top: 510 + drift(f, i, 4),
              width: 260,
              height: 230,
              boxSizing: 'border-box',
              borderRadius: 22,
              border: `4px solid ${q > 0.5 ? C.ink : x.col}`,
              backgroundColor: C.card,
              opacity: p * (1 - 0.35 * q),
              transform: `translateY(${(1 - p) * 30}px) scale(${1 + Math.max(s, qs) * 0.05})`,
              padding: '18px 20px',
              boxShadow: `0 0 0 ${8 * s}px ${a(x.col, 0.3)}`,
            }}
          >
            <M color={x.col}>CASE {i + 1}</M>
            <div style={{fontSize: 56, color: x.col, lineHeight: 1.1, marginTop: 4}}>{x.icon}</div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, lineHeight: 1.1, marginTop: 6}}>{x.t}</div>
          </div>
        );
      })}
      {TILES.map((x, i) => {
        const q = prog(f, c.same + i * 8, 14);
        return (
          <div key={x.t + 'q'} style={{position: 'absolute', left: 120 + i * 283 + 186, top: 488 + drift(f, i, 4), width: 64, height: 64, borderRadius: '50%', backgroundColor: C.ink, color: '#fff', fontFamily: HEAD, fontWeight: 700, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: q, transform: `scale(${q})`}}>
            ?
          </div>
        );
      })}

      <Box x={120} y={790} w={1680} h={170} at={c.tcp} color={C.blue} bg={C.blueSoft} seed={6} style={{display: 'flex', alignItems: 'center', gap: 30}}>
        <Tag color={C.blue} size={40}>
          TCP ACK
        </Tag>
        <span style={{fontSize: 56, color: C.muted, opacity: prog(f, c.tcp + 30)}}>→</span>
        <span style={{opacity: prog(f, c.tcp + 30)}}>
          <Tag color={C.good} size={40}>
            kernel got it ✓
          </Tag>
        </span>
        <span style={{fontSize: 56, color: C.muted, opacity: prog(f, c.tcp + 110)}}>→</span>
        <span style={{opacity: prog(f, c.tcp + 110)}}>
          <Tag color={C.amber} size={40} style={{opacity: 0.6 + 0.4 * pulse(f, 9)}}>
            app processed it ?
          </Tag>
        </span>
      </Box>
    </S9>
  );
};
