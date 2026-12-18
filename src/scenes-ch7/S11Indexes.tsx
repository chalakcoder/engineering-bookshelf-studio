import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog, spot} from '../common';
import {Head, Mono, S7, cues, dim, glow, loop} from './kit';

const Car: React.FC<{id: number; c: string; red?: boolean}> = ({id, c, red}) => (
  <div style={{padding: '4px 12px', borderRadius: 10, border: `3px solid ${red ? C.bad : C.line}`, backgroundColor: red ? C.badSoft : '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, whiteSpace: 'nowrap'}}>
    {id} {c}
  </div>
);

const Box: React.FC<{title: string; s: number; color: string; children: React.ReactNode}> = ({title, s, color, children}) => (
  <Card style={{width: 810, height: 190, boxSizing: 'border-box', padding: '16px 24px', borderLeft: `10px solid ${color}`, ...glow(s, color)}}>
    <Mono color={color}>{title}</Mono>
    {children}
  </Card>
);

const Note: React.FC<{good: string; bad: string}> = ({good, bad}) => (
  <div style={{fontSize: 36, fontWeight: 600, lineHeight: 1.35}}>
    <div style={{color: C.good}}>✓ {good}</div>
    <div style={{color: C.bad}}>✗ {bad}</div>
  </div>
);

export const S11Indexes: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const scan = loop(frame, 50) < 0.5; // alternating pulse: local query visits both shards
  const lq = frame > c.lw;
  const gw = frame > c.gr;
  return (
    <S7 n={11} kicker="Secondary indexes" title="Finding all the red cars">
      <Reveal at={c.q} style={{position: 'absolute', left: 120, top: 280}}>
        <div style={{display: 'inline-block', padding: '8px 22px', borderRadius: 14, backgroundColor: C.badSoft, border: `4px solid ${C.bad}`, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad, ...glow(spot(frame, c.q + 20), C.bad)}}>
          WHERE color = 'red' ?
        </div>
      </Reveal>

      {/* local */}
      <div style={{position: 'absolute', left: 120, top: 360, display: 'flex', flexDirection: 'column', gap: 18, opacity: dim(frame, c.global)}}>
        <Reveal at={c.local}>
          <Head>Local index · per shard</Head>
        </Reveal>
        <Reveal at={c.local + 20}>
          <Box title="SHARD 0 · IDs 0–499" color={C.blue} s={lq && scan ? 0.8 : spot(frame, c.local + 20)}>
            <div style={{display: 'flex', gap: 10, marginTop: 10}}>
              <Car id={191} c="Honda" red />
              <Car id={214} c="Ford" />
              <Car id={306} c="Ford" red />
            </div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, marginTop: 10}}>red → 191, 306</div>
          </Box>
        </Reveal>
        <Reveal at={c.local + 40}>
          <Box title="SHARD 1 · IDs 500–999" color={C.blue} s={lq && !scan ? 0.8 : spot(frame, c.local + 40)}>
            <div style={{display: 'flex', gap: 10, marginTop: 10}}>
              <Car id={768} c="Volvo" red />
              <Car id={893} c="Audi" />
              <Car id={512} c="Audi" />
            </div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, marginTop: 10}}>red → 768</div>
          </Box>
        </Reveal>
        <Reveal at={c.lw}>
          <Note good="write touches 1 shard" bad="read asks ALL shards" />
        </Reveal>
      </div>

      {/* global */}
      <div style={{position: 'absolute', left: 990, top: 360, display: 'flex', flexDirection: 'column', gap: 18}}>
        <Reveal at={c.global}>
          <Head>Global index · by term</Head>
        </Reveal>
        <Reveal at={c.global + 20}>
          <Box title="INDEX SHARD · colors a–r" color={C.good} s={frame > c.global + 60 && !gw ? 0.4 + 0.3 * Math.abs(Math.sin(frame / 12)) : gw && scan ? 0.8 : spot(frame, c.global + 20)}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, marginTop: 12}}>black → 512</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, marginTop: 6}}>red → 191, 306, 768</div>
          </Box>
        </Reveal>
        <Reveal at={c.global + 40}>
          <Box title="INDEX SHARD · colors s–z" color={C.good} s={gw && !scan ? 0.8 : 0}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, marginTop: 12}}>silver → 214</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, marginTop: 6}}>
              white → 893{' '}
              <span style={{color: C.amber, opacity: prog(frame, c.gr + 90)}}>(stale?)</span>
            </div>
          </Box>
        </Reveal>
        <Reveal at={c.gr}>
          <Note good="read hits 1 index shard" bad="1 write updates many" />
        </Reveal>
      </div>
    </S7>
  );
};
