import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, Reveal, prog} from '../common';
import {Label, S2, cues, rnd} from './kit';

const N = 100;
// Sorted response times (ms): most are quick, a heavy tail is very slow.
const sorted = Array.from({length: N}, (_, i) => {
  const base = 40 + i * 1.6 + rnd(i) * 12;
  const tail = i >= 88 ? Math.pow(i - 87, 2.15) * 9 : 0;
  return base + tail;
});
const mean = sorted.reduce((a, b) => a + b, 0) / N;
// Random start position for each sorted bar, so the sort animation has something to sort.
const order = sorted.map((_, i) => i).sort((x, y) => rnd(x + 500) - rnd(y + 500));
const startSlot: number[] = [];
order.forEach((barIdx, slot) => (startSlot[barIdx] = slot));

const LEFT = 120;
const BASE = 860;
const BAR = 14;
const GAP = 2.8;
const MAXH = 500;
const MAXV = Math.max(...sorted);
const h = (v: number) => (v / MAXV) * MAXH;
const xAt = (slot: number) => LEFT + slot * (BAR + GAP);

export const S05Percentiles: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const sortP = prog(frame, c.sort, 45);
  const meanP = prog(frame, c.avg);
  const p50 = prog(frame, c.p50);
  const p99 = prog(frame, c.p99);
  const tail = prog(frame, c.tail);
  const meanY = BASE - h(mean);
  return (
    <S2 n={5} kicker="Performance" title="Averages lie, percentiles tell">
      <div style={{position: 'absolute', left: LEFT, top: 290, fontFamily: MONO, fontSize: 30, color: '#5F6577', opacity: prog(frame, 0, 20)}}>
        100 requests · bar height = response time
      </div>
      {sorted.map((v, i) => {
        const x = interpolate(sortP, [0, 1], [xAt(startSlot[i]), xAt(i)]);
        const grow = prog(frame, 6 + startSlot[i] * 0.5, 14);
        let fill = '#B9BFCE';
        if (i === 49 && p50 > 0) fill = C.blue;
        if (i === 98 && p99 > 0) fill = C.bad;
        if (i >= 95 && tail > 0 && i !== 98) fill = '#E98A84';
        return <div key={i} style={{position: 'absolute', left: x, top: BASE - h(v) * grow, width: BAR, height: h(v) * grow, backgroundColor: fill, borderRadius: 3}} />;
      })}
      <div style={{position: 'absolute', left: LEFT, top: BASE, width: N * (BAR + GAP), height: 4, backgroundColor: C.line}} />
      <div style={{position: 'absolute', left: LEFT, top: meanY, width: N * (BAR + GAP) * meanP, borderTop: `4px dashed ${C.amber}`}} />
      <div style={{position: 'absolute', left: LEFT + 10, top: meanY - 54, opacity: meanP, fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.amber}}>
        mean ≈ {Math.round(mean)} ms
      </div>
      <div style={{position: 'absolute', left: xAt(49) - 200 + BAR / 2, top: BASE - 250, width: 400, textAlign: 'center', whiteSpace: 'nowrap', opacity: p50}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.blue}}>p50 · {Math.round(sorted[49])} ms</div>
        <div style={{fontSize: 28, color: C.muted}}>median: typical</div>
        <div style={{width: 4, height: 90, margin: '8px auto 0', backgroundColor: C.blue}} />
      </div>
      <div style={{position: 'absolute', left: xAt(98) - 420, top: BASE - MAXH - 10, width: 380, textAlign: 'right', opacity: p99}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.bad}}>p99 · {Math.round(sorted[98])} ms →</div>
        <div style={{fontSize: 28, color: C.muted}}>slower than 99 of 100</div>
      </div>
      <div style={{position: 'absolute', left: xAt(95) - 4, top: BASE + 16, width: xAt(99) - xAt(95) + BAR + 8, height: 16, borderLeft: `4px solid ${C.bad}`, borderRight: `4px solid ${C.bad}`, borderBottom: `4px solid ${C.bad}`, opacity: tail}} />
      <div style={{position: 'absolute', left: xAt(95) - 220, top: BASE + 40, width: 360, textAlign: 'right', fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.bad, opacity: tail}}>
        tail latency
      </div>
      <Reveal at={c.valuable} style={{position: 'absolute', left: LEFT, top: BASE + 40, width: 1100}}>
        <Label size={38}>Slowest requests often = customers with the most data</Label>
      </Reveal>
    </S2>
  );
};
