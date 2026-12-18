import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, prog, sceneTiming} from '../common';

const MODELS = [
  {t: '▦ Tables', c: '#8FA8FF'},
  {t: '{ } Documents', c: '#FFB938'},
  {t: '◉ Graphs', c: '#5FD39A'},
  {t: '▤ Event logs', c: '#FF8A80'},
  {t: '⊞ Data frames', c: '#C8A2FF'},
];

const NODES = [
  [120, 80],
  [330, 40],
  [450, 210],
  [250, 300],
  [70, 260],
  [470, 380],
];
const EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 0],
  [3, 0],
  [2, 5],
  [3, 5],
];

const MiniGraph: React.FC = () => {
  const frame = useCurrentFrame();
  const pos = NODES.map(([x, y], i) => [x + Math.sin(frame / 30 + i) * 10, y + Math.cos(frame / 26 + i * 2) * 10]);
  return (
    <svg width={540} height={440} viewBox="0 0 540 440">
      {EDGES.map(([a, b], i) => {
        const p = prog(frame, 10 + i * 6, 20);
        const [x1, y1] = pos[a];
        const [x2, y2] = pos[b];
        return <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke="#E9ECF5" strokeWidth={4} opacity={0.6} />;
      })}
      {pos.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={26 * prog(frame, i * 5, 16)} fill={MODELS[i % 5].c} stroke="#11141C" strokeWidth={5} />
      ))}
    </svg>
  );
};

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 3);
  const c = t.cues;
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1100}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: '#8FA8FF', letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 3 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 132, fontWeight: 700, lineHeight: 1.0, marginTop: 26, letterSpacing: -3}}>
            Tables, documents or <span style={{color: '#FFB938'}}>graphs?</span>
          </div>
        </Reveal>
        <Reveal at={c.shape + 20}>
          <div style={{fontSize: 50, marginTop: 44, color: '#D9DCE6', lineHeight: 1.25}}>
            The shape of your data decides which questions are <b style={{color: '#fff'}}>easy</b>, and which are <b style={{color: '#FF8A80'}}>painful</b>.
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 120, top: 200, opacity: prog(frame, 0, 30)}}>
        <MiniGraph />
      </div>
      <div style={{position: 'absolute', left: 140, top: 790, display: 'flex', gap: 18}}>
        {MODELS.map((m, i) => {
          const p = prog(frame, c.models + i * 14, 16);
          return (
            <div
              key={m.t}
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 40}px)`,
                fontFamily: HEAD,
                fontWeight: 700,
                fontSize: 40,
                color: m.c,
                border: `4px solid ${m.c}`,
                borderRadius: 20,
                padding: '14px 24px',
                whiteSpace: 'nowrap',
              }}
            >
              {m.t}
            </div>
          );
        })}
      </div>
      <Reveal at={c.each} style={{position: 'absolute', left: 140, top: 930, fontSize: 40, color: '#D9DCE6'}}>
        …what each is good at, and how you query it.
      </Reveal>
      <Reveal at={c.each} style={{position: 'absolute', right: 140, bottom: 60, fontFamily: MONO, fontSize: 28, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed.
        <br />
        Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
