import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Layer, LoopPacket, Rep, S604, Verdict, Wire, cues, lit} from './kit';

const Vec: React.FC<{name: string; v: number[]; col: string}> = ({name, v, col}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
    <div style={{width: 50, fontFamily: MONO, fontWeight: 600, fontSize: 34, color: col}}>{name}</div>
    {v.map((x, i) => (
      <div key={i} style={{width: 150, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.ink, backgroundColor: '#fff', border: `3px solid ${col}`, borderRadius: 12, padding: '4px 0'}}>
        R{i + 1}:{x}
      </div>
    ))}
  </div>
);

const Compare: React.FC<{x: number; at: number; next?: number; a: number[]; b: number[]; verdict: string; good: boolean; frame: number}> = ({x, at, next, a, b, verdict, good, frame}) => {
  const l = lit(frame, at, next, good ? C.good : C.bad);
  const col = good ? C.good : C.bad;
  return (
    <div style={{position: 'absolute', left: x, top: 480, width: 820, height: 290, boxSizing: 'border-box', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${l.s > 0.05 ? col : C.line}`, padding: '20px 30px', ...l.style}}>
      <Vec name="X" v={a} col={C.blue} />
      <div style={{display: 'flex', gap: 12, marginLeft: 62, margin: '6px 0 6px 62px'}}>
        {a.map((ai, i) => {
          const sym = ai > b[i] ? '>' : ai < b[i] ? '<' : '=';
          const bad = sym === '<';
          return (
            <div key={i} style={{width: 150, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 36, color: bad ? C.bad : C.good, opacity: prog(frame, at + 40 + i * 25, 12), transform: `scale(${1 + 0.2 * spot(frame, at + 40 + i * 25, 0)})`}}>
              {sym}
            </div>
          );
        })}
      </div>
      <Vec name="Y" v={b} col={C.amber} />
      <div style={{marginTop: 16, opacity: prog(frame, at + 130, 16)}}>
        <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: '#fff', backgroundColor: col, borderRadius: 14, padding: '6px 18px'}}>{verdict}</span>
      </div>
    </div>
  );
};

export const S17VersionVectors: React.FC = () => {
  const c = cues(17);
  const frame = useCurrentFrame();
  const cnt = (i: number) => {
    const target = [3, 2, 1][i];
    return Math.min(target, Math.floor(Math.max(0, frame - (40 + i * 25)) / 70));
  };
  const vec = [0, 1, 2].map(cnt);
  return (
    <S604 n={17} kicker="Detecting concurrency · many replicas" title="Version vectors">
      {[0, 1, 2].map((i) => (
        <Rep key={i} x={120 + i * 390} y={290} w={360} h={150} name={`R${i + 1}`} status="own counter" v={`${vec[i]}`} vs={spot(frame, 40 + i * 25 + vec[i] * 70, 0)} p={prog(frame, 6 + i * 8, 18)} bob={drift(frame, i, 3)} />
      ))}
      {frame < c.cmpa &&
        [0, 1, 2].map((i) => <LoopPacket key={i} x1={300 + i * 390} y1={250} x2={300 + i * 390} y2={300} from={20 + i * 25} period={70} color={C.amber} label="w" />)}
      <div
        style={{
          position: 'absolute',
          left: 1310,
          top: 290,
          width: 490,
          height: 150,
          boxSizing: 'border-box',
          borderRadius: 24,
          backgroundColor: C.ink,
          color: '#fff',
          padding: '16px 24px',
          opacity: prog(frame, c.vv, 18),
          transform: `scale(${1 + 0.04 * spot(frame, c.vv, 0.1)})`,
        }}
      >
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FFB938'}}>VERSION VECTOR</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 38, marginTop: 10}}>
          {'{'}R1:{vec[0]}, R2:{vec[1]}, R3:{vec[2]}
          {'}'}
        </div>
      </div>
      <Compare x={120} at={c.cmpa} next={c.cmpb} a={[3, 1, 0]} b={[2, 2, 0]} verdict="concurrent → keep siblings" good={false} frame={frame} />
      <Compare x={980} at={c.cmpb} next={c.ctx} a={[3, 2, 1]} b={[2, 2, 0]} verdict="X newer → overwrite Y" good frame={frame} />
      {/* causal context loop */}
      <Layer>
        <Wire x1={420} y1={895} x2={876} y2={895} p={prog(frame, c.ctx, 16)} color={C.blue} dots={0} />
      </Layer>
      <Box x={120} y={820} w={300} h={150} title="Client" sub="keeps it" color={C.ink} titleSize={46} p={prog(frame, c.ctx, 18)} s={spot(frame, c.ctx, 0.1)} bob={drift(frame, 5, 2)} />
      <Box x={880} y={820} w={300} h={150} title="Replica" sub="compares" color={C.blue} titleSize={46} p={prog(frame, c.ctx + 10, 18)} bob={drift(frame, 6, 2)} />
      {frame > c.ctx + 30 && (
        <>
          <LoopPacket x1={870} y1={860} x2={430} y2={860} from={c.ctx + 30} period={120} color={C.blue} label="value + vector" />
          <LoopPacket x1={430} y1={935} x2={870} y2={935} from={c.ctx + 90} period={120} color={C.amber} label="write + vector" />
        </>
      )}
      <Verdict x={1230} y={830} p={prog(frame, c.ctx + 120, 16)} color={C.blue} size={36} s={spot(frame, c.ctx + 120, 0.1)}>
        Riak: “causal context”
      </Verdict>
      <Verdict x={1230} y={915} p={prog(frame, c.dotted, 16)} color={C.ink} size={34} s={spot(frame, c.dotted, 0.1)}>
        inside: dotted version vectors
      </Verdict>
    </S604>
  );
};
