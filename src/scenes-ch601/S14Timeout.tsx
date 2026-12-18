import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, ease, prog} from '../common';
import {Chip, S601, cues, lit} from './kit';

const W = 880;
const H = 470;
const X0 = 70;
const X1 = 850;
const Y0 = 410; // baseline
const px = (t: number) => X0 + (X1 - X0) * t;
const recY = (t: number) => Y0 - 330 * t;
const falseY = (t: number) => Y0 - 340 * Math.pow(1 - t, 3);

export const S14Timeout: React.FC = () => {
  const c = cues(14);
  const frame = useCurrentFrame();
  const knob = interpolate(frame, [0, 30, c.long, c.long + 40, c.short, c.short + 40, c.manual, c.manual + 50], [0.5, 0.5, 0.5, 0.9, 0.9, 0.1, 0.1, 0.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });
  const k = knob + Math.sin(frame / 40) * 0.015 * prog(frame, c.manual + 60, 20);
  const draw = prog(frame, 10, 50);
  const pts = (f: (t: number) => number) =>
    Array.from({length: 41}, (_, i) => i / 40)
      .filter((t) => t <= draw)
      .map((t) => `${px(t)},${f(t)}`)
      .join(' ');
  const eLong = lit(frame, c.long, c.short, C.bad);
  const eShort = lit(frame, c.short, c.worse, C.amber);
  const eWorse = lit(frame, c.worse, c.manual, C.bad);
  const eManual = lit(frame, c.manual, undefined, C.blue);
  // load spike mini chart
  const spikeT = prog(frame, c.short + 20, 90);
  const lat = (x: number) => 120 - 95 * Math.exp(-Math.pow((x - 0.55) / 0.09, 2));
  const spikePts = Array.from({length: 41}, (_, i) => i / 40)
    .filter((x) => x <= spikeT)
    .map((x) => `${20 + x * 560},${lat(x)}`)
    .join(' ');
  const cyc = ['false failover', 'new leader catching up', 'same heavy load'];
  const rot = frame / 25;
  const secs = Math.round(5 * Math.pow(36, k));
  return (
    <S601 n={14} kicker="What goes wrong · 4" title="How long is too long?">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 100, top: 300}}>
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke={C.ink} strokeWidth={5} />
        <line x1={X0} y1={Y0} x2={X0} y2={30} stroke={C.ink} strokeWidth={5} />
        <rect x={px(0.62)} y={30} width={px(1) - px(0.62)} height={Y0 - 30} fill={C.bad} opacity={0.12 * eLong.p * (1 - eLong.dim)} />
        <rect x={px(0)} y={30} width={px(0.3) - px(0)} height={Y0 - 30} fill={C.amber} opacity={0.16 * eShort.p * (1 - eShort.dim)} />
        <polyline points={pts(recY)} fill="none" stroke={C.bad} strokeWidth={8} strokeLinecap="round" />
        <polyline points={pts(falseY)} fill="none" stroke={C.amber} strokeWidth={8} strokeLinecap="round" />
        <line x1={px(k)} y1={30} x2={px(k)} y2={Y0} stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" opacity={prog(frame, 30, 16)} />
        <circle cx={px(k)} cy={recY(k)} r={13} fill={C.bad} opacity={prog(frame, 40, 16)} />
        <circle cx={px(k)} cy={falseY(k)} r={13} fill={C.amber} opacity={prog(frame, 40, 16)} />
        <text x={X1 - 10} y={recY(1) - 20} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={draw}>
          downtime
        </text>
        <text x={X0 + 30} y={falseY(0) + 10} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.amber} opacity={draw}>
          false alarms
        </text>
        <text x={X1} y={Y0 + 44} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
          timeout →
        </text>
      </svg>
      {/* slider */}
      <div style={{position: 'absolute', left: 170, top: 800, width: 780, height: 14, borderRadius: 7, backgroundColor: C.line}} />
      <div style={{position: 'absolute', left: 170 + 780 * k - 30, top: 777, width: 60, height: 60, borderRadius: 30, backgroundColor: C.blue, boxShadow: '0 8px 20px rgba(35,80,216,0.35)'}} />
      <div style={{position: 'absolute', left: 170 + 780 * k - 80, top: 845, width: 160, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 34, color: C.blue}}>{secs} s</div>
      <div style={{position: 'absolute', left: 120, top: 905, display: 'flex', gap: 14}}>
        <div style={{...eLong.style, opacity: eLong.p * (1 - prog(frame, c.short, 15))}}>
          <Chip color={C.bad} bg={C.badSoft} size={32}>
            too long: writes fail, slow recovery
          </Chip>
        </div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 905, display: 'flex', gap: 14, opacity: eShort.p}}>
        <div style={{...eShort.style, backgroundColor: C.bg, borderRadius: 14}}>
          <Chip color={C.amber} bg={C.amberSoft} size={32}>
            too short: needless failover
          </Chip>
        </div>
      </div>
      {/* load spike */}
      <div style={{position: 'absolute', left: 1080, top: 300, width: 720, boxSizing: 'border-box', padding: '14px 22px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${C.amber}`, ...eShort.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Diwali sale spike</div>
        <svg width={620} height={175} viewBox="0 0 620 175">
          <line x1={20} y1={50} x2={600} y2={50} stroke={C.bad} strokeWidth={4} strokeDasharray="12 10" />
          <text x={600} y={40} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad}>
            timeout
          </text>
          <polyline points={spikePts} fill="none" stroke={C.amber} strokeWidth={7} strokeLinecap="round" />
          <text x={20} y={168} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
            leader reply time, alive but slow
          </text>
        </svg>
      </div>
      {/* vicious cycle */}
      <div style={{position: 'absolute', left: 1080, top: 590, width: 720, boxSizing: 'border-box', padding: '14px 22px', borderRadius: 24, backgroundColor: C.badSoft, border: `4px solid ${C.bad}`, ...eWorse.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad}}>Failover makes it worse</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 12, flexWrap: 'wrap'}}>
          {cyc.map((t, i) => {
            const on = Math.floor(rot) % 3 === i && frame >= c.worse;
            return (
              <React.Fragment key={t}>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, padding: '6px 14px', borderRadius: 12, backgroundColor: on ? C.bad : '#fff', color: on ? '#fff' : C.ink}}>{t}</div>
                {i < 2 && <div style={{fontFamily: MONO, fontSize: 30, color: C.bad}}>→</div>}
              </React.Fragment>
            );
          })}
          <div style={{fontFamily: MONO, fontSize: 30, color: C.bad}}>↺</div>
        </div>
      </div>
      {/* manual */}
      <div style={{position: 'absolute', left: 1080, top: 885, width: 760, display: 'flex', gap: 10}}>
        <div style={eManual.style}>
          <Chip color="#fff" bg={C.blue} size={30}>
            Many teams fail over by hand
          </Chip>
        </div>
        <div style={lit(frame, c.nofix, undefined, C.ink).style}>
          <Chip color="#fff" bg={C.ink} size={30}>
            no easy fix
          </Chip>
        </div>
      </div>
    </S601>
  );
};
