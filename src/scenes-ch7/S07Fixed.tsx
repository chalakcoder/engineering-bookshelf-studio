import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, drift, prog, spot} from '../common';
import {Head, Mono, S7, cues, dim, glow} from './kit';

const NX = (n: number) => 120 + n * 262;
const NY = 340;
const slot = (n: number, j: number) => ({x: NX(n) + 22 + (j % 2) * 104, y: NY + 66 + Math.floor(j / 2) * 86});
const MOVERS: Record<number, number> = {3: 0, 7: 1, 11: 2};

export const S07Fixed: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const n3 = prog(frame, c.steal, 20);
  const splitP = prog(frame, c.ranges + 90, 30);
  return (
    <S7 n={7} kicker="Rebalancing hashes" title="Fixed shards, consistent hashing">
      <Reveal at={c.fixed} style={{position: 'absolute', left: 120, top: 286}}>
        <Mono color={C.ink}>12 FIXED SHARDS · MANY PER NODE</Mono>
      </Reveal>
      <div style={{opacity: dim(frame, c.ranges)}}>
        {[0, 1, 2, 3].map((n) => (
          <div
            key={n}
            style={{
              position: 'absolute',
              left: NX(n),
              top: NY,
              width: 236,
              height: 260,
              boxSizing: 'border-box',
              border: `4px ${n === 3 ? 'dashed' : 'solid'} ${n === 3 ? C.good : C.ink}`,
              borderRadius: 20,
              backgroundColor: '#fff',
              opacity: n === 3 ? n3 : prog(frame, c.fixed + n * 10),
              ...(n === 3 ? glow(spot(frame, c.steal), C.good) : {}),
            }}
          >
            <div style={{backgroundColor: n === 3 ? C.good : C.ink, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, padding: '4px 14px', borderRadius: '14px 14px 0 0'}}>{n === 3 ? 'N3 new' : `N${n}`}</div>
          </div>
        ))}
        {Array.from({length: 12}).map((_, s) => {
          const n = Math.floor(s / 4);
          const from = slot(n, s % 4);
          const mv = MOVERS[s];
          const p = mv !== undefined ? prog(frame, c.steal + 30 + mv * 18, 30) : 0;
          const to = mv !== undefined ? slot(3, mv) : from;
          const x = interpolate(p, [0, 1], [from.x, to.x]);
          const y = interpolate(p, [0, 1], [from.y, to.y]) - Math.sin(p * Math.PI) * 80;
          const col = mv !== undefined && p > 0 ? C.good : C.blue;
          return (
            <div key={s} style={{position: 'absolute', left: x, top: y + drift(frame, s, 2), width: 90, height: 70, borderRadius: 12, backgroundColor: col, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(frame, c.fixed + 20 + s * 4)}}>
              {s}
            </div>
          );
        })}
      </div>

      <Reveal at={c.map} dx={40} dy={0} style={{position: 'absolute', left: 1200, top: 300, opacity: dim(frame, c.ranges)}}>
        <Card style={{width: 600, height: 340, boxSizing: 'border-box', padding: '22px 28px', ...glow(spot(frame, c.map), C.blue)}}>
          <Mono color={C.blue}>KEY → SHARD</Mono>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, marginTop: 6}}>hash(key) % 12</div>
          <div style={{fontSize: 34, fontWeight: 700, color: C.good, marginTop: 4}}>never changes</div>
          <Mono color={C.amber} style={{marginTop: 22}}>
            SHARD → NODE
          </Mono>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, marginTop: 6}}>
            3, 7, 11 → <span style={{color: frame > c.steal + 30 ? C.good : C.ink}}>{frame > c.steal + 30 ? 'N3' : 'N0, N1, N2'}</span>
          </div>
          <div style={{fontSize: 34, fontWeight: 700, color: C.amber, marginTop: 4}}>only this table changes</div>
        </Card>
      </Reveal>

      <Reveal at={c.ranges} style={{position: 'absolute', left: 120, top: 680}}>
        <Card style={{width: 1020, height: 300, boxSizing: 'border-box', padding: '22px 28px', ...glow(spot(frame, c.ranges), C.amber)}}>
          <Mono color={C.ink}>OR: HASH RANGES THAT SPLIT</Mono>
          <div style={{display: 'flex', gap: 8, marginTop: 22, height: 90}}>
            {['S0', 'S1', 'S2', 'S3'].map((s, i) =>
              i === 2 ? (
                <div key={s} style={{flex: 1, display: 'flex', gap: 8 * splitP}}>
                  {['2a', '2b'].map((h, k) => (
                    <div key={h} style={{flex: 1, backgroundColor: C.amber, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${splitP * drift(frame, k + 4, 5)}px)`, borderRadius: splitP > 0 ? 12 : k === 0 ? '12px 0 0 12px' : '0 12px 12px 0'}}>
                      {splitP > 0.5 ? h : k === 0 ? 'S2 busy' : ''}
                    </div>
                  ))}
                </div>
              ) : (
                <div key={s} style={{flex: 1, borderRadius: 12, backgroundColor: C.blueSoft, border: `3px solid ${C.blue}`, color: C.blue, fontFamily: MONO, fontWeight: 600, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {s}
                </div>
              ),
            )}
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 30, color: C.muted, marginTop: 8}}>
            <span>0</span>
            <span>DynamoDB · YugabyteDB</span>
            <span>65,535</span>
          </div>
        </Card>
      </Reveal>

      <Reveal at={c.consistent} dx={40} dy={0} style={{position: 'absolute', left: 1200, top: 680}}>
        <Card style={{width: 600, height: 300, boxSizing: 'border-box', padding: '22px 28px', backgroundColor: C.ink, borderColor: C.ink, color: '#fff', ...glow(spot(frame, c.consistent), C.good)}}>
          <Mono color="#8FA8FF">CONSISTENT HASHING</Mono>
          {['≈ equal load', 'minimal keys move'].map((t, i) => (
            <div key={t} style={{display: 'flex', gap: 16, alignItems: 'center', marginTop: 20, opacity: prog(frame, c.consistent + 40 + i * 40)}}>
              <div style={{width: 52, height: 52, borderRadius: 14, backgroundColor: C.good, fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.06 * Math.sin(frame / 12 + i * 2)})`}}>{i + 1}</div>
              <Head size={44} color="#fff">
                {t}
              </Head>
            </div>
          ))}
        </Card>
      </Reveal>
    </S7>
  );
};
