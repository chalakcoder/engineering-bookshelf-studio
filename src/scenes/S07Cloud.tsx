import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, Scene, sceneTiming, useP} from '../common';

const W = 760;
const H = 360;
const PEAK = 60; // y of provisioned line

const curve = (fn: (x: number) => number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 96; i++) {
    const x = (i / 96) * W;
    pts.push(`${x.toFixed(1)},${fn(i / 96).toFixed(1)}`);
  }
  return pts;
};
const steady = curve((t) => 95 + Math.sin(t * Math.PI * 2) * 22 + Math.sin(t * 19) * 6);
const spiky = curve((t) => {
  const base = 300 - Math.sin(t * 7) * 10;
  const spike = Math.exp(-Math.pow((t - 0.55) / 0.04, 2)) * 240 + Math.exp(-Math.pow((t - 0.2) / 0.03, 2)) * 120;
  return base - spike;
});

const Chart: React.FC<{pts: string[]; at: number; color: string; label: string; verdict: string; vColor: string; vAt: number; peakAt: number}> = ({
  pts,
  at,
  color,
  label,
  verdict,
  vColor,
  vAt,
  peakAt,
}) => {
  const draw = useP(at, 45);
  const peak = useP(peakAt, 20);
  const fill = useP(at + 35, 25);
  const v = useP(vAt, 18);
  const line = `M ${pts.join(' L ')}`;
  const idle = `M 0 ${PEAK} L ${W} ${PEAK} L ${pts.slice().reverse().join(' L ')} Z`;
  return (
    <Card style={{padding: 30, width: 820}}>
      <div style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700}}>{label}</div>
      <svg width={W} height={H + 20} viewBox={`0 -10 ${W} ${H + 20}`} style={{marginTop: 10}}>
        <path d={idle} fill={C.amber} opacity={fill * 0.28} />
        <line x1={0} x2={W * peak} y1={PEAK} y2={PEAK} stroke={C.bad} strokeWidth={5} strokeDasharray="16 10" />
        <path d={line} fill="none" stroke={color} strokeWidth={7} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} strokeLinejoin="round" />
        <line x1={0} x2={W} y1={H} y2={H} stroke={C.line} strokeWidth={3} />
      </svg>
      <div style={{fontFamily: HEAD, fontSize: 48, fontWeight: 700, color: vColor, opacity: v, marginTop: 6}}>{verdict}</div>
    </Card>
  );
};

export const S07Cloud: React.FC = () => {
  const c = sceneTiming(7).cues;
  const frame = useCurrentFrame();
  const legend = interpolate(frame, [c.peak, c.peak + 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Scene n={7} kicker="Cloud vs self-hosting" title="Buy for the peak, or rent per use?">
      <div style={{position: 'absolute', left: 120, top: 280, display: 'flex', gap: 30, fontFamily: MONO, fontSize: 32, opacity: legend}}>
        <span style={{color: C.bad}}>- - - capacity you must own (peak)</span>
        <span style={{color: C.amber}}>■ idle hardware</span>
      </div>
      <div style={{position: 'absolute', left: 120, top: 340, display: 'flex', gap: 40}}>
        <Chart pts={steady} at={c.steady} peakAt={c.peak} color={C.good} label="Steady load" verdict="Owning is cheaper" vColor={C.good} vAt={c.steady + 70} />
        <Chart pts={spiky} at={c.spiky} peakAt={c.peak} color={C.blue} label="Spiky load (analytics)" verdict="Cloud: pay for what you use" vColor={C.blue} vAt={c.spiky + 80} />
      </div>
      <Reveal at={c.control} style={{position: 'absolute', left: 120, right: 120, bottom: 70, display: 'flex', gap: 24, alignItems: 'center'}}>
        <div style={{fontFamily: HEAD, fontSize: 44, fontWeight: 700}}>Cloud costs control:</div>
        {['can’t fix its bugs', 'can’t see inside', 'lock-in'].map((x) => (
          <span key={x} style={{fontSize: 40, fontWeight: 600, color: C.bad, backgroundColor: C.badSoft, padding: '8px 22px', borderRadius: 14}}>
            ✗ {x}
          </span>
        ))}
      </Reveal>
    </Scene>
  );
};
