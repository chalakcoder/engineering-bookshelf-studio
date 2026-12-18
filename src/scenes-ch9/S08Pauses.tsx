import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, M, S9, T, a, cues, pulse} from './kit';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const CODE = ['while true:', '  req = next()', '  if lease.valid():', '    ⏸ 15 s pause', '    write(req)'];
const CAUSES = ['GC pause', 'VM suspend', 'Swapping', 'Disk I/O'];

export const S08Pauses: React.FC = () => {
  const c = cues(8);
  const f = useCurrentFrame();
  // program counter: loops lines 0-2, then stuck on the pause, then the unsafe write
  const pc = f < c.check ? Math.floor(f / 30) % 3 : f < c.unsafe ? 3 : 4;
  const W = 780;
  const freezeX = interpolate(f, [c.check, c.unsafe], [300, 560], clamp);
  const n2P = prog(f, c.expired, 24);
  const badS = spot(f, c.unsafe, 0.35);
  return (
    <S9 n={8} kicker="Hazard 3" title="Process pauses">
      {/* code */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 300 + drift(f, 0, 3),
          width: 800,
          height: 380,
          boxSizing: 'border-box',
          backgroundColor: C.ink,
          borderRadius: 24,
          padding: '26px 30px',
          opacity: prog(f, c.lease),
        }}
      >
        {CODE.map((l, i) => {
          const on = pc === i;
          const isPause = i === 3;
          const isWrite = i === 4;
          const show = isPause ? prog(f, c.check + 30) : 1;
          const col = isPause ? '#8FA8FF' : isWrite && f >= c.unsafe ? '#FF6B61' : on ? '#FFFFFF' : '#9AA0B4';
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', height: 64, opacity: show}}>
              <div style={{width: 40, fontFamily: MONO, fontSize: 36, color: '#FFB938', opacity: on ? 1 : 0}}>▶</div>
              <div
                style={{
                  fontFamily: MONO,
                  fontWeight: 600,
                  fontSize: 40,
                  color: col,
                  whiteSpace: 'pre',
                  backgroundColor: on ? 'rgba(255,255,255,0.08)' : 'transparent',
                  borderRadius: 8,
                  padding: '2px 10px',
                  opacity: isPause && on ? 0.6 + 0.4 * pulse(f, 8) : 1,
                }}
              >
                {l}
              </div>
            </div>
          );
        })}
      </div>

      {/* timeline */}
      <Box x={960} y={300} w={840} h={380} at={c.lease + 15} hot={c.expired} color={f >= c.unsafe ? C.bad : C.ink} seed={1} style={{padding: '18px 24px'}}>
        <svg width={W} height={330}>
          <text x={0} y={36} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue}>
            NODE 1
          </text>
          <rect x={0} y={56} width={300} height={56} rx={12} fill={C.good} />
          <text x={150} y={96} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
            holds lease
          </text>
          {f >= c.check && (
            <g>
              <rect x={300} y={56} width={freezeX - 300} height={56} rx={12} fill={C.blueSoft} stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" />
              {freezeX > 420 && (
                <text x={(300 + freezeX) / 2} y={96} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue}>
                  frozen
                </text>
              )}
            </g>
          )}
          {f >= c.unsafe && (
            <g transform={`translate(${freezeX + 40} 84) scale(${1 + badS * 0.3})`}>
              <circle r={34} fill={C.bad} />
              <text y={13} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={40} fill="#fff">
                ✗
              </text>
            </g>
          )}
          <text x={0} y={196} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.amber} opacity={n2P}>
            NODE 2
          </text>
          <rect x={430} y={216} width={350 * n2P} height={56} rx={12} fill={C.amber} />
          {n2P > 0.8 && (
            <text x={605} y={256} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
              new leader
            </text>
          )}
          {f >= c.unsafe && <rect x={freezeX} y={40} width={Math.max(0, 780 - freezeX)} height={250} fill={C.bad} opacity={0.08 + 0.1 * pulse(f, 10)} />}
          <text x={780} y={320} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={30} fill={f >= c.unsafe ? C.bad : C.muted} opacity={prog(f, c.expired)}>
            {f >= c.unsafe ? 'two leaders write' : 'lease expired'}
          </text>
        </svg>
      </Box>

      {/* causes */}
      {CAUSES.map((x, i) => {
        const at = c.causes + i * 22;
        const p = prog(f, at, 14);
        const s = spot(f, at, 0.1);
        return (
          <div
            key={x}
            style={{
              position: 'absolute',
              left: 120 + i * 425,
              top: 720 + drift(f, i + 2, 4),
              width: 400,
              height: 110,
              boxSizing: 'border-box',
              borderRadius: 20,
              border: `4px solid ${C.blue}`,
              backgroundColor: C.card,
              opacity: p * (f > c.expired ? 0.65 : 1),
              transform: `scale(${1 + s * 0.05})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              boxShadow: `0 0 0 ${8 * s}px ${a(C.blue, 0.3)}`,
            }}
          >
            <span style={{fontSize: 40, color: C.blue}}>⏸</span>
            <T size={44}>{x}</T>
          </div>
        );
      })}

      <Box x={120} y={850} w={1680} h={110} at={c.unaware} color={C.bad} bg={C.badSoft} seed={6} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '10px 28px'}}>
        <M color={C.bad}>THE THREAD'S VIEW</M>
        <T size={44}>“no time passed”: it can't know it paused</T>
      </Box>
    </S9>
  );
};
