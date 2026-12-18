import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Box, M, Overlay, S9, T, Tag, cues} from './kit';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const S07Ranges: React.FC = () => {
  const c = cues(7);
  const f = useCurrentFrame();
  const breathe = 8 * Math.sin(f / 20);
  const aw = interpolate(f, [30, 80], [0, 180], clamp) + (f > 80 ? breathe : 0);
  const aL = 720 - aw;
  const aR = 720 + aw;
  const bC = interpolate(f, [c.overlap, c.overlap + 40, c.wait + 20, c.wait + 90], [1300, 980, 980, 1110], clamp);
  const bw = 180 + (f > c.nooverlap + 20 ? -breathe : 0);
  const bL = bC - bw;
  const bR = bC + bw;
  const bP = prog(f, c.nooverlap, 18);
  const over = bL < aR;
  const ovS = spot(f, c.overlap + 40, 0.3);
  const state = f < c.overlap ? 'after' : f < c.wait + 80 ? 'unknown' : 'waited';
  const AY = 400;
  const BY = 520;
  return (
    <S9 n={7} kicker="Hazard 2, continued" title="A clock reading is a range">
      <Overlay>
        <line x1={200} y1={650} x2={1720} y2={650} stroke={C.ink} strokeWidth={5} opacity={prog(f, 0)} />
        <polygon points="1740,650 1716,638 1716,662" fill={C.ink} opacity={prog(f, 0)} />
        <text x={1720} y={700} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
          time
        </text>
        {/* A */}
        <rect x={aL} y={AY} width={Math.max(0, aR - aL)} height={80} rx={16} fill={C.blueSoft} stroke={C.blue} strokeWidth={5} />
        <circle cx={720} cy={AY + 40} r={12} fill={C.blue} />
        <text x={aL - 20} y={AY + 54} textAnchor="end" fontFamily={HEAD} fontWeight={700} fontSize={48} fill={C.blue}>
          A
        </text>
        <line x1={aL} y1={AY + 80} x2={aL} y2={650} stroke={C.blue} strokeWidth={3} strokeDasharray="6 8" opacity={prog(f, 80)} />
        <line x1={aR} y1={AY + 80} x2={aR} y2={650} stroke={C.blue} strokeWidth={3} strokeDasharray="6 8" opacity={prog(f, 80)} />
        <text x={aL} y={700} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue} opacity={prog(f, 80)}>
          earliest
        </text>
        <text x={aR} y={700} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue} opacity={prog(f, 80)}>
          latest
        </text>
        {/* B */}
        <g opacity={bP}>
          {over && <rect x={bL} y={AY - 10} width={Math.max(0, aR - bL)} height={BY + 90 - AY} rx={10} fill={C.bad} opacity={0.12 + 0.18 * ovS} />}
          <rect x={bL} y={BY} width={bR - bL} height={80} rx={16} fill={state === 'unknown' ? C.badSoft : C.goodSoft} stroke={state === 'unknown' ? C.bad : C.good} strokeWidth={5} />
          <circle cx={bC} cy={BY + 40} r={12} fill={state === 'unknown' ? C.bad : C.good} />
          <text x={bR + 20} y={BY + 54} fontFamily={HEAD} fontWeight={700} fontSize={48} fill={state === 'unknown' ? C.bad : C.good}>
            B
          </text>
        </g>
      </Overlay>
      <div style={{position: 'absolute', left: 1120, top: 290, opacity: bP}}>
        <Tag color={state === 'unknown' ? C.bad : C.good} size={38}>
          {state === 'after' ? 'no overlap: B after A ✓' : state === 'unknown' ? 'overlap: order unknown ?' : 'waited: B after A ✓'}
        </Tag>
      </div>

      <Box x={120} y={760} w={1060} h={200} at={c.spanner} next={c.gps} color={C.blue} seed={1}>
        <T color={C.blue}>Spanner TrueTime</T>
        <div style={{marginTop: 16, opacity: prog(f, c.wait)}}>
          <Tag color={C.good} size={34}>
            commit waits out the uncertainty
          </Tag>
        </div>
        {f < c.wait && <B style={{marginTop: 10}}>[earliest, latest] per reading</B>}
      </Box>
      <Box x={1220} y={760} w={580} h={200} at={c.gps} color={C.amber} bg={C.amberSoft} seed={2}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.ink}}>≈ 7 ms wait</div>
        <M color={C.amber} style={{marginTop: 8}}>
          GPS + atomic clocks
        </M>
      </Box>
    </S9>
  );
};
