import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, Reveal, prog} from '../common';
import {Label, Mono, S2, cues, rnd} from './kit';

const Disk: React.FC<{bad: boolean}> = ({bad}) => (
  <svg width={70} height={70} viewBox="0 0 70 70">
    <rect x={4} y={4} width={62} height={62} rx={12} fill={bad ? C.badSoft : '#fff'} stroke={bad ? C.bad : C.ink} strokeWidth={4} />
    <circle cx={35} cy={35} r={16} fill="none" stroke={bad ? C.bad : C.ink} strokeWidth={4} />
    {bad ? <path d="M18 18 L52 52 M52 18 L18 52" stroke={C.bad} strokeWidth={5} /> : null}
  </svg>
);

const System: React.FC<{badDisk: boolean; down: boolean; title: string; sub: string; color: string; at: number}> = ({badDisk, down, title, sub, color, at}) => (
  <Reveal at={at}>
    <Card style={{padding: 28, width: 780, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30}}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 70px)', gap: 10}}>
        {[0, 1, 2, 3].map((i) => (
          <Disk key={i} bad={i === 1 && badDisk} />
        ))}
      </div>
      <div>
        <Mono color={color}>{title}</Mono>
        <Label size={40} style={{marginTop: 6}}>{sub}</Label>
        <div style={{marginTop: 12, fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: down ? C.bad : C.good}}>
          users see: {down ? 'DOWN ✗' : 'all fine ✓'}
        </div>
      </div>
    </Card>
  </Reveal>
);

export const S07Faults: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const corr = prog(frame, c.corr, 10);
  return (
    <S2 n={7} kicker="Reliability" title="Faults vs failures">
      <div style={{position: 'absolute', left: 120, top: 290, display: 'flex', gap: 40}}>
        <System at={c.fault} badDisk down={false} title="FAULT" sub="One part breaks" color={C.amber} />
        <System at={c.failure} badDisk down title="FAILURE" sub="The system stops serving" color={C.bad} />
      </div>
      <Reveal at={c.goal} style={{position: 'absolute', left: 120, top: 520}}>
        <Label size={44} color={C.blue}>Goal: tolerate faults so they never become failures</Label>
      </Reveal>
      <Reveal at={c.disks} style={{position: 'absolute', left: 120, top: 620, width: 760}}>
        <Card style={{padding: 30}}>
          <Mono>AT SCALE, FAULTS ARE ROUTINE</Mono>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, marginTop: 10, lineHeight: 1.2}}>
            10,000 disks × ~3.5% / year
            <br />
            <span style={{color: C.bad}}>≈ 1 dead disk every day</span>
          </div>
        </Card>
      </Reveal>
      <div style={{position: 'absolute', left: 940, top: 620, width: 860, display: 'flex', gap: 30}}>
        {(['indep', 'corr'] as const).map((k) => {
          const isCorr = k === 'corr';
          return (
            <Reveal key={k} at={c[k]}>
              <Card style={{padding: 26, width: 415, boxSizing: 'border-box'}}>
                <Mono size={26} color={isCorr ? C.bad : C.amber}>{isCorr ? 'SOFTWARE: CORRELATED' : 'HARDWARE: INDEPENDENT'}</Mono>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(8, 36px)', gap: 8, marginTop: 16}}>
                  {Array.from({length: 24}, (_, i) => {
                    const bad = isCorr ? corr > 0.5 : Math.floor(frame / 20 + i * 7) % 24 === 0 || rnd(i + Math.floor(frame / 25)) > 0.94;
                    return <div key={i} style={{width: 36, height: 36, borderRadius: 8, backgroundColor: bad ? C.bad : C.goodSoft, border: `3px solid ${bad ? C.bad : C.good}`}} />;
                  })}
                </div>
                <div style={{fontSize: 30, color: C.muted, marginTop: 14}}>{isCorr ? 'same bug, same moment' : 'scattered, one at a time'}</div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </S2>
  );
};
