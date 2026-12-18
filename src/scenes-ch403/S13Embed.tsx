import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, C, Chip, HEAD, Layer, MONO, Panel, Pop, S403, Txt, cues, drift, prog, spot} from './kit';

const O = {x: 70, y: 640};
const ITEMS = [
  {t: 'flask', x: 560, y: 200, g: 'k', left: true},
  {t: 'kettle', x: 430, y: 250, g: 'k', left: true},
  {t: 'thermos', x: 470, y: 130, g: 'k', left: false},
  {t: 'phone', x: 150, y: 150, g: 'p', left: false},
  {t: 'charger', x: 230, y: 215, g: 'p', left: false},
  {t: 'earbuds', x: 120, y: 290, g: 'p', left: false},
  {t: 'kurta', x: 620, y: 560, g: 'c', left: false},
  {t: 'saree', x: 720, y: 490, g: 'c', left: true},
];
const GCOL: Record<string, string> = {k: C.good, p: C.blue, c: C.amber};
const QP = {x: 680, y: 290};

export const S13Embed: React.FC = () => {
  const c = cues(13);
  const frame = useCurrentFrame();
  const emb = prog(frame, c.embed, 18);
  const space = prog(frame, c.space, 18);
  const qIn = prog(frame, c.space + 120, 30);
  const dist = prog(frame, c.dist, 18);
  const eu = prog(frame, c.dist + 120, 18);
  const angA = Math.atan2(O.y - QP.y, QP.x - O.x);
  const angB = Math.atan2(O.y - ITEMS[0].y, ITEMS[0].x - O.x);
  const R = 170;
  const arc = `M ${O.x + R * Math.cos(angB)} ${O.y - R * Math.sin(angB)} A ${R} ${R} 0 0 0 ${O.x + R * Math.cos(angA)} ${O.y - R * Math.sin(angA)}`;
  const qx = O.x + (QP.x - O.x) * qIn + drift(frame, 3, 3);
  const qy = O.y + (QP.y - O.y) * qIn;
  return (
    <S403 n={13} kicker="Vector search · 1 of 3" title="Search by meaning: embeddings">
      <Panel x={120} y={290} w={790} h={132} cap="query" color={C.bad} p={prog(frame, 0, 16)} s={spot(frame, 10, 0.1)}>
        <Txt size={42} style={{fontFamily: HEAD}}>something to keep tea warm</Txt>
      </Panel>
      <Panel x={120} y={436} w={790} h={132} cap="product" color={C.good} p={prog(frame, 60, 16)} s={spot(frame, 60, 0.1)}>
        <Txt size={42} style={{fontFamily: HEAD}}>Steel vacuum flask</Txt>
      </Panel>
      <div style={{position: 'absolute', left: 620, top: 448, opacity: prog(frame, 160, 14), transform: `scale(${1 + 0.06 * spot(frame, 160, 0)})`}}>
        <Chip color="#fff" bg={C.bad} size={32}>
          0 shared words
        </Chip>
      </div>
      {/* embedding pipeline */}
      <Panel x={120} y={584} w={790} h={210} cap="embedding model (often an LLM)" color={C.blue} p={emb} s={spot(frame, c.embed, 0.15)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 36, width: 190, lineHeight: 1.1}}>tea warm…</div>
          <div style={{fontFamily: MONO, fontSize: 40, color: C.muted}}>→</div>
          <div style={{width: 150, height: 110, borderRadius: 18, backgroundColor: C.blue, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, textAlign: 'center', lineHeight: '104px', transform: `rotate(${drift(frame, 1, 2)}deg)`}}>model</div>
          <div style={{fontFamily: MONO, fontSize: 40, color: C.muted}}>→</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue, opacity: prog(frame, c.embed + 120, 16), lineHeight: 1.3}}>
            [0.12, -0.87,
            <br />
            0.33, … ]
          </div>
        </div>
      </Panel>
      {/* RAG */}
      <Panel x={120} y={810} w={790} h={180} cap="RAG: chatbot answers from your docs" color={C.amber} p={prog(frame, c.rag, 18)} s={spot(frame, c.rag, 0.15)}>
        <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
          {['question', 'nearest docs', 'LLM answer'].map((t, i) => (
            <React.Fragment key={t}>
              {i > 0 && <span style={{fontFamily: MONO, fontSize: 34, color: C.muted}}>→</span>}
              <span style={{opacity: prog(frame, c.rag + 30 + i * 30, 14)}}>
                <Chip color="#fff" bg={i === 1 ? C.good : C.amber} size={32}>
                  {t}
                </Chip>
              </span>
            </React.Fragment>
          ))}
        </div>
      </Panel>
      {/* vector space */}
      <Panel x={960} y={290} w={840} h={700} color={C.ink} p={Math.max(0.3, space)} style={{padding: 0, overflow: 'hidden', borderStyle: space < 0.5 ? 'dashed' : 'solid'}}>
        <svg width={832} height={692} viewBox="0 0 832 692" style={{opacity: space}}>
          <line x1={O.x} y1={O.y} x2={800} y2={O.y} stroke={C.line} strokeWidth={4} />
          <line x1={O.x} y1={O.y} x2={O.x} y2={40} stroke={C.line} strokeWidth={4} />
          {ITEMS.map((it, i) => {
            const p = prog(frame, c.space + 10 + i * 8, 14);
            const isF = i === 0;
            const s = isF ? spot(frame, c.space + 170, 0.3) : 0;
            return (
              <g key={it.t} opacity={p} transform={`translate(0 ${drift(frame, i, 3)})`}>
                <circle cx={it.x} cy={it.y} r={14 + 6 * s} fill={GCOL[it.g]} />
                <text x={it.left ? it.x - 22 : it.x + 22} y={it.y + 10} textAnchor={it.left ? 'end' : 'start'} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.ink}>
                  {it.t}
                </text>
              </g>
            );
          })}
          {/* the query lands next to the flask */}
          <circle cx={qx} cy={qy} r={16} fill={C.bad} opacity={qIn} />
          <text x={qx + 20} y={qy + 46} textAnchor="start" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={qIn}>
            query
          </text>
          {/* cosine angle */}
          <g opacity={dist}>
            <line x1={O.x} y1={O.y} x2={QP.x} y2={QP.y} stroke={C.bad} strokeWidth={4} />
            <line x1={O.x} y1={O.y} x2={ITEMS[0].x} y2={ITEMS[0].y} stroke={C.good} strokeWidth={4} />
            <path d={arc} fill="none" stroke={C.ink} strokeWidth={5} />
            <text x={O.x + 190} y={O.y - 40} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.ink}>
              cosine: angle
            </text>
          </g>
          <line x1={QP.x} y1={QP.y} x2={ITEMS[0].x} y2={ITEMS[0].y} stroke={C.amber} strokeWidth={6} strokeDasharray="10 8" opacity={eu} />
          <text x={720} y={215} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.amber} opacity={eu} textAnchor="middle">
            Euclidean
          </text>
        </svg>
        <div style={{position: 'absolute', left: 24, top: 18, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: space}}>similar meaning → nearby vectors</div>
      </Panel>
      <Pop x={1290} y={900} at={c.dims} color={C.blue} amp={2}>
        <Chip color="#fff" bg={C.blue} size={32}>
          2 dims here · real: 1,000+
        </Chip>
      </Pop>
      <Layer>
        <Arrow x1={910} y1={360} x2={960 + QP.x - 20} y2={290 + QP.y} p={prog(frame, c.space + 100, 20) * (1 - prog(frame, c.dist, 20))} color={C.bad} width={4} dash />
      </Layer>
    </S403>
  );
};
