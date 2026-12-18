import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Box, M, Overlay, S11, T, Wire, cues, pulse} from './kit';

const STEPS = [
  {k: 'read', t: 'Read', u: 'cat', d: 'split into records', col: C.ink, who: 'framework'},
  {k: 'map', t: 'Map', u: 'awk', d: 'emit key → value', col: C.blue, who: 'you write'},
  {k: 'sortk', t: 'Sort', u: 'sort', d: 'by key', col: C.amber, who: 'framework'},
  {k: 'reduce', t: 'Reduce', u: 'uniq -c', d: 'all values of a key', col: C.good, who: 'you write'},
] as const;

const SW = 390;
const SX = (i: number) => 120 + i * (SW + 40);

export const S08MapReduce: React.FC = () => {
  const c = cues(8);
  const f = useCurrentFrame();
  const order = [c.read, c.map, c.sortk, c.reduce, c.slow];
  // timeline bars
  const mrSegs = [
    {w: 270, col: C.blue, l: 'map'},
    {w: 190, col: C.bad, l: 'DFS write'},
    {w: 270, col: C.amber, l: 'stage'},
    {w: 190, col: C.bad, l: 'DFS write'},
    {w: 270, col: C.good, l: 'reduce'},
  ];
  const mrP = prog(f, c.slow + 10, 120);
  const dfP = prog(f, c.spark + 10, 60);
  const dfW = 640;
  return (
    <S11 n={8} kicker="2004: Google's MapReduce" title="MapReduce, then dataflow">
      {STEPS.map((s, i) => {
        const at = c[s.k];
        return (
          <Box key={s.k} x={SX(i)} y={290} w={SW} h={330} at={6 + i * 8} hot={at} next={order[i + 1]} color={s.col} seed={i}>
            <M color={s.who === 'you write' ? C.blue : C.muted}>{s.who.toUpperCase()}</M>
            <T size={56} color={s.col} style={{marginTop: 4}}>
              {i + 1}. {s.t}
            </T>
            <div style={{fontSize: 36, marginTop: 12, lineHeight: 1.2, opacity: prog(f, at)}}>{s.d}</div>
            <div style={{position: 'absolute', left: 24, bottom: 20, fontFamily: MONO, fontWeight: 600, fontSize: 32, backgroundColor: C.ink, color: '#E9ECF5', borderRadius: 10, padding: '6px 16px', opacity: 0.35 + 0.65 * prog(f, c.mr + 60 + i * 15)}}>
              ≈ {s.u}
            </div>
          </Box>
        );
      })}
      <Overlay>
        {[0, 1, 2].map((i) => (
          <Wire key={i} x1={SX(i) + SW + 4} y1={455} x2={SX(i + 1) - 4} y2={455} at={order[i + 1] - 5} color={C.ink} width={5} flow period={30} />
        ))}
      </Overlay>
      <Box x={120} y={660} w={1680} h={300} at={30} color={f >= c.slow ? (f >= c.spark ? C.good : C.bad) : C.ink} seed={5}>
        {f < c.slow + 20 && (
          <div style={{position: 'absolute', left: 28, top: 22, right: 28, opacity: 1 - prog(f, c.slow, 20)}}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>EXAMPLE · COUNT PAGE VIEWS</div>
            <div style={{display: 'flex', gap: 16, marginTop: 26, flexWrap: 'nowrap'}}>
              {(f < c.map
                ? ['GET /home', 'GET /blog', 'GET /home']
                : f < c.sortk
                  ? ['(home, 1)', '(blog, 1)', '(home, 1)']
                  : f < c.reduce
                    ? ['(blog, 1)', '(home, 1)', '(home, 1)']
                    : ['blog: 1', 'home: 2']
              ).map((t, i) => {
                const st = f < c.map ? c.read : f < c.sortk ? c.map : f < c.reduce ? c.sortk : c.reduce;
                const col = f < c.map ? C.ink : f < c.sortk ? C.blue : f < c.reduce ? C.amber : C.good;
                const p = prog(f, st + 6 + i * 8, 14);
                return (
                  <div key={`${st}-${i}`} style={{fontFamily: MONO, fontWeight: 600, fontSize: 40, color: '#fff', backgroundColor: col, borderRadius: 14, padding: '18px 28px', opacity: p, transform: `translateY(${(1 - p) * 20 + Math.sin(f / 15 + i) * 3}px)`}}>
                    {t}
                  </div>
                );
              })}
            </div>
          </div>
        )}
        <div style={{opacity: prog(f, c.slow, 20)}}>
        <div style={{display: 'flex', alignItems: 'center', height: 110}}>
          <div style={{width: 330, fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>MapReduce</div>
          <div style={{display: 'flex', gap: 6, width: 1260, height: 78, alignItems: 'center', borderRadius: 14, border: `3px dashed ${C.line}`, padding: '0 4px', boxSizing: 'border-box'}}>
            {mrSegs.map((s, i) => {
              const p = Math.max(0, Math.min(1, mrP * mrSegs.length - i));
              return (
                <div key={i} style={{width: s.w * p, height: 70, borderRadius: 10, backgroundColor: s.col, opacity: s.col === C.bad ? 0.75 + 0.25 * pulse(f, 6) : 0.85, overflow: 'hidden', color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {p > 0.9 ? s.l : ''}
                </div>
              );
            })}
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', height: 110, marginTop: 20, opacity: 0.3 + 0.7 * prog(f, c.spark)}}>
          <div style={{width: 330, fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.good}}>Spark · Flink</div>
          <div style={{width: dfW * dfP, minWidth: 0, height: 70, borderRadius: 10, background: `linear-gradient(90deg, ${C.blue}, ${C.amber}, ${C.good})`, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', whiteSpace: 'nowrap', position: 'relative'}}>
            {dfP > 0.9 ? 'pipelined in memory' : ''}
            {dfP >= 1 && <div style={{position: 'absolute', top: 0, bottom: 0, width: 60, left: ((f * 6) % (dfW + 60)) - 60, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)'}} />}
          </div>
          <div style={{marginLeft: 30, fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.good, opacity: prog(f, c.spark + 60), transform: `scale(${1 + spot(f, c.spark + 60, 0) * 0.15})`}}>won ✓</div>
        </div>
        </div>
      </Box>
    </S11>
  );
};
