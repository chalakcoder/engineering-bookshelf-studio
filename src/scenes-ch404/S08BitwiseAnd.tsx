import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Bit, C, CANCELLED, Code, Fact, HEAD, MONO, S404, bitsOf, cues, drift, prog, spot} from './kit';

const BX = (j: number) => 450 + j * 90;
const PUNE = bitsOf('Pune');
const DELHI = bitsOf('Delhi');
const AND = PUNE.map((b, j) => b & CANCELLED[j]);

const Label: React.FC<{y: number; t: string; sub: string; color: string; p: number; s: number}> = ({y, t, sub, color, p, s}) => (
  <div style={{position: 'absolute', left: 120, top: y, width: 300, height: 80, opacity: p, transform: `scale(${1 + 0.05 * s})`, transformOrigin: 'left center'}}>
    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color, lineHeight: 1}}>{t}</div>
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{sub}</div>
  </div>
);

export const S08BitwiseAnd: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const andCur = frame >= c.and ? Math.min(12, Math.floor((frame - c.and) / 9)) : -1;
  const loop = frame >= c.count + 40 ? Math.floor((frame - c.count - 40) / 14) % 16 : -1;
  const cur = andCur >= 0 && andCur < 12 ? andCur : loop < 12 ? loop : -1;
  const countP = prog(frame, c.count, 18);
  const rows = [
    {y: 490, bits: PUNE, col: C.good, at: c.b1, t: 'Pune', sub: 'city bitmap'},
    {y: 600, bits: CANCELLED, col: C.bad, at: c.b2, t: 'cancelled', sub: 'status bitmap'},
  ];
  return (
    <S404 n={8} kicker="Filters on compressed columns" title="Queries become bitwise AND">
      <Code x={120} y={280} w={1680} p={prog(frame, 0, 18)} s={spot(frame, c.where, 0.1)}>
        <span style={{color: '#8FA8FF'}}>SELECT COUNT(*) WHERE</span> city = <span style={{color: '#5FD39A'}}>'Pune'</span> <span style={{color: '#8FA8FF'}}>AND</span> status = <span style={{color: '#FF8A80'}}>'cancelled'</span>
      </Code>
      {Array.from({length: 12}).map((_, j) => (
        <div key={j} style={{position: 'absolute', left: BX(j), top: 430, width: 80, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: cur === j ? C.ink : C.muted, opacity: prog(frame, c.b1, 16)}}>
          {j}
        </div>
      ))}
      {/* cursor column */}
      {cur >= 0 && <div style={{position: 'absolute', left: BX(cur) - 6, top: 478, width: 92, height: 345, borderRadius: 14, border: `4px solid ${C.amber}`, backgroundColor: C.amberSoft, opacity: 0.8}} />}
      {rows.map((r) => (
        <React.Fragment key={r.t}>
          <Label y={r.y} t={r.t} sub={r.sub} color={r.col} p={frame < r.at ? 0.3 : prog(frame, r.at, 16)} s={spot(frame, r.at, 0)} />
          {r.bits.map((b, j) => (
            <div key={j} style={{position: 'absolute', left: BX(j), top: r.y}}>
              <Bit v={b} on={r.col} w={80} h={80} ghost={frame < r.at + j * 3} p={prog(frame, r.at + j * 3, 10)} s={spot(frame, r.at + j * 3, 0) * b} />
            </div>
          ))}
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: 120, top: 700, width: 1440, height: 5, borderRadius: 3, backgroundColor: C.ink, opacity: prog(frame, c.and, 16)}} />
      <Label y={725} t="AND" sub="both true" color={C.ink} p={frame < c.and ? 0.3 : prog(frame, c.and, 16)} s={spot(frame, c.and, 0)} />
      {AND.map((b, j) => {
        const shown = andCur > j || (andCur === 12);
        return (
          <div key={j} style={{position: 'absolute', left: BX(j), top: 725}}>
            <Bit v={b} on={C.amber} w={80} h={80} ghost={!shown} s={shown && b ? spot(frame, c.and + j * 9 + 9, 0.3) : 0} />
          </div>
        );
      })}
      {/* count */}
      <div
        style={{
          position: 'absolute',
          left: 1570,
          top: 480,
          width: 230,
          height: 340,
          boxSizing: 'border-box',
          borderRadius: 24,
          backgroundColor: frame < c.count ? 'transparent' : C.ink,
          border: frame < c.count ? `4px dashed ${C.muted}` : 'none',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: frame < c.count ? 0.35 : countP,
          transform: `scale(${1 + 0.05 * spot(frame, c.count, 0)}) translateY(${drift(frame, 1, 3)}px)`,
        }}
      >
        {frame >= c.count && (
          <>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FFB938'}}>popcount</div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 150, lineHeight: 1}}>2</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#D9DCE6'}}>rows 3, 11</div>
          </>
        )}
      </div>
      <Fact x={120} y={850} w={900} h={140} at={c.or} next={c.same} color={C.blue} title="IN (Delhi, Pune) → OR" line={`Delhi | Pune = ${DELHI.map((d, j) => d | PUNE[j]).join('')}`} seed={2} />
      <Fact x={1060} y={850} w={740} h={140} at={c.same} color={C.amber} title="Same row order" line="so bit j = row j everywhere" seed={3} />
    </S404>
  );
};
