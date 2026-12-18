import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, prog, sceneTiming} from '../common';

/** Old and new servers passing packets both ways. */
const VersionArt: React.FC = () => {
  const frame = useCurrentFrame();
  const box = (x: number, col: string, t: string, i: number) => (
    <g opacity={prog(frame, i * 10, 20)}>
      <rect x={x} y={60} width={190} height={380} rx={26} fill="#1C2130" stroke={col} strokeWidth={6} />
      <text x={x + 95} y={140} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={72} fill={col}>
        {t}
      </text>
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x={x + 30} y={190 + k * 56} width={130} height={30} rx={8} fill={col} opacity={0.35} />
      ))}
    </g>
  );
  const dots = [0, 1, 2].map((k) => ((frame / 40 + k / 3) % 1));
  return (
    <svg width={560} height={500} viewBox="0 0 560 500">
      {box(10, '#8FA8FF', 'v1', 0)}
      {box(360, '#FFB938', 'v2', 1)}
      {dots.map((d, k) => (
        <rect key={`a${k}`} x={210 + d * 130} y={180} width={22} height={22} rx={5} fill="#5FD39A" opacity={prog(frame, 30, 20)} />
      ))}
      {dots.map((d, k) => (
        <rect key={`b${k}`} x={340 - d * 130} y={320} width={22} height={22} rx={5} fill="#FF8A80" opacity={prog(frame, 30, 20)} />
      ))}
    </svg>
  );
};

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 5);
  const c = t.cues;
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1120}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: '#8FA8FF', letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 5 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 132, fontWeight: 700, lineHeight: 1.0, marginTop: 26, letterSpacing: -3}}>
            Change your data <span style={{color: '#FFB938'}}>without breaking</span> it
          </div>
        </Reveal>
        <Reveal at={c.side}>
          <div style={{fontSize: 50, marginTop: 44, color: '#D9DCE6', lineHeight: 1.25}}>
            <b style={{color: '#8FA8FF'}}>Old code</b> and <b style={{color: '#FFB938'}}>new code</b> run side by side, reading each other's data.
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 100, top: 200, opacity: prog(frame, 0, 30)}}>
        <VersionArt />
      </div>
      <div style={{position: 'absolute', left: 140, top: 820, display: 'flex', gap: 24}}>
        {[
          {at: c.ch, t: 'Encoding formats', s: 'JSON · Protobuf · Avro', col: '#8FA8FF'},
          {at: c.ch + 40, t: 'Dataflow', s: 'databases · services · messages', col: '#5FD39A'},
        ].map((f) => {
          const p = prog(frame, f.at, 16);
          return (
            <div key={f.t} style={{opacity: p, transform: `translateY(${(1 - p) * 40}px)`, border: `4px solid ${f.col}`, borderRadius: 20, padding: '14px 28px'}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: f.col}}>{f.t}</div>
              <div style={{fontFamily: MONO, fontSize: 26, color: '#C8CCD8', marginTop: 4}}>{f.s}</div>
            </div>
          );
        })}
      </div>
      <Reveal at={c.ch + 40} style={{position: 'absolute', right: 140, bottom: 60, fontFamily: MONO, fontSize: 28, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed.
        <br />
        Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
