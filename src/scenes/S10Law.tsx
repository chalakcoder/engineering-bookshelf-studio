import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, Reveal, Scene, Takeaway, prog, sceneTiming, useP, useWindow} from '../common';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const targets = ['Cache', 'Warehouse', 'ML training set'];
const below = ['Breach liability', 'Regulatory fines', 'Forced disclosure', 'Harm to real people'];

export const S10Law: React.FC = () => {
  const c = sceneTiming(10).cues;
  const frame = useCurrentFrame();
  const phaseA = useWindow(c.people, c.iceberg);
  const phaseB = useP(c.iceberg, 18);
  const logP = useP(c.log, 20);
  const hard = useP(c.hard, 15);
  const blocks = 9;
  const aliceIdx = 3;
  return (
    <Scene n={10} kicker="Law and society" title="Data is about people">
      <div style={{position: 'absolute', inset: 0, opacity: phaseA}}>
        <Reveal at={c.gdpr} style={{position: 'absolute', left: 120, top: 300}}>
          <span style={{fontFamily: HEAD, fontSize: 48, fontWeight: 700, color: C.blue, backgroundColor: C.blueSoft, padding: '10px 26px', borderRadius: 16}}>
            GDPR: the right to be erased
          </span>
        </Reveal>
        <div style={{position: 'absolute', left: 120, top: 430, opacity: logP}}>
          <div style={{fontFamily: MONO, fontSize: 34, color: C.muted, marginBottom: 14}}>append-only log → only ever grows</div>
          <div style={{display: 'flex', gap: 14}}>
            {Array.from({length: blocks}).map((_, i) => {
              const isAlice = i === aliceIdx;
              const op = interpolate(frame, [c.log + i * 5, c.log + i * 5 + 10], [0, 1], clamp);
              return (
                <div
                  key={i}
                  style={{
                    width: 170,
                    height: 110,
                    borderRadius: 16,
                    backgroundColor: isAlice ? C.blue : '#fff',
                    border: `4px solid ${isAlice ? C.blue : C.line}`,
                    color: isAlice ? '#fff' : C.muted,
                    fontFamily: isAlice ? HEAD : MONO,
                    fontSize: isAlice ? 44 : 30,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: op,
                    outline: isAlice && hard > 0.5 ? `6px solid ${C.bad}` : 'none',
                  }}
                >
                  {isAlice ? 'Alice' : `evt ${i + 1}`}
                </div>
              );
            })}
          </div>
        </div>
        {targets.map((t, i) => {
          const fly = interpolate(frame, [c.spread + i * 10, c.spread + i * 10 + 30], [0, 1], clamp);
          const x0 = 120 + aliceIdx * 184;
          const x1 = 120 + i * 580;
          return (
            <React.Fragment key={t}>
              <div
                style={{
                  position: 'absolute',
                  left: x1,
                  top: 760,
                  width: 520,
                  height: 200,
                  borderRadius: 24,
                  border: `4px dashed ${C.muted}`,
                  opacity: prog(frame, c.spread + i * 10, 12),
                  padding: '20px 30px',
                  fontFamily: HEAD,
                  fontSize: 46,
                  fontWeight: 700,
                }}
              >
                {t}
                <div style={{fontFamily: MONO, fontSize: 34, color: C.bad, fontWeight: 600, marginTop: 64, opacity: hard}}>delete? ✗</div>
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: x0 + (x1 + 320 - x0) * fly,
                  top: 580 + 290 * fly,
                  width: 170,
                  height: 70,
                  borderRadius: 14,
                  backgroundColor: C.blue,
                  color: '#fff',
                  fontFamily: HEAD,
                  fontSize: 38,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: fly > 0 ? 1 : 0,
                }}
              >
                Alice
              </div>
            </React.Fragment>
          );
        })}
      </div>

      <div style={{position: 'absolute', inset: 0, opacity: phaseB}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={0} y={470} width={1920} height={610} fill={C.blueSoft} />
          <polygon points="960,290 860,470 1060,470" fill="#fff" stroke={C.blue} strokeWidth={5} />
          <polygon points="860,470 1060,470 1180,560 1250,700 1170,860 1060,990 880,1000 740,900 680,720 760,560" fill="#fff" stroke={C.blue} strokeWidth={5} opacity={0.9} />
        </svg>
        <div style={{position: 'absolute', left: 1100, top: 360, fontFamily: HEAD, fontSize: 52, fontWeight: 700}}>Storage bill</div>
        <div style={{position: 'absolute', left: 1100, top: 422, fontFamily: MONO, fontSize: 30, color: C.muted}}>what you see</div>
        {below.map((b, i) => (
          <Reveal key={b} at={c.below + i * 22} style={{position: 'absolute', left: i % 2 === 0 ? 120 : 1300, top: 560 + Math.floor(i / 2) * 180}}>
            <span style={{fontFamily: HEAD, fontSize: 46, fontWeight: 700, color: C.bad, backgroundColor: '#fff', padding: '12px 28px', borderRadius: 16, border: `4px solid ${C.bad}`}}>
              {b}
            </span>
          </Reveal>
        ))}
      </div>

      <Takeaway at={c.less}>Often the best decision: collect less data</Takeaway>
    </Scene>
  );
};
