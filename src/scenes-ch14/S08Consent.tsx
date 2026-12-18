import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, M, Person, S14, T, cues, pulse} from './kit';

export const S08Consent: React.FC = () => {
  const c = cues(8);
  const f = useCurrentFrame();
  const click = 95;
  const clicked = f >= click;
  const page = Math.min(42, 1 + Math.floor(Math.max(0, f - 20) / 2));
  const crackP = prog(f, c.cracks, 30);
  const gdpr = [
    {t: 'Freely given', s: 'no penalty to refuse'},
    {t: 'Specific', s: 'one stated purpose'},
    {t: 'Informed', s: 'plain language'},
    {t: 'Withdrawable', s: 'any time'},
  ];
  return (
    <S14 n={8} kicker="Consent and choice" title={'“But they agreed!”'}>
      {/* terms dialog */}
      <Box x={120} y={290} w={560} h={690} at={0} color={f >= c.cracks ? C.bad : C.ink} seed={0} style={{overflow: 'hidden'}}>
        <M>TERMS &amp; CONDITIONS</M>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6}}>page {page} of 42</div>
        <svg width={510} height={400} viewBox="0 0 510 400" style={{marginTop: 10}}>
          {Array.from({length: 14}).map((_, i) => {
            const y = ((i * 32 - f * (clicked ? 0.6 : 7)) % 448 + 448) % 448 - 20;
            return <rect key={i} x={0} y={y} width={300 + ((i * 97) % 200)} height={14} rx={7} fill={C.line} />;
          })}
          {/* crack */}
          <polyline
            points="60,0 140,90 110,150 230,230 200,300 320,400"
            fill="none"
            stroke={C.bad}
            strokeWidth={6}
            strokeDasharray={`${700 * crackP} 2000`}
            strokeLinejoin="round"
          />
          <polyline points="230,230 330,210 400,260" fill="none" stroke={C.bad} strokeWidth={5} strokeDasharray={`${260 * prog(f, c.cracks + 20, 20)} 2000`} />
        </svg>
        <div style={{position: 'relative', marginTop: 20}}>
          <div style={{height: 100, borderRadius: 50, backgroundColor: clicked ? C.good : C.blue, color: '#fff', fontFamily: HEAD, fontWeight: 700, fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - spot(f, click, 0, 14) * 0.06})`}}>
            I agree
          </div>
          <svg width={60} height={70} viewBox="0 0 30 35" style={{position: 'absolute', left: 420 + (1 - prog(f, click - 30, 28)) * 60, top: 50 + (1 - prog(f, click - 30, 28)) * -150, opacity: prog(f, 40)}}>
            <path d="M 2 2 L 2 28 L 9 21 L 14 32 L 19 30 L 14 19 L 24 19 Z" fill="#fff" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
          </svg>
        </div>
      </Box>

      {/* the cracks */}
      <Box x={740} y={290} w={340} h={330} at={c.informed} next={c.others} color={C.amber} seed={1} style={{textAlign: 'center', padding: '16px 14px'}}>
        <T color={C.amber}>Not informed</T>
        <svg width={300} height={160} viewBox="0 0 300 160" style={{marginTop: 8}}>
          <rect x={70} y={20} width={160} height={120} rx={16} fill={C.ink} />
          <text x={150} y={108} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={80} fill="#FFB938" opacity={0.6 + 0.4 * pulse(f, 10)}>
            ?
          </text>
        </svg>
        <M color={C.ink}>stored? derived?</M>
      </Box>
      <Box x={1100} y={290} w={340} h={330} at={c.others} next={c.forced} color={C.bad} seed={2} style={{textAlign: 'center', padding: '16px 14px'}}>
        <T color={C.bad}>Others' data</T>
        <svg width={300} height={160} viewBox="0 0 300 160" style={{marginTop: 8}}>
          <rect x={20} y={10} width={110} height={140} rx={14} fill={C.blueSoft} stroke={C.blue} strokeWidth={4} />
          <text x={75} y={88} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue}>
            you
          </text>
          {[0, 1, 2].map((i) => {
            const p = prog(f, c.others + 30 + i * 15, 12);
            const t = ((f - c.others) / 60 + i / 3) % 1;
            return (
              <g key={i} opacity={p}>
                <Person x={230} y={30 + i * 50} s={0.7} color={C.muted} />
                <text x={275} y={40 + i * 50} fontFamily={HEAD} fontWeight={700} fontSize={30} fill={C.bad}>
                  ✗
                </text>
                <circle cx={135 + 70 * t} cy={80} r={6} fill={C.bad} opacity={f > c.others + 30 ? 1 : 0} />
              </g>
            );
          })}
        </svg>
        <M color={C.ink}>never agreed</M>
      </Box>
      <Box x={1460} y={290} w={340} h={330} at={c.forced} next={c.gdpr} color={C.blue} seed={3} style={{textAlign: 'center', padding: '16px 14px'}}>
        <T color={C.blue}>No real choice</T>
        <svg width={300} height={160} viewBox="0 0 300 160" style={{marginTop: 8}}>
          <rect x={115} y={55} width={70} height={60} rx={14} fill={C.blue} />
          {Array.from({length: 6}).map((_, i) => {
            const ang = (i / 6) * Math.PI * 2;
            const x = 150 + 115 * Math.cos(ang);
            const y = 85 + 62 * Math.sin(ang);
            return (
              <g key={i} opacity={prog(f, c.forced + 15 + i * 6, 10)}>
                <line x1={x} y1={y} x2={150} y2={85} stroke={C.blue} strokeWidth={3} />
                <circle cx={x} cy={y} r={13} fill={i === 0 ? C.ink : C.blueSoft} stroke={C.blue} strokeWidth={3} />
              </g>
            );
          })}
        </svg>
        <M color={C.ink}>everyone's here</M>
      </Box>

      {/* GDPR */}
      <Box x={740} y={660} w={1060} h={320} at={c.gdpr} color={C.good} seed={4}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <M color={C.good}>GDPR · VALID CONSENT IS</M>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: prog(f, c.gdpr + 260, 14), transform: `scale(${1 + spot(f, c.gdpr + 260, 0) * 0.08})`}}>
            <div style={{width: 40, height: 40, borderRadius: 8, border: `4px solid ${C.bad}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 28, color: C.bad}}>✓</div>
            <M color={C.bad} style={{textDecoration: 'line-through'}}>pre-ticked</M>
            <M color={C.bad}>✗</M>
          </div>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 30px', marginTop: 16}}>
          {gdpr.map((g, i) => {
            const at = c.gdpr + 10 + i * 45;
            return (
              <div key={g.t} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: prog(f, at, 12), transform: `translateX(${drift(f, i, 3)}px) scale(${1 + spot(f, at, 0) * 0.05})`, transformOrigin: 'left center'}}>
                <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.good}}>✓</div>
                <div>
                  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>{g.t}</div>
                  <M>{g.s}</M>
                </div>
              </div>
            );
          })}
        </div>
      </Box>
    </S14>
  );
};
