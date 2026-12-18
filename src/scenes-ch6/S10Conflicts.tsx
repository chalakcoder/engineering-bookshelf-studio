import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, drift, prog} from '../common';
import {Box, Cell, Layer, LoopPacket, Mono, S6, Wire, cues, emph} from './kit';

export const S10Conflicts: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const eT = emph(frame, c.title, c.concur);
  const eC = emph(frame, c.concur, c.lww);
  const eLww = emph(frame, c.lww, c.sib);
  const eSib = emph(frame, c.sib, c.cart);
  const eCart = emph(frame, c.cart, c.crdt);
  const eCrdt = emph(frame, c.crdt);
  const drop = prog(frame, c.lww + 80, 30);
  return (
    <S6 n={10} kicker="Multi-leader" title="Resolving conflicting writes">
      <Layer>
        <Wire x1={600} y1={365} x2={790} y2={365} p={prog(frame, 20, 16)} color={C.blue} dots={0} />
        <Wire x1={1320} y1={365} x2={1130} y2={365} p={prog(frame, 20, 16)} color={C.amber} dots={0} />
      </Layer>
      <Box x={120} y={290} w={480} h={150} p={eT.p} s={eT.s} color={C.blue} title="Leader 1" sub="title: A → B" bob={drift(frame, 0, 3)} />
      <Box x={1320} y={290} w={480} h={150} p={prog(frame, 15, 18)} s={eT.s} color={C.amber} title="Leader 2" sub="title: A → C" bob={drift(frame, 1, 3)} />
      <LoopPacket x1={610} y1={365} x2={800} y2={365} from={30} period={80} color={C.blue} label="B" />
      <LoopPacket x1={1310} y1={365} x2={1120} y2={365} from={30} period={80} color={C.amber} label="C" />
      <div style={{position: 'absolute', left: 810, top: 320, width: 300, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 60, color: C.bad, opacity: prog(frame, 50, 16), transform: `scale(${1 + 0.04 * Math.sin(frame / 10)})`}}>
        B or C?
      </div>
      <div style={{position: 'absolute', left: 120, top: 460, width: 1680, textAlign: 'center', opacity: eC.p * (1 - eC.dim * 0.4), transform: `scale(${1 + eC.s * 0.03})`}}>
        <Mono color={C.ink} size={32}>CONCURRENT = NEITHER KNEW ABOUT THE OTHER (NOT ABOUT CLOCKS)</Mono>
      </div>

      <Box x={120} y={530} w={800} h={210} p={eLww.p} s={eLww.s} dim={eLww.dim * 0.5} color={C.bad} title="Last write wins" style={{justifyContent: 'flex-start'}}>
        <div style={{display: 'flex', gap: 16, marginTop: 18, alignItems: 'center'}}>
          <div style={{opacity: 1 - drop * 0.75, transform: `translateY(${drop * 20}px)`}}>
            <Cell t="B @10:01" color={C.blue} strike={drop > 0.5} />
          </div>
          <Cell t="C @10:02 wins" color={C.amber} s={eLww.s} />
          <Mono color={C.bad} size={30} style={{opacity: drop}}>B dropped</Mono>
        </div>
      </Box>
      <Box x={120} y={770} w={800} h={210} p={eSib.p} s={eSib.s} dim={eSib.dim * 0.5} color={C.blue} title="Keep both (siblings)" style={{justifyContent: 'flex-start'}}>
        <div style={{display: 'flex', gap: 16, marginTop: 18, alignItems: 'center'}}>
          <Cell t="B" color={C.blue} w={70} />
          <Cell t="C" color={C.amber} w={70} />
          <Mono color={C.ink} size={30}>→ app merges</Mono>
        </div>
      </Box>

      <Box x={960} y={530} w={840} h={450} p={eCart.p} s={Math.max(eCart.s, eCrdt.s)} color={C.good} title="Shopping cart" style={{justifyContent: 'flex-start'}}>
        {[
          {who: 'Phone', gone: 'Book', d: 20},
          {who: 'Laptop', gone: 'DVD', d: 40},
        ].map((dv) => (
          <div key={dv.who} style={{display: 'flex', gap: 12, alignItems: 'center', marginTop: 16, opacity: prog(frame, c.cart + dv.d, 15)}}>
            <Mono color={C.muted} size={30} style={{width: 140}}>{dv.who}</Mono>
            {['Soap', 'Book', 'DVD'].map((it) => (
              <Cell key={it} t={it} color={it === dv.gone ? C.line : C.blue} strike={it === dv.gone} w={120} />
            ))}
          </div>
        ))}
        <div style={{display: 'flex', gap: 12, alignItems: 'center', marginTop: 22, opacity: prog(frame, c.cart + 90, 15)}}>
          <Mono color={C.bad} size={30} style={{width: 140}}>Union</Mono>
          {['Soap', 'Book', 'DVD'].map((it) => (
            <Cell key={it} t={it} color={it === 'Soap' ? C.blue : C.bad} w={120} s={it !== 'Soap' ? eCart.s : 0} />
          ))}
          <Mono color={C.bad} size={30}>✗ back!</Mono>
        </div>
        <div style={{display: 'flex', gap: 12, alignItems: 'center', marginTop: 22, opacity: eCrdt.p}}>
          <Mono color={C.good} size={30} style={{width: 140}}>CRDT</Mono>
          <Cell t="Soap" color={C.good} w={120} s={eCrdt.s} />
          <Mono color={C.good} size={30}>✓ deletes remembered</Mono>
        </div>
      </Box>
    </S6>
  );
};
