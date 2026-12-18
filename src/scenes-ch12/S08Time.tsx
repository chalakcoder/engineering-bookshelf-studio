import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Overlay, S12, T, Tag, clamp, cues, pulse} from './kit';

const TX = (min: number) => 180 + min * 64;
const AY = 470;

const NOISE = [3, -4, 2, 5, -2, 4, -5, 1, 4, -3, 0, 0, 2, -4, 5, -1, 3];
const proc = (m: number) => (m === 8 ? 2 : m === 9 ? 196 : 100 + NOISE[m]);
const evt = (m: number) => 100 + NOISE[m] * 0.5;

export const S08Time: React.FC = () => {
  const c = cues(8);
  const f = useCurrentFrame();
  const fly = interpolate(f, [c.ptime + 20, c.ptime + 90], [0, 1], clamp);
  const P0 = [TX(2), AY - 40];
  const P1 = [(TX(2) + TX(20)) / 2, AY - 260];
  const P2 = [TX(20), AY - 40];
  const bz = (k: number) => (1 - fly) * (1 - fly) * P0[k] + 2 * (1 - fly) * fly * P1[k] + fly * fly * P2[k];
  const arcX = bz(0);
  const arcY = bz(1);
  const chartP = interpolate(f, [c.fake + 10, c.fake + 100], [0, 16], clamp);
  const line = (fn: (m: number) => number, upto: number) => {
    const pts: string[] = [];
    for (let m = 0; m <= 16 && m <= upto; m++) pts.push(`${30 + m * 46},${250 - fn(m) * 1.0}`);
    return pts.join(' ');
  };
  const strag = interpolate(f, [c.late + 60, c.late + 120], [0, 1], clamp);
  const opts = [
    {t: 'ignore it, but count the drops', col: C.muted},
    {t: 'publish a correction', col: C.amber},
    {t: 'watermark: “nothing older is coming”', col: C.good},
  ];
  return (
    <S12 n={8} kicker="Reasoning about time" title="Event time vs processing time">
      {/* timeline */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: prog(f, c.etime)}}>
        <Overlay>
          <line x1={TX(0) - 20} x2={TX(25) + 20} y1={AY} y2={AY} stroke={C.ink} strokeWidth={5} />
          {[0, 5, 10, 15, 20, 25].map((m) => (
            <g key={m}>
              <line x1={TX(m)} x2={TX(m)} y1={AY - 12} y2={AY + 12} stroke={C.ink} strokeWidth={4} />
              <text x={TX(m)} y={AY + 50} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
                21:{String(m).padStart(2, '0')}
              </text>
            </g>
          ))}
          {fly > 0 && (
            <path d={`M ${P0[0]} ${P0[1]} Q ${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`} fill="none" stroke={C.amber} strokeWidth={5} strokeDasharray="14 10" opacity={0.8 * fly} />
          )}
          {fly > 0 && fly < 1 && <circle cx={arcX} cy={arcY} r={14} fill={C.amber} stroke="#fff" strokeWidth={3} />}
        </Overlay>
      </div>
      <div style={{position: 'absolute', left: TX(2) - 30, top: AY - 74, fontSize: 52, opacity: prog(f, c.etime + 10), transform: `scale(${1 + 0.2 * spot(f, c.etime + 10, 0)})`}}>⭐</div>
      <div style={{position: 'absolute', left: TX(2) - 60, top: 268, opacity: prog(f, c.etime + 20), transform: `translateY(${drift(f, 0, 3)}px)`}}>
        <Tag color={C.good} size={32}>📱 event time · 21:02, in metro</Tag>
      </div>
      <div style={{position: 'absolute', left: TX(20) - 30, top: AY - 74, fontSize: 52, opacity: fly >= 1 ? 1 : 0}}>⭐</div>
      <div style={{position: 'absolute', left: TX(20) - 430, top: AY + 70, opacity: prog(f, c.ptime + 90)}}>
        <Tag color={C.amber} size={32}>processing time · 21:20 (18 min late)</Tag>
      </div>
      {/* fake outage chart */}
      <Box x={120} y={610} w={820} h={350} at={c.fake} next={c.late} color={C.bad} seed={1}>
        <T>The hook's fake outage</T>
        <svg width={780} height={270} style={{overflow: 'visible'}}>
          <polyline points={line(proc, chartP)} fill="none" stroke={C.amber} strokeWidth={6} strokeLinejoin="round" />
          <polyline points={line(evt, chartP)} fill="none" stroke={C.good} strokeWidth={6} strokeDasharray="14 10" />
          <text x={20} y={50} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.amber} opacity={prog(f, c.fake + 60)}>
            by processing time
          </text>
          <text x={20} y={225} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good} opacity={prog(f, c.fake + 80)}>
            by event time
          </text>
        </svg>
      </Box>
      {/* straggler window */}
      <Box x={980} y={610} w={820} h={350} at={c.late} color={C.blue} seed={2}>
        <T color={C.blue}>When is 21:00–21:05 done?</T>
        <div style={{position: 'relative', height: 270}}>
          <div style={{position: 'absolute', left: 0, top: 14, width: 300, height: 86, borderRadius: 14, border: `4px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: f >= c.options ? 0.5 : 1}}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{width: 26, height: 26, borderRadius: 13, backgroundColor: C.blue}} />
            ))}
            {strag >= 1 && <div style={{width: 26, height: 26, borderRadius: 13, backgroundColor: C.bad, transform: `scale(${1 + 0.3 * pulse(f, 5)})`}} />}
          </div>
          {strag < 1 && <div style={{position: 'absolute', left: 300 + (1 - strag) * 400, top: 50, width: 30, height: 30, borderRadius: 15, backgroundColor: C.bad, opacity: prog(f, c.late + 50)}} />}
          <div style={{position: 'absolute', left: 340, top: 34, opacity: prog(f, c.late + 120) * (f >= c.options ? 0.5 : 1)}}>
            <Tag color={C.bad} size={32}>straggler!</Tag>
          </div>
          {opts.map((o, i) => {
            const at = c.options + 10 + i * 40;
            return (
              <div key={o.t} style={{position: 'absolute', left: 0, top: 118 + i * 50, opacity: prog(f, at), transform: `translateX(${drift(f, i, 3)}px) scale(${1 + 0.06 * spot(f, at, 0)})`, transformOrigin: 'left center'}}>
                <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: o.col}}>{i + 1}. </span>
                <span style={{fontSize: 34, color: C.ink}}>{o.t}</span>
              </div>
            );
          })}
        </div>
      </Box>
    </S12>
  );
};
