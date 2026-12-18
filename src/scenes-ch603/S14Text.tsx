import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Ch, Chip, Op, S603, cues, lit, pulse} from './kit';

const Row: React.FC<{chars: {c: string; sub?: string; col?: string; bg?: string; s?: number}[]}> = ({chars}) => (
  <div style={{display: 'flex', gap: 8}}>
    {chars.map((ch, i) => (
      <Ch key={i} c={ch.c} sub={ch.sub} color={ch.col ?? C.ink} bg={ch.bg ?? C.card} w={64} s={ch.s ?? 0} />
    ))}
  </div>
);

export const S14Text: React.FC = () => {
  const c = cues(14);
  const frame = useCurrentFrame();
  const phase = frame < c.bad ? 0 : frame < c.ot + 120 ? 1 : 2;
  const north = 'North '.split('').map((ch) => ({c: ch, col: C.blue, bg: C.blueSoft}));
  const goa = 'Goa'.split('').map((ch) => ({c: ch}));
  const midRow =
    phase === 0
      ? [...north, ...goa].map((x, i) => ({...x, sub: String(i)}))
      : phase === 1
        ? [...north.slice(0, 3), {c: '!', col: C.bad, bg: C.badSoft, s: spot(frame, c.bad, 0.3)}, ...north.slice(3), ...goa].map((x, i) => ({...x, sub: String(i)}))
        : [...north, ...goa, {c: '!', col: C.good, bg: C.goodSoft, s: spot(frame, c.ot + 120, 0.2)}].map((x, i) => ({...x, sub: String(i)}));
  const ids = ['k1', 'k2', 'k3', 'k4', 'k5', 'k6'];
  const crdtRow = [
    ...north.map((x, i) => ({...x, sub: ids[i]})),
    ...goa.map((x, i) => ({...x, sub: `a${i + 1}`, s: i === 2 ? spot(frame, c.ids + 80, 0.2) : 0})),
    {c: '!', col: C.good, bg: C.goodSoft, sub: 'r1', s: spot(frame, c.ids + 120, 0.2)},
  ];
  const topP = prog(frame, 0, 18);
  const midP = prog(frame, c.k + 40, 18);
  const crdtP = prog(frame, c.ids, 18);
  return (
    <S603 n={14} kicker="Automatic resolution · 2 of 2" title="Text: OT vs CRDT">
      {/* the shared note */}
      <div style={{position: 'absolute', left: 120, top: 290, width: 1680, height: 190, boxSizing: 'border-box', padding: '16px 26px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${C.line}`, opacity: topP}}>
        <div style={{display: 'flex', alignItems: 'flex-start', gap: 40}}>
          <div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginBottom: 6}}>shared note</div>
            <Row chars={goa.map((x, i) => ({...x, sub: String(i), s: spot(frame, c.text + 40, 0)}))} />
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 10}}>
            <div style={{opacity: prog(frame, c.r, 14), transform: `scale(${1 + 0.05 * spot(frame, c.r, 0)})`, transformOrigin: 'left center', display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{width: 110, fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.amber}}>Riya</div>
              <Op color={C.amber}>insert "!" at position 3</Op>
            </div>
            <div style={{opacity: prog(frame, c.k, 14), transform: `scale(${1 + 0.05 * spot(frame, c.k, 0)})`, transformOrigin: 'left center', display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{width: 110, fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.blue}}>Kabir</div>
              <Op color={C.blue}>insert "North " at position 0</Op>
            </div>
          </div>
          <div style={{marginLeft: 'auto', marginTop: 20, textAlign: 'right', opacity: prog(frame, c.k + 60, 16), transform: `translateY(${drift(frame, 5, 3)}px)`}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad}}>same moment</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6}}>neither saw the other</div>
          </div>
        </div>
      </div>
      {/* OT on Kabir's tab */}
      <div style={{position: 'absolute', left: 120, top: 510, width: 1680, height: 220, boxSizing: 'border-box', padding: '14px 26px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${phase === 1 ? C.bad : phase === 2 ? C.good : C.line}`, opacity: midP, transform: `translateY(${(1 - midP) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginBottom: 6}}>Kabir's tab, then Riya's op arrives</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <Row chars={midRow} />
          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            {frame < c.ot ? (
              <div style={{opacity: phase === 1 ? 1 : 0, transform: `scale(${1 + 0.06 * pulse(frame, c.bad + 20, 50)})`, transformOrigin: 'left center'}}>
                <Op color={C.bad} size={36}>
                  naive: "Nor!th Goa" ✗
                </Op>
              </div>
            ) : (
              <div style={{...lit(frame, c.ot, c.ids, C.good).style}}>
                <Op color={C.ink} size={36}>
                  OT: position 3 → 9
                </Op>
              </div>
            )}
            <div style={{opacity: prog(frame, c.ot + 220, 14), display: 'flex', gap: 12}}>
              <Chip color="#fff" bg={C.good} size={32}>
                "North Goa!" ✓
              </Chip>
              <Chip color={C.ink} bg={C.amberSoft} size={32}>
                Google Docs
              </Chip>
            </div>
          </div>
        </div>
      </div>
      {/* CRDT: ids instead of positions */}
      <div style={{position: 'absolute', left: 120, top: 755, width: 1680, height: 232, boxSizing: 'border-box', padding: '14px 26px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${C.good}`, opacity: crdtP, transform: `translateY(${(1 - crdtP) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginBottom: 6}}>CRDT: every character has a permanent id</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <Row chars={crdtRow} />
          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
              <div style={{opacity: prog(frame, c.ids + 80, 14), transform: `translateY(${drift(frame, 3, 3)}px)`}}>
                <Op color={C.good} size={36}>
                  insert "!" after a3
                </Op>
              </div>
              <div style={{...lit(frame, c.libs, undefined, C.blue).style, display: 'flex', gap: 12}}>
                <Chip color="#fff" bg={C.blue} size={32}>
                  Automerge
                </Chip>
                <Chip color="#fff" bg={C.blue} size={32}>
                  Yjs
                </Chip>
              </div>
            </div>
            <div style={{opacity: prog(frame, c.ids + 160, 14), fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>no positions → nothing to transform</div>
          </div>
        </div>
      </div>
    </S603>
  );
};
