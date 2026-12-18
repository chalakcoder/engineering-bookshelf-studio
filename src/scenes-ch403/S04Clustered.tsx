import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, C, Chip, Layer, MONO, Packet, Panel, Pop, S403, Txt, cues, drift, prog, spot} from './kit';

const ROWS: Record<number, string> = {101: '101  u7  ₹520', 102: '102  u3  ₹90', 103: '103  u7  ₹1,240', 104: '104  u3  ₹310'};

export const S04Clustered: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const treeP = prog(frame, c.inno, 20);
  const split = prog(frame, c.why + 40, 30);
  const secP = prog(frame, c.seclook, 18);
  const leaf = (x: number, ids: number[], cap: string, at: number, s: number, ghost?: boolean) => (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: 560,
        width: 350,
        height: 240,
        boxSizing: 'border-box',
        borderRadius: 20,
        border: `4px ${ghost ? 'dashed' : 'solid'} ${s > 0.05 ? C.amber : ghost ? C.muted : C.line}`,
        backgroundColor: ghost ? 'transparent' : C.card,
        boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${C.amber}44` : undefined,
        padding: '14px 16px',
        opacity: ghost ? 0.55 + 0.45 * split : prog(frame, at, 18),
        transform: `translateY(${drift(frame, x, 2)}px)`,
      }}
    >
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{cap}</div>
      {ids.map((id) => (
        <div key={id} style={{marginTop: 10, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: C.amber, borderRadius: 10, padding: '8px 12px', whiteSpace: 'nowrap'}}>
          {ROWS[id]}
        </div>
      ))}
    </div>
  );
  const moving = split > 0 && split < 1;
  return (
    <S403 n={4} kicker="Where does the row live? · 3 of 4" title="Clustered index: the row lives inside">
      <Pop x={120} y={290} at={0} w={520} color={C.amber}>
        <Txt size={40}>Store the whole row in the primary-key index itself.</Txt>
      </Pop>
      <Pop x={120} y={430} at={c.inno} next={c.seclook} color={C.amber}>
        <Chip color={C.amber} bg={C.amberSoft} size={34}>
          MySQL InnoDB
        </Chip>
      </Pop>
      {/* PK B-tree */}
      <div style={{position: 'absolute', left: 880, top: 300, width: 560, height: 130, boxSizing: 'border-box', borderRadius: 20, border: `4px solid ${C.ink}`, backgroundColor: C.card, padding: '12px 20px', opacity: treeP, transform: `translateY(${(1 - treeP) * 20}px)`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>PK B-tree · root page</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 38, marginTop: 6}}>&lt; 103 &nbsp;|&nbsp; ≥ 103</div>
      </div>
      <Layer>
        <Arrow x1={1060} y1={430} x2={845} y2={556} p={treeP} color={C.ink} width={4} />
        <Arrow x1={1260} y1={430} x2={1235} y2={556} p={treeP} color={C.ink} width={4} />
        <Arrow x1={1420} y1={430} x2={1600} y2={556} p={split} color={C.ink} width={4} dash />
      </Layer>
      {leaf(670, [101, 102], 'leaf · full rows', c.inno + 30, spot(frame, c.fast + 40, 0.15))}
      {leaf(1060, split > 0.5 ? [103] : [103, 104], 'leaf · full rows', c.inno + 45, Math.max(spot(frame, c.double + 170, 0.15), spot(frame, c.why + 40, 0.2)))}
      {leaf(1450, split >= 1 ? [104] : [], split > 0.5 ? 'new page (split)' : 'free page', 0, spot(frame, c.why + 70, 0.2), true)}
      {moving && <Packet x1={1235} y1={760} x2={1625} y2={680} at={c.why + 40} len={30} color={C.amber} label="104" stay />}
      <Packet x1={1160} y1={430} x2={845} y2={600} at={c.fast + 10} len={36} color={C.good} label="PK 102" />
      <Pop x={670} y={830} at={c.fast + 40} next={c.seclook} color={C.good}>
        <Chip color={C.good} bg={C.goodSoft} size={34}>
          PK lookup: one trip, row is right there
        </Chip>
      </Pop>
      {/* secondary index stores the primary key */}
      <Panel x={120} y={520} w={500} h={280} cap="secondary: user_id" color={C.blue} p={Math.max(0.3, secP)} s={spot(frame, c.seclook, 0.2)} style={{borderStyle: secP < 0.5 ? 'dashed' : 'solid'}}>
        <div style={{opacity: secP}}>
          <Txt mono size={34}>user 3 → 102, 104</Txt>
          <Txt mono size={34} style={{marginTop: 10}}>
            user 7 → 101, <span style={{color: C.blue}}>103</span>
          </Txt>
          <Txt size={30} color={C.muted} bold={false} style={{marginTop: 12}}>
            holds the PK, not an address
          </Txt>
        </div>
      </Panel>
      <Packet x1={620} y1={640} x2={880} y2={365} at={c.double + 60} len={40} color={C.blue} label="103" />
      <Packet x1={1260} y1={430} x2={1235} y2={640} at={c.double + 130} len={36} color={C.blue} label="103" />
      {/* the two steps */}
      <div style={{position: 'absolute', left: 120, top: 900, display: 'flex', gap: 20}}>
        {[
          {t: '① user_id index → 103', at: c.double + 20, col: C.blue},
          {t: '② PK B-tree → full row', at: c.double + 130, col: C.amber},
          {t: 'rows move on split, secondary index untouched ✓', at: c.why + 110, col: C.good},
        ].map((f, i) => {
          const p = prog(frame, f.at, 16) * (i < 2 ? 1 - prog(frame, c.why + 100, 16) : 1);
          const show = i < 2 ? frame < c.why + 116 : true;
          if (!show) return null;
          return (
            <div key={f.t} style={{opacity: p, transform: `translateY(${(1 - p) * 20 + drift(frame, i, 2)}px) scale(${1 + 0.04 * spot(frame, f.at, 0)})`}}>
              <Chip color="#fff" bg={f.col} size={36}>
                {f.t}
              </Chip>
            </div>
          );
        })}
      </div>
      <Pop x={1400} y={830} at={c.sql} color={C.ink}>
        <Chip color={C.ink} bg={C.blueSoft} size={32}>
          SQL Server: 1 per table
        </Chip>
      </Pop>
    </S403>
  );
};
