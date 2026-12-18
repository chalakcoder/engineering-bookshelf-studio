import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, Card, MONO, Pill, Reveal, prog} from '../common';
import {Label, Mono, S4, cues} from './kit';

const LINES = ['12,{"city":"London"}', '42,{"city":"SF","sight":"Golden Gate"}', '7,{"city":"Pune"}', '42,{"city":"SF","sight":"Exploratorium"}'];

export const S02SimpleDb: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const scan = interpolate(frame, [c.read + 20, c.read + 90], [0, LINES.length - 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scanning = frame >= c.read + 20 && frame < c.index;
  return (
    <S4 n={2} kicker="Start here" title="The simplest database: a log">
      <Reveal at={c.file} style={{position: 'absolute', left: 120, top: 300, width: 1060}}>
        <Card style={{padding: 30}}>
          <Mono>database · APPEND-ONLY FILE</Mono>
          <div style={{marginTop: 14, fontFamily: MONO, fontSize: 30}}>
            {LINES.map((l, i) => {
              const p = prog(frame, c.write + i * 12, 12);
              const hot = scanning && Math.round(scan) === i;
              const match = frame >= c.read + 90 && frame < c.index && i === 3;
              return (
                <div key={l} style={{display: 'flex', gap: 20, padding: '8px 14px', borderRadius: 10, opacity: p, backgroundColor: match ? C.goodSoft : hot ? C.amberSoft : undefined}}>
                  <span style={{color: C.muted, width: 30}}>{i + 1}</span>
                  <span>{l}</span>
                </div>
              );
            })}
            <div style={{padding: '8px 14px', color: C.blue, opacity: prog(frame, c.write + 50)}}>← next write lands here</div>
          </div>
        </Card>
      </Reveal>
      <div style={{position: 'absolute', left: 1240, top: 300, width: 560, display: 'flex', flexDirection: 'column', gap: 22}}>
        <Reveal at={c.write}>
          <Card style={{padding: 26}}>
            <Mono color={C.good}>SET = APPEND</Mono>
            <Label size={38} style={{marginTop: 4}}>Cheapest write possible</Label>
          </Card>
        </Reveal>
        <Reveal at={c.read}>
          <Card style={{padding: 26}}>
            <Mono color={C.bad}>GET = SCAN EVERYTHING</Mono>
            <Label size={38} style={{marginTop: 4}}>Keep the last match: O(n)</Label>
          </Card>
        </Reveal>
      </div>
      <Reveal at={c.index} style={{position: 'absolute', left: 120, top: 760, width: 1680}}>
        <Label size={42}>
          Fix: an <span style={{color: C.blue}}>index</span>, extra data so reads jump straight to the answer
        </Label>
      </Reveal>
      <Reveal at={c.cost} style={{position: 'absolute', left: 120, top: 850, display: 'flex', gap: 22}}>
        <Pill color={C.good} bg={C.goodSoft} style={{fontSize: 34}}>
          ✓ faster reads
        </Pill>
        <Pill color={C.bad} bg={C.badSoft} style={{fontSize: 34}}>
          ✗ more disk, slower writes
        </Pill>
        <Pill color={C.blue} bg={C.blueSoft} style={{fontSize: 34, fontFamily: MONO}}>
          choose by your queries
        </Pill>
      </Reveal>
    </S4>
  );
};
