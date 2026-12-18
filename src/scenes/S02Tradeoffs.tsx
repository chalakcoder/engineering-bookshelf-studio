import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, Reveal, Scene, Seesaw, sceneTiming} from '../common';

const items = [
  {key: 'a', left: 'Operational', right: 'Analytical'},
  {key: 'b', left: 'Self-hosted', right: 'Cloud'},
  {key: 'c', left: 'One machine', right: 'Distributed'},
  {key: 'd', left: 'Business needs', right: "People's rights"},
] as const;

export const S02Tradeoffs: React.FC = () => {
  const c = sceneTiming(2).cues;
  const frame = useCurrentFrame();
  return (
    <Scene n={2} kicker="The map" title="Four balancing acts">
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          top: 320,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 40,
        }}
      >
        {items.map((it, i) => {
          const at = c[it.key];
          const active = frame >= at;
          return (
            <Reveal key={it.key} at={at} dy={50}>
              <Card
                style={{
                  height: 300,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 40px',
                  gap: 30,
                  borderColor: active ? C.blue : C.line,
                }}
              >
                <div style={{fontFamily: HEAD, fontSize: 90, fontWeight: 700, color: C.blue, width: 70}}>{i + 1}</div>
                <Seesaw tilt={Math.sin((frame - at) / 18) * 8} size={200} />
                <div style={{fontFamily: HEAD, fontSize: 54, fontWeight: 700, lineHeight: 1.15}}>
                  <div style={{color: C.blue}}>{it.left}</div>
                  <div style={{fontSize: 36, color: C.muted, fontWeight: 500}}>versus</div>
                  <div style={{color: C.amber}}>{it.right}</div>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Scene>
  );
};
