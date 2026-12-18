import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Check, Layer, Packet, S603, Wire, cues, lit, pulse} from './kit';

export const S09Conflict: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const mum = frame >= c.riya + 50 ? 'Goa, Dec 20' : 'Goa trip';
  const fra = frame >= c.kabir + 50 ? 'Goa, Dec 27' : 'Goa trip';
  const clash = prog(frame, c.cross + 60, 16);
  const tl = (x: number) => 140 + x * 660;
  return (
    <S603 n={9} kicker="Write conflicts · 1 of 5" title="Anatomy of a write conflict">
      <Layer>
        <Wire x1={400} y1={470} x2={400} y2={430} p={prog(frame, c.riya, 14)} color={C.amber} dots={0} />
        <Wire x1={1520} y1={470} x2={1520} y2={430} p={prog(frame, c.kabir, 14)} color={C.blue} dots={0} />
        <Wire x1={690} y1={340} x2={1230} y2={340} p={prog(frame, c.cross, 18)} color={C.muted} dots={0} dash />
        <Wire x1={1230} y1={400} x2={690} y2={400} p={prog(frame, c.cross, 18)} color={C.muted} dots={0} dash />
      </Layer>
      <Box x={120} y={290} w={570} h={140} title={`"${mum}"`} sub={frame >= c.cross + 60 ? 'MUM · incoming "Dec 27"' : 'Leader A · Mumbai'} color={C.amber} titleSize={50} p={prog(frame, c.start - 40, 18)} s={Math.max(spot(frame, c.riya + 50, 0.15), spot(frame, c.start, 0))} bob={drift(frame, 1, 3)} />
      <Box x={1230} y={290} w={570} h={140} title={`"${fra}"`} sub={frame >= c.cross + 60 ? 'FRA · incoming "Dec 20"' : 'Leader B · Frankfurt'} color={C.blue} titleSize={50} p={prog(frame, c.start - 30, 18)} s={Math.max(spot(frame, c.kabir + 50, 0.15), spot(frame, c.start, 0))} bob={drift(frame, 2, 3)} />
      <Box x={120} y={470} w={570} h={110} title="Riya" sub="sets: Goa, Dec 20" color={C.ink} titleSize={44} p={prog(frame, c.riya, 18)} />
      <Box x={1230} y={470} w={570} h={110} title="Kabir" sub="sets: Goa, Dec 27" color={C.ink} titleSize={44} p={prog(frame, c.kabir, 18)} />
      <Packet x1={400} y1={500} x2={400} y2={420} at={c.riya + 20} len={30} color={C.amber} label="Dec 20" />
      <Packet x1={1520} y1={500} x2={1520} y2={420} at={c.kabir + 20} len={30} color={C.blue} label="Dec 27" />
      <Check x={655} y={480} size={60} p={prog(frame, c.oks, 12)} />
      <Check x={1765} y={480} size={60} p={prog(frame, c.oks + 15, 12)} />
      <div style={{position: 'absolute', left: 120, top: 590, width: 570, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, opacity: prog(frame, c.oks, 14) * (1 - 0.5 * prog(frame, c.cross + 60, 20))}}>OK · user leaves</div>
      <div style={{position: 'absolute', left: 1230, top: 590, width: 570, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, opacity: prog(frame, c.oks + 15, 14) * (1 - 0.5 * prog(frame, c.cross + 60, 20))}}>OK · user leaves</div>
      {/* async sync: the writes cross */}
      {frame >= c.cross && (
        <>
          <Packet x1={690} y1={340} x2={1230} y2={340} at={c.cross} len={60} color={C.amber} label="Dec 20" />
          <Packet x1={1230} y1={400} x2={690} y2={400} at={c.cross} len={60} color={C.blue} label="Dec 27" />
        </>
      )}
      <div style={{position: 'absolute', left: 720, top: 450, width: 480, textAlign: 'center', opacity: clash, transform: `scale(${1 + 0.12 * pulse(frame, c.cross + 60, 50)})`}}>
        <div style={{display: 'inline-block', fontFamily: HEAD, fontWeight: 700, fontSize: 52, color: '#fff', backgroundColor: C.bad, borderRadius: 18, padding: '8px 26px'}}>CONFLICT</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, marginTop: 8}}>detected later, users gone</div>
      </div>
      {/* step strip, until the two explanations take over */}
      <div style={{position: 'absolute', left: 120, top: 700, width: 1680, height: 260, display: 'flex', gap: 20, opacity: prog(frame, c.riya, 18)}}>
        {[
          {n: '1', t: 'Riya → Leader A', sub: 'Dec 20', at: c.riya, col: C.amber},
          {n: '2', t: 'Kabir → Leader B', sub: 'Dec 27', at: c.kabir, col: C.blue},
          {n: '3', t: 'Both get OK', sub: 'locally, instantly', at: c.oks, col: C.good},
          {n: '4', t: 'Async sync', sub: 'values cross → clash', at: c.cross, col: C.bad},
        ].map((st, i) => {
          const p = prog(frame, st.at, 16);
          const sp = spot(frame, st.at, 0.1);
          return (
            <div key={st.n} style={{flex: 1, boxSizing: 'border-box', padding: '20px 24px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${sp > 0.05 ? st.col : C.line}`, borderTop: `14px solid ${st.col}`, opacity: (0.25 + 0.75 * p) * (1 - prog(frame, i < 2 ? c.syncd - 20 : c.conc - 20, 20)), transform: `translateY(${drift(frame, i, 2)}px) scale(${1 + 0.04 * sp})`}}>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: st.col}}>step {st.n}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.1, marginTop: 8}}>{st.t}</div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 10}}>{st.sub}</div>
            </div>
          );
        })}
      </div>
      {/* bottom-left: synchronous detection */}
      <div style={{position: 'absolute', left: 120, top: 680, width: 820, height: 300, boxSizing: 'border-box', padding: '20px 28px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.amber}`, ...lit(frame, c.syncd, c.conc, C.amber).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Catch it at write time?</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6}}>wait for every leader before OK</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 22}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber}}>write</div>
          <div style={{flex: 1, height: 14, borderRadius: 7, backgroundColor: C.line, overflow: 'hidden'}}>
            <div style={{width: `${((frame - c.syncd) % 120) / 1.2}%`, height: '100%', backgroundColor: C.amber, opacity: frame >= c.syncd ? 1 : 0}} />
          </div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber}}>all leaders</div>
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: C.bad, marginTop: 20, opacity: prog(frame, c.syncd + 150, 14)}}>= lose the benefit; just use one leader</div>
      </div>
      {/* bottom-right: what concurrent means */}
      <div style={{position: 'absolute', left: 980, top: 680, width: 820, height: 300, boxSizing: 'border-box', padding: '20px 28px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.bad}`, ...lit(frame, c.conc, undefined, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Concurrent ≠ same second</div>
        <div style={{position: 'relative', height: 120, marginTop: 20}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 58, height: 6, backgroundColor: C.line}} />
          {[
            {x: 0.05, t: 'Riya 9 am', col: C.amber, y: 0},
            {x: 0.62, t: 'Kabir 2 pm', col: C.blue, y: 0},
          ].map((m) => (
            <div key={m.t} style={{position: 'absolute', left: tl(m.x) - 140, top: m.y}}>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: m.col}}>{m.t}</div>
              <div style={{width: 24, height: 24, borderRadius: 12, backgroundColor: m.col, marginTop: 14}} />
            </div>
          ))}
          <div style={{position: 'absolute', left: 0, top: 84, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>both offline · neither saw the other</div>
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: C.bad, marginTop: 10, opacity: prog(frame, c.conc + 120, 14)}}>neither knew → concurrent</div>
      </div>
    </S603>
  );
};
