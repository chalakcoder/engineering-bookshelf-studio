import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, drift, prog, spot} from '../common';
import {Head, Mono, S7, cues, glow, loop} from './kit';

const SALTS = ['03', '27', '51', '76', '98'];
const BX = (i: number) => 1080 + i * 140;
const BASE = 600;
const MAX = 240;
const SY = (i: number) => 336 + i * 56;

export const S08Salt: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const salt = prog(frame, c.salt, 40);
  const one = prog(frame, c.one, 20);
  return (
    <S7 n={8} kicker="Hot keys" title="Even keys ≠ even load">
      <Reveal at={c.celeb} style={{position: 'absolute', left: 120, top: 300}}>
        <Card style={{width: 1680, height: 350, position: 'relative', ...glow(spot(frame, c.salt, 0.3), C.good)}}>
          <div style={{position: 'absolute', left: 28, top: 20}}>
            <Mono color={C.ink}>WRITES</Mono>
          </div>
          <div style={{position: 'absolute', left: 30, top: 140, padding: '12px 22px', borderRadius: 16, backgroundColor: C.badSoft, border: `4px solid ${C.bad}`, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad, ...glow(spot(frame, c.one), C.bad)}}>post:celeb_123</div>
          <div style={{position: 'absolute', left: 30, top: 230, fontFamily: MONO, fontSize: 30, color: C.muted, opacity: one}}>millions of writes</div>
        </Card>
      </Reveal>
      {/* salted keys */}
      {SALTS.map((s, i) => (
        <div key={s} style={{position: 'absolute', left: 620, top: SY(i), width: 290, height: 46, borderRadius: 10, backgroundColor: C.goodSoft, border: `3px solid ${C.good}`, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(frame, c.salt + 10 + i * 8), transform: `translateX(${drift(frame, i, 3)}px)`}}>
          {s}_celeb_123
        </div>
      ))}
      {/* shard bars */}
      {[0, 1, 2, 3, 4].map((i) => {
        const hotL = i === 2 ? 1 : 0.12;
        const lvl = interpolate(salt, [0, 1], [hotL, 0.42]) * prog(frame, c.one, 30) + Math.sin(frame / 10 + i) * 0.015;
        const col = i === 2 && salt < 0.5 ? C.bad : salt > 0.5 ? C.good : '#B9C3DD';
        return (
          <div key={i}>
            <div style={{position: 'absolute', left: BX(i), top: BASE - MAX, width: 90, height: MAX, borderRadius: 12, backgroundColor: C.bg, opacity: prog(frame, c.celeb + 10)}} />
            <div style={{position: 'absolute', left: BX(i), top: BASE - MAX * lvl, width: 90, height: MAX * lvl, borderRadius: 12, backgroundColor: col}} />
            <div style={{position: 'absolute', left: BX(i), top: BASE + 6, width: 90, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.celeb + 10)}}>S{i}</div>
          </div>
        );
      })}
      {/* packets */}
      {Array.from({length: 10}).map((_, k) => {
        const t = loop(frame, 40, k / 10);
        const target = salt > 0.5 ? k % 5 : 2;
        const sx = 480;
        const sy = 460;
        const tx = BX(target) + 45;
        const ty = BASE - MAX * 0.5;
        let x: number;
        let y: number;
        if (salt > 0.5) {
          // via salted key
          const mx = 620;
          const my = SY(target) + 23;
          if (t < 0.4) {
            x = sx + (mx - sx) * (t / 0.4);
            y = sy + (my - sy) * (t / 0.4);
          } else {
            const u = (t - 0.4) / 0.6;
            x = 910 + (tx - 910) * u;
            y = my + (ty - my) * u;
          }
        } else {
          x = sx + (tx - sx) * t;
          y = sy + (ty - sy) * t;
        }
        return <div key={k} style={{position: 'absolute', left: x - 10, top: y - 10, width: 20, height: 20, borderRadius: 10, backgroundColor: salt > 0.5 ? C.good : C.bad, opacity: one * (t > 0.92 ? (1 - t) * 12 : 1)}} />;
      })}
      <Reveal at={c.salt} style={{position: 'absolute', left: 620, top: 612}}>
        <Mono color={C.good}>+ 2 RANDOM DIGITS</Mono>
      </Reveal>

      <Reveal at={c.read} style={{position: 'absolute', left: 120, top: 690}}>
        <Card style={{width: 960, height: 290, boxSizing: 'border-box', padding: '22px 28px', borderLeft: `10px solid ${C.amber}`, ...glow(spot(frame, c.read), C.amber)}}>
          <Mono color={C.amber}>THE CATCH · READS</Mono>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 20}}>
            <div style={{width: 130, height: 80, borderRadius: 16, backgroundColor: C.ink, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>read</div>
            {SALTS.map((s, i) => {
              const on = loop(frame, 60) * 5 > i;
              return (
                <div key={s} style={{width: 112, height: 64, borderRadius: 10, border: `3px solid ${C.amber}`, backgroundColor: on ? C.amber : C.amberSoft, color: on ? '#fff' : C.amber, fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {s}
                </div>
              );
            })}
          </div>
          <Head size={44} style={{marginTop: 18}}>
            1 read = fetch 100 keys + merge
          </Head>
        </Card>
      </Reveal>
      <Reveal at={c.track} dx={40} dy={0} style={{position: 'absolute', left: 1140, top: 690}}>
        <Card style={{width: 660, height: 290, boxSizing: 'border-box', padding: '22px 28px', borderLeft: `10px solid ${C.blue}`, ...glow(spot(frame, c.track), C.blue)}}>
          <Mono color={C.blue}>AND TRACK THEM</Mono>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, marginTop: 16}}>salted: post:celeb_123</div>
          <div style={{fontSize: 36, fontWeight: 600, marginTop: 18, opacity: prog(frame, c.track + 90)}}>Viral posts cool off in days</div>
          <div style={{marginTop: 14, height: 22, borderRadius: 11, backgroundColor: C.bg, overflow: 'hidden', opacity: prog(frame, c.track + 90)}}>
            <div style={{height: '100%', width: `${interpolate(frame, [c.track + 100, c.track + 260], [100, 20], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) + Math.sin(frame / 9) * 2}%`, backgroundColor: C.bad, borderRadius: 11}} />
          </div>
        </Card>
      </Reveal>
    </S7>
  );
};
