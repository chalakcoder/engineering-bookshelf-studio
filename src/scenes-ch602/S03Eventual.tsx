import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Bar, Chip, Row, S602, cues, lit, pulse, tick} from './kit';
import {NEW_ADDR, OLD_ADDR} from './kit';

const W = 1600;
const H = 250;
const lagAt = (t: number) => 0.07 + 0.025 * Math.sin(t * 47) + 0.02 * Math.sin(t * 13) + 0.82 * Math.exp(-(((t - 0.76) / 0.07) ** 2));

export const S03Eventual: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const conv = prog(frame, c.stop + 30, c.ec - c.stop);
  const drawn = 0.55 * prog(frame, c.how, c.normal - c.how + 20) + 0.45 * prog(frame, c.spike, 90);
  const pts: string[] = [];
  for (let k = 0; k <= 200; k++) {
    const t = k / 200;
    if (t > drawn) break;
    pts.push(`${(t * W).toFixed(1)},${(H * (1 - lagAt(t))).toFixed(1)}`);
  }
  const headT = Math.min(drawn, 1);
  const headY = H * (1 - lagAt(headT));
  const alertOn = prog(frame, c.measure, 18);
  const thrY = H * (1 - 0.45);
  return (
    <S602 n={3} kicker="Eventual consistency" title="Eventually… but when?">
      {/* same instant, two answers */}
      <div style={{position: 'absolute', left: 120, top: 280, width: 800, height: 300, boxSizing: 'border-box', padding: '20px 26px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.line}`, ...lit(frame, 0, c.stop, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>Same instant, same question</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18}}>
          <Row p={prog(frame, 40, 16)} color={C.good} bg={C.goodSoft} mono>
            Leader → {NEW_ADDR}
          </Row>
          <Row p={prog(frame, 90, 16)} s={spot(frame, 90, 0)} color={C.bad} bg={C.badSoft} mono>
            F2 &nbsp;&nbsp;&nbsp;&nbsp;→ {OLD_ADDR}
          </Row>
        </div>
      </div>
      {/* writes stop, everyone converges */}
      <div style={{position: 'absolute', left: 980, top: 280, width: 820, height: 300, boxSizing: 'border-box', padding: '20px 26px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${conv > 0.98 ? C.good : C.line}`, ...lit(frame, c.stop, c.how, C.good).style}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>Writes stop… wait</div>
          <div style={{opacity: prog(frame, c.ec, 16), transform: `scale(${1 + 0.08 * spot(frame, c.ec, 0)})`}}>
            <Chip color="#fff" bg={C.good}>all equal ✓</Chip>
          </div>
        </div>
        {[
          {n: 'Leader', from: 2000},
          {n: 'F1', from: 1998},
          {n: 'F2', from: 1960},
        ].map((r, i) => {
          const v = tick(frame, c.stop + 30, c.ec - c.stop, r.from, 2000);
          return (
            <div key={r.n} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
              <div style={{width: 130, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: i === 0 ? C.amber : C.blue}}>{r.n}</div>
              <div style={{position: 'relative', width: 420, height: 34}}>
                <Bar x={0} y={0} w={420} h={34} v={(v - 1950) / 50} color={v >= 2000 ? C.good : i === 2 ? C.bad : C.amber} />
              </div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink}}>#{v}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 120, top: 598, opacity: prog(frame, c.ec, 16) * (1 - prog(frame, c.how, 16)), transform: `translateY(${drift(frame, 1, 3)}px)`}}>
        <Chip color="#fff" bg={C.ink} size={40}>
          Eventual consistency = “they’ll catch up… some time”
        </Chip>
      </div>
      {/* how eventual? */}
      <div style={{position: 'absolute', left: 120, top: 600, width: 1680, height: 390, boxSizing: 'border-box', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.line}`, opacity: prog(frame, c.how, 20), transform: `translateY(${(1 - prog(frame, c.how, 20)) * 30}px)`}}>
        <div style={{position: 'absolute', left: 30, top: 16, fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>
          How eventual? <span style={{color: C.bad}}>No upper bound.</span>
        </div>
        <div style={{position: 'absolute', left: 30, top: 84, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>F2 lag over time →</div>
        <svg width={W} height={H + 20} viewBox={`0 -10 ${W} ${H + 20}`} style={{position: 'absolute', left: 40, top: 120}}>
          <line x1={0} y1={H} x2={W} y2={H} stroke={C.line} strokeWidth={4} />
          <line x1={0} y1={thrY} x2={W} y2={thrY} stroke={C.bad} strokeWidth={4} strokeDasharray="14 12" opacity={alertOn} />
          <polyline points={pts.join(' ')} fill="none" stroke={C.blue} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
          {drawn > 0.01 && <circle cx={headT * W} cy={headY} r={12 + 4 * pulse(frame, c.how, 30)} fill={headY < thrY ? C.bad : C.blue} />}
        </svg>
        <div style={{position: 'absolute', left: 300, top: 274, ...lit(frame, c.normal, c.spike, C.good).style}}>
          <Chip color={C.good} bg={C.goodSoft}>usually &lt; 1 s</Chip>
        </div>
        <div style={{position: 'absolute', left: 500, top: 150, ...lit(frame, c.spike + 50, c.measure, C.bad).style}}>
          <Chip color="#fff" bg={C.bad}>load spike / network: minutes!</Chip>
        </div>
        <div style={{position: 'absolute', right: 30, top: 80, ...lit(frame, c.measure, undefined, C.amber).style}}>
          <Chip color={C.ink} bg={C.amberSoft} size={34}>
            lag = leader pos − follower pos · alert if high
          </Chip>
        </div>
      </div>
    </S602>
  );
};
