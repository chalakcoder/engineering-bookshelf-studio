import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {S604, Ver, cues} from './kit';

type Sib = {items: string[]; v: number; gone?: boolean};

const Group: React.FC<{sib: Sib; p: number; s?: number}> = ({sib, p, s = 0}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      padding: '6px 10px',
      borderRadius: 14,
      border: `3px ${sib.gone ? 'dashed' : 'solid'} ${sib.gone ? C.bad : C.blue}`,
      backgroundColor: sib.gone ? 'transparent' : C.blueSoft,
      opacity: p * (sib.gone ? 0.55 : 1),
      transform: `scale(${1 + 0.06 * s})`,
      textDecoration: sib.gone ? 'line-through' : undefined,
      whiteSpace: 'nowrap',
    }}
  >
    <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: sib.gone ? C.bad : C.ink}}>[{sib.items.join(',')}]</span>
    <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: sib.gone ? C.bad : C.blue}}>@{sib.v}</span>
  </div>
);

export const S15Versions: React.FC = () => {
  const c = cues(15);
  const frame = useCurrentFrame();
  const law = prog(frame, c.law, 20);
  const rows: {who: string; col: string; send: string; based: string; v: number; sibs: Sib[]; at: number; next: number}[] = [
    {who: 'Asha', col: C.blue, send: '[milk]', based: 'no version', v: 1, sibs: [{items: ['milk'], v: 1}], at: c.c1, next: c.c2},
    {who: 'Ravi', col: C.amber, send: '[eggs]', based: 'no version', v: 2, sibs: [{items: ['milk'], v: 1}, {items: ['eggs'], v: 2}], at: c.c2, next: c.c3},
    {who: 'Asha', col: C.blue, send: '[milk, flour]', based: 'read v1', v: 3, sibs: [{items: ['milk'], v: 1, gone: true}, {items: ['eggs'], v: 2}, {items: ['milk', 'flour'], v: 3}], at: c.c3, next: c.c4},
    {who: 'Ravi', col: C.amber, send: '[eggs, milk, paneer]', based: 'read v2', v: 4, sibs: [{items: ['eggs'], v: 2, gone: true}, {items: ['milk', 'flour'], v: 3}, {items: ['eggs', 'milk', 'paneer'], v: 4}], at: c.c4, next: c.law},
  ];
  return (
    <S604 n={15} kicker="Detecting concurrency · one replica" title="Version numbers, traced on a cart">
      {/* rule card */}
      <div style={{position: 'absolute', left: 120, top: 280, width: 1680, height: 110, borderRadius: 24, backgroundColor: C.ink, color: '#fff', overflow: 'hidden', opacity: prog(frame, 10, 18), boxShadow: `0 0 0 ${10 * spot(frame, c.law, 0)}px ${C.good}55`}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-around', opacity: 1 - law, transform: `translateY(${-law * 40}px)`}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, opacity: prog(frame, 30, 16)}}>
            <span style={{color: '#FFB938'}}>Server:</span> version++ on every write
          </div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, opacity: prog(frame, 150, 16)}}>
            <span style={{color: '#8FA8FF'}}>Client:</span> sends the version it read
          </div>
        </div>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: law, transform: `translateY(${(1 - law) * 40}px)`, fontFamily: HEAD, fontWeight: 700, fontSize: 42}}>
          Overwrite ≤ the version sent · <span style={{color: '#5FD39A', marginLeft: 12}}>keep newer as siblings</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 130, top: 410, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, 40, 16)}}>client sends</div>
      <div style={{position: 'absolute', left: 780, top: 410, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, 40, 16)}}>server stores (cart key)</div>
      {rows.map((r, i) => {
        const p = prog(frame, r.at, 18);
        const dim = prog(frame, r.next, 20) * 0.35;
        const s = spot(frame, r.at, 0.1);
        const y = 460 + i * 132;
        return (
          <React.Fragment key={i}>
            {/* placeholder */}
            <div style={{position: 'absolute', left: 120, top: y, width: 1680, height: 116, borderRadius: 20, border: `3px dashed ${C.line}`, opacity: prog(frame, 40 + i * 10, 16) * (1 - p)}} />
            <div
              style={{
                position: 'absolute',
                left: 120,
                top: y,
                width: 620,
                height: 116,
                boxSizing: 'border-box',
                padding: '10px 20px',
                borderRadius: 20,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? r.col : C.line}`,
                borderLeft: `12px solid ${r.col}`,
                opacity: p * (1 - dim),
                transform: `translateX(${(1 - p) * -30}px) scale(${1 + 0.02 * s})`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
                <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: r.col}}>{r.who}</span>
                <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.ink}}>{r.send}</span>
              </div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: r.based === 'no version' ? C.muted : C.amber}}>{r.based}</div>
            </div>
            <div style={{position: 'absolute', left: 742, top: y + 36, fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: r.col, opacity: prog(frame, r.at + 20, 14) * (1 - dim)}}>→</div>
            <div
              style={{
                position: 'absolute',
                left: 780,
                top: y,
                width: 1020,
                height: 116,
                boxSizing: 'border-box',
                padding: '10px 16px',
                borderRadius: 20,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? C.blue : C.line}`,
                opacity: prog(frame, r.at + 30, 18) * (1 - dim),
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                transform: `translateY(${i === rows.length - 1 ? drift(frame, 2, 2) : 0}px)`,
              }}
            >
              <Ver v={`v${r.v}`} color={C.ink} size={32} />
              {r.sibs.map((sb, k) => (
                <Group key={k} sib={sb} p={prog(frame, r.at + 40 + k * 18, 14)} s={!sb.gone && k === r.sibs.length - 1 ? spot(frame, r.at + 40 + k * 18, 0) : 0} />
              ))}
            </div>
          </React.Fragment>
        );
      })}
    </S604>
  );
};
