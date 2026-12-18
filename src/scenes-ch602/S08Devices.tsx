import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Layer, LoopPacket, S602, Wire, cues, lit} from './kit';

const Region: React.FC<{x: number; y: number; name: string; p: number; s?: number; children?: React.ReactNode}> = ({x, y, name, p, s = 0, children}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: 500,
      height: 320,
      boxSizing: 'border-box',
      borderRadius: 28,
      border: `5px dashed ${s > 0.05 ? C.good : C.muted}`,
      backgroundColor: 'rgba(255,255,255,0.45)',
      opacity: p,
      transform: `scale(${1 + 0.03 * s})`,
    }}
  >
    <div style={{position: 'absolute', left: 24, top: 14, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted}}>{name}</div>
    {children}
  </div>
);

export const S08Devices: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const reg = prog(frame, c.regions, 18);
  const same = prog(frame, c.same, 24);
  return (
    <S602 n={8} kicker="Read your writes · harder" title="One user, two devices">
      <Layer>
        <Wire x1={500} y1={375} x2={640} y2={520} p={prog(frame, c.central, 16)} color={C.amber} dots={1} period={60} opacity={1 - same} />
        <Wire x1={640} y1={620} x2={500} y2={800} p={prog(frame, c.central + 60, 16)} color={C.amber} dots={1} period={60} opacity={1 - same} />
        <Wire x1={500} y1={360} x2={1296} y2={430} p={reg} color={C.ink} dots={2} period={80} />
        <Wire x1={500} y1={880} x2={1296} y2={830} p={reg} color={C.blue} dots={same > 0.5 ? 0 : 2} period={80} opacity={1 - same * 0.8} dash={same > 0.5} />
        <Wire x1={500} y1={840} x2={1296} y2={520} p={same} color={C.good} dots={2} period={70} />
      </Layer>
      <Box x={120} y={290} w={380} h={170} title="Laptop" sub="wrote #2001" color={C.ink} s={spot(frame, 20, 0)} bob={drift(frame, 0, 3)} />
      <Box
        x={120}
        y={770}
        w={380}
        h={190}
        title="Phone"
        sub={frame >= c.central + 60 ? 'needs ≥ #2001' : frame >= c.nometa ? 'last write? no idea' : 'opens app'}
        subColor={frame >= c.nometa && frame < c.central + 60 ? C.bad : C.muted}
        color={C.blue}
        p={prog(frame, 60, 18)}
        s={spot(frame, c.nometa, 0)}
        bob={drift(frame, 1, 3)}
      />
      {/* central metadata */}
      <div style={{position: 'absolute', left: 640, top: 470, width: 520, height: 210, boxSizing: 'border-box', padding: '18px 26px', borderRadius: 26, backgroundColor: C.ink, color: '#fff', ...lit(frame, c.central, c.regions, C.amber).style, opacity: prog(frame, c.central, 18) * (1 - 0.45 * prog(frame, c.regions, 20)) * (1 - same)}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#9AA0B4'}}>central metadata</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, marginTop: 8}}>asha → #2001</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FFB938', marginTop: 6}}>not on one device</div>
      </div>
      {/* regions */}
      <Region x={1300} y={280} name="Region A" p={Math.max(reg, 0.35 * prog(frame, 20, 30))} s={spot(frame, c.same, 0.2)}>
        <Box x={40} y={80} w={420} h={170} title="Leader" sub="@ #2001" subColor={C.good} color={C.amber} bob={drift(frame, 2, 2)} />
      </Region>
      <Region x={1300} y={650} name="Region B" p={Math.max(reg, 0.35 * prog(frame, 20, 30))}>
        <Box x={40} y={80} w={420} h={170} title="Follower" sub="@ #1998" subColor={C.bad} color={C.blue} bob={drift(frame, 3, 2)} dim={same} />
      </Region>
      <div style={{position: 'absolute', left: 720, top: 300, transform: 'rotate(5deg)', opacity: prog(frame, c.regions + 60, 16)}}>
        <Chip color={C.ink} bg={C.amberSoft} size={30}>home broadband</Chip>
      </div>
      <div style={{position: 'absolute', left: 700, top: 880, transform: 'rotate(-3deg)', opacity: prog(frame, c.regions + 130, 16) * (1 - same * 0.6)}}>
        <Chip color={C.ink} bg={C.blueSoft} size={30}>mobile network</Chip>
      </div>
      <div style={{position: 'absolute', left: 560, top: 720, opacity: same, transform: `scale(${1 + 0.05 * spot(frame, c.same + 20, 0)})`}}>
        <Chip color="#fff" bg={C.good} size={34}>route all of Asha’s devices → Region A</Chip>
      </div>
      <LoopPacket x1={500} y1={840} x2={1296} y2={520} from={c.same + 30} period={90} color={C.good} label="read" />
    </S602>
  );
};
