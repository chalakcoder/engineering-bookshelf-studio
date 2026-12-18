import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Box, M, S9, T, Tag, cues, pulse} from './kit';

const Dial: React.FC<{angle: number; col: string}> = ({angle, col}) => (
  <svg width={220} height={220} viewBox="-110 -110 220 220">
    <circle r={100} fill={C.card} stroke={col} strokeWidth={6} />
    {Array.from({length: 12}).map((_, i) => {
      const t = (i / 12) * Math.PI * 2;
      return <line key={i} x1={Math.sin(t) * 82} y1={-Math.cos(t) * 82} x2={Math.sin(t) * 94} y2={-Math.cos(t) * 94} stroke={C.muted} strokeWidth={4} />;
    })}
    <line x1={0} y1={0} x2={Math.sin(angle) * 78} y2={-Math.cos(angle) * 78} stroke={col} strokeWidth={8} strokeLinecap="round" />
    <circle r={10} fill={col} />
  </svg>
);

const DRIFT = [
  {t: 'resync every 30 s', v: '6 ms', w: 0.08},
  {t: 'resync every hour', v: '0.7 s', w: 0.42},
  {t: 'resync once a day', v: '17 s', w: 1},
];

export const S05Clocks: React.FC = () => {
  const c = cues(5);
  const f = useCurrentFrame();
  // wall clock ticks, but NTP periodically yanks it backwards
  const jumps = f > c.wall + 120 ? 1 + Math.floor((f - c.wall - 120) / 240) : 0;
  const wallSec = 7 + Math.floor(f / 30) - jumps * 3;
  const sinceJump = f > c.wall + 120 ? (f - c.wall - 120) % 240 : 999;
  const jumpS = sinceJump < 60 ? 1 - sinceJump / 60 : 0;
  const monoT = Math.max(0, (f - c.mono) / 30);
  return (
    <S9 n={5} kicker="Hazard 2" title="Two kinds of clocks">
      <Box x={120} y={300} w={820} h={380} at={c.two} hot={c.wall} next={c.mono} color={jumpS > 0 ? C.bad : C.amber} seed={0}>
        <T color={C.amber}>Time-of-day</T>
        <M style={{marginTop: 4}}>“when?” · wall clock</M>
        <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 14}}>
          <Dial angle={(wallSec / 60) * Math.PI * 2} col={jumpS > 0 ? C.bad : C.amber} />
          <div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 64, color: C.ink, transform: `translateX(${jumpS * -18}px)`}}>
              10:42:{String(((wallSec % 60) + 60) % 60).padStart(2, '0')}
            </div>
            <div style={{marginTop: 14, opacity: prog(f, c.wall + 110)}}>
              <Tag color={C.bad} size={34} style={{transform: `scale(${1 + jumpS * 0.12})`}}>
                NTP ⟲ jumps back
              </Tag>
            </div>
          </div>
        </div>
      </Box>

      <Box x={980} y={300} w={820} h={380} at={c.mono} next={c.drift} color={C.good} seed={1}>
        <T color={C.good}>Monotonic</T>
        <M style={{marginTop: 4}}>“how long?” · durations</M>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 64, color: C.ink, marginTop: 30}}>
          elapsed {monoT.toFixed(1)} s
        </div>
        <svg width={740} height={70} style={{marginTop: 18}}>
          <line x1={10} y1={35} x2={720} y2={35} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
          <line x1={10} y1={35} x2={10 + 700 * ((monoT % 6) / 6)} y2={35} stroke={C.good} strokeWidth={8} strokeLinecap="round" />
          <polygon points={`${20 + 700 * ((monoT % 6) / 6)},35 ${700 * ((monoT % 6) / 6)},18 ${700 * ((monoT % 6) / 6)},52`} fill={C.good} />
        </svg>
        <M color={C.good} style={{marginTop: 4}}>only forward → use for timeouts</M>
      </Box>

      <Box x={120} y={720} w={1100} h={250} at={c.drift} next={c.silent} color={C.blue} seed={2}>
        <M color={C.blue}>QUARTZ DRIFT · 200 PPM WORST CASE</M>
        {DRIFT.map((d, i) => {
          const p = prog(f, c.drift + 20 + i * 35, 30);
          const s = spot(f, c.drift + 20 + i * 35, 0.1);
          return (
            <div key={d.t} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 10, height: 48}}>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, width: 360, color: C.ink}}>{d.t}</div>
              <div style={{width: 480 * d.w * p, height: 30, borderRadius: 8, backgroundColor: i === 2 ? C.bad : C.blue, transform: `scaleY(${1 + s * 0.3})`}} />
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: i === 2 ? C.bad : C.ink, opacity: p}}>{d.v}</div>
            </div>
          );
        })}
      </Box>

      <Box x={1260} y={720} w={540} h={250} at={c.silent} color={C.bad} bg={C.badSoft} seed={3}>
        <T color={C.bad} style={{opacity: 0.7 + 0.3 * pulse(f, 12)}}>
          Silent failure
        </T>
        <B style={{marginTop: 12}}>no crash, just quiet data loss</B>
      </Box>
    </S9>
  );
};
