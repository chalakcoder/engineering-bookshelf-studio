import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, prog, sceneTiming} from '../common';

/** Stack of disk platters with data blocks streaming in. */
const DiskArt: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={520} height={520} viewBox="0 0 520 520">
      {[0, 1, 2].map((i) => {
        const y = 120 + i * 120;
        const p = prog(frame, i * 8, 20);
        return (
          <g key={i} opacity={p}>
            <ellipse cx={260} cy={y + 40} rx={220} ry={60} fill="#1C2130" stroke="#8FA8FF" strokeWidth={5} />
            <ellipse cx={260} cy={y} rx={220} ry={60} fill="#232A3D" stroke="#8FA8FF" strokeWidth={5} />
            {Array.from({length: 10}, (_, k) => {
              const a = ((k / 10) * Math.PI * 2 + frame / (30 + i * 10)) % (Math.PI * 2);
              return <rect key={k} x={260 + Math.cos(a) * 150 - 14} y={y + Math.sin(a) * 38 - 8} width={28} height={16} rx={4} fill={['#FFB938', '#5FD39A', '#FF8A80'][k % 3]} />;
            })}
          </g>
        );
      })}
    </svg>
  );
};

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 4);
  const c = t.cues;
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1120}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: '#8FA8FF', letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 4 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 132, fontWeight: 700, lineHeight: 1.0, marginTop: 26, letterSpacing: -3}}>
            How databases <span style={{color: '#FFB938'}}>store</span> your data
          </div>
        </Reveal>
        <Reveal at={c.two + 20}>
          <div style={{fontSize: 50, marginTop: 44, color: '#D9DCE6', lineHeight: 1.25}}>
            Two jobs: <b style={{color: '#fff'}}>keep</b> what you give it, and <b style={{color: '#fff'}}>hand it back</b> when you ask.
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 110, top: 220, opacity: prog(frame, 0, 30)}}>
        <DiskArt />
      </div>
      <div style={{position: 'absolute', left: 140, top: 800, display: 'flex', gap: 24}}>
        {[
          {k: 'fam1', t: 'Find one record fast', s: 'OLTP · LSM-trees & B-trees', c: '#8FA8FF'},
          {k: 'fam2', t: 'Scan billions of rows', s: 'Analytics · column stores', c: '#5FD39A'},
        ].map((f) => {
          const p = prog(frame, c[f.k] - 5, 16);
          return (
            <div key={f.k} style={{opacity: p, transform: `translateY(${(1 - p) * 40}px)`, border: `4px solid ${f.c}`, borderRadius: 20, padding: '14px 28px'}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: f.c}}>{f.t}</div>
              <div style={{fontFamily: MONO, fontSize: 26, color: '#C8CCD8', marginTop: 4}}>{f.s}</div>
            </div>
          );
        })}
      </div>
      <Reveal at={c.fam2} style={{position: 'absolute', right: 140, bottom: 60, fontFamily: MONO, fontSize: 28, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed.
        <br />
        Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
