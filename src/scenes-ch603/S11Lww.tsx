import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Layer, S603, cues, lit, pulse} from './kit';

const X0 = 220;
const STEP = 180; // px per second on the true-time axis
const xs = (sec: number) => X0 + sec * STEP;

export const S11Lww: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const axis = prog(frame, c.ts, 20);
  const realP = prog(frame, c.real, 18);
  const skewP = prog(frame, c.skew + 30, 50);
  const drop = prog(frame, c.drop, 16);
  const kStamp = frame >= c.skew + 60 ? '10:00:07' : '—';
  const card = (x: number, who: string, v: string, col: string, stamp: string, real: string, lost: number, s: number) => (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: 560,
        width: 800,
        height: 200,
        boxSizing: 'border-box',
        padding: '16px 26px',
        borderRadius: 24,
        backgroundColor: lost > 0.5 ? C.badSoft : C.card,
        border: `4px solid ${lost > 0.5 ? C.bad : col}`,
        opacity: realP,
        transform: `translateY(${(1 - realP) * 30 + drift(frame, x, 2)}px) scale(${1 + 0.03 * s})`,
        boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${col}44` : undefined,
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: col}}>{who}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>really at {real}</div>
      </div>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, textDecoration: lost > 0.5 ? 'line-through' : undefined, color: lost > 0.5 ? C.bad : C.ink}}>"{v}"</div>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: col}}>stamp: {stamp}</div>
    </div>
  );
  return (
    <S603 n={11} kicker="Write conflicts · 3 of 5" title="Last write wins, and clock skew">
      {/* true-time axis */}
      <div style={{position: 'absolute', left: 120, top: 290, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: axis}}>real time →</div>
      <Layer style={{opacity: axis}}>
        <line x1={X0} y1={420} x2={xs(8)} y2={420} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
        {Array.from({length: 9}).map((_, i) => (
          <line key={i} x1={xs(i)} y1={406} x2={xs(i)} y2={434} stroke={C.ink} strokeWidth={4} />
        ))}
        {/* skew arrow: Kabir's real :03 → stamped :07 */}
        {skewP > 0 && (
          <path
            d={`M ${xs(3)} 400 Q ${xs(5)} ${330} ${xs(3) + (xs(7) - xs(3)) * skewP} 400`}
            fill="none"
            stroke={C.bad}
            strokeWidth={6}
            strokeDasharray="12 10"
          />
        )}
      </Layer>
      {Array.from({length: 9}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: xs(i) - 40, top: 446, width: 80, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: axis}}>
          :{String(i).padStart(2, '0')}
        </div>
      ))}
      {[
        {sec: 3, col: C.blue, t: 'Kabir', at: c.real},
        {sec: 5, col: C.amber, t: 'Riya', at: c.real + 70},
      ].map((m) => {
        const p = prog(frame, m.at, 14);
        return (
          <div key={m.t} style={{position: 'absolute', left: xs(m.sec) - 26, top: 394, opacity: p, transform: `scale(${1 + 0.3 * spot(frame, m.at, 0)})`}}>
            <div style={{width: 52, height: 52, borderRadius: 26, backgroundColor: m.col, border: '4px solid #fff', boxSizing: 'border-box'}} />
            <div style={{position: 'absolute', left: -40, top: 104, width: 132, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: m.col}}>{m.t}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: xs(4) - 40, top: 290, opacity: prog(frame, c.skew + 60, 14)}}>
        <Chip color="#fff" bg={C.bad} size={30}>
          Frankfurt clock +4 s
        </Chip>
      </div>
      <div style={{position: 'absolute', left: xs(7) - 70, top: 360, width: 140, textAlign: 'center', opacity: prog(frame, c.skew + 80, 14), transform: `scale(${1 + 0.1 * pulse(frame, c.skew + 80, 50)})`}}>
        <div style={{width: 26, height: 26, margin: '0 auto', borderRadius: 13, border: `5px dashed ${C.blue}`}} />
      </div>
      {card(120, 'Kabir · Frankfurt', 'Goa, Dec 27', C.blue, kStamp, ':03', 0, spot(frame, c.drop, 0.1))}
      {card(1000, 'Riya · Mumbai', 'Goa, Dec 20', C.amber, '10:00:05', ':05', drop, spot(frame, c.drop + 20, 0.1))}
      {/* the rule, then the verdict in the same place */}
      <div style={{position: 'absolute', left: 120, top: 785, width: 1680, height: 90, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', borderRadius: 22, backgroundColor: C.card, border: `4px solid ${C.ink}`, opacity: prog(frame, c.ts, 18) * (1 - prog(frame, c.drop - 10, 12))}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted}}>LWW rule</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42}}>biggest timestamp wins, the other write is discarded</div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 785, width: 1680, height: 90, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', borderRadius: 22, backgroundColor: C.ink, color: '#fff', ...lit(frame, c.drop, undefined, C.bad).style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34}}>:07 &gt; :05</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>→ Kabir wins. Riya's saved write silently dropped.</div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 905, display: 'flex', gap: 18}}>
        <div style={{...lit(frame, c.who, c.safe, C.blue).style}}>
          <Chip color="#fff" bg={C.blue} size={34}>
            LWW: Cassandra · ScyllaDB
          </Chip>
        </div>
        <div style={{...lit(frame, c.safe, undefined, C.good).style}}>
          <Chip color="#fff" bg={C.good} size={34}>
            safe only for write-once keys (e.g. a UUID per event)
          </Chip>
        </div>
      </div>
    </S603>
  );
};
