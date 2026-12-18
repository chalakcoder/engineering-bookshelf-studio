import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {B, Box, M, Person, S14, Stamp, T, cues, pulse} from './kit';

export const S03Predict: React.FC = () => {
  const c = cues(3);
  const f = useCurrentFrame();
  const stakes = [
    {at: 0, t: 'Rain tomorrow?', s: 'nobody is judged', lvl: 0.12, col: C.good, icon: '☂'},
    {at: c.loan, t: 'Loan approved?', s: 'your money', lvl: 0.6, col: C.amber, icon: '₹'},
    {at: c.loan + 75, t: 'Bail granted?', s: 'your freedom', lvl: 0.95, col: C.bad, icon: '⚖'},
  ];
  // seesaw: heavy side = bad loan
  const tilt = 14 * prog(f, c.cost + 30, 30) + Math.sin(f / 30) * 1.2;
  const doors = [
    {t: 'Job', x: 90, y: 100},
    {t: 'Flat', x: 90, y: 250},
    {t: 'Insurance', x: 642, y: 100},
    {t: 'Travel', x: 642, y: 250},
  ];
  const label = c.doors + 210;
  return (
    <S14 n={3} kicker="Predictive analytics" title="When predictions are about people">
      {stakes.map((x, i) => (
        <Box key={x.t} x={120 + i * 570} y={290} w={540} h={230} at={x.at} next={i === 2 ? c.cost : stakes[i + 1].at} color={x.col} seed={i}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{fontSize: 54, color: x.col, width: 60, textAlign: 'center'}}>{x.icon}</div>
            <T>{x.t}</T>
          </div>
          <B color={C.muted} style={{marginTop: 8}}>{x.s}</B>
          <div style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 14}}>
            <M>STAKES</M>
            <div style={{flex: 1, height: 22, borderRadius: 11, backgroundColor: C.line, overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${x.lvl * prog(f, x.at + 15, 30) * 100}%`, backgroundColor: x.col, opacity: 0.6 + 0.4 * pulse(f, 14 + i * 3)}} />
            </div>
          </div>
        </Box>
      ))}

      {/* asymmetric costs */}
      <Box x={120} y={570} w={700} h={410} at={c.cost} next={c.prison} color={C.ink} seed={3}>
        <M>THE BANK'S MATHS</M>
        <svg width={650} height={250} viewBox="0 0 650 250" style={{marginTop: 4}}>
          <polygon points="325,150 300,200 350,200" fill={C.ink} />
          <g transform={`rotate(${-tilt} 325 150)`}>
            <rect x={45} y={144} width={560} height={12} rx={6} fill={C.ink} />
            <rect x={470} y={104} width={110} height={40} rx={8} fill={C.amberSoft} stroke={C.amber} strokeWidth={4} />
            <text x={525} y={134} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.amber}>₹</text>
            <rect x={60} y={44} width={180} height={100} rx={10} fill={C.badSoft} stroke={C.bad} strokeWidth={4} />
            <text x={150} y={110} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={38} fill={C.bad}>₹₹₹₹</text>
          </g>
          <text x={120} y={240} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={prog(f, c.cost + 20)}>bad loan</text>
          <text x={530} y={240} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.amber} opacity={prog(f, c.cost + 60)}>lost customer</text>
        </svg>
        <div style={{marginTop: 18, fontFamily: HEAD, fontWeight: 700, fontSize: 48, opacity: prog(f, c.no, 14), transform: `scale(${1 + spot(f, c.no, 0.1) * 0.06})`, transformOrigin: 'left center'}}>
          In doubt? <span style={{color: C.bad}}>Say NO.</span>
        </div>
      </Box>

      {/* algorithmic prison */}
      <Box x={860} y={570} w={940} h={410} at={c.prison} color={f >= c.doors ? C.bad : C.ink} seed={4} style={{padding: 0}}>
        <svg width={932} height={402} viewBox="0 0 932 402">
          {doors.map((d, i) => {
            const shut = c.doors + i * 22;
            const closed = f >= shut;
            return (
              <g key={d.t} opacity={prog(f, c.prison + 10 + i * 8, 14)} transform={`translate(0 ${drift(f, i, 3)})`}>
                <rect x={d.x} y={d.y} width={200} height={100} rx={14} fill={closed ? C.badSoft : C.goodSoft} stroke={closed ? C.bad : C.good} strokeWidth={4 + spot(f, shut, 0) * 4} />
                <text x={d.x + 100} y={d.y + 42} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={closed ? C.bad : C.good}>
                  {d.t}
                </text>
                <text x={d.x + 100} y={d.y + 84} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill={closed ? C.bad : C.good}>
                  {closed ? 'closed' : 'open'}
                </text>
              </g>
            );
          })}
          {/* bars */}
          {f >= c.doors + 90 &&
            [0, 1, 2, 3, 4].map((k) => (
              <line key={k} x1={360 + k * 50} y1={100} x2={360 + k * 50} y2={100 + 245 * prog(f, c.doors + 90 + k * 6, 14)} stroke={C.ink} strokeWidth={8} strokeLinecap="round" opacity={0.75} />
            ))}
          <Person x={466} y={225} s={2} color={C.ink} />
          <g opacity={prog(f, c.prison + 25, 12)} transform={`translate(466 310) scale(${1 + spot(f, c.prison + 25, 0) * 0.2 + 0.03 * pulse(f, 10)})`}>
            <rect x={-80} y={-26} width={160} height={52} rx={12} fill={C.bad} />
            <text x={0} y={12} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={32} fill="#fff">
              RISKY
            </text>
          </g>
          <text x={466} y={388} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={prog(f, c.doors + 120)}>
            no proof · no appeal
          </text>
        </svg>
        {f >= label && (
          <Stamp at={label} size={40} rot={-2} style={{left: 250, top: 14}}>
            ALGORITHMIC PRISON
          </Stamp>
        )}
      </Box>
    </S14>
  );
};
