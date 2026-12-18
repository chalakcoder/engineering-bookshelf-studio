import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, Scene, prog, sceneTiming, useP} from '../common';

const files = [
  {t: 'logs', x: 70, y: 210},
  {t: 'img', x: 290, y: 170},
  {t: 'json', x: 160, y: 330},
  {t: 'sensor', x: 370, y: 300},
];

const Step: React.FC<{letter: string; word: string; color: string; hi?: boolean}> = ({letter, word, color, hi}) => (
  <div
    style={{
      width: 230,
      height: 120,
      borderRadius: 20,
      backgroundColor: hi ? color : '#fff',
      color: hi ? '#fff' : color,
      border: `4px solid ${color}`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, lineHeight: 1}}>{letter}</div>
    <div style={{fontFamily: MONO, fontSize: 28}}>{word}</div>
  </div>
);

const Arrow: React.FC = () => <div style={{fontFamily: HEAD, fontSize: 54, color: C.muted, margin: '0 14px'}}>→</div>;

export const S05LakeEtl: React.FC = () => {
  const c = sceneTiming(5).cues;
  const frame = useCurrentFrame();
  const lakeP = useP(c.lakeDef, 24);
  return (
    <Scene n={5} kicker="Lakes · ETL · ELT" title="Raw lake, tidy warehouse">
      {/* Lake */}
      <Reveal at={c.lake} style={{position: 'absolute', left: 120, top: 320, width: 620}}>
        <Card style={{height: 640, padding: 36, position: 'relative', overflow: 'hidden'}}>
          <div style={{fontFamily: HEAD, fontSize: 60, fontWeight: 700}}>Data lake</div>
          <div style={{fontSize: 38, color: C.muted, marginTop: 6}}>files in cheap object storage · no schema</div>
          <svg width={548} height={440} viewBox="0 0 548 440" style={{position: 'absolute', left: 36, bottom: 20}}>
            <path d={`M 0 ${160 + (1 - lakeP) * 280} Q 137 ${140 + (1 - lakeP) * 280} 274 ${160 + (1 - lakeP) * 280} T 548 ${160 + (1 - lakeP) * 280} L 548 440 L 0 440 Z`} fill={C.blueSoft} />
            {files.map((f, i) => {
              const bob = Math.sin((frame + i * 20) / 14) * 8;
              const op = prog(frame, c.lake + 12 + i * 8, 14);
              return (
                <g key={f.t} transform={`translate(${f.x} ${f.y + bob})`} opacity={op}>
                  <rect width={140} height={86} rx={14} fill="#fff" stroke={C.blue} strokeWidth={4} />
                  <text x={70} y={56} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={600} fill={C.blue}>
                    {f.t}
                  </text>
                </g>
              );
            })}
          </svg>
        </Card>
      </Reveal>

      {/* Pipelines */}
      <div style={{position: 'absolute', left: 820, top: 320, width: 1000}}>
        <Reveal at={c.etl}>
          <div style={{fontFamily: MONO, fontSize: 34, color: C.muted, marginBottom: 12}}>ETL · transform before loading</div>
          <div style={{display: 'flex', alignItems: 'center'}}>
            <Step letter="E" word="extract" color={C.blue} />
            <Arrow />
            <Step letter="T" word="transform" color={C.blue} hi />
            <Arrow />
            <Step letter="L" word="load" color={C.blue} />
          </div>
        </Reveal>
        <Reveal at={c.elt} style={{marginTop: 46}}>
          <div style={{fontFamily: MONO, fontSize: 34, color: C.muted, marginBottom: 12}}>ELT · load raw, transform in warehouse</div>
          <div style={{display: 'flex', alignItems: 'center'}}>
            <Step letter="E" word="extract" color={C.amber} />
            <Arrow />
            <Step letter="L" word="load" color={C.amber} />
            <Arrow />
            <div style={{padding: 10, borderRadius: 26, border: `4px dashed ${C.amber}`}}>
              <Step letter="T" word="in warehouse" color={C.amber} hi />
            </div>
          </div>
        </Reveal>
        <Reveal at={c.reverse} style={{marginTop: 46}}>
          <Card style={{padding: '28px 34px', display: 'flex', alignItems: 'center', gap: 26, borderColor: C.good}}>
            <div style={{fontFamily: HEAD, fontSize: 60, color: C.good, fontWeight: 700}}>↩</div>
            <div>
              <div style={{fontFamily: HEAD, fontSize: 52, fontWeight: 700}}>Reverse ETL</div>
              <div style={{fontSize: 38, color: C.muted}}>results flow back into the product</div>
            </div>
          </Card>
        </Reveal>
      </div>
    </Scene>
  );
};
