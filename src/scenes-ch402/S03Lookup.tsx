import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Ghost, KPage, Layer, Lbl, LoopPacket, Packet, Panel, S402, Wire, cues, pulse} from './kit';

const RX = 900;
const RY = 300;
const IY = 530;
const LY = 770;
// pointer x positions (between key cells) for pages drawn with cellW 120
const gapX = (x: number, i: number) => x + 14 + i * 130 - 5;

export const S03Lookup: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const reads = [c.root, c.inner, c.leaf].filter((a) => frame >= a + 10).length;
  const rootP = prog(frame, c.root, 18);
  const innerP = prog(frame, c.inner, 18);
  const leafP = prog(frame, c.leaf, 18);
  const scan = frame >= c.scan + 20;
  const scanCell = scan ? Math.floor((frame - c.scan - 20) / 14) % 9 : -1;
  // leaf cell order for the range scan 250..270 → L2 cells 0..3 then L3 cell 0
  const L1 = ['230', '238', '245'];
  const L2 = ['250', '251', '255', '262'];
  const L3 = ['270', '281'];
  const inL2 = scanCell >= 0 && scanCell < 4 ? scanCell : undefined;
  const inL3 = scanCell === 4 ? 0 : undefined;
  return (
    <S402 n={3} kicker="B-trees · a lookup, traced" title="Tracing a lookup: order 251">
      {/* the question */}
      <Panel x={120} y={290} w={380} h={230} title="Find order #251" color={C.amber} p={prog(frame, 8, 18)} s={spot(frame, 10, 0.1)}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 10, lineHeight: 1.3}}>
          orders table
          <br />
          key = order id
        </div>
      </Panel>
      {/* reads counter */}
      <Panel x={120} y={560} w={380} h={300} title="Page reads" color={C.blue} p={prog(frame, c.root, 18)} s={spot(frame, c.three, 0.1)}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 150, lineHeight: 1, marginTop: 8, color: reads === 3 ? C.good : C.blue, transform: `scale(${1 + 0.08 * spot(frame, c.three, 0)})`, transformOrigin: 'left center'}}>{reads}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: reads === 3 ? C.good : C.muted, opacity: prog(frame, c.three, 16)}}>found it ✓</div>
      </Panel>

      <Ghost x={560} y={290} w={1240} h={680} p={prog(frame, 20, 20)} gone={prog(frame, c.root, 14)} label="root → interior → leaf" />
      <Layer>
        {/* root pointers */}
        <Wire x1={gapX(RX, 1)} y1={RY + 86} x2={634} y2={IY} p={rootP} color={C.line} dots={0} width={4} />
        <Wire x1={gapX(RX, 2)} y1={RY + 86} x2={gapX(RX, 2)} y2={IY} p={prog(frame, c.range + 30, 18)} color={C.amber} dots={1} period={60} />
        <Wire x1={gapX(RX, 3)} y1={RY + 86} x2={1674} y2={IY} p={rootP} color={C.line} dots={0} width={4} />
        {/* interior pointers */}
        <Wire x1={gapX(RX, 2)} y1={IY + 86} x2={750} y2={LY} p={innerP} color={C.line} dots={0} width={4} />
        <Wire x1={gapX(RX, 3)} y1={IY + 86} x2={1227} y2={LY} p={prog(frame, c.inner + 60, 18)} color={C.amber} dots={1} period={60} />
        <Wire x1={gapX(RX, 4)} y1={IY + 86} x2={1645} y2={LY} p={innerP} color={C.line} dots={0} width={4} />
        {/* sibling pointers between leaves */}
        <Wire x1={940} y1={LY + 43} x2={976} y2={LY + 43} p={prog(frame, c.scan, 14)} color={C.good} dots={0} width={5} />
        <Wire x1={1478} y1={LY + 43} x2={1514} y2={LY + 43} p={prog(frame, c.scan + 8, 14)} color={C.good} dots={0} width={5} />
      </Layer>

      <KPage x={RX} y={RY} keys={['100', '200', '300', '400']} cellW={120} label="root page" p={rootP} s={spot(frame, c.root, 0.1)} hot={frame >= c.range ? [1, 2] : []} bob={drift(frame, 0, 2)} />
      <KPage x={560} y={IY} keys={['…']} cellW={120} ghost label="< 200" p={rootP} />
      <KPage x={1600} y={IY} keys={['…']} cellW={120} ghost label="≥ 300" p={rootP} />
      <KPage x={RX} y={IY} keys={['210', '230', '250', '270']} cellW={120} label="keys 200–300" p={innerP} s={spot(frame, c.inner, 0.1)} hot={frame >= c.inner + 40 ? [2, 3] : []} bob={drift(frame, 1, 2)} />
      {/* leaves */}
      <KPage x={560} y={LY} keys={L1} label="leaf" p={leafP * 0.9} dim={0.4} />
      <KPage x={978} y={LY} keys={L2} label="leaf: values here" labelColor={C.good} p={leafP} s={spot(frame, c.leaf, 0.1)} hl={scan ? inL2 : 1} hlColor={scan ? C.good : C.amber} />
      <KPage x={1516} y={LY} keys={L3} label="leaf" p={leafP * 0.9} dim={scan ? 0 : 0.4} hl={inL3} hlColor={C.good} />
      {/* the value */}
      <div
        style={{
          position: 'absolute',
          left: 1200,
          top: 890,
          opacity: prog(frame, c.leaf + 40, 16),
          transform: `translateY(${(1 - prog(frame, c.leaf + 40, 16)) * 16}px) scale(${1 + 0.05 * spot(frame, c.three, 0)})`,
          fontFamily: MONO,
          fontWeight: 600,
          fontSize: 32,
          color: '#fff',
          backgroundColor: C.amber,
          borderRadius: 14,
          padding: '8px 20px',
          boxShadow: `0 0 0 ${8 * pulse(frame, c.three, 50)}px ${C.amber}44`,
        }}
      >
        #251 → ₹180 · Asha · delivered
      </div>
      <Lbl x={560} y={905} p={prog(frame, c.scan + 10, 16)} color={C.good}>
        range 250–270: walk the leaves →
      </Lbl>
      {/* the search key travelling down */}
      <Packet x1={300} y1={330} x2={gapX(RX, 2)} y2={RY - 10} at={c.root - 10} len={40} color={C.amber} label="251" />
      <Packet x1={gapX(RX, 2)} y1={RY + 100} x2={gapX(RX, 2)} y2={IY - 10} at={c.range + 40} len={40} color={C.amber} label="251" />
      <Packet x1={gapX(RX, 3)} y1={IY + 100} x2={1227} y2={LY - 10} at={c.inner + 80} len={40} color={C.amber} label="251" />
      <LoopPacket x1={gapX(RX, 2)} y1={RY + 120} x2={1227} y2={LY - 20} from={c.three + 30} period={110} color={C.blue} label="251" until={c.scan} />
    </S402>
  );
};
