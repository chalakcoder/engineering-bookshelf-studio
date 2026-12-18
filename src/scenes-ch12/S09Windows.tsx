import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Overlay, S12, clamp, cues, dimAfter, pulse} from './kit';

const X0 = 480;
const OW = 108; // px per over
const OX = (o: number) => X0 + o * OW;
const RUNS = [4, 7, 2, 10, 6, 1, 8, 3, 12, 5, 6, 9];
const BALLS = Array.from({length: 30}, (_, i) => ({o: (i * 0.4 + ((i * 7) % 5) * 0.05) % 12, k: i}));

const Label: React.FC<{y: number; at: number; next?: number; col: string; t: string; s: string}> = ({y, at, next, col, t, s}) => {
  const f = useCurrentFrame();
  const sp = spot(f, at, 0);
  return (
    <div style={{position: 'absolute', left: 120, top: y, width: 340, opacity: prog(f, at) * dimAfter(f, next), transform: `scale(${1 + 0.05 * sp})`, transformOrigin: 'left center'}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: col}}>{t}</div>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{s}</div>
    </div>
  );
};

export const S09Windows: React.FC = () => {
  const c = cues(9);
  const f = useCurrentFrame();
  const rows = {tumble: 410, hop: 535, slide: 660, session: 785};
  const slideX = OX(0) + ((f - c.slide) * 1.6) % (OW * 7);
  const memW = interpolate(f, [c.state, c.state + 90], [80, 900], clamp);
  const sessions = [
    [0, 3.3],
    [4.8, 6.1],
    [8.2, 11.6],
  ];
  return (
    <S12 n={9} kicker="Cricket edition" title="Four kinds of windows">
      <Overlay>
        {/* overs axis */}
        <g opacity={prog(f, c.tumble)}>
          <line x1={OX(0)} x2={OX(12)} y1={350} y2={350} stroke={C.ink} strokeWidth={4} />
          {RUNS.map((_, o) => (
            <text key={o} x={OX(o) + OW / 2} y={316} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
              {o + 1}
            </text>
          ))}
          <text x={120} y={358} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.ink}>
            overs → events
          </text>
          {BALLS.map((b) => (
            <circle key={b.k} cx={OX(b.o) + 10} cy={350} r={9} fill={b.k % 6 === 0 ? C.good : C.blue} opacity={prog(f, c.tumble + b.k * 3)} />
          ))}
          {/* live playhead */}
          <line x1={OX((f / 40) % 12)} x2={OX((f / 40) % 12)} y1={330} y2={370} stroke={C.amber} strokeWidth={5} />
        </g>
        {/* tumbling */}
        <g opacity={dimAfter(f, c.hop)}>
          {RUNS.map((r, o) => {
            const at = c.tumble + 20 + o * 8;
            const s = spot(f, at, 0);
            return (
              <g key={o} opacity={prog(f, at)}>
                <rect x={OX(o) + 4} y={rows.tumble} width={OW - 8} height={86} rx={12} fill={C.blueSoft} stroke={C.blue} strokeWidth={4 + 3 * s} />
                <text x={OX(o) + OW / 2} y={rows.tumble + 56} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={40} fill={C.blue}>
                  {r}
                </text>
              </g>
            );
          })}
        </g>
        {/* hopping */}
        <g opacity={dimAfter(f, c.slide)}>
          {[0, 1, 2, 3].map((k) => {
            const at = c.hop + 20 + k * 20;
            const hot = Math.floor((f - c.hop) / 30) % 4 === k && f > c.hop + 100;
            return (
              <g key={k} opacity={prog(f, at)}>
                <rect x={OX(k) + 4} y={rows.hop + k * 24} width={OW * 5 - 8} height={18} rx={9} fill={hot ? C.amber : C.amberSoft} stroke={C.amber} strokeWidth={3} />
              </g>
            );
          })}
          <text x={OX(8) + 24} y={rows.hop + 60} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.amber} opacity={prog(f, c.hop + 80)}>
            5 overs, every over
          </text>
        </g>
        {/* sliding */}
        <g opacity={prog(f, c.slide) * dimAfter(f, c.session)}>
          <rect x={OX(0)} y={rows.slide + 30} width={OW * 12} height={24} rx={12} fill={C.line} />
          <rect x={slideX} y={rows.slide + 14} width={OW * 5} height={56} rx={14} fill={C.goodSoft} stroke={C.good} strokeWidth={5} />
          <text x={slideX + (OW * 5) / 2} y={rows.slide + 54} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good}>
            any 5 minutes
          </text>
        </g>
        {/* session */}
        <g opacity={dimAfter(f, c.state)}>
          {sessions.map(([a, b], i) => {
            const at = c.session + 20 + i * 24;
            return (
              <g key={i} opacity={prog(f, at)}>
                <rect x={OX(a)} y={rows.session} width={(b - a) * OW} height={80} rx={14} fill="#fff" stroke={C.ink} strokeWidth={4 + 3 * spot(f, at, 0)} />
                <text x={OX(a) + ((b - a) * OW) / 2} y={rows.session + 52} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.ink}>
                  {b - a > 2 ? 'active session' : 'session'}
                </text>
              </g>
            );
          })}
          {[
            [3.3, 4.8],
            [6.1, 8.2],
          ].map(([a, b], i) => (
            <text key={i} x={OX((a + b) / 2)} y={rows.session + 52} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted} opacity={prog(f, c.session + 80)}>
              idle
            </text>
          ))}
        </g>
        {/* state */}
        <g opacity={prog(f, c.state)}>
          <rect x={OX(0)} y={912} width={memW} height={44} rx={12} fill={C.bad} opacity={0.75 + 0.25 * pulse(f, 8)} />
          <text x={OX(0) + memW + 20} y={945} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad}>
            big window = big state
          </text>
        </g>
      </Overlay>
      <Label y={rows.tumble} at={c.tumble} next={c.hop} col={C.blue} t="Tumbling" s="runs per over" />
      <Label y={rows.hop} at={c.hop} next={c.slide} col={C.amber} t="Hopping" s="overlapping" />
      <Label y={rows.slide} at={c.slide} next={c.session} col={C.good} t="Sliding" s="≤ 5 min apart" />
      <Label y={rows.session} at={c.session} next={c.state} col={C.ink} t="Session" s="until user idles" />
      <Label y={896} at={c.state} col={C.bad} t="State" s="memory / disk" />
    </S12>
  );
};
