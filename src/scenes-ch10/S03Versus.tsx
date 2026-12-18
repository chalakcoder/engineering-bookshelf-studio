import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {B, Box, M, S10, T, Tag, cues} from './kit';

const COLX = [580, 1210];
const ROWY = [446, 712];

export const S03Versus: React.FC = () => {
  const c = cues(3);
  const f = useCurrentFrame();
  const head = (at: number, hot: number, txt: string, sub: string, col: string, style: React.CSSProperties, seed: number) => {
    const p = prog(f, at, 16);
    const s = spot(f, hot, 0.3);
    return (
      <div style={{position: 'absolute', boxSizing: 'border-box', borderRadius: 20, padding: '14px 22px', opacity: p, border: `4px solid ${s > 0 ? col : C.line}`, backgroundColor: s > 0 ? '#fff' : 'transparent', transform: `translateY(${drift(f, seed, 3)}px) scale(${1 + s * 0.05})`, boxShadow: `0 0 0 ${8 * s}px ${col}44`, ...style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: s > 0 ? col : C.ink}}>{txt}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 4}}>{sub}</div>
      </div>
    );
  };
  // T1/T2/T3 light up in turn: transactions acting one by one
  const t = (f / 40) % 3;
  return (
    <S10Wrap>
      {/* axes */}
      {head(0, c.ser, 'Serializable', 'isolation · many objects', C.blue, {left: COLX[1], top: 290, width: 590}, 0)}
      {head(20, c.ser + 40, 'Not serializable', 'weak isolation', C.muted, {left: COLX[0], top: 290, width: 590}, 1)}
      {head(0, c.linz, 'Linearizable', 'recency · one object', C.amber, {left: 120, top: ROWY[0] + 40, width: 430}, 2)}
      {head(20, c.linz + 40, 'Not linearizable', 'reads may be stale', C.muted, {left: 120, top: ROWY[1] + 40, width: 430}, 3)}

      <Box x={COLX[0]} y={ROWY[0]} w={590} h={245} at={c.linz + 60} next={c.seronly} color={C.amber} seed={4}>
        <T size={44}>Linearizable only</T>
        <B style={{marginTop: 10}}>one key always fresh, no multi-object txns</B>
        <div style={{marginTop: 12}}>
          <Tag color={C.amber}>e.g. one etcd key</Tag>
        </div>
      </Box>
      <Box x={COLX[1]} y={ROWY[0]} w={590} h={245} at={c.both} hot={c.both} color={C.good} bg={C.goodSoft} seed={5}>
        <T size={44}>Strict serializability</T>
        <B style={{marginTop: 10}}>both at once: fresh and isolated</B>
        <div style={{marginTop: 12, display: 'flex', gap: 12}}>
          <Tag color={C.good}>Spanner</Tag>
          <Tag color={C.good}>FoundationDB</Tag>
        </div>
      </Box>
      <Box x={COLX[0]} y={ROWY[1]} w={590} h={245} at={c.seronly + 40} next={c.both} color={C.muted} seed={6}>
        <T size={44}>Neither</T>
        <B style={{marginTop: 10}}>weak isolation, stale reads allowed</B>
        <div style={{marginTop: 12}}>
          <Tag color={C.muted}>many eventual stores</Tag>
        </div>
      </Box>
      <Box x={COLX[1]} y={ROWY[1]} w={590} h={245} at={c.seronly} next={c.both} color={C.blue} seed={7}>
        <T size={44}>Serializable only</T>
        <B style={{marginTop: 10}}>txns act one-by-one, yet reads can be stale</B>
        <div style={{marginTop: 12, display: 'flex', gap: 12, alignItems: 'center'}}>
          {['T1', 'T2', 'T3'].map((x, i) => (
            <Tag key={x} color={Math.floor(t) === i ? C.blue : C.muted}>
              {x}
            </Tag>
          ))}
          <Tag color={C.bad} bg={C.badSoft}>stale read</Tag>
        </div>
      </Box>
      <div style={{position: 'absolute', left: 120, top: 300, width: 430, opacity: prog(f, c.confuse, 16)}}>
        <M color={C.bad} size={36} style={{transform: `scale(${1 + spot(f, c.confuse, 0.1) * 0.08})`, transformOrigin: 'left'}}>
          LINEARIZABLE
          <br />≠ SERIALIZABLE
        </M>
      </div>
    </S10Wrap>
  );
};
const S10Wrap: React.FC<{children: React.ReactNode}> = ({children}) => (
  <S10 n={3} kicker="Two different guarantees" title="Not the same as serializable">
    {children}
  </S10>
);
