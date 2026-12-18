import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, CITY_COL, Fact, HEAD, MONO, S404, cues, drift, prog, spot} from './kit';

const DAYS = ['Mon', 'Tue', 'Wed'];
const CITIES = ['Delhi', 'Mumbai', 'Pune'];
const V = [
  [120, 135, 190],
  [98, 110, 160],
  [40, 52, 81],
];
const rowTot = V.map((r) => r.reduce((a, b) => a + b, 0));
const colTot = DAYS.map((_, j) => V.reduce((a, r) => a + r[j], 0));
const ALL = rowTot.reduce((a, b) => a + b, 0);

const GX = 900;
const GY = 290;
const LW = 218;
const CW = 160;
const RH = 78;
const GAP = 8;

export const S15Cube: React.FC = () => {
  const c = cues(15);
  const frame = useCurrentFrame();
  const cubeAt = (i: number, j: number) => c.cube + 40 + (i * 3 + j) * 8;
  const totP = prog(frame, c.totals, 18);
  // lookups after totals: Delhi total, then Wed total, alternating
  const look = frame >= c.totals + 60 ? Math.floor((frame - c.totals - 60) / 70) % 2 : -1;
  const refresh = (frame % 90) / 90;
  const cell = (i: number, j: number, txt: React.ReactNode, opts: {bg?: string; col?: string; p?: number; s?: number; bold?: boolean; ghost?: boolean}) => (
    <div
      key={`${i}-${j}`}
      style={{
        position: 'absolute',
        left: j === -1 ? GX : GX + LW + GAP + j * (CW + GAP),
        top: GY + (i + 1) * (RH + GAP),
        width: j === -1 ? LW : CW,
        height: RH,
        boxSizing: 'border-box',
        borderRadius: 12,
        backgroundColor: opts.ghost ? 'transparent' : opts.bg ?? C.card,
        border: opts.ghost ? `3px dashed ${C.muted}` : `3px solid ${opts.s && opts.s > 0.05 ? C.amber : C.line}`,
        fontFamily: j === -1 ? HEAD : MONO,
        fontWeight: opts.bold || j === -1 ? 700 : 600,
        fontSize: j === -1 ? 40 : 38,
        color: opts.col ?? C.ink,
        display: 'flex',
        alignItems: 'center',
        justifyContent: j === -1 ? 'flex-start' : 'center',
        paddingLeft: j === -1 ? 18 : 0,
        opacity: opts.ghost ? 0.4 : opts.p ?? 1,
        transform: `scale(${1 + 0.08 * (opts.s ?? 0)})`,
        boxShadow: opts.s && opts.s > 0.02 ? `0 0 0 ${8 * opts.s}px ${C.amber}55` : undefined,
      }}
    >
      {opts.ghost ? '' : txt}
    </div>
  );
  return (
    <S404 n={15} kicker="Precompute" title="Data cubes and materialised views">
      {/* the repeated dashboard */}
      <div style={{position: 'absolute', left: 120, top: 290, width: 720, height: 130, boxSizing: 'border-box', borderRadius: 22, backgroundColor: C.card, border: `4px solid ${C.line}`, borderLeft: `14px solid ${C.bad}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px', opacity: prog(frame, 0, 16)}}>
        <svg width={86} height={86} viewBox="0 0 100 100">
          <circle cx={50} cy={50} r={40} fill="none" stroke={C.line} strokeWidth={12} />
          <circle cx={50} cy={50} r={40} fill="none" stroke={C.bad} strokeWidth={12} strokeDasharray={`${251 * refresh} 251`} transform="rotate(-90 50 50)" />
        </svg>
        <div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42}}>Refresh every minute</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>same full scan, again</div>
        </div>
      </div>
      <Fact x={120} y={450} w={720} h={125} at={c.mv} next={c.mv + 110} color={C.muted} title="View" line="a saved query; re-runs" size={42} seed={1} />
      <Fact x={120} y={595} w={720} h={125} at={c.mv + 110} next={c.cube} color={C.blue} title="Materialised view" line="the result, stored on disk" size={42} seed={2} />

      {/* the cube */}
      <div style={{position: 'absolute', left: GX, top: GY, width: LW, height: RH, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, display: 'flex', alignItems: 'center', opacity: prog(frame, c.cube, 16)}}>COUNT</div>
      {[...DAYS, 'Total'].map((d, j) => (
        <div key={d} style={{position: 'absolute', left: GX + LW + GAP + j * (CW + GAP), top: GY, width: CW, height: RH, fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: j === 3 ? C.amber : C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: j === 3 ? (frame < c.totals ? 0.3 : totP) : prog(frame, c.cube + 10, 16)}}>
          {d}
        </div>
      ))}
      {CITIES.map((ct, i) => (
        <React.Fragment key={ct}>
          {cell(i, -1, <span style={{borderLeft: `8px solid ${CITY_COL[ct]}`, paddingLeft: 12}}>{ct}</span>, {p: prog(frame, c.cube + 20, 16), ghost: frame < c.cube})}
          {V[i].map((v, j) => cell(i, j, v, {p: prog(frame, cubeAt(i, j), 12), ghost: frame < cubeAt(i, j), s: spot(frame, cubeAt(i, j), 0) * 0.5}))}
          {cell(i, 3, rowTot[i], {bg: C.amberSoft, bold: true, p: totP, ghost: frame < c.totals, s: look === 0 && i === 0 ? 0.6 + 0.2 * Math.sin(frame / 6) : 0})}
        </React.Fragment>
      ))}
      {cell(3, -1, 'Total', {bg: C.amberSoft, col: C.amber, p: totP, ghost: frame < c.totals})}
      {colTot.map((v, j) => cell(3, j, v, {bg: C.amberSoft, bold: true, p: totP, ghost: frame < c.totals, s: look === 1 && j === 2 ? 0.6 + 0.2 * Math.sin(frame / 6) : 0}))}
      {cell(3, 3, ALL, {bg: C.amber, col: '#fff', bold: true, p: totP, ghost: frame < c.totals})}
      <div style={{position: 'absolute', left: GX, top: GY + 5 * (RH + GAP) + 4, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: look >= 0 ? 1 : 0}}>
        {look === 0 ? 'Delhi, all days? → 445, one lookup' : 'Wednesday, all cities? → 431'}
      </div>

      {/* trade-offs */}
      <Fact x={120} y={800} w={540} h={190} at={c.cost} next={c.limit} color={C.bad} title="Writes cost more" line={'every new order\nupdates the cube'} size={40} seed={3} />
      <div style={{position: 'absolute', left: 690, top: 800, width: 590, height: 190, boxSizing: 'border-box', borderRadius: 22, padding: '14px 24px', backgroundColor: frame < c.limit ? 'transparent' : C.badSoft, border: frame < c.limit ? `4px dashed ${C.muted}` : `4px solid ${C.bad}`, opacity: frame < c.limit ? 0.35 : prog(frame, c.limit, 16), transform: `translateY(${drift(frame, 5, 2)}px) scale(${1 + 0.03 * spot(frame, c.limit, 0)})`}}>
        {frame >= c.limit && (
          <>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad}}>Orders above ₹500?</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink, marginTop: 6}}>✗ amount is not a{'\n'}</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink}}>dimension of the cube</div>
          </>
        )}
      </div>
      <Fact x={1310} y={800} w={490} h={190} at={c.raw} color={C.good} title="Keep raw data" line={'cube = a boost,\nnot the source'} size={40} seed={4} />
    </S404>
  );
};
