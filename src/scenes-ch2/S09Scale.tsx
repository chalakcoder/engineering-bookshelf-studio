import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, prog} from '../common';
import {Label, Mono, S2, cues} from './kit';

const Box: React.FC<{x: number; y: number; w: number; h: number; label: string; fill?: string}> = ({x, y, w, h, label, fill = C.blueSoft}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={C.ink} strokeWidth={4} />
    <text x={x + w / 2} y={y + h / 2 + 10} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={26} fill={C.ink}>
      {label}
    </text>
  </g>
);

const ARCH = [
  {k: 'up', tag: 'SCALE UP', name: 'Shared-memory', note: 'one bigger machine: simple, but costly & capped', color: C.blue},
  {k: 'disk', tag: 'SHARED DISK', name: 'Shared-disk', note: 'many machines, one disk array: locking limits it', color: C.amber},
  {k: 'out', tag: 'SCALE OUT', name: 'Shared-nothing', note: 'independent machines: scales, but adds complexity', color: C.good},
] as const;

const Diagram: React.FC<{k: (typeof ARCH)[number]['k']}> = ({k}) => (
  <svg width={460} height={170} viewBox="0 0 460 170">
    {k === 'up' ? <Box x={130} y={10} w={200} h={150} label="CPU·RAM·disk" /> : null}
    {k === 'disk' ? (
      <>
        {[0, 1, 2].map((i) => (
          <Box key={i} x={20 + i * 150} y={10} w={120} h={60} label="CPU" />
        ))}
        <path d="M80 70 L230 110 M230 70 L230 110 M380 70 L230 110" stroke={C.ink} strokeWidth={3} />
        <Box x={130} y={110} w={200} h={55} label="disk array" fill={C.amberSoft} />
      </>
    ) : null}
    {k === 'out'
      ? [0, 1, 2].map((i) => (
          <g key={i}>
            <Box x={20 + i * 150} y={10} w={120} h={70} label="CPU" />
            <Box x={20 + i * 150} y={95} w={120} h={60} label="disk" fill={C.goodSoft} />
          </g>
        ))
      : null}
  </svg>
);

const LADDER = ['1× design', '10× rethink', '100× rethink'];

export const S09Scale: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const strike = prog(frame, c.wrong + 25, 15);
  return (
    <S2 n={9} kicker="Scalability" title="Scalable? Wrong question.">
      <div style={{position: 'absolute', left: 120, top: 300, display: 'flex', alignItems: 'center', gap: 40}}>
        <Reveal at={c.wrong}>
          <div style={{position: 'relative', fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: C.muted}}>
            “Is X scalable?”
            <div style={{position: 'absolute', left: -6, top: '52%', height: 6, width: `${strike * 104}%`, backgroundColor: C.bad}} />
          </div>
        </Reveal>
        <Reveal at={c.describe} dx={-30} dy={0}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: C.blue}}>→ “If load grows this way, what are our options?”</div>
        </Reveal>
      </div>
      <Reveal at={c.describe + 40} style={{position: 'absolute', left: 120, top: 390, display: 'flex', gap: 16, alignItems: 'center'}}>
        <Mono>DESCRIBE THE LOAD:</Mono>
        {['requests / s', 'GB / day', 'read : write ratio', 'followers per user'].map((x) => (
          <span key={x} style={{fontFamily: MONO, fontSize: 30, backgroundColor: C.card, border: `3px solid ${C.line}`, borderRadius: 12, padding: '6px 16px'}}>
            {x}
          </span>
        ))}
      </Reveal>
      <div style={{position: 'absolute', left: 120, top: 470, display: 'flex', gap: 30}}>
        {ARCH.map((a) => (
          <Reveal key={a.k} at={c[a.k]}>
            <Card style={{padding: 24, width: 540, boxSizing: 'border-box'}}>
              <Mono color={a.color}>{a.tag}</Mono>
              <Label size={42} style={{marginTop: 4}}>{a.name}</Label>
              <Diagram k={a.k} />
              <div style={{fontSize: 28, color: C.muted, lineHeight: 1.3}}>{a.note}</div>
            </Card>
          </Reveal>
        ))}
      </div>
      <div style={{position: 'absolute', left: 120, top: 905, display: 'flex', alignItems: 'center', gap: 18}}>
        <Reveal at={c.nomagic} dy={14}>
          <Label size={38}>No magic recipe:</Label>
        </Reveal>
        {LADDER.map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.tenx + i * 18), fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: i ? C.amber : C.good, border: `3px solid ${i ? C.amber : C.good}`, borderRadius: 14, padding: '6px 18px'}}>
            {t}
          </div>
        ))}
        <Reveal at={c.dont} dy={14}>
          <Label size={34} color={C.bad}>Don't build for scale you don't have</Label>
        </Reveal>
      </div>
    </S2>
  );
};
