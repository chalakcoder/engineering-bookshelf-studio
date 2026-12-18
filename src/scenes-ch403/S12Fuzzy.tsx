import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, MONO, Panel, S403, Slot, Txt, cues, prog, spot} from './kit';

type N = {id: string; ch: string; x: number; y: number; parent?: string; kind: 'main' | 'ok' | 'bad'};
const NODES: N[] = [
  {id: 'r', ch: '·', x: 40, y: 150, kind: 'main'},
  {id: 's', ch: 's', x: 130, y: 150, parent: 'r', kind: 'main'},
  {id: 'a', ch: 'a', x: 220, y: 150, parent: 's', kind: 'main'},
  {id: 'm', ch: 'm', x: 310, y: 150, parent: 'a', kind: 'main'},
  {id: 's2', ch: 's', x: 400, y: 150, parent: 'm', kind: 'main'},
  {id: 'u', ch: 'u', x: 490, y: 150, parent: 's2', kind: 'ok'},
  {id: 'n', ch: 'n', x: 580, y: 150, parent: 'u', kind: 'ok'},
  {id: 'g', ch: 'g', x: 670, y: 150, parent: 'n', kind: 'ok'},
  {id: 'o', ch: 'o', x: 490, y: 250, parent: 's2', kind: 'bad'},
  {id: 'n2', ch: 'n', x: 580, y: 250, parent: 'o', kind: 'bad'},
  {id: 'n3', ch: 'n', x: 310, y: 55, parent: 'a', kind: 'bad'},
  {id: 'd', ch: 'd', x: 400, y: 55, parent: 'n3', kind: 'bad'},
];
const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
const TRI = ['sam', 'ams', 'msu', 'sun', 'ung'];

export const S12Fuzzy: React.FC = () => {
  const c = cues(12);
  const frame = useCurrentFrame();
  const edit = prog(frame, c.edit, 18);
  const uIn = prog(frame, c.edit + 120, 18);
  const auto = prog(frame, c.auto, 18);
  const walk = prog(frame, c.auto + 150, 150);
  const judged = frame >= c.auto + 300;
  const tri = prog(frame, c.tri, 18);
  const cost = prog(frame, c.cost, 18);
  const A = 'samsng'.split('');
  const B = 'samsung'.split('');
  return (
    <S403 n={12} kicker="Full-text search · 2 of 2" title="Typos: fuzzy search">
      {/* search box */}
      <div style={{position: 'absolute', left: 120, top: 290, width: 760, height: 100, boxSizing: 'border-box', borderRadius: 50, border: `4px solid ${C.ink}`, backgroundColor: C.card, display: 'flex', alignItems: 'center', paddingLeft: 34, gap: 24, opacity: prog(frame, 0, 16)}}>
        <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>search</span>
        <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 44}}>samsng</span>
        <span style={{marginLeft: 'auto', marginRight: 20, opacity: prog(frame, 50, 14)}}>
          <Chip color="#fff" bg={C.bad} size={30}>
            0 exact hits
          </Chip>
        </span>
      </div>
      {/* edit distance */}
      <Panel x={120} y={415} w={760} h={295} cap="edit distance" color={C.good} p={edit} s={spot(frame, c.edit, 0.15)}>
        {[A, B].map((w, row) => (
          <div key={row} style={{display: 'flex', gap: 8, marginTop: row ? 12 : 0}}>
            {(row === 0 ? [...w.slice(0, 4), '_', ...w.slice(4)] : w).map((ch, i) => {
              const isU = row === 1 && i === 4;
              const gap = row === 0 && ch === '_';
              return (
                <div
                  key={i}
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: 12,
                    border: `3px ${gap ? 'dashed' : 'solid'} ${isU ? C.good : C.line}`,
                    backgroundColor: isU ? (uIn > 0.5 ? C.good : C.goodSoft) : C.card,
                    color: isU && uIn > 0.5 ? '#fff' : gap ? C.muted : C.ink,
                    fontFamily: MONO,
                    fontWeight: 600,
                    fontSize: 38,
                    textAlign: 'center',
                    lineHeight: '64px',
                    transform: `scale(${1 + 0.12 * (isU ? spot(frame, c.edit + 120, 0) : 0)})`,
                  }}
                >
                  {gap ? '' : ch}
                </div>
              );
            })}
          </div>
        ))}
        <Txt mono size={34} color={C.good} style={{marginTop: 14, opacity: uIn}}>
          + insert "u" → distance = 1
        </Txt>
      </Panel>
      {/* trie + Levenshtein automaton */}
      <Panel x={940} y={290} w={860} h={410} cap="trie of terms + Levenshtein automaton" color={C.blue} p={auto} s={spot(frame, c.auto, 0.15)}>
        <svg width={800} height={310} style={{position: 'absolute', left: 24, top: 66}}>
          {NODES.filter((n) => n.parent).map((n) => {
            const p = byId[n.parent!];
            return <line key={n.id} x1={p.x} y1={p.y} x2={n.x} y2={n.y} stroke={judged ? (n.kind === 'bad' ? C.bad : C.good) : C.line} strokeWidth={5} opacity={judged && n.kind === 'bad' ? 0.5 : 1} />;
          })}
          {NODES.map((n) => {
            const col = judged ? (n.kind === 'bad' ? C.bad : C.good) : C.blue;
            return (
              <g key={n.id} opacity={judged && n.kind === 'bad' ? 0.55 : 1}>
                <circle cx={n.x} cy={n.y} r={30} fill="#fff" stroke={col} strokeWidth={5} />
                <text x={n.x} y={n.y + 11} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={32} fill={C.ink}>
                  {n.ch}
                </text>
              </g>
            );
          })}
          {frame >= c.auto + 150 && (
            <circle cx={40 + (judged ? ((frame - c.auto - 300) % 120) / 120 : walk) * 630} cy={150} r={38} fill="none" stroke={C.amber} strokeWidth={6} opacity={0.9} />
          )}
          <text x={710} y={160} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good} opacity={judged ? 1 : 0}>
            ✓
          </text>
        </svg>
        <div style={{position: 'absolute', left: 24, top: 340, display: 'flex', gap: 12, opacity: judged ? 1 : 0}}>
          <Chip color="#fff" bg={C.good} size={30}>
            samsung · 1 edit
          </Chip>
          <Chip color={C.bad} bg={C.badSoft} size={30}>
            samson · 2
          </Chip>
          <Chip color={C.bad} bg={C.badSoft} size={30}>
            sand · 3
          </Chip>
        </div>
      </Panel>
      {/* trigrams */}
      <Panel x={120} y={730} w={1100} h={260} cap='substring "sung"? trigrams' color={C.amber} p={Math.max(0.3, tri)} s={spot(frame, c.tri, 0.15)} style={{borderStyle: tri < 0.5 ? 'dashed' : 'solid'}}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
          <Txt mono size={36} style={{width: 210, opacity: tri}}>
            samsung
          </Txt>
          {TRI.map((t, i) => {
            const hit = (t === 'sun' || t === 'ung') && frame >= c.tri + 200;
            return <Slot key={t} t={t} w={130} color={hit ? C.good : C.amber} p={prog(frame, c.tri + 60 + i * 15, 14)} s={hit ? spot(frame, c.tri + 200, 0.3) : 0} />;
          })}
        </div>
        <div style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 16, opacity: prog(frame, c.tri + 170, 14)}}>
          <Txt mono size={36} style={{width: 210}}>
            "sung"
          </Txt>
          <Slot t="sun" w={130} color={C.good} />
          <Slot t="ung" w={130} color={C.good} />
          <Txt mono size={30} color={C.good}>
            → both match samsung
          </Txt>
        </div>
      </Panel>
      <Panel x={1260} y={730} w={540} h={260} cap="the cost: index size" color={C.bad} p={Math.max(0.3, cost)} s={spot(frame, c.cost, 0.15)} style={{borderStyle: cost < 0.5 ? 'dashed' : 'solid'}}>
        {[
          {t: 'word index', v: 0.28, col: C.blue, at: c.cost + 20},
          {t: 'trigram index', v: 0.95, col: C.bad, at: c.cost + 60},
        ].map((b, i) => (
          <div key={b.t} style={{marginTop: i ? 14 : 0}}>
            <Txt mono size={30} color={C.muted} style={{opacity: cost}}>
              {b.t}
            </Txt>
            <div style={{width: 480 * b.v * prog(frame, b.at, 30), height: 40, borderRadius: 20, backgroundColor: b.col, marginTop: 4, transform: `scaleY(${1 + 0.1 * spot(frame, b.at, 0)})`}} />
          </div>
        ))}
      </Panel>
    </S403>
  );
};
