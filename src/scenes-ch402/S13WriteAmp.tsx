import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Ghost, Panel, Ring, S402, cues, pulse} from './kit';

const X0 = 470;
const PX = 13; // px per 100 bytes

const Seg: React.FC<{w: number; col: string; p: number; label?: string; s?: number}> = ({w, col, p, label, s = 0}) => (
  <div
    style={{
      width: Math.max(0, w * p),
      height: 70,
      backgroundColor: col,
      borderRadius: 8,
      marginRight: 4,
      overflow: 'hidden',
      color: '#fff',
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: 30,
      lineHeight: '70px',
      paddingLeft: label ? 16 : 0,
      boxSizing: 'border-box',
      whiteSpace: 'nowrap',
      flexShrink: 0,
      boxShadow: s > 0.02 ? `0 0 0 ${6 * s}px ${col}55` : undefined,
    }}
  >
    {label}
  </div>
);

export const S13WriteAmp: React.FC = () => {
  const c = cues(13);
  const frame = useCurrentFrame();
  const rows = [
    {y: 300, label: 'app write', sub: '100 B', at: 40},
    {y: 420, label: 'B-tree', sub: 'WAL + page', at: c.bt},
    {y: 540, label: 'LSM-tree', sub: 'log, flush, compact', at: c.ls},
  ];
  const lsmSegs = ['log', 'flush', 'c1', 'c2', 'c3', 'c4', 'c5'];
  const whyP = prog(frame, c.why, 18);
  const trapP = prog(frame, c.trap, 18);
  // trap chart: throughput over time, drops when compaction starts
  const chartT = prog(frame, c.trap + 20, 160);
  const pts = Array.from({length: 41}, (_, i) => {
    const x = i / 40;
    const y = x < 0.45 ? 0.15 + Math.sin(i) * 0.02 : 0.62 + Math.sin(i * 1.7) * 0.08;
    return [x, y] as const;
  });
  const visible = pts.filter(([x]) => x <= chartT);
  const path = visible.map(([x, y], i) => `${i ? 'L' : 'M'}${20 + x * 720} ${20 + y * 150}`).join(' ');
  return (
    <S402 n={13} kicker="Showdown · round 3" title="Write amplification, in numbers">
      <div style={{position: 'absolute', left: 1500, top: 220, opacity: prog(frame, 40, 16)}}>
        <Chip color={C.muted} bg={C.line} size={30}>illustrative</Chip>
      </div>
      {rows.map((r, i) => {
        const p = prog(frame, r.at, 18);
        const s = spot(frame, r.at, 0.1);
        const dim = i === 1 ? prog(frame, c.ls, 20) * 0.3 : 0;
        return (
          <div key={r.label} style={{position: 'absolute', left: 120, top: r.y, width: 1680, height: 90, display: 'flex', alignItems: 'center', opacity: p * (1 - dim), transform: `scale(${1 + 0.02 * s})`, transformOrigin: 'left center'}}>
            <div style={{width: X0 - 120}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, lineHeight: 1}}>{r.label}</div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{r.sub}</div>
            </div>
            {i === 0 && (
              <>
                <Seg w={PX * 2} col={C.ink} p={prog(frame, r.at + 20, 20)} />
                <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, marginLeft: 16}}>1×</div>
              </>
            )}
            {i === 1 && (
              <>
                <Seg w={PX * 2} col={C.blue} p={prog(frame, c.bt + 30, 14)} s={spot(frame, c.bt + 30, 0)} />
                <Seg w={PX * 80} col={C.bad} p={prog(frame, c.bt + 90, 70)} label="whole 8 KB page" s={spot(frame, c.bt + 90, 0)} />
                <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: C.bad, marginLeft: 14, opacity: prog(frame, c.bt + 170, 16), transform: `scale(${1 + 0.1 * spot(frame, c.bt + 170, 0)})`}}>≈ 80×</div>
              </>
            )}
            {i === 2 && (
              <>
                {lsmSegs.map((t, k) => (
                  <Seg key={t} w={PX * 2} col={k < 2 ? C.amber : C.good} p={prog(frame, c.ls + 30 + k * 30, 12)} s={spot(frame, c.ls + 30 + k * 30, 0)} />
                ))}
                <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: C.good, marginLeft: 14, opacity: prog(frame, c.ls + 250, 16), transform: `scale(${1 + 0.1 * spot(frame, c.ls + 250, 0)})`}}>≈ 7×</div>
                <div style={{marginLeft: 26, opacity: prog(frame, c.ls + 300, 16)}}>
                  <Chip color={C.good} bg={C.goodSoft} size={32}>log · flush · 5 compactions</Chip>
                </div>
                <div style={{marginLeft: 14, opacity: prog(frame, c.ls + 330, 16)}}>
                  <Chip color={C.ink} bg={C.line} size={32}>+ compression</Chip>
                </div>
              </>
            )}
          </div>
        );
      })}

      {/* why it matters */}
      <Ghost x={120} y={670} w={820} h={300} p={prog(frame, 20, 20)} gone={prog(frame, c.why, 10)} label="why care?" />
      <Panel x={120} y={670} w={820} h={300} title="Fixed disk bandwidth" color={C.blue} p={whyP} s={spot(frame, c.why, 0.1)} dim={trapP * 0.3}>
        <div style={{position: 'relative', marginTop: 18, width: 520, height: 64, borderRadius: 32, border: `4px solid ${C.ink}`, overflow: 'hidden', boxSizing: 'border-box'}}>
          {Array.from({length: 8}).map((_, i) => {
            const t = ((frame / 40 + i / 8) % 1 + 1) % 1;
            return <div key={i} style={{position: 'absolute', left: t * 520 - 30, top: 10, width: 48, height: 36, borderRadius: 8, backgroundColor: i === 0 ? C.amber : C.bad, opacity: whyP}} />;
          })}
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 14, opacity: prog(frame, c.why + 60, 16)}}>
          <span style={{color: C.amber}}>■</span> app data <span style={{color: C.bad}}>■</span> amplification
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink, marginTop: 6, opacity: prog(frame, c.why + 120, 16)}}>more amp → fewer writes/sec</div>
      </Panel>
      <Ring x={720} y={760} size={180} v={whyP > 0 ? 0.25 + 0.5 * prog(frame, c.why + 180, 90) : 0} color={C.bad} label="wear" opacity={prog(frame, c.why + 170, 16)} />

      {/* the benchmark trap */}
      <Ghost x={980} y={670} w={820} h={300} p={prog(frame, 20, 20)} gone={prog(frame, c.trap, 10)} label="a trap" />
      <Panel x={980} y={670} w={820} h={300} title="Benchmark trap" color={C.amber} p={trapP} s={spot(frame, c.trap, 0.1)}>
        <svg width={770} height={190} viewBox="0 0 770 190" style={{position: 'absolute', left: 20, top: 84}}>
          <line x1={20} y1={180} x2={750} y2={180} stroke={C.line} strokeWidth={3} />
          <line x1={20 + 0.45 * 720} y1={10} x2={20 + 0.45 * 720} y2={180} stroke={C.amber} strokeWidth={3} strokeDasharray="8 8" opacity={chartT > 0.45 ? 1 : 0} />
          <path d={path} fill="none" stroke={C.blue} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <div style={{position: 'absolute', left: 60, top: 120, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue, opacity: prog(frame, c.trap + 40, 16)}}>empty LSM: fast!</div>
        <div style={{position: 'absolute', left: 380, top: 120, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: chartT > 0.5 ? 1 : 0, transform: `translateY(${drift(frame, 1, 2)}px)`}}>compaction kicks in</div>
        <div style={{position: 'absolute', right: 26, top: 22, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.trap + 200, 16), transform: `scale(${1 + 0.06 * pulse(frame, c.trap + 200, 60)})`}}>run it long</div>
      </Panel>
    </S402>
  );
};
