import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {B, Box, M, S14, T, cues, pulse} from './kit';

export const S11Pollution: React.FC = () => {
  const c = cues(11);
  const f = useCurrentFrame();
  const clean = prog(f, c.laws + 20, 60);
  const tug = Math.sin((f - c.tension) / 22) * 7;
  const rows = 6;
  const keep = [0, 3];
  return (
    <S14 n={11} kicker="History and regulation" title="The pollution of the information age">
      {/* industrial age */}
      <Box x={120} y={290} w={820} h={320} at={0} next={c.data} color={C.ink} seed={0}>
        <M>INDUSTRIAL AGE</M>
        <div style={{display: 'flex', gap: 20, alignItems: 'flex-start'}}>
          <svg width={360} height={240} viewBox="0 0 360 240">
            <polygon points="20,230 20,140 90,100 90,140 160,100 160,140 230,100 230,230" fill={C.ink} />
            <rect x={250} y={80} width={40} height={150} fill={C.ink} />
            {Array.from({length: 6}).map((_, i) => {
              const t = ((f / 70 + i / 6) % 1);
              const r = 12 + t * 22;
              return <circle key={i} cx={270 + t * 50 + Math.sin(t * 6 + i) * 8} cy={70 - t * 40} r={r} fill="#7A7F8C" opacity={(1 - t) * (0.85 - clean * 0.55)} />;
            })}
            <rect x={40} y={170} width={30} height={30} fill="#FFB938" opacity={0.6 + 0.4 * pulse(f, 12)} />
            <rect x={110} y={170} width={30} height={30} fill="#FFB938" opacity={0.6 + 0.4 * pulse(f + 20, 12)} />
          </svg>
          <div style={{flex: 1, paddingTop: 10}}>
            <B color={C.bad} style={{fontWeight: 700, opacity: prog(f, 40)}}>smoke · poisoned rivers · child labour</B>
            <div style={{marginTop: 18, opacity: prog(f, c.laws), transform: `scale(${1 + spot(f, c.laws, 0) * 0.05})`, transformOrigin: 'left center'}}>
              <T color={C.good}>then: laws</T>
              <M style={{marginTop: 6}}>no going back</M>
            </div>
          </div>
        </div>
      </Box>

      {/* information age */}
      <Box x={980} y={290} w={820} h={320} at={c.data} next={c.tension} color={C.bad} seed={1}>
        <M color={C.bad}>INFORMATION AGE</M>
        <div style={{display: 'flex', gap: 20, alignItems: 'flex-start'}}>
          <svg width={360} height={240} viewBox="0 0 360 240">
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x={30} y={40 + i * 46} width={170} height={38} rx={6} fill={C.ink} />
                <circle cx={176} cy={59 + i * 46} r={6} fill={C.good} opacity={pulse(f + i * 15, 5)} />
              </g>
            ))}
            {Array.from({length: 10}).map((_, i) => {
              const t = ((f - c.data) / 80 + i / 10) % 1;
              return <rect key={i} x={205 + t * 140} y={60 + ((i * 37) % 150) + Math.sin(t * 5 + i) * 12} width={14} height={14} rx={3} fill={C.bad} opacity={(1 - t) * 0.9} />;
            })}
          </svg>
          <div style={{flex: 1, paddingTop: 10}}>
            <T color={C.bad}>data = pollution</T>
            <B style={{marginTop: 8}} color={C.muted}>piles up, leaks, gets misused</B>
            <M color={C.ink} style={{marginTop: 14, opacity: prog(f, c.data + 50)}}>
              the fix? our job
            </M>
          </div>
        </div>
      </Box>

      {/* the tension */}
      <Box x={120} y={650} w={820} h={330} at={c.tension} next={c.purge} color={C.amber} seed={2}>
        <M color={C.amber}>THE BUILT-IN TENSION</M>
        <svg width={770} height={250} viewBox="0 0 770 250">
          <polygon points="385,170 355,230 415,230" fill={C.ink} />
          <g transform={`rotate(${tug} 385 170)`}>
            <rect x={40} y={162} width={690} height={14} rx={7} fill={C.ink} />
            <g opacity={prog(f, c.tension + 10)}>
              <rect x={50} y={40} width={300} height={118} rx={16} fill={C.goodSoft} stroke={C.good} strokeWidth={4} />
              <text x={200} y={88} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={44} fill={C.good}>GDPR</text>
              <text x={200} y={132} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.ink}>stated purpose</text>
            </g>
            <g opacity={prog(f, c.tension + 120)}>
              <rect x={420} y={40} width={300} height={118} rx={16} fill={C.badSoft} stroke={C.bad} strokeWidth={4} />
              <text x={570} y={88} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={44} fill={C.bad}>Big data</text>
              <text x={570} y={132} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.ink}>collect it all</text>
            </g>
          </g>
        </svg>
      </Box>

      {/* purge */}
      <Box x={980} y={650} w={820} h={330} at={c.purge} color={C.good} seed={3}>
        <M color={C.good}>WHAT YOU CAN DO TODAY</M>
        <div style={{display: 'flex', gap: 26, alignItems: 'flex-start', marginTop: 8}}>
          <svg width={330} height={240} viewBox="0 0 330 240">
            {Array.from({length: rows}).map((_, i) => {
              const goneAt = c.purge + 30 + i * 12;
              const gone = !keep.includes(i) && f >= goneAt;
              const g = gone ? prog(f, goneAt, 14) : 0;
              return <rect key={i} x={10 + g * 200} y={10 + i * 38} width={220} height={28} rx={8} fill={gone ? C.bad : C.blue} opacity={(1 - g) * 0.85 + (gone ? 0 : 0.15)} />;
            })}
            {/* bin */}
            <g transform="translate(280 120)">
              <rect x={-30} y={-20} width={60} height={80} rx={8} fill="none" stroke={C.ink} strokeWidth={5} />
              <line x1={-40} y1={-26} x2={40} y2={-26} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
            </g>
            {/* bounced attack */}
            {f >= c.leak && (
              (() => {
                const t = ((f - c.leak) % 70) / 70;
                const x = t < 0.5 ? interpolate(t, [0, 0.5], [0, 120]) : interpolate(t, [0.5, 1], [120, 20]);
                const y = 200 + (t < 0.5 ? 0 : (t - 0.5) * 60);
                return (
                  <g>
                    <circle cx={x} cy={y} r={11} fill={C.bad} />
                    <text x={150} y={232} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad}>
                      ✗ nothing
                    </text>
                  </g>
                );
              })()
            )}
          </svg>
          <div style={{flex: 1}}>
            <T color={C.good}>Collect less</T>
            <T color={C.good} style={{marginTop: 10, opacity: prog(f, c.purge + 60)}}>Delete sooner</T>
            <B style={{marginTop: 18, fontWeight: 700, opacity: prog(f, c.leak), transform: `translateY(${drift(f, 1, 3)}px) scale(${1 + spot(f, c.leak, 0) * 0.05})`, transformOrigin: 'left center'}}>
              Data you don't hold can't leak.
            </B>
          </div>
        </div>
      </Box>
    </S14>
  );
};
