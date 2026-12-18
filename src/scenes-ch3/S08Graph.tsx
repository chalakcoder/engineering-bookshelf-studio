import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Code, Label, Mono, S3, cues} from './kit';

type V = {id: string; x: number; y: number; person?: boolean};
const VS: V[] = [
  {id: 'Asia', x: 110, y: 50},
  {id: 'India', x: 110, y: 170},
  {id: 'Maharashtra', x: 110, y: 290},
  {id: 'Pune', x: 110, y: 410},
  {id: 'Europe', x: 650, y: 50},
  {id: 'Germany', x: 650, y: 170},
  {id: 'Bavaria', x: 650, y: 290},
  {id: 'Munich', x: 650, y: 410},
  {id: 'Priya', x: 250, y: 580, person: true},
  {id: 'Tom', x: 590, y: 580, person: true},
];
const E: [string, string, string][] = [
  ['India', 'Asia', 'WITHIN'],
  ['Maharashtra', 'India', 'WITHIN'],
  ['Pune', 'Maharashtra', 'WITHIN'],
  ['Germany', 'Europe', 'WITHIN'],
  ['Bavaria', 'Germany', 'WITHIN'],
  ['Munich', 'Bavaria', 'WITHIN'],
  ['Priya', 'Pune', 'BORN_IN'],
  ['Priya', 'Munich', 'LIVES_IN'],
  ['Tom', 'Bavaria', 'BORN_IN'],
  ['Tom', 'Munich', 'LIVES_IN'],
  ['Priya', 'Tom', 'MARRIED_TO'],
];
const PATH = new Set(['India>Asia', 'Maharashtra>India', 'Pune>Maharashtra', 'Germany>Europe', 'Bavaria>Germany', 'Munich>Bavaria', 'Priya>Pune', 'Priya>Munich']);
const at = (id: string) => VS.find((v) => v.id === id) as V;

export const S08Graph: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const hi = prog(frame, c.ask + 30, 20);
  return (
    <S3 n={8} kicker="Graph data models" title="When anything links to anything">
      <div style={{position: 'absolute', left: 100, top: 300}}>
        <svg width={780} height={640} viewBox="0 0 780 640">
          {E.map(([a, b, label], i) => {
            const A = at(a);
            const B = at(b);
            const p = prog(frame, c.e + i * 5, 15);
            const onPath = PATH.has(`${a}>${b}`);
            const col = onPath && hi > 0 ? C.amber : C.muted;
            return (
              <g key={i} opacity={p}>
                <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={col} strokeWidth={onPath && hi > 0 ? 6 : 3} />
                <text x={(A.x + B.x) / 2 + 8} y={(A.y + B.y) / 2 - 6} fontFamily={MONO} fontSize={17} fill={col}>
                  {label}
                </text>
              </g>
            );
          })}
          {VS.map((v, i) => {
            const p = prog(frame, c.v + i * 4, 14);
            const w = v.id.length * 15 + 36;
            return (
              <g key={v.id} opacity={p}>
                <rect x={v.x - w / 2} y={v.y - 26} width={w} height={52} rx={v.person ? 26 : 10} fill={v.person ? C.goodSoft : C.blueSoft} stroke={v.person ? C.good : C.blue} strokeWidth={4} />
                <text x={v.x} y={v.y + 8} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={24} fill={C.ink}>
                  {v.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <Reveal at={c.ask} style={{position: 'absolute', left: 960, top: 300, width: 840}}>
        <Card style={{padding: 26}}>
          <Mono>THE QUESTION</Mono>
          <Label size={40} style={{marginTop: 6}}>Who was born in Asia but lives in Europe?</Label>
        </Card>
      </Reveal>
      <Reveal at={c.cypher} style={{position: 'absolute', left: 960, top: 530, width: 840}}>
        <Mono color={C.good}>CYPHER · ~4 LINES</Mono>
        <Code size={18} style={{marginTop: 10}} lines={['MATCH (p)-[:BORN_IN]->()-[:WITHIN*0..]->(:Location {name:"Asia"}),', '      (p)-[:LIVES_IN]->()-[:WITHIN*0..]->(:Location {name:"Europe"})', 'RETURN p.name']} />
      </Reveal>
      <Reveal at={c.sql} style={{position: 'absolute', left: 960, top: 790, width: 840}}>
        <Mono color={C.bad}>SAME QUESTION, LINES OF CODE</Mono>
        {[
          ['Cypher', 4, C.good],
          ['SQL (recursive)', 31, C.bad],
        ].map(([n, v, col]) => (
          <div key={n as string} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 12}}>
            <div style={{width: 230, fontSize: 30, fontWeight: 600}}>{n}</div>
            <div style={{height: 40, width: (v as number) * 17 * prog(frame, c.sql + 10, 30), backgroundColor: col as string, borderRadius: 8}} />
            <div style={{fontSize: 30, fontWeight: 700, color: col as string}}>{v}</div>
          </div>
        ))}
      </Reveal>
    </S3>
  );
};
