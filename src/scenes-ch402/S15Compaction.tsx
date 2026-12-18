import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Ghost, Panel, S402, cues, pulse} from './kit';

const CW = 960;
const CH = 230;
// compaction windows (fractions of the time axis)
const WIN = [
  [0.18, 0.3],
  [0.55, 0.68],
  [0.85, 0.95],
];
const inWin = (x: number) => WIN.some(([a, b]) => x >= a && x <= b);

export const S15Compaction: React.FC = () => {
  const c = cues(15);
  const frame = useCurrentFrame();
  const draw = prog(frame, c.spike, 200);
  const pts = Array.from({length: 97}, (_, i) => {
    const x = i / 96;
    const base = 0.78 + Math.sin(i * 1.3) * 0.03;
    const y = inWin(x) ? 0.25 + Math.abs(Math.sin(i * 2.1)) * 0.25 : base;
    return [x, y] as const;
  });
  const path = (arr: (readonly [number, number])[]) => arr.map(([x, y], i) => `${i ? 'L' : 'M'}${x * CW} ${y * CH}`).join(' ');
  const lsmPath = path(pts.filter(([x]) => x <= draw));
  const predP = prog(frame, c.pred, 40);
  const btPath = path(Array.from({length: 49}, (_, i) => [(i / 48) * predP, 0.66 + Math.sin(i * 0.9) * 0.015] as const));
  const behindP = prog(frame, c.behind, 18);
  const segN = frame >= c.behind ? Math.min(14, 3 + Math.floor((frame - c.behind) / 18)) : 3;
  const stalled = frame >= c.stall;
  const shareP = prog(frame, c.share, 18);
  const compShare = 0.25 + 0.2 * (inWin(((frame / 200) % 1)) ? 1 : 0);
  return (
    <S402 n={15} kicker="Showdown · round 5" title="Compaction vs live traffic">
      <Panel x={120} y={290} w={1040} h={420} title="p99 latency over time" color={C.amber} p={prog(frame, 6, 18)} s={spot(frame, c.spike, 0.1)}>
        <svg width={CW} height={CH + 20} viewBox={`0 -10 ${CW} ${CH + 20}`} style={{position: "absolute", left: 40, top: 90}}>
          {WIN.map(([a, b], i) => (
            <rect key={i} x={a * CW} y={-10} width={(b - a) * CW} height={CH + 20} fill={C.amberSoft} opacity={draw > a ? 1 : 0} />
          ))}
          <line x1={0} y1={CH} x2={CW} y2={CH} stroke={C.line} strokeWidth={3} />
          <path d={lsmPath} fill="none" stroke={C.amber} strokeWidth={6} strokeLinejoin="round" />
          {predP > 0 && <path d={btPath} fill="none" stroke={C.blue} strokeWidth={6} strokeLinejoin="round" />}
        </svg>
        <div style={{position: 'absolute', left: 40 + 0.18 * CW, top: 66, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: draw > 0.2 ? 1 : 0}}>compaction ↯ spike</div>
        <div style={{position: 'absolute', right: 30, top: 24, display: 'flex', gap: 12}}>
          <div style={{opacity: prog(frame, c.spike, 16)}}>
            <Chip color={C.amber} bg={C.amberSoft} size={30}>LSM</Chip>
          </div>
          <div style={{opacity: predP > 0 ? 1 : 0, transform: `scale(${1 + 0.06 * spot(frame, c.pred, 0)})`}}>
            <Chip color={C.blue} bg={C.blueSoft} size={30}>B-tree: steady</Chip>
          </div>
        </div>
        <div style={{position: 'absolute', left: 40, bottom: 18, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.spike + 60, 16)}}>average looks fine · the tail doesn't</div>
      </Panel>

      <Ghost x={1200} y={290} w={600} h={420} p={prog(frame, 20, 20)} gone={prog(frame, c.behind, 10)} label="falls behind?" />
      <Panel x={1200} y={290} w={600} h={420} title="Compaction falls behind" color={C.bad} p={behindP} s={Math.max(spot(frame, c.behind, 0.1), spot(frame, c.stall, 0.1))}>
        <div style={{position: 'absolute', left: 30, bottom: 30, display: 'flex', flexDirection: 'column-reverse', gap: 4}}>
          {Array.from({length: segN}).map((_, i) => (
            <div key={i} style={{width: 150 + ((i * 37) % 60), height: 14, borderRadius: 4, backgroundColor: i > 8 ? C.bad : C.amber}} />
          ))}
        </div>
        <div style={{position: 'absolute', left: 270, top: 100, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink, lineHeight: 1.5}}>
          segments: <span style={{color: segN > 8 ? C.bad : C.ink}}>{segN}</span>
          <br />
          <span style={{opacity: prog(frame, c.behind + 120, 16)}}>reads slower</span>
          <br />
          <span style={{opacity: prog(frame, c.behind + 180, 16)}}>disk filling</span>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 250,
            top: 280,
            fontFamily: HEAD,
            fontWeight: 700,
            fontSize: 40,
            color: '#fff',
            backgroundColor: C.bad,
            borderRadius: 16,
            padding: '8px 20px',
            opacity: stalled ? 1 : 0,
            transform: `rotate(-3deg) scale(${1 + 0.08 * pulse(frame, c.stall, 50)})`,
            whiteSpace: 'nowrap',
          }}
        >
          WRITE STALL
        </div>
      </Panel>

      {/* shared bandwidth */}
      <div style={{position: 'absolute', left: 120, top: 760, width: 1680, opacity: shareP}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginBottom: 10}}>one disk, one bandwidth</div>
        <div style={{display: 'flex', width: 1100, height: 70, borderRadius: 35, overflow: 'hidden', border: `4px solid ${C.ink}`}}>
          <div style={{width: `${(1 - compShare) * 100}%`, backgroundColor: C.blue, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, lineHeight: '62px', paddingLeft: 20}}>live traffic</div>
          <div style={{flex: 1, backgroundColor: C.amber, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, lineHeight: '62px', paddingLeft: 14, whiteSpace: 'nowrap', overflow: 'hidden'}}>compaction</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1260, top: 780, display: 'flex', flexDirection: 'column', gap: 12}}>
        <div style={{opacity: prog(frame, c.stall + 40, 16)}}>
          <Chip color={C.bad} bg={C.badSoft} size={30}>RocksDB: backpressure</Chip>
        </div>
        <div style={{opacity: prog(frame, c.pred + 120, 16), transform: `translateY(${drift(frame, 2, 2)}px)`}}>
          <Chip color={C.blue} bg={C.blueSoft} size={30}>1 key, 1 place → easy locks</Chip>
        </div>
      </div>
    </S402>
  );
};
