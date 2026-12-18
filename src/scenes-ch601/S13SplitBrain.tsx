import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Cross, Crown, Layer, LoopPacket, S601, Slot, Wire, cues, lit} from './kit';

export const S13SplitBrain: React.FC = () => {
  const c = cues(13);
  const frame = useCurrentFrame();
  const two = prog(frame, c.two, 16);
  const fenced = prog(frame, c.fence + 120, 14);
  const both = prog(frame, c.both + 20, 14);
  const pull = prog(frame, c.fence + 60, 50);
  const eCor = lit(frame, c.corrupt, c.fence, C.bad);
  const eFence = lit(frame, c.fence, c.both, C.ink);
  const eBoth = lit(frame, c.both, c.tokens, C.bad);
  // zig-zag network cut between the two leaders
  const zig = Array.from({length: 7}, (_, i) => `${710 + (i % 2 ? 18 : -18)},${300 + i * 28}`).join(' ');
  return (
    <S601 n={13} kicker="What goes wrong · 3" title="Split brain, and fencing">
      <Layer>
        <polyline points={zig} fill="none" stroke={C.bad} strokeWidth={8} strokeLinejoin="round" opacity={two} />
        <Wire x1={270} y1={556} x2={270} y2={454} p={prog(frame, c.two + 60, 14)} color={C.amber} dots={0} />
        <Wire x1={1010} y1={556} x2={1010} y2={454} p={prog(frame, c.two + 90, 14)} color={C.amber} dots={0} />
      </Layer>
      <Box x={120} y={300} w={460} h={150} title="Leader A" sub="old leader, alive" color={both > 0.5 ? C.bad : C.amber} p={prog(frame, 0, 18)} s={spot(frame, c.two, 0.15)} bob={drift(frame, 0, 3)} style={{filter: both > 0.5 ? 'grayscale(0.7)' : undefined}} />
      <Crown x={350} y={290} p={prog(frame, 6, 14)} />
      <Box x={840} y={300} w={460} h={150} title="Leader B" sub="promoted follower" color={fenced > 0.5 ? C.bad : C.amber} p={two} s={spot(frame, c.two + 20, 0.15)} bob={drift(frame, 1, 3)} style={{filter: fenced > 0.5 ? 'grayscale(0.7)' : undefined}} />
      <Crown x={1070} y={290} p={prog(frame, c.two + 20, 14)} />
      <Cross x={1280} y={310} size={76} p={fenced} />
      <Cross x={560} y={310} size={76} p={both} />
      <div style={{position: 'absolute', left: 630, top: 486, width: 160, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: two}}>network cut</div>
      <Box x={120} y={560} w={300} h={120} title="asha" titleSize={40} sub="writes to A" color={C.ink} p={prog(frame, c.two + 50, 16)} bob={drift(frame, 2, 3)} />
      <Box x={860} y={560} w={300} h={120} title="ravi" titleSize={40} sub="writes to B" color={C.ink} p={prog(frame, c.two + 80, 16)} bob={drift(frame, 3, 3)} />
      <LoopPacket x1={270} y1={556} x2={270} y2={460} from={c.two + 70} period={70} color={C.amber} label="#1043 dosa" until={c.both} />
      <LoopPacket x1={1010} y1={556} x2={1010} y2={460} from={c.two + 100} period={70} color={C.amber} label="#1043 pizza" until={c.fence + 120} />
      {/* no way to reconcile */}
      <div style={{position: 'absolute', left: 120, top: 740, width: 1180, boxSizing: 'border-box', padding: '18px 28px', borderRadius: 24, backgroundColor: C.badSoft, border: `4px solid ${C.bad}`, display: 'flex', alignItems: 'center', gap: 22, ...eCor.style}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0}}>
          <div style={{transform: `translateX(${Math.sin(frame / 4) * 3}px)`}}>
            <Slot t="#1043" w={150} color={C.amber} sub="dosa" />
          </div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.bad}}>≠</div>
          <div style={{transform: `translateX(${Math.cos(frame / 4) * 3}px)`}}>
            <Slot t="#1043" w={150} color={C.bad} sub="pizza" />
          </div>
        </div>
        <div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad, lineHeight: 1.1}}>Single-leader can't merge these</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6}}>→ writes lost or data corrupted</div>
        </div>
      </div>
      {/* fencing */}
      <div style={{position: 'absolute', left: 1360, top: 300, width: 440, boxSizing: 'border-box', padding: '18px 24px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${C.ink}`, ...eFence.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42}}>Fencing</div>
        <svg width={390} height={110} viewBox="0 0 390 110" style={{marginTop: 6}}>
          <rect x={10} y={30} width={90} height={60} rx={12} fill={C.ink} />
          <circle cx={40} cy={60} r={7} fill="#fff" />
          <circle cx={70} cy={60} r={7} fill="#fff" />
          <g transform={`translate(${pull * 140} 0)`}>
            <rect x={110} y={38} width={70} height={44} rx={8} fill={C.amber} />
            <rect x={96} y={50} width={16} height={6} fill={C.amber} />
            <rect x={96} y={64} width={16} height={6} fill={C.amber} />
            <path d="M180 60 C 230 60, 230 20, 300 20" stroke={C.amber} strokeWidth={8} fill="none" />
          </g>
          <text x={120} y={106} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={pull}>power off B</text>
        </svg>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, lineHeight: 1.25}}>
          STONITH: shoot the
          <br />
          other node in the
          <br />
          head
        </div>
      </div>
      <div style={{position: 'absolute', left: 1360, top: 650, width: 440, boxSizing: 'border-box', padding: '16px 24px', borderRadius: 24, backgroundColor: C.badSoft, border: `4px solid ${C.bad}`, ...eBoth.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad, lineHeight: 1.1}}>Careless design: both shut down</div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 905, ...lit(frame, c.tokens, undefined, C.blue).style}}>
        <Chip color="#fff" bg={C.blue} size={34}>
          Better: fencing tokens · Ch 9
        </Chip>
      </div>
    </S601>
  );
};
