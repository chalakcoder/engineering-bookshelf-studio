import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, prog, spot} from '../common';
import {Box, M, Node, Overlay, S10, T, Tag, Wire, cues, pulse} from './kit';

export const S04Need: React.FC = () => {
  const c = cues(4);
  const f = useCurrentFrame();
  const v = c.video;
  const u = c.upload;
  const missing = f > c.old + 20;
  // slow replication packet: crawls leader → replica
  const rp = ((f - v) % 240) / 240;
  return (
    <S10 n={4} kicker="Where stale reads break things" title="When you need it">
      {/* locks & leader election */}
      <Box x={120} y={290} w={660} h={320} at={c.lock} next={c.unique} color={C.bad} seed={0}>
        <T>Locks &amp; leaders</T>
        <M style={{marginTop: 4}}>only one may hold the lease</M>
      </Box>
      <Overlay>
        <g opacity={prog(f, c.lock + 20) * (f > c.unique + 15 ? 0.65 : 1)}>
          <Node x={260} y={520} r={74} at={c.lock + 20} label="N1" sub="leader" color={C.bad} seed={1} />
          <Node x={640} y={520} r={74} at={c.lock + 50} hot={c.lock + 50} label="N2" sub="leader" color={C.bad} seed={2} />
          <line x1={330} y1={520} x2={570} y2={520} stroke={C.bad} strokeWidth={5} strokeDasharray="10 10" opacity={pulse(f, 8)} />
        </g>
      </Overlay>
      <div style={{position: 'absolute', left: 337, top: 420, opacity: prog(f, c.lock + 80)}}>
        <Tag color={C.bad}>split brain</Tag>
      </div>

      {/* uniqueness */}
      <Box x={120} y={640} w={660} h={320} at={c.unique} next={c.video} color={C.amber} seed={3}>
        <T>Uniqueness</T>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 24}}>
          <div style={{fontFamily: 'inherit', fontSize: 44, fontWeight: 700, padding: '10px 22px', borderRadius: 16, border: `4px solid ${C.amber}`, transform: `scale(${1 + spot(f, c.unique + 30, 0.2) * 0.08})`}}>@aaliyah</div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            <span style={{opacity: prog(f, c.unique + 40)}}>
              <Tag color={C.good}>user 1 ✓</Tag>
            </span>
            <span style={{opacity: prog(f, c.unique + 70)}}>
              <Tag color={C.bad}>user 2 ✗ taken</Tag>
            </span>
          </div>
        </div>
        <div style={{marginTop: 22, opacity: prog(f, c.unique + 110)}}>
          <M color={C.amber}>also: last seat · balance ≥ 0</M>
        </div>
      </Box>

      {/* cross-channel race */}
      <div style={{position: 'absolute', left: 840, top: 290, opacity: prog(f, v)}}>
        <M color={C.blue}>CROSS-CHANNEL RACE</M>
      </div>
      <Overlay>
        <Wire x1={1140} y1={410} x2={1455} y2={410} at={u} color={C.blue} />
        <Wire x1={990} y1={470} x2={990} y2={595} at={u + 60} color={C.blue} />
        <Wire x1={1060} y1={730} x2={1170} y2={815} at={u + 100} color={C.good} flow period={30} />
        <Wire x1={1420} y1={815} x2={1550} y2={735} at={c.old} color={C.bad} flow period={45} />
        <g opacity={prog(f, v + 30)}>
          <line x1={1630} y1={470} x2={1630} y2={595} stroke={C.amber} strokeWidth={5} strokeDasharray="10 10" />
          {f > v + 30 && <circle cx={1630} cy={470 + 125 * rp * 0.6} r={10} fill={C.amber} stroke="#fff" strokeWidth={3} />}
        </g>
      </Overlay>
      <Box x={840} y={350} w={300} h={120} at={v} hot={u} color={C.ink} seed={4} style={{padding: '14px 20px'}}>
        <T size={44}>Web server</T>
        <M>upload</M>
      </Box>
      <Box x={1460} y={350} w={340} h={120} at={v + 15} hot={u} color={C.blue} seed={5} style={{padding: '14px 20px'}}>
        <T size={44}>Storage</T>
        <M color={C.blue}>leader · has X</M>
      </Box>
      <Box x={1460} y={600} w={340} h={130} at={v + 30} hot={c.old + 20} color={missing ? C.bad : C.amber} bg={missing ? C.badSoft : C.card} seed={6} style={{padding: '14px 20px'}}>
        <T size={44}>Replica</T>
        <M color={missing ? C.bad : C.amber}>{missing ? 'X missing!' : 'lagging…'}</M>
      </Box>
      <Box x={840} y={600} w={300} h={130} at={u + 60} color={C.good} seed={7} style={{padding: '14px 20px'}}>
        <T size={44}>Queue</T>
        <M color={C.good}>"transcode X"</M>
      </Box>
      <Box x={1100} y={820} w={420} h={130} at={u + 110} hot={c.old} color={C.ink} seed={8} style={{padding: '14px 20px'}}>
        <T size={44}>Transcoder</T>
        <M color={missing ? C.bad : C.muted}>{missing ? 'got old or no file' : 'fetch file X'}</M>
      </Box>
      <div style={{position: 'absolute', left: 1180, top: 352, opacity: prog(f, u + 10)}}>
        <Tag color={C.blue}>1 write</Tag>
      </div>
      <div style={{position: 'absolute', left: 1005, top: 505, opacity: prog(f, u + 70)}}>
        <Tag color={C.blue}>2 msg</Tag>
      </div>
      <div style={{position: 'absolute', left: 860, top: 780, opacity: prog(f, u + 110)}}>
        <Tag color={C.good}>3 fast</Tag>
      </div>
      <div style={{position: 'absolute', left: 1540, top: 790, opacity: prog(f, c.old + 10)}}>
        <Tag color={C.bad}>4 stale read</Tag>
      </div>
    </S10>
  );
};
