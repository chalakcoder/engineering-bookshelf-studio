import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, C, Chip, HEAD, Layer, LoopPacket, MONO, Panel, Pop, S403, Txt, cues, drift, prog, spot} from './kit';

const ADDR = [
  ['0x12', '0x2F', '0x48', '0x5B'],
  ['0x7A', '0x63', '0x91', '0xA0'],
  ['0xC4', '0xB3', '0xD8', '0xE1'],
];
const HX = 840;
const HY = 350;
const SW = 226;
const SH = 120;
const GAP = 14;
const sx = (col: number) => HX + col * (SW + GAP);
const sy = (row: number) => HY + row * (SH + GAP);

export const S03Heap: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const heapP = prog(frame, c.heap, 20);
  const grow = prog(frame, c.grow, 24);
  const moved = prog(frame, c.move, 24);
  const fixA = prog(frame, c.move + 120, 18);
  const fixB = prog(frame, c.move + 200, 18);
  const idx = [
    {name: 'index: user_id', entry: 'user 7 → @0x7A', at: c.heap + 60, col: C.blue},
    {name: 'index: order_id', entry: '103 → @0x7A', at: c.many, col: C.amber},
    {name: 'index: date', entry: 'Oct 05 → @0x7A', at: c.many + 40, col: C.good},
  ];
  const target = {x: sx(0), y: sy(1)};
  return (
    <S403 n={3} kicker="Where does the row live? · 2 of 4" title="Heap file + pointers">
      <Pop x={120} y={290} at={0} color={C.ink}>
        <Txt size={40} style={{fontFamily: HEAD}}>
          Index gave us <span style={{color: C.blue}}>row 103</span>. Where is it?
        </Txt>
      </Pop>
      {idx.map((d, i) => (
        <Panel key={d.name} x={120} y={380 + i * 170} w={560} h={150} cap={d.name} color={d.col} p={prog(frame, d.at, 18)} s={spot(frame, d.at, 0.15)}>
          <Txt mono size={36}>{d.entry}</Txt>
        </Panel>
      ))}
      {/* heap file */}
      <div style={{position: 'absolute', left: HX, top: 290, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, opacity: heapP}}>
        heap file · unordered rows
        <span style={{marginLeft: 18, opacity: prog(frame, c.pg, 16)}}>
          <Chip color={C.blue} bg={C.blueSoft} size={30}>
            PostgreSQL
          </Chip>
        </span>
      </div>
      {ADDR.map((row, r) =>
        row.map((a, k) => {
          const isT = r === 1 && k === 0;
          const isNew = r === 2 && k === 0;
          const p = prog(frame, c.heap + (r * 4 + k) * 3, 14);
          const col = isT ? (moved > 0.5 ? C.muted : grow > 0.3 ? C.bad : C.blue) : isNew ? (moved > 0.5 ? C.good : C.line) : C.line;
          const s = isT ? Math.max(spot(frame, c.heap + 60, 0.3), spot(frame, c.grow, 0.3)) : isNew ? spot(frame, c.move, 0.3) : 0;
          return (
            <div
              key={a}
              style={{
                position: 'absolute',
                left: sx(k),
                top: sy(r),
                width: SW,
                height: SH,
                boxSizing: 'border-box',
                borderRadius: 16,
                border: `4px ${isNew && moved < 0.5 ? 'dashed' : 'solid'} ${col}`,
                backgroundColor: isT && moved < 0.5 ? (grow > 0.3 ? C.badSoft : C.blueSoft) : isNew && moved > 0.5 ? C.goodSoft : C.card,
                opacity: p,
                transform: `scale(${1 + 0.05 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${col}44` : undefined,
                padding: '10px 16px',
              }}
            >
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{a}</div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.ink, marginTop: 6}}>
                {isT ? (moved > 0.5 ? '→ 0xC4' : grow > 0.3 ? 'row 103 ++' : 'row 103') : isNew ? (moved > 0.5 ? 'row 103' : 'free') : `row ${[108, 101, 115, 102, 0, 111, 104, 119, 0, 106, 113, 110][r * 4 + k]}`}
              </div>
            </div>
          );
        }),
      )}
      {/* the row grows past its slot */}
      <div style={{position: 'absolute', left: target.x + SW - 10, top: target.y + 20, width: 150 * grow * (1 - moved), height: SH - 40, borderRadius: 12, backgroundColor: C.bad, opacity: 0.85 * (1 - moved)}} />
      <Layer>
        {idx.map((d, i) => (
          <Arrow key={d.name} x1={680} y1={455 + i * 170} x2={target.x} y2={target.y + SH / 2} p={prog(frame, d.at + 15, 18)} color={d.col} width={4} opacity={1 - 0.35 * fixB} />
        ))}
        <Arrow x1={target.x + SW / 2} y1={target.y + SH} x2={sx(0) + SW / 2} y2={sy(2)} p={prog(frame, c.move + 20, 18)} color={C.good} width={6} />
      </Layer>
      <LoopPacket x1={680} y1={455} x2={target.x} y2={target.y + SH / 2} from={c.heap + 80} period={110} color={C.blue} label="@0x7A" until={c.grow} />
      <Pop x={HX} y={sy(3) - 6} at={c.many} next={c.grow} color={C.good}>
        <Chip color={C.good} bg={C.goodSoft} size={34}>
          3 indexes · 1 copy of the row
        </Chip>
      </Pop>
      <Pop x={HX + 540} y={sy(3) - 6} at={c.grow} next={c.move} color={C.bad}>
        <Chip color={C.bad} bg={C.badSoft} size={34}>
          row grew: won't fit
        </Chip>
      </Pop>
      {/* the two fixes */}
      <div style={{position: 'absolute', left: 120, top: 890, display: 'flex', gap: 24}}>
        <div style={{opacity: fixA, transform: `translateY(${(1 - fixA) * 20 + drift(frame, 1, 2)}px) scale(${1 + 0.04 * spot(frame, c.move + 120, 0)})`}}>
          <Chip color="#fff" bg={C.amber} size={36}>
            A · rewrite the pointer in every index
          </Chip>
        </div>
        <div style={{opacity: fixB, transform: `translateY(${(1 - fixB) * 20 + drift(frame, 2, 2)}px) scale(${1 + 0.04 * spot(frame, c.move + 200, 0)})`}}>
          <Chip color="#fff" bg={C.good} size={36}>
            B · leave a forwarding pointer
          </Chip>
        </div>
      </div>
    </S403>
  );
};
