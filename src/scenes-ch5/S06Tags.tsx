import React from 'react';
import {C, Card, MONO, Reveal} from '../common';
import {Chip, Code, Label, Mono, S5, V, cues} from './kit';

const Case: React.FC<{at: number; title: React.ReactNode; flow: string; result: string; kind: string; color: string}> = ({at, title, flow, result, kind, color}) => (
  <Reveal at={at} dx={40} dy={0}>
    <Card style={{padding: 26, width: 900, boxSizing: 'border-box', borderLeft: `10px solid ${color}`}}>
      <Label size={36}>{title}</Label>
      <div style={{fontFamily: MONO, fontSize: 28, marginTop: 10}}>{flow}</div>
      <div style={{display: 'flex', gap: 16, marginTop: 14, alignItems: 'center'}}>
        <Chip color={C.good} bg={C.goodSoft}>
          ✓ {result}
        </Chip>
        <Mono color={color} size={26}>
          {kind}
        </Mono>
      </div>
    </Card>
  </Reveal>
);

export const S06Tags: React.FC = () => {
  const c = cues(6);
  return (
    <S5 n={6} kicker="Schema evolution" title="Evolving with field tags">
      <Reveal at={c.add} style={{position: 'absolute', left: 120, top: 300}}>
        <Mono>
          <V v={2} size={26} /> ADDS A FIELD
        </Mono>
        <Code
          size={27}
          style={{marginTop: 14, width: 640}}
          lines={['message Person {', '  string user_name = 1;', '  int64  fav_num   = 2;', '  repeated string', '         interests = 3;', '  string city      = 4; // new']}
        />
      </Reveal>
      <div style={{position: 'absolute', left: 900, top: 300, display: 'flex', flexDirection: 'column', gap: 22}}>
        <Case
          at={c.old}
          title={
            <>
              <V v={1} /> code meets tag 4
            </>
          }
          flow="unknown tag → skip its bytes, carry on"
          result="old code keeps working"
          kind="FORWARD COMPATIBLE"
          color={C.amber}
        />
        <Case
          at={c.newc}
          title={
            <>
              <V v={2} /> code reads <V v={1} /> data
            </>
          }
          flow="tag 4 missing → use default (empty)"
          result="new code keeps working"
          kind="BACKWARD COMPATIBLE"
          color={C.blue}
        />
      </div>
      <Reveal at={c.rules} style={{position: 'absolute', left: 120, top: 770, width: 1680}}>
        <Card style={{padding: '24px 30px', backgroundColor: C.ink, borderColor: C.ink, color: '#fff', display: 'flex', gap: 60, alignItems: 'center'}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>THE RULES</div>
          <div style={{fontSize: 38, fontWeight: 700}}>✗ Never reuse a tag number</div>
          <div style={{fontSize: 38, fontWeight: 700}}>✗ Never add a required field</div>
        </Card>
      </Reveal>
    </S5>
  );
};
