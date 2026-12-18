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

/** Old leader freezes, a new leader is elected, the old one wakes and writes anyway. */
const PauseArt: React.FC<{c: Record<string, number>}> = ({c}) => {
  const f = useCurrentFrame();
  const secs = Math.floor(interpolate(f, [20, c.wake], [0, 15], clamp));
  const frozen = f >= 20 && f < c.wake;
  const awake = f >= c.wake;
  const elP = prog(f, c.elect, 20);
  const wakeS = spot(f, c.wake, 0.3);
  const badS = spot(f, c.wake + 60, 0.4);
  const ring = interpolate(f, [20, c.wake], [0, 1], clamp);
  const OL = {x: 150, y: 170};
  const F = [
    {x: 500, y: 90},
    {x: 500, y: 300},
    {x: 500, y: 510},
  ];
  const NL = F[1];
  const ST = {x: 320, y: 680};
  const circ = 2 * Math.PI * 88;
  const oldCol = awake ? RED : frozen ? BLUE : GRN;
  const travel = (x1: number, y1: number, x2: number, y2: number, d: number) => [x1 + (x2 - x1) * d, y1 + (y2 - y1) * d];
  return (
    <svg width={660} height={780} viewBox="0 0 660 780" style={{overflow: 'visible'}}>
      {/* heartbeats from new leader */}
      {elP > 0.9 &&
        [F[0], F[2]].map((t, i) => {
          const d = ((f - c.elect) / 36 + i * 0.5) % 1;
          const [px, py] = travel(NL.x, NL.y, t.x, t.y, d);
          return (
            <g key={i}>
              <line x1={NL.x} y1={NL.y} x2={t.x} y2={t.y} stroke="#3A4152" strokeWidth={5} />
              <circle cx={px} cy={py} r={9} fill={AMB} />
            </g>
          );
        })}
      {/* storage */}
      <g transform={`translate(0 ${drift(f, 3, 3)})`}>
        <rect x={ST.x - 150} y={ST.y - 50} width={300} height={100} rx={20} fill={CARD} stroke={awake && f > c.wake + 60 ? RED : '#5A6070'} strokeWidth={5 + badS * 4} />
        <text x={ST.x} y={ST.y + 12} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={34} fill={f > c.wake + 60 ? RED : '#C8CCD8'}>
          {f > c.wake + 60 ? '✗ CORRUPT' : 'STORAGE'}
        </text>
      </g>
      {/* writes into storage */}
      {elP > 0.9 && <line x1={NL.x} y1={NL.y + 70} x2={ST.x + 90} y2={ST.y - 52} stroke={AMB} strokeWidth={5} strokeDasharray="12 10" opacity={0.7} />}
      {awake && (() => {
        const d = Math.min(1, (f - c.wake) / 60);
        const [px, py] = travel(OL.x, OL.y + 90, ST.x - 90, ST.y - 52, d);
        return (
          <g>
            <line x1={OL.x} y1={OL.y + 90} x2={px} y2={py} stroke={RED} strokeWidth={6} />
            <circle cx={px} cy={py} r={13} fill={RED} stroke="#fff" strokeWidth={3} />
          </g>
        );
      })()}
      {/* followers */}
      {F.map((n, i) => {
        const isNew = i === 1 && elP > 0.5;
        const col = isNew ? AMB : '#8A90A2';
        return (
          <g key={i} transform={`translate(0 ${drift(f, i + 1, 4)})`}>
            <circle cx={n.x} cy={n.y} r={62 + (isNew ? spot(f, c.elect, 0.2) * 10 : 0)} fill={CARD} stroke={col} strokeWidth={5} />
            <text x={n.x} y={n.y + 13} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={36} fill={col}>
              {isNew ? '★' : `N${i + 2}`}
            </text>
          </g>
        );
      })}
      <text x={NL.x + 80} y={NL.y + 12} fontFamily={MONO} fontWeight={600} fontSize={30} fill={AMB} opacity={elP}>
        new
      </text>
      {/* old leader with pause ring */}
      <g transform={`translate(${awake ? Math.sin(f * 1.1) * 2 * wakeS : 0} 0)`}>
        <circle cx={OL.x} cy={OL.y} r={88} fill="none" stroke="#2A3040" strokeWidth={12} />
        <circle
          cx={OL.x}
          cy={OL.y}
          r={88}
          fill="none"
          stroke={BLUE}
          strokeWidth={12}
          strokeDasharray={`${circ * ring} ${circ}`}
          transform={`rotate(-90 ${OL.x} ${OL.y})`}
          opacity={awake ? 0.35 : 1}
        />
        <circle cx={OL.x} cy={OL.y} r={70} fill={CARD} stroke={oldCol} strokeWidth={5} />
        <text x={OL.x} y={OL.y + 16} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={44} fill={oldCol}>
          {frozen ? '⏸' : 'L'}
        </text>
        <text x={OL.x} y={OL.y - 110} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={34} fill={frozen ? BLUE : awake ? RED : GRN}>
          {awake ? 'still leader?' : `paused ${secs} s`}
        </text>
      </g>
    </svg>
  );
};

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 9);
  const c = t.cues;
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 9 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 108, fontWeight: 700, lineHeight: 1.0, marginTop: 26, letterSpacing: -3}}>
            The trouble with
            <br />
            <span style={{color: AMB}}>distributed</span> systems
          </div>
        </Reveal>
        <Reveal at={c.ch}>
          <div style={{fontSize: 50, marginTop: 44, color: '#D9DCE6', lineHeight: 1.25}}>
            Everything that can go wrong
            <span style={{opacity: prog(frame, c.truth)}}>
              ,{' '}and how <b style={{color: GRN}}>truth</b> gets decided.
            </span>
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 110, top: 150, opacity: prog(frame, 0, 24)}}>
        <PauseArt c={c} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 760, display: 'flex', gap: 24}}>
        {[
          {at: c.ch + 30, t: 'Networks', s: 'silence', col: BLUE},
          {at: c.ch + 70, t: 'Clocks', s: 'drift & jumps', col: AMB},
          {at: c.ch + 110, t: 'Pauses', s: 'frozen threads', col: RED},
          {at: c.truth, t: 'Truth', s: 'quorums', col: GRN},
        ].map((x, i) => {
          const p = prog(frame, x.at, 16);
          const s = spot(frame, x.at, 0.2);
          return (
            <div key={x.t} style={{opacity: p, transform: `translateY(${(1 - p) * 40 + drift(frame, i, 4)}px) scale(${1 + s * 0.05})`, border: `4px solid ${x.col}`, borderRadius: 20, padding: '14px 24px'}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: x.col}}>{x.t}</div>
              <div style={{fontFamily: MONO, fontSize: 30, color: '#C8CCD8', marginTop: 4}}>{x.s}</div>
            </div>
          );
        })}
      </div>
      <Reveal at={c.truth + 30} style={{position: 'absolute', right: 140, bottom: 50, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed. · Kleppmann &amp; Riccomini
      </Reveal>
    </AbsoluteFill>
  );
};
