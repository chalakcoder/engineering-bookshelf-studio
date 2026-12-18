import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Bar, Box, Chip, Layer, LoopPacket, S601, Wire, cues, lit, pulse} from './kit';

export const S05Semi: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const swapped = frame >= c.swap + 30;
  const syncIdx = swapped ? 1 : 0;
  const fol = [
    {y: 300, t: 'Follower 1'},
    {y: 480, t: 'Follower 2'},
    {y: 660, t: 'Follower 3'},
  ];
  const eTwo = lit(frame, c.two, c.swap, C.good);
  const eMy = lit(frame, c.mysql, c.pg, C.amber);
  const ePg = lit(frame, c.pg, c.quorum, C.blue);
  const eQ = lit(frame, c.quorum, undefined, C.good);
  const wait = prog(frame, c.mysql + 40, 110);
  const fellBack = frame >= c.mysql + 155;
  return (
    <S601 n={5} kicker="Sync vs async · 3 of 3" title="Semi-sync: one waits, rest don&apos;t">
      <Layer>
        {fol.map((f, i) => {
          const isSync = i === syncIdx && frame >= c.one;
          return <Wire key={f.t} x1={450} y1={575} x2={636} y2={f.y + 65} p={prog(frame, 10 + i * 6, 16)} color={isSync ? C.good : C.blue} dots={0} dash={!isSync} width={isSync ? 8 : 6} />;
        })}
      </Layer>
      <Box x={120} y={500} w={330} h={150} title="Leader" sub="OK after 1 ack" color={C.amber} p={prog(frame, 0, 18)} s={Math.max(spot(frame, c.semi + 10, 0.1), eTwo.s)} bob={drift(frame, 0, 3)} />
      {fol.map((f, i) => {
        const isSync = i === syncIdx && frame >= c.one;
        const slow = i === 0 && swapped;
        return (
          <Box
            key={f.t}
            x={640}
            y={f.y}
            w={360}
            h={130}
            title={f.t}
            titleSize={40}
            sub={slow ? 'slow… now async' : isSync ? 'sync: waits' : 'async'}
            subColor={slow ? C.amber : isSync ? C.good : C.muted}
            color={slow ? C.amber : isSync ? C.good : C.blue}
            p={prog(frame, 8 + i * 6, 18)}
            s={isSync ? Math.max(spot(frame, i === 0 ? c.one : c.swap + 30, 0.15), i === 0 ? eTwo.s : 0) : 0}
            bob={drift(frame, i + 1, 3)}
          />
        );
      })}
      <LoopPacket x1={636} y1={fol[syncIdx].y + 65} x2={450} y2={575} from={c.one + 30} period={80} color={C.good} label="ack" />
      <LoopPacket x1={450} y1={575} x2={636} y2={fol[(syncIdx + 1) % 3].y + 65} from={c.one + 10} period={140} color={C.blue} label="…" />
      <div style={{position: 'absolute', left: 120, top: 860, ...eTwo.style}}>
        <Chip color={C.good} bg={C.goodSoft} size={36}>
          every OK ⇒ on ≥ 2 nodes
        </Chip>
      </div>
      <div style={{position: 'absolute', left: 120, top: 940, opacity: prog(frame, c.swap, 16)}}>
        <Chip color={C.amber} bg={C.amberSoft} size={32}>
          sync one slow? promote another
        </Chip>
      </div>
      {/* MySQL twist */}
      <div style={{position: 'absolute', left: 1080, top: 300, width: 720, boxSizing: 'border-box', padding: '18px 26px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${fellBack ? C.bad : C.amber}`, ...eMy.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>MySQL semi-sync</div>
        <div style={{position: 'relative', height: 60, marginTop: 14}}>
          <Bar x={0} y={0} w={500} v={wait} color={fellBack ? C.bad : C.amber} label="waiting for ack…" />
          <div style={{position: 'absolute', left: 510, top: 6, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad}}>timeout</div>
        </div>
        <div style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 14}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: '#fff', backgroundColor: fellBack ? C.muted : C.good, borderRadius: 12, padding: '6px 16px', textDecoration: fellBack ? 'line-through' : undefined}}>SEMI-SYNC</div>
          <div style={{fontFamily: MONO, fontSize: 34, color: C.muted, opacity: fellBack ? 1 : 0.2}}>→</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: '#fff', backgroundColor: C.bad, borderRadius: 12, padding: '6px 16px', opacity: fellBack ? 1 : 0.15, transform: `scale(${1 + 0.08 * spot(frame, c.mysql + 155, 0)})`}}>ASYNC</div>
        </div>
        <div style={{fontSize: 36, marginTop: 12, opacity: prog(frame, c.mysql + 220, 16)}}>
          Available, but the <b style={{color: C.bad}}>guarantee is gone</b>
        </div>
      </div>
      {/* PostgreSQL */}
      <div style={{position: 'absolute', left: 1080, top: 640, width: 720, boxSizing: 'border-box', padding: '16px 26px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${C.blue}`, ...ePg.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>PostgreSQL</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue, marginTop: 6, lineHeight: 1.3}}>
          synchronous_standby_names
          <br />= 'ANY 1 (f1, f2, f3)'
        </div>
      </div>
      {/* quorum teaser */}
      <div style={{position: 'absolute', left: 1080, top: 865, width: 720, display: 'flex', alignItems: 'center', gap: 10, ...eQ.style}}>
        {Array.from({length: 5}).map((_, i) => {
          const on = i < 3;
          const pl = on ? pulse(frame, c.quorum + 20 + i * 6, 60) : 0;
          return <div key={i} style={{width: 40, height: 40, borderRadius: 20, flexShrink: 0, backgroundColor: on ? C.good : C.line, boxShadow: on ? `0 0 0 ${6 * pl}px ${C.good}44` : undefined}} />;
        })}
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 36, marginLeft: 10, whiteSpace: 'nowrap'}}>
          3 of 5 = quorum <span style={{color: C.muted, fontSize: 32}}>· Part 4</span>
        </div>
      </div>
    </S601>
  );
};
