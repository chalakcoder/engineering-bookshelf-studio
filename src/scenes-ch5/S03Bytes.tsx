import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Bytes, Chip, Label, Mono, S5, cues} from './kit';

const HEX = ['83', 'a8', '75', '73', '65', '72', '4e', '61', '6d', '65', 'a6', '50', '72', '69', '79'];

/** In-memory object graph: a user with a list of interests. */
const ObjectGraph: React.FC = () => (
  <svg width={470} height={250} viewBox="0 0 470 250" style={{marginTop: 14}}>
    <rect x={10} y={20} width={180} height={90} rx={14} fill={C.blueSoft} stroke={C.blue} strokeWidth={4} />
    <text x={100} y={58} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={600} fill={C.blue}>
      User
    </text>
    <text x={100} y={90} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.ink}>
      name: "Priya"
    </text>
    <path d="M190 65 C250 65 250 150 300 150" stroke={C.ink} strokeWidth={3} fill="none" />
    <circle cx={300} cy={150} r={6} fill={C.ink} />
    <rect x={300} y={120} width={160} height={110} rx={14} fill={C.amberSoft} stroke={C.amber} strokeWidth={4} />
    <text x={380} y={156} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={600} fill={C.amber}>
      List
    </text>
    <text x={380} y={186} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.ink}>
      "chess"
    </text>
    <text x={380} y={212} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.ink}>
      "trekking"
    </text>
  </svg>
);

export const S03Bytes: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const enc = prog(frame, c.enc, 40);
  return (
    <S5 n={3} kicker="Encoding" title="Bytes in, objects out">
      <div style={{position: 'absolute', left: 120, top: 300, display: 'flex', alignItems: 'center', gap: 30}}>
        <Reveal at={c.mem}>
          <Card style={{padding: 24, width: 520, height: 330, boxSizing: 'border-box'}}>
            <Mono color={C.blue}>IN MEMORY · OBJECTS</Mono>
            <ObjectGraph />
          </Card>
        </Reveal>
        <Reveal at={c.enc} style={{textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, lineHeight: 1.6}}>
          <div style={{color: C.good}}>encode →</div>
          <div style={{color: C.muted, fontSize: 24}}>serialize</div>
          <div style={{color: C.amber, marginTop: 20}}>← decode</div>
          <div style={{color: C.muted, fontSize: 24}}>parse</div>
        </Reveal>
        <Reveal at={c.bytes}>
          <Card style={{padding: 24, width: 820, height: 330, boxSizing: 'border-box'}}>
            <Mono color={C.amber}>ON DISK / WIRE · BYTES</Mono>
            <div style={{marginTop: 26}}>
              <Bytes cells={HEX.map((h) => ({t: h, c: C.ink}))} show={enc} />
            </div>
            <div style={{fontSize: 30, color: C.muted, marginTop: 24}}>Self-contained: no pointers, any machine can read it</div>
          </Card>
        </Reveal>
      </div>
      <Reveal at={c.lang} style={{position: 'absolute', left: 120, top: 680, width: 1680}}>
        <Card style={{padding: 30, borderColor: C.bad}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 24}}>
            <Mono color={C.bad}>LANGUAGE-BUILT-IN FORMATS</Mono>
            <div style={{fontFamily: MONO, fontSize: 30}}>Java Serializable · Python pickle · Ruby Marshal</div>
          </div>
          <Label size={44} color={C.bad} style={{marginTop: 10, opacity: prog(frame, c.avoid)}}>
            Avoid them for anything you store or send
          </Label>
          <div style={{display: 'flex', gap: 18, marginTop: 18, opacity: prog(frame, c.lock)}}>
            <Chip color={C.bad} bg={C.badSoft}>✗ locked to one language</Chip>
            <Chip color={C.bad} bg={C.badSoft}>✗ often slow and bloated</Chip>
            <Chip color={C.bad} bg={C.badSoft} style={{opacity: prog(frame, c.attack)}}>
              ✗ untrusted bytes → attacker runs code
            </Chip>
          </div>
        </Card>
      </Reveal>
    </S5>
  );
};
