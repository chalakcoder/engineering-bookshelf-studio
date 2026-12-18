import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, drift, prog} from '../common';
import {Box, Chip, Layer, LoopPacket, Mono, S6, Wire, cues, emph} from './kit';

const REG = [
  {x: 120, name: 'MUMBAI'},
  {x: 640, name: 'FRANKFURT'},
];

export const S09Multi: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const eMulti = emph(frame, c.multi, c.local);
  const eLocal = emph(frame, c.local, c.phone);
  const ePhone = emph(frame, c.phone, c.docs);
  const eDocs = emph(frame, c.docs, c.conf);
  const eConf = emph(frame, c.conf, c.avoid);
  const eAvoid = emph(frame, c.avoid);
  const conflict = frame >= c.conf + 40;
  return (
    <S6 n={9} kicker="Multi-leader" title="A leader in every region">
      {REG.map((r, i) => (
        <div key={r.name} style={{position: 'absolute', left: r.x, top: 290, width: 440, height: 500, boxSizing: 'border-box', border: `4px dashed ${C.line}`, borderRadius: 28, opacity: prog(frame, i * 12, 18)}}>
          <Mono style={{position: 'absolute', left: 24, top: 14}}>{r.name}</Mono>
        </div>
      ))}
      <Layer>
        <Wire x1={540} y1={430} x2={680} y2={430} p={prog(frame, 30, 16)} color={conflict ? C.bad : C.amber} dots={0} width={8} />
        <Wire x1={680} y1={470} x2={540} y2={470} p={prog(frame, 30, 16)} color={conflict ? C.bad : C.amber} dots={0} width={8} />
        {REG.map((r) => (
          <React.Fragment key={r.name}>
            <Wire x1={r.x + 110} y1={500} x2={r.x + 110} y2={560} p={prog(frame, 20, 16)} color={C.blue} dots={0} />
            <Wire x1={r.x + 330} y1={500} x2={r.x + 330} y2={560} p={prog(frame, 20, 16)} color={C.blue} dots={0} />
          </React.Fragment>
        ))}
      </Layer>
      {REG.map((r, i) => (
        <React.Fragment key={r.name}>
          <Box x={r.x + 40} y={360} w={360} h={140} p={eMulti.p} s={Math.max(eMulti.s, eLocal.s * 0.6, eConf.s)} color={conflict ? C.bad : C.amber} title={`Leader ${i ? 'B' : 'A'}`} sub={conflict ? `row 7 = ${i ? 'C' : 'B'}` : 'takes writes'} subColor={conflict ? C.bad : C.muted} bob={drift(frame, i, 3)} />
          {[0, 1].map((k) => (
            <Box key={k} x={r.x + 30 + k * 210} y={565} w={170} h={90} p={prog(frame, 20 + k * 6, 16)} color={C.blue} title="F" titleSize={44} center style={{padding: 6}} />
          ))}
          <div style={{position: 'absolute', left: r.x + 40, top: 690, opacity: eLocal.p}}>
            <Chip color={C.good} bg={C.goodSoft} size={32}>
              local users · fast write
            </Chip>
          </div>
          <LoopPacket x1={r.x + 220} y1={690} x2={r.x + 220} y2={505} from={c.local + 20 + i * 20} period={70} color={C.good} label="w" />
        </React.Fragment>
      ))}
      <LoopPacket x1={545} y1={430} x2={675} y2={430} from={40} period={80} color={C.amber} label="⇄" until={c.conf} />
      <LoopPacket x1={675} y1={470} x2={545} y2={470} from={80} period={80} color={C.amber} label="⇄" until={c.conf} />
      <div style={{position: 'absolute', left: 445, top: 498, width: 330, textAlign: 'center', opacity: eConf.p, transform: `scale(${1 + 0.1 * eConf.s + 0.03 * Math.sin(frame / 8) * eConf.p})`}}>
        <Chip color="#fff" bg={C.bad} size={36}>
          CONFLICT
        </Chip>
      </div>

      {/* devices: your phone is a leader */}
      <div style={{position: 'absolute', left: 1140, top: 290, opacity: ePhone.p}}>
        <Mono color={C.amber}>EVERY DEVICE IS A LEADER</Mono>
      </div>
      {['Phone', 'Laptop', 'Tablet'].map((d, i) => (
        <Box key={d} x={1140 + i * 225} y={340} w={210} h={150} p={prog(frame, c.phone + i * 15, 16)} s={ePhone.s} dim={ePhone.dim * 0.4} color={C.amber} title={d} sub={i === 0 && Math.floor(frame / 45) % 2 ? 'offline' : 'sync'} subColor={i === 0 && Math.floor(frame / 45) % 2 ? C.bad : C.good} titleSize={44} style={{padding: '8px 16px'}} bob={drift(frame, i + 3, 4)} />
      ))}
      <div style={{position: 'absolute', left: 1140, top: 540, opacity: eDocs.p}}>
        <Mono color={C.blue}>DOCS · FIGMA: EACH TAB = REPLICA</Mono>
      </div>
      {[0, 1, 2].map((i) => {
        const p = prog(frame, c.docs + i * 15, 16);
        const cur = [C.blue, C.good, C.amber][i];
        const cx = 30 + ((frame * (1.3 + i * 0.4) + i * 50) % 120);
        return (
          <div key={i} style={{position: 'absolute', left: 1140 + i * 225, top: 590, width: 210, height: 180, boxSizing: 'border-box', borderRadius: 18, backgroundColor: C.card, border: `4px solid ${eDocs.s > 0.05 ? cur : C.line}`, opacity: p * (1 - eDocs.dim * 0.4), overflow: 'hidden'}}>
            <div style={{height: 34, backgroundColor: C.line}} />
            {[0, 1, 2].map((l) => (
              <div key={l} style={{margin: '16px 18px 0', height: 14, borderRadius: 7, backgroundColor: '#E8E5DC', width: 150 - l * 30}} />
            ))}
            <div style={{position: 'absolute', left: cx, top: 74, width: 6, height: 40, backgroundColor: cur, opacity: Math.floor(frame / 15) % 2 ? 1 : 0.4}} />
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 830,
          width: 1680,
          boxSizing: 'border-box',
          padding: '24px 34px',
          borderRadius: 24,
          backgroundColor: C.ink,
          color: '#fff',
          fontFamily: HEAD,
          fontWeight: 700,
          fontSize: 48,
          opacity: eAvoid.p,
          transform: `translateY(${(1 - eAvoid.p) * 40}px)`,
        }}
      >
        Multi-leader: <span style={{color: '#FFB938'}}>avoid it</span> unless you really need it
      </div>
    </S6>
  );
};
