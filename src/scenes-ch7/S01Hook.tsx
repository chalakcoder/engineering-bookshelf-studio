import React from 'react';
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';
import {loop, rnd} from './kit';

const W = 760;
const H = 600;
const BASE = 470; // bar baseline y
const BAR_H = 380;

/** Ten node load bars: one burning hot, then the load spreads out evenly. */
const LoadArt: React.FC<{celeb: number; even: number}> = ({celeb, even}) => {
  const frame = useCurrentFrame();
  const grow = prog(frame, 10, 60);
  const ev = prog(frame, even, 50);
  const star = prog(frame, celeb, 20);
  const s = spot(frame, celeb, 0.4);
  const bx = (i: number) => 40 + i * 70;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {Array.from({length: 10}).map((_, i) => {
        const skewL = i === 0 ? 1 : 0.08 + rnd(i) * 0.1;
        const evenL = 0.55 + rnd(i + 20) * 0.06;
        const lvl = (skewL * (1 - ev) + evenL * ev) * grow + Math.sin(frame / 9 + i) * 0.015;
        const hot = i === 0 ? 1 - ev : 0;
        const col = hot > 0.5 ? '#FF6B5E' : ev > 0.5 ? '#5FD39A' : '#8FA8FF';
        const h = BAR_H * lvl;
        return (
          <g key={i}>
            <rect x={bx(i)} y={BASE - BAR_H} width={50} height={BAR_H} rx={10} fill="rgba(255,255,255,0.07)" />
            <rect x={bx(i)} y={BASE - h} width={50} height={h} rx={10} fill={col} />
            <text x={bx(i) + 25} y={BASE + 44} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={600} fill="#C8CCD8">
              {i}
            </text>
          </g>
        );
      })}
      <text x={bx(0) + 25} y={BASE - BAR_H - 20} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={600} fill="#FF6B5E" opacity={grow * (1 - ev)}>
        100%
      </text>
      <text x={430} y={BASE + 100} textAnchor="middle" fontFamily={MONO} fontSize={30} fill="#9AA0B4" opacity={grow}>
        load per node
      </text>
      {/* celebrity post and its traffic */}
      <g opacity={star} transform={`translate(${560 + drift(frame, 1, 4)}, ${40})`}>
        <rect x={-150} y={0} width={300} height={70} rx={35} fill="#FFB938" opacity={0.18 + s * 0.3} stroke="#FFB938" strokeWidth={4} />
        <text x={0} y={47} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={36} fill="#FFB938">
          ★ celeb post
        </text>
      </g>
      {Array.from({length: 7}).map((_, k) => {
        const t = loop(frame, 36, k / 7);
        const sx = 560;
        const sy = 115;
        const tx = (1 - ev) * (bx(0) + 25) + ev * (bx(k % 10) + 25 + (k > 3 ? 210 : 0));
        const ty = BASE - BAR_H * 0.6 - 30;
        return <circle key={k} cx={sx + (tx - sx) * t} cy={sy + (ty - sy) * t} r={10} fill="#FFB938" opacity={star * (t < 0.9 ? 1 : (1 - t) * 10)} />;
      })}
    </svg>
  );
};

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 7);
  const c = t.cues;
  const frame = useCurrentFrame();
  const chips = [
    {at: c.q, t: 'How to split', s: 'key range · hash', col: '#8FA8FF'},
    {at: c.q + 25, t: 'Keeping it even', s: 'rebalancing · hot keys', col: '#FFB938'},
    {at: c.q + 50, t: 'Finding data', s: 'routing · indexes', col: '#5FD39A'},
  ];
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: '#8FA8FF', letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 7 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 112, fontWeight: 700, lineHeight: 1.0, marginTop: 26, letterSpacing: -3}}>
            <span style={{color: '#FFB938'}}>Sharding:</span> split the data, spread the load
          </div>
        </Reveal>
        <div style={{position: 'relative', height: 140, marginTop: 40}}>
          <div style={{position: 'absolute', fontSize: 50, color: '#D9DCE6', lineHeight: 1.25, opacity: prog(frame, c.celeb, 16) * interpolate(frame, [c.ch - 10, c.ch + 5], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
            <b style={{color: '#FF6B5E'}}>10 machines</b>, running at the speed of <b style={{color: '#FF6B5E'}}>one</b>.
          </div>
          <div style={{position: 'absolute', fontSize: 50, color: '#D9DCE6', lineHeight: 1.25, opacity: prog(frame, c.ch + 5, 16)}}>
            Each machine holds a <b style={{color: '#5FD39A'}}>different piece</b> of the data.
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', right: 80, top: 190, opacity: prog(frame, 0, 30)}}>
        <LoadArt celeb={c.celeb} even={c.ch + 30} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 800, display: 'flex', gap: 24}}>
        {chips.map((f, i) => {
          const p = prog(frame, f.at, 16);
          return (
            <div key={f.t} style={{opacity: p, transform: `translateY(${(1 - p) * 40 + drift(frame, i, 4)}px)`, border: `4px solid ${f.col}`, borderRadius: 20, padding: '14px 28px'}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: f.col}}>{f.t}</div>
              <div style={{fontFamily: MONO, fontSize: 30, color: '#C8CCD8', marginTop: 4}}>{f.s}</div>
            </div>
          );
        })}
      </div>
      <Reveal at={c.q + 60} style={{position: 'absolute', right: 140, bottom: 50, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed.
        <br />
        Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
