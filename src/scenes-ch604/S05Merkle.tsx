import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, LoopPacket, Packet, Panel, S604, Verdict, cues, lit} from './kit';

const RANGES = ['a-c', 'd-f', 'g-i', 'j-l', 'm-o', 'p-r', 's-u', 'v-z'];
// hashes per level; the R3 tree differs along the path root → L1[1] → L2[2] → leaf[5]
const H1 = {root: ['9f3'], l1: ['a71', '4c2'], l2: ['e05', '3bd', '77a', 'c19']};
const H3 = {root: ['2d8'], l1: ['a71', 'f60'], l2: ['e05', '3bd', '1e4', 'c19']};
const PATH = {l1: 1, l2: 2, leaf: 5};

const LEVEL_Y = {root: 340, l1: 470, l2: 600, leaf: 730};

export const S05Merkle: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const tree = prog(frame, c.merkle, 20);
  const grid = prog(frame, 10, 18) * (1 - tree);
  const steps = [c.root, c.descend, c.descend + 45, c.range];
  const compared = Math.min(100_000_000, Math.max(0, Math.floor(((Math.min(frame, c.merkle) - c.problem) / 30) * 2350)));
  const Tree: React.FC<{x0: number; h: typeof H1; side: 0 | 1}> = ({x0, h, side}) => {
    const W = 780;
    const nodes: React.ReactNode[] = [];
    const lines: React.ReactNode[] = [];
    const pos = (lvl: 'root' | 'l1' | 'l2' | 'leaf', i: number) => {
      const n = lvl === 'root' ? 1 : lvl === 'l1' ? 2 : lvl === 'l2' ? 4 : 8;
      return x0 + (W / n) * (i + 0.5);
    };
    const build = {leaf: c.merkle, l2: c.merkle + 70, l1: c.merkle + 140, root: c.merkle + 210};
    const levels: ('root' | 'l1' | 'l2' | 'leaf')[] = ['root', 'l1', 'l2', 'leaf'];
    levels.forEach((lvl, li) => {
      const n = lvl === 'root' ? 1 : lvl === 'l1' ? 2 : lvl === 'l2' ? 4 : 8;
      for (let i = 0; i < n; i++) {
        const onPath = lvl === 'root' || (lvl === 'l1' && i === PATH.l1) || (lvl === 'l2' && i === PATH.l2) || (lvl === 'leaf' && i === PATH.leaf);
        const sibling = !onPath && ((lvl === 'l1') || (lvl === 'l2' && Math.floor(i / 2) === PATH.l1) || (lvl === 'leaf' && Math.floor(i / 2) === PATH.l2));
        const at = steps[li];
        const checked = frame >= at;
        const bad = onPath && checked;
        const good = sibling && checked;
        const s = onPath ? spot(frame, at, 0.25) : 0;
        const w = lvl === 'leaf' ? 86 : lvl === 'l2' ? 150 : lvl === 'l1' ? 170 : 200;
        const x = pos(lvl, i);
        const label = lvl === 'leaf' ? RANGES[i] : (h[lvl] as string[])[i];
        const col = bad ? C.bad : good ? C.good : lvl === 'leaf' ? C.ink : C.blue;
        const p = prog(frame, build[lvl], 16);
        if (li < 3) {
          const childLvl = levels[li + 1];
          [2 * i, 2 * i + 1].forEach((ci) => {
            lines.push(<line key={`${lvl}${i}-${ci}`} x1={x} y1={LEVEL_Y[lvl] + 70} x2={pos(childLvl, ci)} y2={LEVEL_Y[childLvl]} stroke={bad && (childLvl === 'leaf' ? ci === PATH.leaf : childLvl === 'l1' ? ci === PATH.l1 : ci === PATH.l2) && frame >= steps[li + 1] ? C.bad : C.line} strokeWidth={5} opacity={prog(frame, build[lvl], 16)} />);
          });
        }
        nodes.push(
          <div
            key={`${lvl}${i}`}
            style={{
              position: 'absolute',
              left: x - w / 2,
              top: LEVEL_Y[lvl],
              width: w,
              height: 70,
              boxSizing: 'border-box',
              borderRadius: 14,
              border: `4px solid ${col}`,
              backgroundColor: bad ? C.badSoft : good ? C.goodSoft : '#fff',
              fontFamily: MONO,
              fontWeight: 600,
              fontSize: lvl === 'leaf' ? 30 : 34,
              color: col === C.ink ? C.ink : col,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: p,
              transform: `translateY(${(1 - p) * 20}px) scale(${1 + 0.1 * s})`,
              boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${C.bad}44` : undefined,
            }}
          >
            {label}
          </div>,
        );
      }
    });
    return (
      <>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {lines}
        </svg>
        {nodes}
        {side === 1 && null}
      </>
    );
  };
  const Grid: React.FC<{x0: number}> = ({x0}) => {
    const cur = frame < c.problem ? Math.floor(frame / 6) % 32 : Math.floor(frame / 3) % 32;
    return (
      <div style={{position: 'absolute', left: x0 + 20, top: 350, width: 740, display: 'flex', flexWrap: 'wrap', gap: 12, opacity: grid}}>
        {Array.from({length: 32}).map((_, i) => (
          <div key={i} style={{width: 80, height: 80, borderRadius: 12, backgroundColor: i === cur ? C.amber : C.blueSoft, border: `3px solid ${i === cur ? C.amber : C.line}`, transform: i === cur ? 'scale(1.1)' : undefined}} />
        ))}
      </div>
    );
  };
  return (
    <S604 n={5} kicker="Catching up · 3 of 3" title="Anti-entropy and Merkle trees">
      <Panel x={120} y={300} w={780} h={520} label="R1" color={C.blue} p={prog(frame, 0, 18)} bg="rgba(255,255,255,0.4)" />
      <Panel x={1020} y={300} w={780} h={520} label="R3" color={C.blue} p={prog(frame, 6, 18)} bg="rgba(255,255,255,0.4)" />
      <Grid x0={120} />
      <Grid x0={1020} />
      {frame < c.merkle + 10 && <LoopPacket x1={905} y1={560} x2={1015} y2={560} from={20} period={60} color={C.amber} label="diff" />}
      <Tree x0={120} h={H1} side={0} />
      <Tree x0={1020} h={H3} side={1} />
      {/* root mismatch marker */}
      <div style={{position: 'absolute', left: 900, top: 330, width: 120, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 80, color: C.bad, opacity: prog(frame, c.root + 10, 14), transform: `scale(${1 + 0.2 * spot(frame, c.root + 10, 0)})`}}>≠</div>
      <Packet x1={510 - 390 + 780 / 8 * 5.5} y1={800} x2={1020 + 780 / 8 * 5.5} y2={800} at={c.range + 30} len={50} color={C.good} label="sync p–r" />
      {/* bottom strip */}
      <div style={{position: 'absolute', left: 120, top: 860, display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{...lit(frame, 20, c.problem, C.blue).style}}>
          <Chip color={C.blue} bg={C.blueSoft} size={36}>
            background diff · no fixed order
          </Chip>
        </div>
        <div style={{...lit(frame, c.problem, c.merkle, C.bad).style}}>
          <Chip color={C.bad} bg={C.badSoft} size={36}>
            key by key: {compared.toLocaleString('en-US')} / 100,000,000
          </Chip>
        </div>
      </div>
      <Verdict x={120} y={930} p={prog(frame, c.range + 60, 16)} color={C.good} size={38} s={spot(frame, c.range + 60, 0.1)}>
        7 hash checks → 1 range to copy
      </Verdict>
      <div style={{position: 'absolute', left: 1020, top: 932, display: 'flex', gap: 18, alignItems: 'center'}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, opacity: prog(frame, c.who, 16)}}>used by</div>
        {['Cassandra', 'Riak'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.who + 20 + i * 25, 16), transform: `translateY(${drift(frame, i, 2)}px) scale(${1 + 0.05 * spot(frame, c.who + 20 + i * 25, 0)})`}}>
            <Chip color="#fff" bg={C.blue} size={38}>
              {t}
            </Chip>
          </div>
        ))}
      </div>
    </S604>
  );
};
