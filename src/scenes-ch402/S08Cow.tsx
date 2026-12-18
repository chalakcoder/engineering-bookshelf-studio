import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Layer, LoopPacket, S402, Wire, cues, pulse} from './kit';

const W = 220;
const H = 110;
const N = {
  R: {x: 560, y: 310},
  I1: {x: 330, y: 520},
  I2: {x: 790, y: 520},
  La: {x: 120, y: 740},
  Lb: {x: 450, y: 740},
  Lc: {x: 790, y: 740},
  R2: {x: 1450, y: 310},
  I12: {x: 1450, y: 520},
  Lb2: {x: 1450, y: 740},
};
const top = (k: keyof typeof N) => [N[k].x + W / 2, N[k].y] as const;
const bot = (k: keyof typeof N) => [N[k].x + W / 2, N[k].y + H] as const;

export const S08Cow: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const swapped = frame >= c.swap + 30;
  const pLb2 = prog(frame, c.copy, 18);
  const pI12 = prog(frame, c.up, 18);
  const pR2 = prog(frame, c.up + 70, 18);
  const swapP = prog(frame, c.swap + 30, 20);
  const oldDim = swapped ? 0.5 : 0;
  const snapP = prog(frame, c.snap, 18);
  const line = (a: readonly [number, number], b: readonly [number, number], p: number, col: string, dash = false, key = '') => (
    <Wire key={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} p={p} color={col} dots={0} dash={dash} width={5} />
  );
  return (
    <S402 n={8} kicker="B-trees · a different fix" title="Copy-on-write: never overwrite">
      <Layer>
        {line(bot('R'), top('I1'), prog(frame, 8, 16), C.blue, false, 'a')}
        {line(bot('R'), top('I2'), prog(frame, 8, 16), C.blue, false, 'b')}
        {line(bot('I1'), top('La'), prog(frame, 14, 16), C.blue, false, 'c')}
        {line(bot('I1'), top('Lb'), prog(frame, 14, 16), C.blue, false, 'd')}
        {line(bot('I2'), top('Lc'), prog(frame, 14, 16), C.blue, false, 'e')}
        {line(bot('I12'), top('Lb2'), prog(frame, c.up + 20, 16), C.amber, false, 'f')}
        {line([N.I12.x, N.I12.y + H - 20], [N.La.x + W, N.La.y + 30], prog(frame, c.up + 40, 20), C.amber, true, 'g')}
        {line(bot('R2'), top('I12'), prog(frame, c.up + 90, 16), C.amber, false, 'h')}
        {line([N.R2.x, N.R2.y + H - 10], [N.I2.x + W, N.I2.y + 20], prog(frame, c.up + 110, 20), C.amber, true, 'i')}
        {/* root pointer */}
        {line([920, 365], [N.R.x + W + 4, 365], (1 - swapP) * prog(frame, 20, 16), C.ink, false, 'j')}
        {line([1250, 365], [N.R2.x - 4, 365], swapP, C.good, false, 'k')}
        {/* snapshot reader */}
        {line([N.R.x - 120, 470], [N.R.x + 20, N.R.y + H], snapP, C.blue, true, 'l')}
      </Layer>
      <Box x={N.R.x} y={N.R.y} w={W} h={H} title="R" sub="root" center color={C.blue} dim={oldDim} p={prog(frame, 4, 16)} bob={drift(frame, 0, 2)} />
      <Box x={N.I1.x} y={N.I1.y} w={W} h={H} title="I1" sub="interior" center color={C.blue} dim={oldDim} p={prog(frame, 10, 16)} />
      <Box x={N.I2.x} y={N.I2.y} w={W} h={H} title="I2" sub="shared" center color={C.blue} p={prog(frame, 10, 16)} s={spot(frame, c.up + 110, 0)} />
      <Box x={N.La.x} y={N.La.y} w={W} h={H} title="La" sub="shared" center color={C.blue} p={prog(frame, 16, 16)} s={spot(frame, c.up + 40, 0)} />
      <Box x={N.Lb.x} y={N.Lb.y} w={W} h={H} title="Lb" sub="334: v1" center color={C.blue} dim={oldDim} p={prog(frame, 16, 16)} s={spot(frame, c.copy, 0.1)} />
      <Box x={N.Lc.x} y={N.Lc.y} w={W} h={H} title="Lc" sub="shared" center color={C.blue} p={prog(frame, 16, 16)} />
      {/* new copies */}
      <Box x={N.Lb2.x} y={N.Lb2.y} w={W} h={H} title="Lb′" sub="334: v2" subColor={C.amber} center color={C.amber} p={pLb2} s={spot(frame, c.copy + 10, 0.15)} bob={drift(frame, 3, 2)} />
      <Box x={N.I12.x} y={N.I12.y} w={W} h={H} title="I1′" sub="copy" subColor={C.amber} center color={C.amber} p={pI12} s={spot(frame, c.up, 0.15)} bob={drift(frame, 4, 2)} />
      <Box x={N.R2.x} y={N.R2.y} w={W} h={H} title="R′" sub="new root" subColor={C.amber} center color={swapped ? C.good : C.amber} p={pR2} s={Math.max(spot(frame, c.up + 70, 0.15), spot(frame, c.swap + 30, 0.2))} bob={drift(frame, 5, 2)} />
      <div style={{position: 'absolute', left: N.Lb2.x - 8, top: N.Lb2.y + H + 14, width: W + 16, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: pLb2}}>new location</div>
      {/* the root pointer */}
      <div
        style={{
          position: 'absolute',
          left: 920,
          top: 310,
          width: 330,
          height: H,
          boxSizing: 'border-box',
          borderRadius: 20,
          backgroundColor: C.ink,
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: prog(frame, 20, 16),
          transform: `scale(${1 + 0.06 * spot(frame, c.swap, 0.1)})`,
          boxShadow: `0 0 0 ${8 * pulse(frame, c.swap + 30, 60)}px ${C.good}44`,
        }}
      >
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#C8CCD8'}}>root pointer</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>{swapped ? '→ R′' : '← R'}</div>
      </div>
      <div style={{position: 'absolute', left: 950, top: 440, opacity: prog(frame, c.swap, 16), transform: `scale(${1 + 0.05 * spot(frame, c.swap, 0)})`}}>
        <Chip color={C.good} bg={C.goodSoft} size={32}>
          one atomic switch
        </Chip>
      </div>
      {/* snapshot reader */}
      <Box x={120} y={380} w={300} h={H} title="Reader" sub="old root" color={C.blue} p={snapP} s={spot(frame, c.snap, 0.15)} titleSize={40} />
      <LoopPacket x1={300} y1={490} x2={N.R.x + 30} y2={N.R.y + H - 10} from={c.snap + 20} period={90} color={C.blue} label="read" />
      {/* bottom line */}
      <div style={{position: 'absolute', left: 120, top: 900, display: 'flex', gap: 20}}>
        <div style={{opacity: prog(frame, c.swap + 90, 16)}}>
          <Chip color={C.ink} bg={C.line} size={32}>crash before switch → old tree intact</Chip>
        </div>
        <div style={{opacity: prog(frame, c.snap + 60, 16), transform: `scale(${1 + 0.05 * spot(frame, c.snap + 60, 0)})`}}>
          <Chip color={C.blue} bg={C.blueSoft} size={32}>free snapshots · Ch. 8</Chip>
        </div>
        <div style={{opacity: prog(frame, c.cost, 16), transform: `scale(${1 + 0.06 * spot(frame, c.cost, 0)})`}}>
          <Chip color={C.bad} bg={C.badSoft} size={32}>cost: 3 pages for 1 change</Chip>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1620, top: 222, fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.muted, opacity: prog(frame, 30, 20)}}>LMDB</div>
    </S402>
  );
};
