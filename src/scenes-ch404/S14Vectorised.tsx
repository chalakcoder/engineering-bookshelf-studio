import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Bit, C, CANCELLED, CITY, CITY_COL, Fact, HEAD, MONO, S404, bitsOf, cues, drift, prog, spot} from './kit';

const BX = (j: number) => 450 + j * 90;
const SHORT: Record<string, string> = {Delhi: 'Del', Mumbai: 'Mum', Pune: 'Pune'};
const PUNE = bitsOf('Pune');
const AND = PUNE.map((b, j) => b & CANCELLED[j]);

const Lab: React.FC<{y: number; t: string; sub?: string; color: string; p: number}> = ({y, t, sub, color, p}) => (
  <div style={{position: 'absolute', left: 120, top: y, width: 310, opacity: p}}>
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color, lineHeight: 1.1, whiteSpace: 'nowrap'}}>{t}</div>
    {sub && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{sub}</div>}
  </div>
);

export const S14Vectorised: React.FC = () => {
  const c = cues(14);
  const frame = useCurrentFrame();
  const eqP = prog(frame, c.eq, 16);
  const andP = prog(frame, c.and2, 16);
  // SIMD lane: 4 values at a time, sliding across the batch
  const lane = frame >= c.simd ? Math.floor((frame - c.simd) / 18) % 3 : -1;
  const batchFlash = frame >= c.eq && frame < c.eq + 30 ? spot(frame, c.eq, 0) : 0;
  const tiles = [
    {at: c.seq, t: 'Sequential memory', l: 'fewer cache misses', col: C.blue},
    {at: c.simd, t: 'No branches', l: 'one tight loop', col: C.amber},
    {at: c.simd + 70, t: 'SIMD + threads', l: 'many values at once', col: C.good},
    {at: c.duck, t: 'DuckDB · ClickHouse', l: 'on compressed data', col: C.ink},
  ];
  return (
    <S404 n={14} kicker="Query execution" title="Vectorised processing">
      <div style={{position: 'absolute', left: 120, top: 270, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, opacity: prog(frame, c.vec, 16)}}>WAY ② · A WHOLE BATCH PER OPERATOR CALL</div>
      {/* batch of city values */}
      <Lab y={330} t="city batch" sub="1 call, 12 values" color={C.ink} p={prog(frame, c.vec, 16)} />
      {CITY.map((ct, j) => {
        const inLane = lane >= 0 && Math.floor(j / 4) === lane;
        return (
          <div
            key={j}
            style={{
              position: 'absolute',
              left: BX(j) - 3,
              top: 330,
              width: 86,
              height: 74,
              boxSizing: 'border-box',
              borderRadius: 12,
              backgroundColor: CITY_COL[ct] + (inLane || batchFlash > 0.1 ? 'FF' : '2E'),
              border: `3px solid ${CITY_COL[ct]}`,
              color: inLane || batchFlash > 0.1 ? '#fff' : C.ink,
              fontFamily: MONO,
              fontWeight: 600,
              fontSize: 30,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: prog(frame, c.vec + 20 + j * 3, 12),
              transform: `translateY(${drift(frame, j, 1.5)}px)`,
            }}
          >
            {SHORT[ct]}
          </div>
        );
      })}
      {lane >= 0 && <div style={{position: 'absolute', left: BX(lane * 4) - 8, top: 320, width: 4 * 90 - 4 + 16, height: 94, borderRadius: 16, border: `5px solid ${C.good}`}} />}
      {lane >= 0 && <div style={{position: 'absolute', left: BX(lane * 4) + 60, top: 416, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good}}>SIMD lane ×4</div>}

      {/* eq -> bitmap */}
      <Lab y={470} t="eq(city,'Pune')" sub="→ bitmap" color={C.good} p={frame < c.eq ? 0.3 : eqP} />
      {PUNE.map((b, j) => (
        <div key={j} style={{position: 'absolute', left: BX(j), top: 470}}>
          <Bit v={b} on={C.good} w={80} h={74} ghost={frame < c.eq + 10} s={spot(frame, c.eq + 10, 0) * b} />
        </div>
      ))}
      <Lab y={565} t="status bitmap" color={C.bad} p={frame < c.and2 ? 0.3 : andP} />
      {CANCELLED.map((b, j) => (
        <div key={j} style={{position: 'absolute', left: BX(j), top: 565}}>
          <Bit v={b} on={C.bad} w={80} h={74} ghost={frame < c.and2} s={spot(frame, c.and2, 0) * b} />
        </div>
      ))}
      <Lab y={660} t="and(…)" sub="whole batch" color={C.amber} p={frame < c.and2 + 30 ? 0.3 : prog(frame, c.and2 + 30, 16)} />
      {AND.map((b, j) => (
        <div key={j} style={{position: 'absolute', left: BX(j), top: 660}}>
          <Bit v={b} on={C.amber} w={80} h={74} ghost={frame < c.and2 + 30} s={spot(frame, c.and2 + 30, 0) * b} />
        </div>
      ))}
      <div
        style={{
          position: 'absolute',
          left: 1570,
          top: 330,
          width: 230,
          height: 404,
          boxSizing: 'border-box',
          borderRadius: 24,
          backgroundColor: frame < c.and2 + 60 ? 'transparent' : C.ink,
          border: frame < c.and2 + 60 ? `4px dashed ${C.muted}` : 'none',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: frame < c.and2 + 60 ? 0.35 : prog(frame, c.and2 + 60, 16),
          transform: `translateY(${drift(frame, 2, 3)}px)`,
        }}
      >
        {frame >= c.and2 + 60 && (
          <>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FFB938'}}>count()</div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 140, lineHeight: 1}}>2</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#D9DCE6'}}>per batch</div>
          </>
        )}
      </div>
      {/* why fast */}
      <div style={{position: 'absolute', left: 120, top: 752, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink, opacity: prog(frame, c.why, 16)}}>WHY IS IT FAST?</div>
      {tiles.map((t, i) => (
        <Fact key={t.t} x={120 + i * 425} y={800} w={405} h={190} at={t.at} color={t.col} title={t.t} line={t.l} size={38} seed={i} />
      ))}
    </S404>
  );
};
