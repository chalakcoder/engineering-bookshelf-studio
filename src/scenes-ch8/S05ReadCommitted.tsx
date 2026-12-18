import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Box, M, Overlay, S8, T, Tag, cues, pulse} from './kit';

const RUNGS = [
  {t: 'Serializable', s: 'safest · costly', col: C.good},
  {t: 'Snapshot', s: 'next scene', col: C.amber},
  {t: 'Read committed', s: 'common default', col: C.blue},
];

const L0 = 360;
const L1 = 1340;
const X = (t: number) => L0 + (L1 - L0) * t;

export const S05ReadCommitted: React.FC = () => {
  const c = cues(5);
  const f = useCurrentFrame();
  const ev = (i: number) => c.nodirty + 20 + i * 45;
  const lanesP = prog(f, c.nodirty, 18);
  const head = f > c.nodirty ? ((f - c.nodirty) / 150) % 1 : 0;
  const events = [
    {lane: 0, t: 0.18, txt: 'set x = 3', col: C.ink},
    {lane: 1, t: 0.38, txt: 'get x → 2', col: C.good},
    {lane: 0, t: 0.58, txt: 'commit', col: C.blue},
    {lane: 1, t: 0.8, txt: 'get x → 3', col: C.good},
  ];
  return (
    <S8 n={5} kicker="Weak isolation, level 1" title="Read committed">
      {/* isolation ladder */}
      <div style={{position: 'absolute', left: 1410, top: 290, opacity: prog(f, c.weak, 18)}}>
        <M>ISOLATION LEVELS</M>
      </div>
      {RUNGS.map((r, i) => (
        <Box key={r.t} x={1410} y={340 + i * 130} w={390} h={112} at={c.weak + 10 + i * 12} hot={i === 2 ? c.rc : undefined} next={i === 2 ? c.nowrite : undefined} color={r.col} seed={i} style={{padding: '10px 18px'}}>
          <T size={44} color={r.col}>
            {r.t}
          </T>
          <M size={30}>{r.s}</M>
        </Box>
      ))}

      {/* no dirty reads: timeline */}
      <div style={{position: 'absolute', left: 120, top: 290, opacity: lanesP}}>
        <M color={C.blue}>NO DIRTY READS · ONLY COMMITTED DATA IS VISIBLE</M>
      </div>
      {['User 1', 'User 2'].map((u, i) => (
        <div key={u} style={{position: 'absolute', left: 120, top: 375 + i * 140, opacity: lanesP, fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: i ? C.amber : C.blue}}>
          {u}
        </div>
      ))}
      <Overlay>
        <g opacity={lanesP}>
          {[0, 1].map((i) => (
            <line key={i} x1={L0} y1={405 + i * 140} x2={L1} y2={405 + i * 140} stroke={C.line} strokeWidth={6} />
          ))}
          <line x1={X(head)} y1={360} x2={X(head)} y2={590} stroke={C.muted} strokeWidth={3} opacity={0.6} />
          <line x1={X(0.58)} y1={370} x2={X(0.58)} y2={590} stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" opacity={prog(f, ev(2))} />
        </g>
      </Overlay>
      {events.map((e, i) => {
        const s = spot(f, ev(i), 0.15);
        return (
          <div key={i} style={{position: 'absolute', left: X(e.t) - 110, top: 378 + e.lane * 140, width: 220, textAlign: 'center', opacity: prog(f, ev(i), 14), transform: `scale(${1 + s * 0.12})`}}>
            <Tag color={e.col}>{e.txt}</Tag>
          </div>
        );
      })}

      {/* no dirty writes: row lock */}
      <div style={{position: 'absolute', left: 120, top: 640, opacity: prog(f, c.nowrite)}}>
        <M color={C.blue}>NO DIRTY WRITES · ROW LOCK UNTIL COMMIT</M>
      </div>
      <Box x={120} y={695} w={590} h={260} at={c.nowrite} color={C.blue} seed={3}>
        <M color={C.blue}>AALIYAH · FIRST</M>
        <T style={{marginTop: 8}}>Buys the car</T>
        <div style={{display: 'flex', gap: 12, marginTop: 16}}>
          <Tag color={C.blue}>listing ✓</Tag>
          <Tag color={C.blue}>invoice ✓</Tag>
        </div>
      </Box>
      <div style={{position: 'absolute', left: 722, top: 770, opacity: prog(f, c.nowrite + 20), fontFamily: MONO, fontWeight: 600, fontSize: 34, color: C.blue, textAlign: 'center', width: 90}}>
        <svg width={60} height={70} viewBox="0 0 60 70">
          <path d="M14 30 V20 a16 16 0 0 1 32 0 V30" fill="none" stroke={C.blue} strokeWidth={6} />
          <rect x={6} y={30} width={48} height={36} rx={6} fill={C.blue} />
        </svg>
        <div>LOCK</div>
      </div>
      <Box x={825} y={695} w={540} h={260} at={c.nowrite + 30} color={C.amber} seed={4}>
        <M color={C.amber}>BRYCE · SECOND</M>
        <T style={{marginTop: 8}}>Waits for lock</T>
        <div style={{display: 'flex', gap: 16, marginTop: 26}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{width: 26, height: 26, borderRadius: 13, backgroundColor: C.amber, opacity: 0.25 + 0.75 * pulse(f + i * 12, 6)}} />
          ))}
        </div>
      </Box>
      <Box x={1410} y={735} w={390} h={220} at={c.car} color={C.bad} bg={C.badSoft} seed={5}>
        <M color={C.bad}>WITHOUT LOCKS ✗</M>
        <B size={36} style={{marginTop: 8, whiteSpace: "nowrap", letterSpacing: -0.5}}>
          car → <b>Bryce</b>
          <br />
          invoice → <b>Aaliyah</b>
        </B>
      </Box>
    </S8>
  );
};
