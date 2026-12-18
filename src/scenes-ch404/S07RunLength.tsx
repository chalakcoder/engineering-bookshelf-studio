import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Bit, Brace, C, Chip, Fact, HEAD, MONO, Panel, S404, bitsOf, cues, drift, prog, spot} from './kit';

const BX = (j: number) => 300 + j * 120;
const BY = 330;
// runs of the Pune bitmap: 0000? -> 3 zeros, 1 one, 2 zeros, 1 one, 4 zeros, 1 one
const RUNS = [
  {from: 0, n: 3, v: 0},
  {from: 3, n: 1, v: 1},
  {from: 4, n: 2, v: 0},
  {from: 6, n: 1, v: 1},
  {from: 7, n: 4, v: 0},
  {from: 11, n: 1, v: 1},
];

export const S07RunLength: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const bits = bitsOf('Pune');
  const runAt = (i: number) => c.pune + 20 + i * 36;
  const curRun = RUNS.findIndex((_, i) => frame >= runAt(i) && (i === RUNS.length - 1 ? frame < c.enc : frame < runAt(i + 1)));
  const encP = prog(frame, c.enc, 18);
  const chooser = Math.floor(Math.max(0, frame - c.roaring - 30) / 45) % 3;
  return (
    <S404 n={7} kicker="Column compression" title="Run-length encoding">
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: BY,
          width: 160,
          height: 96,
          borderRadius: 16,
          backgroundColor: C.good,
          color: '#fff',
          fontFamily: HEAD,
          fontWeight: 700,
          fontSize: 44,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: prog(frame, 0, 16),
        }}
      >
        Pune
      </div>
      {bits.map((b, j) => {
        const run = RUNS.findIndex((r) => j >= r.from && j < r.from + r.n);
        const inCur = run === curRun;
        return (
          <div key={j} style={{position: 'absolute', left: BX(j), top: BY}}>
            <Bit v={b} on={C.good} w={104} h={96} size={44} p={prog(frame, 6 + j * 3, 12)} s={inCur ? 0.6 : 0} hl={inCur ? C.amber : undefined} />
          </div>
        );
      })}
      {RUNS.map((r, i) => (
        <Brace key={i} x={BX(r.from)} y={BY + 108} w={r.n * 120 - 16} label={`${r.n}×${r.v}`} color={r.v ? C.good : C.amber} p={prog(frame, runAt(i), 14)} s={spot(frame, runAt(i), 0)} />
      ))}
      {/* encoded form */}
      <div style={{position: 'absolute', left: 120, top: 560, display: 'flex', alignItems: 'center', gap: 26, opacity: frame < c.enc ? 0.3 : encP}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, width: 160}}>stored:</div>
        {RUNS.map((r, i) => (
          <div
            key={i}
            style={{
              width: 100,
              height: 100,
              borderRadius: 18,
              boxSizing: 'border-box',
              border: frame < c.enc ? `3px dashed ${C.muted}` : `4px solid ${r.v ? C.good : C.amber}`,
              backgroundColor: frame < c.enc ? 'transparent' : r.v ? C.goodSoft : C.amberSoft,
              fontFamily: HEAD,
              fontWeight: 700,
              fontSize: 60,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${1 + 0.1 * spot(frame, c.enc + 10 + i * 12, 0)}) translateY(${drift(frame, i, 2)}px)`,
            }}
          >
            {frame < c.enc ? '' : r.n}
          </div>
        ))}
      </div>
      <Fact x={1120} y={540} w={680} h={140} at={c.long} next={c.roaring} color={C.good} title="Real runs: thousands" line="whole bitmap → a few bytes" seed={2} />
      {/* roaring */}
      <Panel x={120} y={720} w={1080} h={270} label="Roaring bitmaps" sub="per chunk: smallest wins" color={C.blue} p={frame < c.roaring ? 0.35 : prog(frame, c.roaring, 16)} dashed={frame < c.roaring} s={spot(frame, c.roaring, 0.1)}>
        <div style={{display: 'flex', gap: 22, marginTop: 8}}>
          {[
            {t: 'plain bitmap', d: 'dense chunks'},
            {t: 'list', d: 'few 1s'},
            {t: 'runs', d: 'long runs'},
          ].map((o, i) => {
            const on = frame >= c.roaring + 30 && chooser === i;
            return (
              <div
                key={o.t}
                style={{
                  flex: 1,
                  height: 130,
                  boxSizing: 'border-box',
                  borderRadius: 16,
                  border: `4px solid ${on ? C.blue : C.line}`,
                  backgroundColor: on ? C.blueSoft : C.card,
                  padding: '12px 18px',
                  opacity: frame < c.roaring ? 0 : prog(frame, c.roaring + 10 + i * 12, 14),
                  transform: `scale(${on ? 1.04 : 1})`,
                }}
              >
                <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>{o.t}</div>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{o.d}</div>
              </div>
            );
          })}
        </div>
      </Panel>
      <Panel x={1240} y={720} w={560} h={270} label="CPU bonus" color={C.amber} p={frame < c.cpu ? 0.35 : prog(frame, c.cpu, 16)} dashed={frame < c.cpu} s={spot(frame, c.cpu, 0.1)} gap={14}>
        {['less memory bandwidth', 'more fits in cache'].map((t, i) => (
          <div key={t} style={{opacity: frame < c.cpu ? 0 : prog(frame, c.cpu + 20 + i * 30, 14)}}>
            <Chip color={C.ink} bg={C.amberSoft} size={32}>
              {t}
            </Chip>
          </div>
        ))}
      </Panel>
    </S404>
  );
};
