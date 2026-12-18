import React from 'react';
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, ease, prog, sceneTiming} from '../common';

const WORDS = [
  {k: 'w1', t: 'Performance', c: '#8FA8FF'},
  {k: 'w2', t: 'Reliability', c: '#5FD39A'},
  {k: 'w3', t: 'Scalability', c: '#FFB938'},
  {k: 'w4', t: 'Maintainability', c: '#FF8A80'},
];

/** Speedometer: needle swings from fast (left) towards slow (right). */
const Gauge: React.FC<{size: number}> = ({size}) => {
  const frame = useCurrentFrame();
  const swing = interpolate(frame, [10, 70, 120], [-80, 70, 55], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const a = swing + Math.sin(frame / 9) * 3;
  const arc = (from: number, to: number) => {
    const r = 150;
    const p = (d: number) => [200 + r * Math.sin((d * Math.PI) / 180), 200 - r * Math.cos((d * Math.PI) / 180)];
    const [x1, y1] = p(from);
    const [x2, y2] = p(to);
    return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
  };
  return (
    <svg width={size} height={size * 0.62} viewBox="0 20 400 250">
      <path d={arc(-90, -30)} stroke="#5FD39A" strokeWidth={30} fill="none" />
      <path d={arc(-28, 28)} stroke="#FFB938" strokeWidth={30} fill="none" />
      <path d={arc(30, 90)} stroke="#FF6B5E" strokeWidth={30} fill="none" />
      <g transform={`rotate(${a} 200 200)`}>
        <polygon points="194,200 206,200 200,70" fill="#E9ECF5" />
      </g>
      <circle cx={200} cy={200} r={18} fill="#E9ECF5" />
      <text x={60} y={262} fill="#9AA0B4" fontFamily={MONO} fontSize={24}>fast</text>
      <text x={300} y={262} fill="#9AA0B4" fontFamily={MONO} fontSize={24}>slow</text>
    </svg>
  );
};

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 2);
  const c = t.cues;
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1100}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: '#8FA8FF', letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 2 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 138, fontWeight: 700, lineHeight: 1.0, marginTop: 26, letterSpacing: -3}}>
            Fast, reliable, <span style={{color: '#FFB938'}}>scalable?</span>
          </div>
        </Reveal>
        <Reveal at={c.users}>
          <div style={{fontSize: 52, marginTop: 44, color: '#D9DCE6', lineHeight: 1.25}}>
            Slow or flaky software <b style={{color: '#fff'}}>may as well not exist.</b>
          </div>
        </Reveal>
        <Reveal at={c.ch}>
          <div style={{marginTop: 30, fontFamily: HEAD, fontSize: 44, fontWeight: 600, color: '#8FA8FF'}}>
            Nonfunctional requirements: not <i>what</i> it does, but <i>how well</i>.
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 130, top: 250, opacity: prog(frame, 0, 30)}}>
        <Gauge size={520} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 790, display: 'flex', gap: 26}}>
        {WORDS.map((w) => {
          const p = prog(frame, c[w.k] - 4, 16);
          return (
            <div
              key={w.k}
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 40}px) scale(${0.9 + p * 0.1})`,
                fontFamily: HEAD,
                fontWeight: 700,
                fontSize: 50,
                color: w.c,
                border: `4px solid ${w.c}`,
                borderRadius: 22,
                padding: '18px 34px',
                backgroundColor: 'rgba(255,255,255,0.04)',
              }}
            >
              {w.t}
            </div>
          );
        })}
      </div>
      <Reveal at={c.measure} style={{position: 'absolute', left: 140, top: 935, fontSize: 44, color: '#D9DCE6'}}>
        …and a way to <b style={{color: '#fff'}}>measure</b> each one.
      </Reveal>
      <Reveal at={c.measure} style={{position: 'absolute', right: 140, bottom: 60, fontFamily: MONO, fontSize: 28, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed.
        <br />
        Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
