import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, drift, prog, spot} from '../common';
import {Arrow, Lines, Mono, S7, SHARD_COLORS, cues, dim, glow} from './kit';

const KEYS = [
  {k: '10:00:01', h: 0.12, v: '7,864'},
  {k: '10:00:02', h: 0.71, v: '46,530'},
  {k: '10:00:03', h: 0.43, v: '28,180'},
];
const LX = 840;
const LW = 940;
const LY = 410;

export const S06Hash: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const lose = prog(frame, c.lose, 24);
  const n4 = prog(frame, c.add, 20);
  return (
    <S7 n={6} kicker="Strategy 2" title="Shard by hash of key">
      {/* keys → hash → number line */}
      <div style={{opacity: dim(frame, c.mod)}}>
        {KEYS.map((k, i) => (
          <Reveal key={k.k} at={c.hash + i * 12} dx={-30} dy={0} style={{position: 'absolute', left: 120, top: 310 + i * 80}}>
            <div style={{width: 270, height: 62, boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${SHARD_COLORS[i]}`, backgroundColor: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k.k}</div>
          </Reveal>
        ))}
        <Reveal at={c.hash + 20} style={{position: 'absolute', left: 500, top: 360}}>
          <div style={{width: 230, height: 100, borderRadius: 20, backgroundColor: C.ink, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', ...glow(spot(frame, c.hash + 20), C.blue)}}>hash()</div>
        </Reveal>
        <Lines opacity={prog(frame, c.hash + 20)}>
          {KEYS.map((_, i) => (
            <Arrow key={i} x1={395} y1={341 + i * 80} x2={495} y2={410} />
          ))}
          <line x1={LX} y1={LY} x2={LX + LW} y2={LY} stroke={C.ink} strokeWidth={5} opacity={prog(frame, c.scatter)} />
        </Lines>
        <Reveal at={c.scatter} style={{position: 'absolute', left: LX, top: LY + 14, width: LW}}>
          <div style={{display: 'flex', gap: 6}}>
            {[0, 1, 2, 3].map((s) => (
              <div key={s} style={{flex: 1, height: 54, borderRadius: 10, backgroundColor: C.blueSoft, border: `3px solid ${C.blue}`, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', ...glow(spot(frame, c.lose + 20 + s * 6, 0.5) * lose, C.bad)}}>
                S{s}
              </div>
            ))}
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: MONO, fontSize: 30, color: C.muted}}>
            <span>0</span>
            <span>65,535</span>
          </div>
        </Reveal>
        {KEYS.map((k, i) => {
          const p = prog(frame, c.scatter + 20 + i * 25, 30);
          const x = 730 + (LX + k.h * LW - 730) * p;
          const y = 410 + (LY - 70 - 410) * p;
          return (
            <div key={k.k} style={{position: 'absolute', left: x - 14, top: y - 14 + (p >= 1 ? drift(frame, i, 3) : 0), opacity: p > 0 ? 1 : 0}}>
              <div style={{width: 28, height: 28, borderRadius: 14, backgroundColor: SHARD_COLORS[i]}} />
              <div style={{position: 'absolute', left: -60, top: -46, width: 148, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: SHARD_COLORS[i], opacity: p}}>{k.v}</div>
            </div>
          );
        })}
        <Reveal at={c.scatter + 160} style={{position: 'absolute', left: 480, top: 474, width: 270, textAlign: 'center'}}>
          <Mono>MD5 · Murmur3</Mono>
        </Reveal>
        {/* range query must visit every shard */}
        <Reveal at={c.lose} style={{position: 'absolute', left: 120, top: 560}}>
          <div style={{padding: '10px 20px', borderRadius: 14, backgroundColor: C.badSoft, border: `4px solid ${C.bad}`, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad}}>range 10:00–10:05 → ALL shards</div>
        </Reveal>
        <Lines opacity={lose}>
          {[0, 1, 2, 3].map((s) => (
            <Arrow key={s} x1={720} y1={585} x2={LX + LW * (s + 0.5) / 4} y2={LY + 74} color={C.bad} head="bad" dash p={lose} w={4} />
          ))}
        </Lines>
      </div>

      {/* hash mod N */}
      <Reveal at={c.mod} style={{position: 'absolute', left: 120, top: 650}}>
        <Card style={{width: 1680, height: 330, boxSizing: 'border-box', padding: '20px 28px', ...glow(spot(frame, c.waste, 0.4), C.bad)}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <Mono color={C.ink}>NAIVE: NODE = HASH MOD N</Mono>
            <Mono color={C.bad} style={{opacity: prog(frame, c.waste - 60)}}>
              9 OF 12 KEYS MOVED
            </Mono>
          </div>
          {[
            {l: 'hash', f: (h: number) => String(h), show: 1},
            {l: 'N = 3', f: (h: number) => `n${h % 3}`, show: 1},
            {l: 'N = 4', f: (h: number) => `n${h % 4}`, show: n4},
          ].map((row, r) => (
            <div key={row.l} style={{display: 'flex', alignItems: 'center', marginTop: 12, opacity: row.show}}>
              <div style={{width: 150, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{row.l}</div>
              {Array.from({length: 12}).map((_, h) => {
                const moved = r === 2 && h % 3 !== h % 4;
                const pulse = moved ? 0.6 + 0.4 * Math.abs(Math.sin(frame / 14 + h)) : 1;
                return (
                  <div key={h} style={{width: 112, height: 62, marginRight: 6, boxSizing: 'border-box', borderRadius: 10, border: `4px solid ${moved ? C.bad : C.line}`, backgroundColor: r === 0 ? C.bg : moved ? C.badSoft : '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: moved ? C.bad : C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: r === 2 ? prog(frame, c.add + h * 4) * pulse : 1}}>
                    {row.f(h)}
                  </div>
                );
              })}
            </div>
          ))}
        </Card>
      </Reveal>
    </S7>
  );
};
