import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, M, Overlay, Person, S14, T, cues, pulse} from './kit';

export const S09Right: React.FC = () => {
  const c = cues(9);
  const f = useCurrentFrame();
  const px = 960;
  const py = 540;
  const share = [
    {t: 'Researchers', y: 340, at: c.doctors},
    {t: 'Close friends', y: 560, at: c.doctors + 60},
  ];
  const hide = [
    {t: 'Employer', y: 340, at: c.employer},
    {t: 'Insurer', y: 560, at: c.employer + 35},
  ];
  const moveP = prog(f, c.moved + 20, 40);
  const knobX = interpolate(moveP, [0, 1], [250, 770]);
  return (
    <S14 n={9} kicker="Privacy" title="Privacy is a decision right">
      <div style={{position: 'absolute', left: 660, top: 290, width: 600, textAlign: 'center'}}>
        <Chip at={0} color={C.ink} size={36}>
          privacy ≠ secrecy
        </Chip>
      </div>
      {/* patient */}
      <div style={{position: 'absolute', left: px - 220, top: py - 130, width: 440, textAlign: 'center', opacity: prog(f, c.patient, 16)}}>
        <svg width={220} height={190} viewBox="-110 -110 220 190" style={{display: 'block', margin: '0 auto'}}>
          <circle cx={0} cy={-10} r={90 + 4 * pulse(f, 14)} fill={C.blueSoft} stroke={C.blue} strokeWidth={4 + spot(f, c.patient, 0) * 4} />
          <Person x={0} y={0} s={2} color={C.blue} />
        </svg>
        <M color={C.blue} size={32}>
          patient · rare illness
        </M>
      </div>
      <Overlay>
        {share.map((s, i) => (
          <g key={s.t} opacity={prog(f, s.at, 16)}>
            <line x1={px - 110} y1={py - 30} x2={540} y2={s.y + 55} stroke={C.good} strokeWidth={5} />
            {[0, 0.5].map((k) => {
              const t = ((f - s.at) / 60 + k + i * 0.25) % 1;
              return <circle key={k} cx={px - 110 + (540 - (px - 110)) * t} cy={py - 30 + (s.y + 55 - (py - 30)) * t} r={9} fill={C.good} />;
            })}
          </g>
        ))}
        {hide.map((s) => (
          <g key={s.t} opacity={prog(f, s.at, 16)}>
            <line x1={px + 110} y1={py - 30} x2={1380} y2={s.y + 55} stroke={C.bad} strokeWidth={5} strokeDasharray="12 10" />
            <circle cx={(px + 110 + 1380) / 2} cy={(py - 30 + s.y + 55) / 2} r={24} fill="#fff" stroke={C.bad} strokeWidth={4} />
            <text x={(px + 110 + 1380) / 2} y={(py - 30 + s.y + 55) / 2 + 11} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={30} fill={C.bad}>
              ✗
            </text>
          </g>
        ))}
      </Overlay>
      {share.map((s, i) => (
        <Box key={s.t} x={140} y={s.y} w={400} h={110} at={s.at} next={c.employer} color={C.good} seed={i} dy={0} style={{padding: '12px 22px'}}>
          <T color={C.good}>{s.t}</T>
          <M>tell them ✓</M>
        </Box>
      ))}
      {hide.map((s, i) => (
        <Box key={s.t} x={1380} y={s.y} w={400} h={110} at={s.at} next={c.right} color={C.bad} seed={i + 2} dy={0} style={{padding: '12px 22px'}}>
          <T color={C.bad}>{s.t}</T>
          <M>keep private</M>
        </Box>
      ))}

      {/* who decides */}
      <Box x={120} y={740} w={1000} h={240} at={c.right} color={moveP > 0.5 ? C.bad : C.good} seed={4}>
        <M>WHO DECIDES WHAT, TO WHOM?</M>
        <svg width={950} height={170} viewBox="0 0 950 170">
          <line x1={250} y1={85} x2={800} y2={85} stroke={C.line} strokeWidth={10} strokeLinecap="round" />
          <Person x={150} y={95} s={1.4} color={C.good} />
          <text x={150} y={160} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good}>
            person
          </text>
          <g transform="translate(870 40)">
            <rect x={-50} y={0} width={100} height={90} fill={C.ink} rx={6} />
            {[0, 1, 2].map((r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={-34 + k * 42} y={12 + r * 26} width={26} height={16} fill="#FFB938" opacity={0.7} />))}
          </g>
          <text x={870} y={160} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.ink}>
            company
          </text>
          <g transform={`translate(${knobX} 85)`}>
            <circle r={34 + 3 * pulse(f, 10)} fill={moveP > 0.5 ? C.bad : C.good} />
            <line x1={0} y1={0} x2={0} y2={-24} stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`rotate(${f * 2})`} />
          </g>
          <text x={525} y={40} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={prog(f, c.moved + 50)}>
            surveillance moves the dial
          </text>
        </svg>
      </Box>

      {/* privacy settings */}
      <Box x={1160} y={740} w={640} h={240} at={c.settings} color={C.amber} seed={5}>
        <M color={C.amber}>PRIVACY SETTINGS</M>
        {[
          {t: 'hidden from other users', ok: true},
          {t: 'hidden from the company', ok: false},
        ].map((r, i) => {
          const at = c.settings + 20 + i * 70;
          return (
            <div key={r.t} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 16, opacity: prog(f, at, 12), transform: `translateX(${drift(f, i, 3)}px) scale(${1 + spot(f, at, 0) * 0.05})`, transformOrigin: 'left center'}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: r.ok ? C.good : C.bad, width: 40}}>{r.ok ? '✓' : '✗'}</div>
              <div style={{fontSize: 38, fontWeight: 600, color: r.ok ? C.ink : C.bad}}>{r.t}</div>
            </div>
          );
        })}
      </Box>
    </S14>
  );
};
