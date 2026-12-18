import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog} from '../common';
import {S602, Slot, Tile, cues, pulse} from './kit';

export const S09SoFar: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const w = prog(frame, c.weird, 24);
  const art = (t: React.ReactNode) => <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, marginTop: 16, lineHeight: 1.35}}>{t}</div>;
  const tiles = [
    {
      at: c.s1,
      col: C.blue,
      t: 'Followers lag',
      a: (
        <div style={{display: 'flex', gap: 8, marginTop: 18}}>
          <Slot t="#2000" w={150} color={C.amber} />
          <Slot t="#1960" w={150} color={C.bad} />
        </div>
      ),
      b: art('“eventually” = no bound'),
    },
    {at: c.s2, col: C.good, t: 'Read your writes', a: art('your own change must never vanish'), b: null},
    {at: c.s3, col: C.amber, t: 'Three fixes', a: art('① own data→leader\n② 1-min window\n③ remember #2001'.split('\n').map((l) => <div key={l}>{l}</div>)), b: null},
    {at: c.s4, col: C.bad, t: 'Many devices', a: art('central metadata, same region'), b: null},
  ];
  const tl = (frame - c.weird) / 1.4;
  return (
    <S602 n={9} kicker="So far" title="Where we are">
      {tiles.map((x, i) => (
        <Tile key={x.t} x={120 + i * 430} y={290} w={390} h={360} at={x.at} frame={frame} next={tiles[i + 1]?.at ?? c.weird} color={x.col} n={String(i + 1)} title={x.t} bob={drift(frame, i, 3)}>
          {x.a}
          {x.b}
        </Tile>
      ))}
      {/* roadmap of Part 2 */}
      <div style={{position: 'absolute', left: 120, top: 760, width: 1680, opacity: prog(frame, c.s1, 20) * (1 - w)}}>
        <div style={{position: 'absolute', left: 120, right: 120, top: 22, height: 8, borderRadius: 4, backgroundColor: C.line}} />
        <div style={{position: 'absolute', left: 120, top: 22, height: 8, borderRadius: 4, backgroundColor: C.good, width: (prog(frame, c.s2, 30) + prog(frame, c.s4, 30)) * 288}} />
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          {[
            {t: 'lag', at: c.s1},
            {t: 'read your writes', at: c.s2},
            {t: 'devices', at: c.s4},
            {t: 'monotonic', at: 99999},
            {t: 'prefix', at: 99999},
            {t: 'who fixes it?', at: 99999},
          ].map((m, i) => {
            const done = frame >= m.at + 10;
            const pl = i === 3 ? pulse(frame, c.s4 + 40, 40) : 0;
            return (
              <div key={m.t} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 260}}>
                <div style={{width: 52, height: 52, borderRadius: 26, backgroundColor: done ? C.good : '#fff', border: `5px solid ${done ? C.good : i === 3 ? C.bad : C.line}`, boxSizing: 'border-box', boxShadow: pl > 0 ? `0 0 0 ${8 * pl}px ${C.bad}33` : undefined, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, textAlign: 'center', lineHeight: '42px'}}>{done ? '✓' : ''}</div>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: done ? C.ink : i === 3 ? C.bad : C.muted, marginTop: 10, whiteSpace: 'nowrap'}}>{m.t}</div>
              </div>
            );
          })}
        </div>
      </div>
      {/* the cliffhanger: a clock running backwards */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 60, opacity: w, transform: `translateY(${(1 - w) * 40}px)`}}>
        <svg width={250} height={250} viewBox="0 0 200 200">
          <circle cx={100} cy={100} r={90} fill={C.ink} stroke={C.bad} strokeWidth={8} />
          {Array.from({length: 12}).map((_, k) => (
            <circle key={k} cx={100 + 72 * Math.sin((k * Math.PI) / 6)} cy={100 - 72 * Math.cos((k * Math.PI) / 6)} r={5} fill="#fff" />
          ))}
          <line x1={100} y1={100} x2={100 + 60 * Math.sin(-tl / 10)} y2={100 - 60 * Math.cos(-tl / 10)} stroke="#FF8A80" strokeWidth={8} strokeLinecap="round" />
          <line x1={100} y1={100} x2={100 + 40 * Math.sin(-tl / 120)} y2={100 - 40 * Math.cos(-tl / 120)} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
        </svg>
        <div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 84, color: C.bad, lineHeight: 1.05}}>Next bug: time runs backwards</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: C.muted, marginTop: 12}}>seen once… then gone?</div>
        </div>
      </div>
    </S602>
  );
};
