import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {B, Box, M, Overlay, S14, T, Wire, cues, pulse} from './kit';

const rows = [
  {rel: 'A', pin: '5600X1', ip: '49.36.x', ok: false},
  {rel: 'B', pin: '5600X2', ip: '103.21.x', ok: true},
  {rel: 'A', pin: '5600X1', ip: '49.36.x', ok: false},
  {rel: 'B', pin: '5600X2', ip: '103.21.x', ok: true},
];

export const S04Bias: React.FC = () => {
  const c = cues(4);
  const f = useCurrentFrame();
  const biased = f >= c.bias;
  const dropped = f >= c.drop + 20;
  const proxyOn = f >= c.proxy;
  const colX = [40, 230, 470, 720];
  const colW = [170, 220, 230, 260];
  const heads = ['religion', 'pincode', 'IP', 'decision'];
  return (
    <S14 n={4} kicker="Bias in, bias out" title="Bias, hidden behind maths">
      {/* pipeline */}
      <Box x={120} y={290} w={460} h={180} at={0} color={biased ? C.bad : C.ink} seed={0}>
        <M>INPUT</M>
        <T style={{marginTop: 4}}>Past decisions</T>
        <B color={C.bad} style={{marginTop: 6, opacity: prog(f, c.bias)}}>biased humans</B>
      </Box>
      <Box x={700} y={290} w={460} h={180} at={30} color={C.blue} seed={1}>
        <M>MODEL</M>
        <T style={{marginTop: 4}}>Learns the rules</T>
        <B color={C.muted} style={{marginTop: 6}}>nobody writes them</B>
      </Box>
      <Box x={1280} y={290} w={520} h={180} at={c.bias + 40} color={C.bad} seed={2}>
        <M color={C.bad}>OUTPUT · AT SCALE</M>
        <svg width={470} height={100} style={{marginTop: 4}}>
          {Array.from({length: 24}).map((_, i) => {
            const on = f >= c.bias + 70 + i * 4;
            return <circle key={i} cx={20 + (i % 12) * 38} cy={28 + Math.floor(i / 12) * 44} r={14} fill={on ? (i % 3 === 0 ? C.bad : C.line) : C.line} opacity={on && i % 3 === 0 ? 0.65 + 0.35 * pulse(f, 9 + (i % 4)) : 1} />;
          })}
        </svg>
      </Box>
      <Overlay>
        <Wire x1={588} y1={380} x2={692} y2={380} at={20} color={biased ? C.bad : C.ink} flow period={40} />
        <Wire x1={1168} y1={380} x2={1272} y2={380} at={c.bias + 30} color={C.bad} flow period={40} />
      </Overlay>

      {/* the table */}
      <Box x={120} y={510} w={1040} h={470} at={c.drop - 20} color={proxyOn ? C.amber : C.ink} seed={3} style={{padding: 0}}>
        <svg width={1032} height={462} viewBox="0 0 1032 462">
          {heads.map((h, k) => {
            const isRel = k === 0;
            const isProxy = k === 1 || k === 2;
            const hot = isProxy && proxyOn;
            const ps = isProxy ? spot(f, c.proxy + (k - 1) * 30, 0.3) : 0;
            return (
              <g key={h} opacity={isRel && dropped ? 0.35 : 1}>
                {hot && <rect x={colX[k] - 10} y={16} width={colW[k]} height={430} rx={16} fill={C.amberSoft} stroke={C.amber} strokeWidth={4 + ps * 5} />}
                <text x={colX[k]} y={66} fontFamily={MONO} fontWeight={600} fontSize={32} fill={hot ? C.amber : C.muted}>
                  {h}
                </text>
              </g>
            );
          })}
          {rows.map((r, i) => {
            const y = 140 + i * 82;
            const dp = prog(f, c.proxy + 80 + i * 15, 12);
            return (
              <g key={i} transform={`translate(${drift(f, i, 2)} 0)`}>
                <line x1={20} y1={y + 26} x2={1010} y2={y + 26} stroke={C.line} strokeWidth={2} />
                <text x={colX[0]} y={y} fontFamily={MONO} fontWeight={600} fontSize={34} fill={C.ink} opacity={dropped ? 0.3 : 1}>
                  {dropped ? '—' : r.rel}
                </text>
                <text x={colX[1]} y={y} fontFamily={MONO} fontWeight={600} fontSize={34} fill={r.ok ? C.blue : C.bad}>
                  {r.pin}
                </text>
                <text x={colX[2]} y={y} fontFamily={MONO} fontWeight={600} fontSize={34} fill={r.ok ? C.blue : C.bad}>
                  {r.ip}
                </text>
                <g opacity={0.4 + 0.6 * dp}>
                  <rect x={colX[3]} y={y - 38} width={190} height={54} rx={12} fill={r.ok ? C.goodSoft : C.badSoft} stroke={r.ok ? C.good : C.bad} strokeWidth={3 + spot(f, c.proxy + 80 + i * 15, 0) * 4} />
                  <text x={colX[3] + 95} y={y - 1} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={32} fill={r.ok ? C.good : C.bad}>
                    {r.ok ? 'approve' : 'reject'}
                  </text>
                </g>
              </g>
            );
          })}
          {/* strike-through the deleted column */}
          <line x1={20} y1={50} x2={20 + 190 * prog(f, c.drop, 20)} y2={50} stroke={C.bad} strokeWidth={6} strokeLinecap="round" opacity={prog(f, c.drop)} />
        </svg>
      </Box>

      {/* laundering */}
      <Box x={1200} y={510} w={600} h={220} at={c.launder} next={c.future} color={C.blue} seed={4} style={{padding: '14px 20px'}}>
        <M>LAUNDERED</M>
        <svg width={560} height={150} viewBox="0 0 560 150">
          <rect x={10} y={40} width={130} height={64} rx={12} fill={C.badSoft} stroke={C.bad} strokeWidth={4} />
          <text x={75} y={83} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad}>bias</text>
          <g transform={`translate(280 72) rotate(${(f - c.launder) * 3})`}>
            <circle r={52} fill={C.blueSoft} stroke={C.blue} strokeWidth={5} />
            <path d="M -30 0 A 30 30 0 0 1 30 0" fill="none" stroke={C.blue} strokeWidth={6} />
          </g>
          <text x={280} y={84} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill={C.blue}>f(x)</text>
          <rect x={400} y={40} width={150} height={64} rx={12} fill="#fff" stroke={C.blue} strokeWidth={4} opacity={prog(f, c.launder + 40)} />
          <text x={475} y={83} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={32} fill={C.blue} opacity={prog(f, c.launder + 40)}>0.82</text>
          <line x1={145} y1={72} x2={222} y2={72} stroke={C.bad} strokeWidth={5} />
          <line x1={338} y1={72} x2={395} y2={72} stroke={C.blue} strokeWidth={5} opacity={prog(f, c.launder + 40)} />
          <text x={460} y={140} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted} opacity={prog(f, c.launder + 60)}>objective?</text>
        </svg>
      </Box>

      {/* the past extrapolated */}
      <Box x={1200} y={760} w={600} h={220} at={c.future} color={C.good} seed={5} style={{padding: '14px 20px'}}>
        <M>PREDICTION = PAST, EXTENDED</M>
        <svg width={560} height={150} viewBox="0 0 560 150">
          <polyline points="10,40 70,52 130,60 190,74 250,84" fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
          <line x1={250} y1={84} x2={250 + 280 * prog(f, c.future + 15, 30)} y2={84 + 50 * prog(f, c.future + 15, 30)} stroke={C.bad} strokeWidth={5} strokeDasharray="12 10" />
          <path d={`M 250 84 Q 380 ${84 - 40 * prog(f, c.future + 50, 30)} ${250 + 280 * prog(f, c.future + 50, 30)} ${84 - 60 * prog(f, c.future + 50, 30)}`} fill="none" stroke={C.good} strokeWidth={6} />
          <text x={280} y={30} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good} opacity={prog(f, c.future + 70)}>human</text>
          <text x={40} y={140} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={prog(f, c.future + 40)}>same past</text>
          {(() => {
            const t = (f % 90) / 90;
            const x = (1 - t) ** 2 * 250 + 2 * (1 - t) * t * 380 + t * t * 530;
            const y = (1 - t) ** 2 * 84 + 2 * (1 - t) * t * 44 + t * t * 24;
            return <circle cx={x} cy={y} r={9} fill={C.good} opacity={prog(f, c.future + 80)} />;
          })()}
        </svg>
      </Box>
    </S14>
  );
};
