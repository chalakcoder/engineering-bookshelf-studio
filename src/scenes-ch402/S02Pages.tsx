import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, drift, prog, spot} from '../common';
import {Chip, Ghost, KPage, Layer, Lbl, Packet, Panel, S402, Wire, cues, pulse} from './kit';

const GX = (j: number) => 120 + j * 168;
const GY = (r: number) => 650 + r * 135;

export const S02Pages: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const lsmDim = prog(frame, c.pages, 20);
  const refsP = prog(frame, c.refs, 18);
  const ptrs = [
    {i: 0, to: 4},
    {i: 2, to: 6},
    {i: 4, to: 8},
    {i: 6, to: 9},
  ];
  const segs = [
    {w: 600, t: 'seg 1 · 64 MB'},
    {w: 280, t: 'seg 2'},
    {w: 440, t: 'seg 3 · 20 MB'},
  ];
  const inplace = frame >= c.inplace + 30;
  const sweep = frame >= c.hw ? Math.floor((frame - c.hw) / 6) % 20 : -1;
  return (
    <S402 n={2} kicker="B-trees · the building block" title="Pages, not segments">
      {/* recall: LSM segments */}
      <Panel x={120} y={290} w={780} h={310} title="Part 1 · LSM segments" color={C.amber} p={prog(frame, 6, 18)} dim={lsmDim} s={spot(frame, 10, 0)}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16}}>
          {segs.map((sg, i) => {
            const p = prog(frame, 30 + i * 30, 16);
            return (
              <div key={sg.t} style={{width: sg.w * p, height: 44, borderRadius: 12, backgroundColor: C.amber, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, lineHeight: '44px', paddingLeft: 14, overflow: 'hidden', whiteSpace: 'nowrap', boxSizing: 'border-box'}}>
                {sg.t}
              </div>
            );
          })}
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 14, opacity: prog(frame, 120, 18)}}>any size · written once · never changed</div>
      </Panel>

      <Ghost x={960} y={290} w={840} h={310} p={prog(frame, 20, 20)} gone={prog(frame, c.refs, 10)} label="B-tree page" />
      <Ghost x={120} y={650} w={1662} h={255} p={prog(frame, 20, 20)} gone={prog(frame, c.pages + 20, 10)} label="the disk" />
      {/* one B-tree page with references to other pages */}
      <Panel x={960} y={290} w={840} h={310} title="Inside page #2" color={C.blue} p={refsP} s={spot(frame, c.refs, 0)} dim={prog(frame, c.inplace, 20) * 0.5}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6}}>keys + page numbers (pointers on disk)</div>
      </Panel>
      <KPage x={1000} y={430} keys={['p4', '100', 'p6', '200', 'p8', '300', 'p9']} cellW={88} hot={frame >= c.refs + 40 ? [0, 2, 4, 6] : []} p={refsP} />
      <Layer>
        {ptrs.map((pt, k) => (
          <Wire key={k} x1={1058 + 98 * pt.i} y1={516} x2={GX(pt.to) + 75} y2={GY(0) - 4} p={prog(frame, c.refs + 50 + k * 12, 18)} color={C.amber} dots={1} period={80} width={4} r={8} />
        ))}
      </Layer>

      {/* the disk as fixed-size pages */}
      {Array.from({length: 20}).map((_, k) => {
        const r = Math.floor(k / 10);
        const j = k % 10;
        const p = prog(frame, c.pages + 20 + k * 4, 14);
        const isTarget = k === 8;
        const tgt = isTarget ? spot(frame, c.inplace + 30, 0.2) : 0;
        const ptrHit = frame >= c.refs + 60 && [4, 6, 8, 9].includes(k) ? 0.4 : 0;
        const sw = sweep === k ? 0.6 : 0;
        const lit = Math.max(tgt, ptrHit, sw, spot(frame, c.addr + k * 3, 0, 20) * 0.6);
        const col = isTarget && inplace ? C.amber : C.blue;
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: GX(j),
              top: GY(r),
              width: 150,
              height: 120,
              boxSizing: 'border-box',
              borderRadius: 16,
              backgroundColor: isTarget && inplace ? C.amberSoft : C.card,
              border: `4px solid ${lit > 0.05 ? col : C.line}`,
              boxShadow: lit > 0.02 ? `0 0 0 ${7 * lit}px ${col}44` : '0 8px 20px rgba(20,24,33,0.06)',
              opacity: p,
              transform: `translateY(${(1 - p) * 20}px) scale(${1 + 0.05 * tgt})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: MONO,
              fontWeight: 600,
            }}
          >
            <div style={{fontSize: 36, color: C.ink, opacity: prog(frame, c.addr + k * 3, 12)}}>#{k}</div>
            <div style={{fontSize: 30, color: isTarget && inplace ? C.amber : C.muted}}>{isTarget && frame >= c.inplace ? (inplace ? 'v2' : 'v1') : '4 KB'}</div>
          </div>
        );
      })}
      <Packet x1={GX(8) + 75} y1={GY(0) - 120} x2={GX(8) + 75} y2={GY(0) + 40} at={c.inplace} len={30} color={C.amber} label="update" />
      <div style={{position: 'absolute', left: 120, top: 935, display: 'flex', gap: 18, alignItems: 'center'}}>
        <div style={{opacity: prog(frame, c.pages + 40, 18)}}>
          <Chip color={C.blue} bg={C.blueSoft}>fixed size: 4–16 KB</Chip>
        </div>
        <div style={{opacity: prog(frame, c.inplace + 40, 18), transform: `scale(${1 + 0.05 * spot(frame, c.inplace + 40, 0)})`}}>
          <Chip color={C.amber} bg={C.amberSoft}>overwrite in place</Chip>
        </div>
        <div style={{opacity: prog(frame, c.hw, 18), transform: `translateY(${drift(frame, 2, 2)}px) scale(${1 + 0.05 * spot(frame, c.hw, 0)})`}}>
          <Chip color={C.good} bg={C.goodSoft}>matches disk blocks</Chip>
        </div>
      </div>
      <Lbl x={1480} y={950} p={prog(frame, c.addr, 18)} color={C.muted}>
        <span style={{display: 'inline-block', transform: `scale(${1 + 0.05 * pulse(frame, c.addr, 60)})`}}>page # = address</span>
      </Lbl>
    </S402>
  );
};
