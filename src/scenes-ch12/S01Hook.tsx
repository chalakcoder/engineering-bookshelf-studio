import React from 'react';
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';

const BLUE = '#8FA8FF';
const AMB = '#FFB938';
const RED = '#FF6B61';
const GRN = '#5FD39A';
const CARD = '#1C2130';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const NOISE = [4, -6, 3, 8, -3, 5, -7, 2, 6, -4, 0, 0, 3, -5, 7, -2, 4, -6, 5, -3, 2];
const counted = (m: number) => (m === 10 ? 0 : m === 11 ? 200 : 100 + NOISE[m]);
const real = (m: number) => 100 + NOISE[m] * 0.6;
const W = 760;
const H = 470;
const X = (m: number) => 50 + m * 34;
const Y = (v: number) => 400 - v * 1.5;

const path = (fn: (m: number) => number, upto: number) => {
  const pts: string[] = [];
  for (let m = 0; m <= 20; m++) {
    if (m <= upto) pts.push(`${X(m)},${Y(fn(m))}`);
    else {
      const k = upto - (m - 1);
      if (k > 0) pts.push(`${X(m - 1) + 34 * k},${Y(fn(m - 1) + (fn(m) - fn(m - 1)) * k)}`);
      break;
    }
  }
  return pts.join(' ');
};

/** Diwali-sale dashboard: orders/min counted by processing time dip to zero, then spike. */
const Dash: React.FC<{c: Record<string, number>}> = ({c}) => {
  const f = useCurrentFrame();
  const tm = interpolate(f, [10, c.spike - 4, c.spike + 60], [0, 11, 20], clamp);
  const realP = interpolate(f, [c.calm, c.calm + 50], [0, 20], clamp);
  const band = prog(f, c.deploy, 20);
  const dipS = spot(f, c.dip + 150, 0.3);
  const spS = spot(f, c.spike, 0.3);
  const endX = X(Math.min(tm, 20));
  const live = 0.5 + 0.5 * Math.sin(f / 6);
  return (
    <svg width={W} height={H + 120} viewBox={`0 0 ${W} ${H + 120}`} style={{overflow: 'visible'}}>
      <rect x={0} y={0} width={W} height={H} rx={24} fill={CARD} stroke="#3A4152" strokeWidth={3} />
      <text x={30} y={52} fontFamily={MONO} fontWeight={600} fontSize={32} fill="#C8CCD8">
        DIWALI SALE · orders / min
      </text>
      <circle cx={W - 50} cy={42} r={10} fill={RED} opacity={live} />
      <text x={W - 70} y={52} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={30} fill={RED}>
        LIVE
      </text>
      {/* redeploy band */}
      <rect x={X(9.5)} y={80} width={34} height={330} fill={BLUE} opacity={0.28 * band} />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={30} x2={W - 30} y1={Y(i * 100)} y2={Y(i * 100)} stroke="#2A3040" strokeWidth={2} />
      ))}
      {/* real orders */}
      {realP > 0 && <polyline points={path(real, realP)} fill="none" stroke={GRN} strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" />}
      {/* counted line */}
      <polyline points={path(counted, tm)} fill="none" stroke={AMB} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
      {tm > 0 && <circle cx={endX} cy={Y(counted(Math.floor(Math.min(tm, 20))))} r={10 + 4 * live} fill={AMB} opacity={tm >= 20 ? 1 : 0} />}
      {/* dip & spike labels */}
      {tm >= 10 && (
        <g transform={`translate(${X(10)} ${Y(0) + 40})`} opacity={prog(f, c.dip + 150)}>
          <text textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={40 + 6 * dipS} fill={RED}>
            0 ?!
          </text>
        </g>
      )}
      {tm >= 11 && (
        <text x={X(11) + 26} y={Y(200) + 14} fontFamily={HEAD} fontWeight={700} fontSize={42 + 8 * spS} fill={AMB}>
          2× !
        </text>
      )}
      {/* legend under chart */}
      <g opacity={prog(f, c.calm + 20)}>
        <line x1={20} x2={70} y1={H + 50} y2={H + 50} stroke={GRN} strokeWidth={6} strokeDasharray="14 10" />
        <text x={84} y={H + 61} fontFamily={MONO} fontWeight={600} fontSize={30} fill={GRN}>
          real customers: steady
        </text>
      </g>
      <g opacity={band}>
        <rect x={20} y={H + 82} width={50} height={36} fill={BLUE} opacity={0.5} />
        <text x={84} y={H + 111} fontFamily={MONO} fontWeight={600} fontSize={30} fill={BLUE}>
          1-min redeploy
        </text>
      </g>
      <g opacity={prog(f, c.deploy + 70)} transform={`translate(0 ${drift(f, 2, 3)})`}>
        <rect x={30} y={300} width={320} height={52} rx={12} fill={AMB} />
        <text x={190} y={337} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#151821">
          by its own clock
        </text>
      </g>
    </svg>
  );
};

const STEPS = [
  {t: 'Send', s: 'brokers', col: BLUE},
  {t: 'Store', s: 'logs, CDC', col: AMB},
  {t: 'Compute', s: 'windows', col: GRN},
  {t: 'Survive', s: 'crashes', col: RED},
];

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 12);
  const c = t.cues;
  const f = useCurrentFrame();
  const jp = prog(f, c.journey, 20);
  const dotT = ((f - c.journey) / 120) % 1;
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 900}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 12 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 116, fontWeight: 700, lineHeight: 1.0, marginTop: 26, letterSpacing: -3}}>
            Stream
            <br />
            <span style={{color: AMB}}>processing</span>
          </div>
        </Reveal>
        <Reveal at={c.ch}>
          <div style={{fontSize: 50, marginTop: 44, color: '#D9DCE6', lineHeight: 1.25, transform: `scale(${1 + spot(f, c.ch, 0) * 0.03})`, transformOrigin: 'left center'}}>
            Data that <b style={{color: AMB}}>never stops</b> arriving
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 110, top: 130, opacity: prog(f, 0, 24), transform: `translateY(${drift(f, 1, 4)}px)`}}>
        <Dash c={c} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 760, width: 1000, height: 160, opacity: jp}}>
        <svg width={1000} height={160} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <line x1={100} x2={880} y1={68} y2={68} stroke="#3A4152" strokeWidth={5} />
          {f > c.journey && <circle cx={100 + 780 * dotT} cy={68} r={14} fill={AMB} stroke="#fff" strokeWidth={3} />}
        </svg>
        {STEPS.map((x, i) => {
          const at = c.journey + 12 + i * 14;
          const p = prog(f, at, 16);
          const s = spot(f, at, 0.15);
          const on = Math.abs(dotT * 780 - i * 255) < 60 && f > c.journey + 60;
          return (
            <div
              key={x.t}
              style={{
                position: 'absolute',
                left: i * 255,
                top: 0,
                width: 235,
                boxSizing: 'border-box',
                backgroundColor: CARD,
                border: `4px solid ${x.col}`,
                borderRadius: 20,
                padding: '12px 18px',
                opacity: p,
                transform: `translateY(${(1 - p) * 30 + drift(f, i, 3)}px) scale(${1 + s * 0.06 + (on ? 0.04 : 0)})`,
              }}
            >
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: x.col}}>{x.t}</div>
              <div style={{fontFamily: MONO, fontSize: 30, color: '#C8CCD8', marginTop: 2}}>{x.s}</div>
            </div>
          );
        })}
      </div>
      <Reveal at={c.journey + 40} style={{position: 'absolute', right: 140, bottom: 50, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right'}}>
        Visual summary · DDIA 2nd ed. · Kleppmann &amp; Riccomini
      </Reveal>
    </AbsoluteFill>
  );
};
