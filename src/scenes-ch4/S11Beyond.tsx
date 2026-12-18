import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, Mono, S4, cues, rnd} from './kit';

const PTS = Array.from({length: 26}, (_, i) => [30 + rnd(i) * 420, 20 + rnd(i + 50) * 250]);
const VEC = [
  {t: 'Cancel subscription', x: 420, y: 70, near: true, lx: 432, ly: 104, a: 'end'},
  {t: 'Close your account', x: 420, y: 220, near: true, lx: 432, ly: 254, a: 'end'},
  {t: 'Star schemas', x: 60, y: 240, near: false, lx: 48, ly: 274, a: 'start'},
  {t: 'Shipping times', x: 60, y: 50, near: false, lx: 48, ly: 84, a: 'start'},
];

export const S11Beyond: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const box = prog(frame, c.geo + 30, 20);
  const nn = prog(frame, c.hnsw, 20);
  return (
    <S4 n={11} kicker="Beyond one key" title="Maps, words and meanings">
      <div style={{position: 'absolute', left: 120, top: 300, display: 'flex', gap: 30}}>
        <Reveal at={c.geo}>
          <Card style={{padding: 24, width: 540, height: 560, boxSizing: 'border-box'}}>
            <Mono color={C.blue}>SPATIAL · R-TREE</Mono>
            <Label size={34} style={{marginTop: 4}}>Latitude and longitude at once</Label>
            <svg width={490} height={300} viewBox="0 0 490 300" style={{marginTop: 12}}>
              <rect x={0} y={0} width={490} height={300} rx={14} fill="#ECE9E0" />
              <rect x={170} y={80} width={170 * box} height={130 * box} fill={C.blueSoft} stroke={C.blue} strokeWidth={4} />
              {PTS.map(([x, y], i) => {
                const inside = x > 170 && x < 340 && y > 80 && y < 210 && box > 0.9;
                return <circle key={i} cx={x} cy={y} r={9} fill={inside ? C.blue : C.muted} />;
              })}
            </svg>
            <div style={{fontSize: 26, color: C.muted, marginTop: 10}}>Find everything inside the box</div>
          </Card>
        </Reveal>
        <Reveal at={c.text}>
          <Card style={{padding: 24, width: 540, height: 560, boxSizing: 'border-box'}}>
            <Mono color={C.amber}>FULL-TEXT · INVERTED INDEX</Mono>
            <Label size={34} style={{marginTop: 4}}>Each word → documents</Label>
            <div style={{fontFamily: MONO, fontSize: 28, marginTop: 20, lineHeight: 1.9}}>
              <div>
                red → <b>d1</b> d3 <b>d4</b>
              </div>
              <div>
                apples → <b>d1</b> d2 <b>d4</b>
              </div>
              <div style={{color: C.good, fontWeight: 700, opacity: prog(frame, c.text + 50)}}>red AND apples → d1, d4</div>
            </div>
            <div style={{fontSize: 26, color: C.muted, marginTop: 14}}>Lucene, Elasticsearch, Postgres GIN</div>
          </Card>
        </Reveal>
        <Reveal at={c.vec}>
          <Card style={{padding: 24, width: 540, height: 560, boxSizing: 'border-box'}}>
            <Mono color={C.good}>VECTOR · EMBEDDINGS</Mono>
            <Label size={34} style={{marginTop: 4}}>Search by meaning</Label>
            <svg width={490} height={300} viewBox="0 0 490 300" style={{marginTop: 12}}>
              <rect x={0} y={0} width={490} height={300} rx={14} fill="#ECE9E0" />
              {VEC.map((v) => (
                <g key={v.t}>
                  <line x1={300} y1={150} x2={v.x} y2={v.y} stroke={C.good} strokeWidth={3} opacity={v.near ? nn : 0} />
                  <circle cx={v.x} cy={v.y} r={10} fill={v.near && nn > 0.5 ? C.good : C.muted} />
                  <text x={v.lx} y={v.ly} fontFamily={MONO} fontSize={17} textAnchor={v.a as 'start' | 'end'} fill={C.ink}>
                    {v.t}
                  </text>
                </g>
              ))}
              <circle cx={300} cy={150} r={12} fill={C.amber} />
              <text x={280} y={156} fontFamily={MONO} fontSize={17} textAnchor="end" fill={C.amber}>
                “terminate contract”
              </text>
            </svg>
            <div style={{fontSize: 26, color: C.muted, marginTop: 10}}>HNSW / IVF find nearest neighbours</div>
          </Card>
        </Reveal>
      </div>
      <Reveal at={c.rag} style={{position: 'absolute', left: 120, top: 900, width: 1680, textAlign: 'center'}}>
        <Label size={38} color={C.blue}>Vector search is the engine behind RAG</Label>
      </Reveal>
    </S4>
  );
};
