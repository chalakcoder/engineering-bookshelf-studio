import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, Scene, Takeaway, sceneTiming, useP} from '../common';

const derived = ['Cache', 'Search index', 'Materialised view', 'Warehouse table', 'ML model'];

export const S06SourceOfTruth: React.FC = () => {
  const c = sceneTiming(6).cues;
  const frame = useCurrentFrame();
  const lineP = useP(c.derived, 30);
  const cacheGone = interpolate(frame, [c.cache, c.cache + 12], [1, 0.15], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cacheRefill = interpolate(frame, [c.cache + 25, c.cache + 75], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cacheOp = frame < c.cache + 25 ? cacheGone : 0.15 + cacheRefill * 0.85;
  const sorLost = useP(c.lostSor, 16);
  return (
    <Scene n={6} kicker="Systems of record" title="Source of truth vs derived data">
      <Reveal at={c.sor} style={{position: 'absolute', left: 120, top: 330, width: 620}}>
        <Card
          style={{
            padding: 40,
            borderWidth: 5,
            borderColor: sorLost > 0.5 ? C.bad : C.amber,
            backgroundColor: sorLost > 0.5 ? C.badSoft : '#fff',
          }}
        >
          <div style={{fontFamily: MONO, fontSize: 30, color: C.amber, fontWeight: 600}}>SYSTEM OF RECORD</div>
          <div style={{fontFamily: HEAD, fontSize: 62, fontWeight: 700, marginTop: 8, lineHeight: 1.1}}>Written here first</div>
          <div style={{fontSize: 40, color: C.muted, marginTop: 14, lineHeight: 1.35}}>
            each fact stored once
            <br />
            <span style={{opacity: useP(c.wins)}}>wins every disagreement</span>
          </div>
          <div style={{fontFamily: HEAD, fontSize: 48, fontWeight: 700, color: C.bad, marginTop: 18, opacity: sorLost}}>✗ Lost = data gone</div>
        </Card>
      </Reveal>

      <svg style={{position: 'absolute', left: 740, top: 300}} width={300} height={700}>
        {derived.map((d, i) => (
          <path
            key={d}
            d={`M 0 330 C 150 330, 150 ${60 + i * 140}, 300 ${60 + i * 140}`}
            fill="none"
            stroke={C.blue}
            strokeWidth={5}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - lineP}
          />
        ))}
      </svg>

      <div style={{position: 'absolute', left: 1040, top: 315, width: 760}}>
        {derived.map((d, i) => {
          const isCache = i === 0;
          return (
            <Reveal key={d} at={c.derived + 8 + i * 8} dx={40} dy={0}>
              <div
                style={{
                  height: 112,
                  marginBottom: 28,
                  borderRadius: 22,
                  border: `4px dashed ${C.blue}`,
                  backgroundColor: C.blueSoft,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 34px',
                  opacity: isCache ? cacheOp : 1,
                }}
              >
                <div style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700, color: C.blue}}>{d}</div>
                {isCache && frame > c.cache + 60 ? (
                  <div style={{fontFamily: HEAD, fontSize: 42, fontWeight: 700, color: C.good}}>✓ rebuilt</div>
                ) : null}
                {i === 4 ? <div style={{fontFamily: MONO, fontSize: 30, color: C.muted}}>derived</div> : null}
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal at={c.test} style={{position: 'absolute', left: 120, top: 850, width: 620}}>
        <div style={{fontFamily: HEAD, fontSize: 46, lineHeight: 1.15, fontWeight: 700, color: C.ink, backgroundColor: C.amberSoft, padding: '10px 26px', borderRadius: 16}}>
          Test: if you lose it, can you rebuild it?
        </div>
      </Reveal>

      <Takeaway at={c.usage}>How you use a tool decides its role, not the tool itself</Takeaway>
    </Scene>
  );
};
