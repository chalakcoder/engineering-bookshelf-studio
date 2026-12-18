import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Banner, C, HEAD, MONO, Panel, S403, cues, drift, prog, spot} from './kit';

export const S08SoFar: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const rows = [
    {t: 'Secondary index: postings list or key + row id', col: C.blue, at: c.s1},
    {t: 'Row lives in a heap, a clustered index, or is covered', col: C.amber, at: c.s2},
    {t: 'In-memory: skip encoding; durable via log + snapshot', col: C.good, at: c.s3},
  ];
  const turn = prog(frame, c.turn, 20);
  const keys = [3, 7, 9, 12, 15, 21, 28];
  return (
    <S403 n={8} kicker="Halfway" title="So far: one key at a time">
      <div style={{position: 'absolute', left: 120, top: 300, width: 1020, display: 'flex', flexDirection: 'column', gap: 18}}>
        {rows.map((r, i) => {
          const p = prog(frame, r.at, 18);
          const s = spot(frame, r.at, 0.1);
          const next = rows[i + 1]?.at ?? c.turn;
          const dim = prog(frame, next, 20) * 0.3;
          return (
            <div
              key={r.t}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                padding: '18px 24px',
                borderRadius: 20,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? r.col : C.line}`,
                opacity: p * (1 - dim),
                transform: `translateX(${(1 - p) * -40 + drift(frame, i, 2)}px) scale(${1 + 0.03 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${r.col}44` : undefined,
              }}
            >
              <div style={{width: 60, height: 60, flexShrink: 0, borderRadius: 30, backgroundColor: r.col, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 34, textAlign: 'center', lineHeight: '60px'}}>{i + 1}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, lineHeight: 1.1}}>{r.t}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 120, top: 860, opacity: turn, transform: `translateY(${(1 - turn) * 30}px) scale(${1 + 0.03 * spot(frame, c.turn, 0)})`}}>
        <Banner color={C.bad} size={52}>
          What if a query needs two keys at once?
        </Banner>
      </div>
      {/* one key: a sorted line */}
      <Panel x={1220} y={300} w={580} h={240} cap="every index so far: ONE key" color={C.blue} p={prog(frame, 10, 18)} dim={turn * 0.6}>
        <div style={{display: 'flex', gap: 8, marginTop: 10}}>
          {keys.map((k, i) => {
            const on = Math.floor(frame / 25) % keys.length === i;
            return (
              <div key={k} style={{width: 66, height: 66, borderRadius: 12, backgroundColor: on ? C.blue : C.blueSoft, color: on ? '#fff' : C.ink, fontFamily: MONO, fontWeight: 600, fontSize: 30, textAlign: 'center', lineHeight: '66px'}}>
                {k}
              </div>
            );
          })}
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 12}}>sorted on one line</div>
      </Panel>
      {/* two keys: a map */}
      <Panel x={1220} y={570} w={580} h={260} cap="lat AND lng?" color={C.bad} p={Math.max(0.35, turn)} s={spot(frame, c.turn, 0.2)} style={{borderStyle: turn < 0.5 ? 'dashed' : 'solid'}}>
        <svg width={530} height={180} style={{position: 'absolute', left: 22, top: 60}}>
          {Array.from({length: 14}).map((_, i) => {
            const x = 30 + ((i * 137) % 470);
            const y = 20 + ((i * 5) % 7) * 24;
            return <circle key={i} cx={x} cy={y + drift(frame, i, 3)} r={10} fill={C.amber} opacity={0.4 + 0.6 * turn} />;
          })}
          <text x={265} y={130} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={110} fill={C.bad} opacity={turn}>
            ?
          </text>
        </svg>
      </Panel>
    </S403>
  );
};
