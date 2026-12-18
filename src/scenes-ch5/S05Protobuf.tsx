import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Bytes, Code, Label, Mono, S5, cues} from './kit';

const SIZES: [string, number, string][] = [
  ['JSON', 81, C.bad],
  ['MessagePack', 66, C.amber],
  ['Protocol Buffers', 33, C.good],
];

export const S05Protobuf: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const wire = prog(frame, c.wire, 45);
  const bars = prog(frame, c.shrink, 30);
  return (
    <S5 n={5} kicker="Binary + schema" title="Protocol Buffers">
      <Reveal at={c.schema} style={{position: 'absolute', left: 120, top: 300}}>
        <Mono>SCHEMA (.proto)</Mono>
        <Code
          size={28}
          style={{marginTop: 12, width: 740}}
          lines={['message Person {', '  string user_name       = 1;', '  int64  favorite_number = 2;', '  repeated string interests = 3;', '}']}
        />
        <div style={{fontFamily: MONO, fontSize: 26, color: C.muted, marginTop: 12}}>
          name · type · <b style={{color: C.blue}}>tag number</b>
        </div>
      </Reveal>
      <Reveal at={c.wire} style={{position: 'absolute', left: 940, top: 300, width: 860}}>
        <Card style={{padding: 26}}>
          <Mono color={C.blue}>ON THE WIRE · TAGS, NOT NAMES</Mono>
          <div style={{marginTop: 18}}>
            <Bytes
              size={22}
              show={wire}
              cells={[
                {t: 'tag 1', c: C.blue, w: 2},
                {t: 'len 6', c: C.muted, w: 2},
                {t: 'Martin', c: C.ink, w: 3},
                {t: 'tag 2', c: C.blue, w: 2},
                {t: '1337', c: C.ink, w: 2},
                {t: 'tag 3', c: C.blue, w: 2},
                {t: 'len 11', c: C.muted, w: 2},
                {t: 'daydreaming', c: C.ink, w: 4},
                {t: 'tag 3', c: C.blue, w: 2},
                {t: 'len 7', c: C.muted, w: 2},
                {t: 'hacking', c: C.ink, w: 3},
              ]}
            />
          </div>
          <div style={{fontSize: 28, color: C.muted, marginTop: 16}}>“user_name” never appears in the bytes</div>
        </Card>
      </Reveal>
      <Reveal at={c.shrink} style={{position: 'absolute', left: 120, top: 700, width: 1680}}>
        <Mono>SAME RECORD, ENCODED SIZE (BYTES)</Mono>
        {SIZES.map(([n, b, col]) => (
          <div key={n} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 14}}>
            <div style={{width: 300, fontSize: 32, fontWeight: 700}}>{n}</div>
            <div style={{width: b * 14 * bars, height: 48, backgroundColor: col, borderRadius: 8}} />
            <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 600, opacity: bars}}>{b}</div>
          </div>
        ))}
      </Reveal>
      <Reveal at={c.thrift} style={{position: 'absolute', right: 120, top: 905}}>
        <Label size={34} color={C.muted}>
          Thrift: almost the same idea
        </Label>
      </Reveal>
    </S5>
  );
};
