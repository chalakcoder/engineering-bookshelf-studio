import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, drift, prog, spot} from '../common';
import {Mono, S7, cues, dim, glow, loop} from './kit';

const VOLS = [
  {t: 'A–B', w: 220},
  {t: 'C–F', w: 300},
  {t: 'G–L', w: 340},
  {t: 'M–S', w: 420},
  {t: 'T–Z', w: 290},
];
const QUARTERS = ['Jan–Mar', 'Apr–Jun', 'Jul–Sep', 'Oct–Dec'];

export const S05Range: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const scanS = spot(frame, c.scan, 0.4);
  const sweep = loop(frame, 70);
  const fixP = prog(frame, c.fix, 30);
  const grow = prog(frame, c.split, 60);
  const cut = prog(frame, c.split + 70, 20);
  const move = prog(frame, c.split + 100, 40);
  return (
    <S7 n={5} kicker="Strategy 1" title="Key-range sharding">
      {/* encyclopedia volumes */}
      <div style={{position: 'absolute', left: 120, top: 300, display: 'flex', gap: 16, opacity: dim(frame, c.trap)}}>
        {VOLS.map((v, i) => {
          const p = prog(frame, 10 + i * 18);
          const isScan = i === 3;
          return (
            <div
              key={v.t}
              style={{
                width: v.w,
                height: 150,
                boxSizing: 'border-box',
                borderRadius: 16,
                backgroundColor: isScan && frame > c.scan ? C.blueSoft : '#fff',
                border: `4px solid ${isScan && frame > c.scan ? C.blue : C.ink}`,
                borderLeft: `18px solid ${C.ink}`,
                position: 'relative',
                overflow: 'hidden',
                opacity: p,
                transform: `translateY(${(1 - p) * 30 + drift(frame, i, 3)}px)`,
                ...(isScan ? glow(scanS, C.blue) : {}),
              }}
            >
              <div style={{position: 'absolute', left: 20, top: 14, fontFamily: HEAD, fontWeight: 700, fontSize: 48}}>{v.t}</div>
              <div style={{position: 'absolute', left: 20, bottom: 14, fontFamily: MONO, fontSize: 30, color: C.muted}}>shard {i}</div>
              {isScan && frame > c.scan ? <div style={{position: 'absolute', top: 0, bottom: 0, left: `${sweep * 100}%`, width: 60, backgroundColor: C.blue, opacity: 0.25}} /> : null}
            </div>
          );
        })}
      </div>
      <Reveal at={c.scan} style={{position: 'absolute', left: 120, top: 472, opacity: dim(frame, c.trap)}}>
        <Mono color={C.blue}>SORTED INSIDE EACH SHARD → RANGE SCAN = ONE CONTIGUOUS RUN</Mono>
      </Reveal>

      {/* timestamp trap */}
      <Reveal at={c.trap} style={{position: 'absolute', left: 120, top: 540}}>
        <Card style={{width: 1000, height: 440, position: 'relative', boxSizing: 'border-box', ...glow(spot(frame, c.trap), fixP > 0.5 ? C.good : C.bad)}}>
          <div style={{position: 'absolute', left: 28, top: 20, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: fixP > 0.5 ? C.good : C.bad}}>
            {fixP > 0.5 ? 'key = sensor_id + timestamp' : 'key = timestamp'}
          </div>
          {QUARTERS.map((q, i) => {
            const last = i === 3;
            const busy = last ? 1 - fixP * 0.7 : fixP * 0.3;
            const col = last && fixP < 0.5 ? C.bad : fixP > 0.5 ? C.good : '#B9C3DD';
            const fill = 0.15 + busy * 0.8;
            return (
              <div key={q} style={{position: 'absolute', left: 40 + i * 235, top: 160, width: 210, height: 230, boxSizing: 'border-box', borderRadius: 16, border: `4px solid ${col}`, overflow: 'hidden', backgroundColor: '#fff'}}>
                <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fill * 100 + Math.sin(frame / 11 + i) * 2}%`, backgroundColor: col, opacity: 0.35}} />
                <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30}}>{q}</div>
                <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: col}}>
                  {last && fixP < 0.5 ? 'HOT' : fixP > 0.5 ? 'busy' : 'idle'}
                </div>
              </div>
            );
          })}
          {Array.from({length: 8}).map((_, k) => {
            const t = loop(frame, 34, k / 8);
            const target = fixP > 0.5 ? k % 4 : 3;
            const x = 40 + target * 235 + 105;
            return <div key={k} style={{position: 'absolute', left: x - 11, top: 70 + t * 80, width: 22, height: 22, borderRadius: 11, backgroundColor: fixP > 0.5 ? C.good : C.bad, opacity: prog(frame, c.trap + 20) * (t < 0.85 ? 1 : (1 - t) * 6)}} />;
          })}
          <div style={{position: 'absolute', right: 28, top: 22, fontFamily: MONO, fontSize: 30, color: C.muted, opacity: prog(frame, c.trap + 20)}}>new writes ↓</div>
        </Card>
      </Reveal>

      {/* split and move */}
      <Reveal at={c.split} dx={40} dy={0} style={{position: 'absolute', left: 1180, top: 540}}>
        <Card style={{width: 620, height: 440, position: 'relative', boxSizing: 'border-box', ...glow(spot(frame, c.split), C.blue)}}>
          <div style={{position: 'absolute', left: 28, top: 20, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.blue}}>TOO BIG → SPLIT → MOVE</div>
          {['Node 1', 'Node 2'].map((n, i) => (
            <div key={n} style={{position: 'absolute', left: 30 + i * 300, top: 90, width: 260, height: 320, boxSizing: 'border-box', border: `4px solid ${C.ink}`, borderRadius: 18}}>
              <div style={{backgroundColor: C.ink, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, padding: '4px 14px', borderRadius: '12px 12px 0 0'}}>{n}</div>
            </div>
          ))}
          {/* the growing shard; splits into two halves */}
          {[0, 1].map((half) => {
            const h = 80 + grow * 140;
            const hh = interpolate(cut, [0, 1], [h, h / 2 - 6]);
            const top = half === 0 ? 160 : interpolate(move, [0, 1], [160 + hh + 12, 160]);
            const x = 60 + (half === 1 ? move * 300 : 0);
            const label = cut < 0.5 ? (half === 0 ? 'M–S' : '') : half === 0 ? 'M–O' : 'P–S';
            if (half === 1 && cut === 0) return null;
            return (
              <div key={half} style={{position: 'absolute', left: x, top, width: 200, height: hh, boxSizing: 'border-box', borderRadius: 12, backgroundColor: half === 1 ? C.amber : C.blue, opacity: half === 1 ? cut : 1, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${drift(frame, half, 3)}px)`}}>
                {label}
              </div>
            );
          })}
        </Card>
      </Reveal>
    </S7>
  );
};
