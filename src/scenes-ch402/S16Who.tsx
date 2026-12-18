import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Ghost, Panel, S402, cues, pulse} from './kit';

const List: React.FC<{items: string[]; at: number; col: string; bg: string}> = ({items, at, col, bg}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 22}}>
      {items.map((n, i) => {
        const a = at + 20 + i * 40;
        const p = prog(frame, a, 16);
        return (
          <div
            key={n}
            style={{
              opacity: p,
              transform: `translateX(${(1 - p) * 30}px) translateY(${drift(frame, i, 2)}px) scale(${1 + 0.05 * spot(frame, a, 0)})`,
              transformOrigin: 'left center',
              fontFamily: HEAD,
              fontWeight: 700,
              fontSize: 44,
              color: col,
              backgroundColor: bg,
              borderRadius: 16,
              padding: '10px 22px',
            }}
          >
            {n}
          </div>
        );
      })}
    </div>
  );
};

export const S16Who: React.FC = () => {
  const c = cues(16);
  const frame = useCurrentFrame();
  const myP = prog(frame, c.myrocks, 18);
  const swap = prog(frame, c.myrocks + 120, 40);
  const pickP = prog(frame, c.pick, 18);
  const knob = 0.5 + 0.4 * Math.sin((frame - c.pick) / 30);
  return (
    <S402 n={16} kicker="Showdown · the verdict" title="Who runs what">
      <Panel x={120} y={290} w={520} h={540} title="B-tree" color={C.blue} p={prog(frame, c.btlist, 18)} s={spot(frame, c.btlist, 0.1)} dim={prog(frame, c.lsmlist, 20) * 0.3}>
        <List items={['PostgreSQL', 'MySQL InnoDB', 'SQL Server', 'Oracle']} at={c.btlist} col={C.blue} bg={C.blueSoft} />
      </Panel>
      <Ghost x={1280} y={290} w={520} h={540} p={prog(frame, 20, 20)} gone={prog(frame, c.lsmlist, 10)} label="LSM" />
      <Panel x={1280} y={290} w={520} h={540} title="LSM-tree" color={C.amber} p={prog(frame, c.lsmlist, 18)} s={spot(frame, c.lsmlist, 0.1)} dim={prog(frame, c.myrocks, 20) * 0.3}>
        <List items={['RocksDB', 'Cassandra', 'ScyllaDB', 'HBase']} at={c.lsmlist} col={C.amber} bg={C.amberSoft} />
      </Panel>

      {/* MyRocks: swap the engine under MySQL */}
      <Ghost x={680} y={290} w={560} h={540} p={prog(frame, 20, 20)} gone={prog(frame, c.myrocks, 10)} label="a twist" />
      <Panel x={680} y={290} w={560} h={540} title="MyRocks" color={C.good} p={myP} s={spot(frame, c.myrocks, 0.1)}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>built at Facebook</div>
        <div style={{marginTop: 20, height: 100, borderRadius: 18, backgroundColor: C.ink, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 48}}>MySQL</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, textAlign: 'center', margin: '8px 0'}}>storage engine ↓</div>
        <div style={{position: 'relative', height: 100, borderRadius: 18, border: `4px dashed ${C.line}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: swap * 110, width: '100%', height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: C.blueSoft, color: C.blue, fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>InnoDB</div>
          <div style={{position: 'absolute', left: 0, top: (swap - 1) * 110, width: '100%', height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: C.amberSoft, color: C.amber, fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>RocksDB</div>
        </div>
        <div style={{display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap'}}>
          <div style={{opacity: prog(frame, c.myrocks + 200, 16)}}>
            <Chip color={C.good} bg={C.goodSoft} size={30}>less disk</Chip>
          </div>
          <div style={{opacity: prog(frame, c.myrocks + 250, 16)}}>
            <Chip color={C.good} bg={C.goodSoft} size={30}>less SSD wear</Chip>
          </div>
        </div>
      </Panel>

      {/* verdict */}
      <div style={{position: 'absolute', left: 120, top: 870, opacity: prog(frame, c.blend, 16), transform: `scale(${1 + 0.05 * spot(frame, c.blend, 0)})`, transformOrigin: 'left center'}}>
        <Chip color={C.ink} bg={C.line} size={34}>some engines blend both</Chip>
      </div>
      <div style={{position: 'absolute', left: 700, top: 860, width: 1100, height: 90, opacity: pickP}}>
        <div style={{position: 'absolute', left: 0, top: 18, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue}}>read-heavy</div>
        <div style={{position: 'absolute', left: 210, top: 34, width: 560, height: 12, borderRadius: 6, background: `linear-gradient(90deg, ${C.blue}, ${C.amber})`}} />
        <div style={{position: 'absolute', left: 210 + knob * 560 - 22, top: 18, width: 44, height: 44, borderRadius: 22, backgroundColor: '#fff', border: `6px solid ${C.ink}`, boxSizing: 'border-box', boxShadow: `0 0 0 ${8 * pulse(frame, c.pick + 30, 60)}px ${C.ink}22`}} />
        <div style={{position: 'absolute', left: 800, top: 18, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber}}>write-heavy</div>
      </div>
      <div style={{position: 'absolute', left: 900, top: 935, fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.ink, opacity: prog(frame, c.pick + 60, 16)}}>Which fits MY workload?</div>
    </S402>
  );
};
