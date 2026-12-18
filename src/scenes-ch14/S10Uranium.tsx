import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Box, M, Overlay, S14, T, cues, pulse} from './kit';

/** Radiation trefoil. */
const Trefoil: React.FC<{r: number; col: string; rot: number}> = ({r, col, rot}) => (
  <g transform={`rotate(${rot})`}>
    {[0, 120, 240].map((d) => {
      const a0 = ((d - 30 - 90) * Math.PI) / 180;
      const a1 = ((d + 30 - 90) * Math.PI) / 180;
      const ri = r * 0.28;
      return (
        <path
          key={d}
          d={`M ${ri * Math.cos(a0)} ${ri * Math.sin(a0)} L ${r * Math.cos(a0)} ${r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)} L ${ri * Math.cos(a1)} ${ri * Math.sin(a1)} A ${ri} ${ri} 0 0 0 ${ri * Math.cos(a0)} ${ri * Math.sin(a0)} Z`}
          fill={col}
        />
      );
    })}
    <circle r={r * 0.18} fill={col} />
  </g>
);

export const S10Uranium: React.FC = () => {
  const c = cues(10);
  const f = useCurrentFrame();
  const uP = prog(f, c.uranium, 20);
  const dbx = 1250;
  const dby = 530;
  const threats = [
    {t: 'Hackers', s: 'breaches', x: 700, y: 300, at: c.hack, col: C.bad},
    {t: 'Insiders', s: 'inside leaks', x: 1460, y: 300, at: c.insider, col: C.amber},
    {t: 'New owners', s: 'data gets sold', x: 1460, y: 650, at: c.insider + 60, col: C.amber},
    {t: 'Future govt', s: 'may be hostile', x: 700, y: 650, at: c.govt, col: C.bad},
  ];
  return (
    <S14 n={10} kicker="Data as assets and power" title="Not oil. Uranium.">
      <Box x={120} y={290} w={520} h={690} at={0} color={uP > 0.5 ? C.amber : C.ink} seed={0} style={{textAlign: 'center'}}>
        <M>DATA IS LIKE…</M>
        <svg width={470} height={420} viewBox="-235 -210 470 420">
          {/* oil barrel */}
          <g opacity={1 - uP * 0.75} transform={`translate(${-uP * 120} ${-uP * 110}) scale(${1 - uP * 0.5})`}>
            <rect x={-80} y={-110} width={160} height={210} rx={18} fill={C.ink} />
            <line x1={-80} y1={-40} x2={80} y2={-40} stroke="#fff" strokeWidth={6} />
            <line x1={-80} y1={30} x2={80} y2={30} stroke="#fff" strokeWidth={6} />
            <text x={0} y={10} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={46} fill="#fff">
              OIL
            </text>
            <line x1={-100} y1={-120} x2={100} y2={110} stroke={C.bad} strokeWidth={14 * prog(f, c.uranium, 12)} strokeLinecap="round" />
          </g>
          {/* uranium */}
          <g opacity={uP} transform={`translate(${uP * 40} ${uP * 40}) scale(${0.6 + uP * 0.4})`}>
            <circle r={150 + 10 * pulse(f, 10)} fill={C.amberSoft} stroke={C.amber} strokeWidth={6} />
            <Trefoil r={120} col={C.amber} rot={f * 0.4} />
          </g>
        </svg>
        <T color={C.amber} size={56} style={{opacity: uP}}>
          Uranium
        </T>
        <B style={{marginTop: 8, opacity: prog(f, c.uranium + 40)}}>
          <span style={{color: C.good, fontWeight: 700}}>valuable</span> and <span style={{color: C.bad, fontWeight: 700}}>dangerous</span>
        </B>
      </Box>

      {/* who else wants it */}
      <Overlay>
        <g opacity={prog(f, c.who, 16)} transform={`translate(${dbx} ${dby}) scale(${1 + spot(f, c.who, 0) * 0.06})`}>
          <ellipse cx={0} cy={-90} rx={130} ry={34} fill={C.blueSoft} stroke={C.blue} strokeWidth={5} />
          <path d="M -130 -90 V 90 A 130 34 0 0 0 130 90 V -90" fill={C.blueSoft} stroke={C.blue} strokeWidth={5} />
          <text x={0} y={0} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue}>
            your users'
          </text>
          <text x={0} y={44} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue}>
            data
          </text>
        </g>
        {threats.map((t, i) => {
          const left = t.x < dbx;
          const tx = left ? t.x + 348 : t.x - 8;
          const ty = t.y + 55;
          const ex = left ? dbx - 150 : dbx + 150;
          const ey = dby + (ty - dby) * 0.35;
          const p = prog(f, t.at + 10, 20);
          const k = ((f - t.at) / 50 + i * 0.3) % 1;
          return (
            <g key={t.t} opacity={p}>
              <line x1={tx} y1={ty} x2={ex} y2={ey} stroke={t.col} strokeWidth={5} strokeDasharray="12 10" />
              {f > t.at + 20 && <circle cx={tx + (ex - tx) * k} cy={ty + (ey - ty) * k} r={9} fill={t.col} />}
            </g>
          );
        })}
      </Overlay>
      {threats.map((t, i) => (
        <Box key={t.t} x={t.x} y={t.y} w={340} h={110} at={t.at} next={threats[i + 1]?.at ?? c.power} color={t.col} seed={i + 1} dy={0} style={{padding: '10px 20px'}}>
          <T color={t.col}>{t.t}</T>
          <M>{t.s}</M>
        </Box>
      ))}

      {/* power */}
      <div style={{position: 'absolute', left: 700, top: 830, width: 1100, height: 150, boxSizing: 'border-box', borderRadius: 24, backgroundColor: C.ink, color: '#fff', display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px', opacity: prog(f, c.power, 16), transform: `translateY(${(1 - prog(f, c.power, 16)) * 30}px)`}}>
        <svg width={120} height={80} viewBox="-60 -40 120 80">
          <path d="M -56 0 Q 0 -44 56 0 Q 0 44 -56 0 Z" fill="none" stroke="#FFB938" strokeWidth={6} />
          <circle cx={14 * Math.sin(f / 16)} cy={0} r={18} fill="#FFB938" />
        </svg>
        <div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>Watch others, stay unseen</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#FFB938', marginTop: 4}}>= power. Collect with that in mind.</div>
        </div>
      </div>
    </S14>
  );
};
