import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, LoopPacket, Phone, S602, cues, lit} from './kit';

const Q = 'Where’s my order?';
const A = 'At your gate!';

const Bubble: React.FC<{who: string; text: string; me?: boolean; p: number; s?: number; dark?: boolean; tag?: string; tagColor?: string}> = ({who, text, me, p, s = 0, dark, tag, tagColor = C.bad}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: me ? 'flex-end' : 'flex-start', opacity: p, transform: `translateY(${(1 - p) * 24}px) scale(${1 + 0.05 * s})`}}>
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: dark ? '#9AA0B4' : C.muted}}>
      {who}
      {tag && <span style={{color: tagColor, marginLeft: 12}}>{tag}</span>}
    </div>
    <div
      style={{
        maxWidth: 440,
        fontFamily: BODY,
        fontWeight: 700,
        fontSize: 36,
        padding: '12px 20px',
        borderRadius: 22,
        backgroundColor: me ? C.blue : dark ? '#2A3146' : C.goodSoft,
        color: me || dark ? '#fff' : C.ink,
        boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${C.bad}44` : undefined,
      }}
    >
      {text}
    </div>
  </div>
);

export const S12Prefix: React.FC = () => {
  const c = cues(12);
  const frame = useCurrentFrame();
  const agentA = prog(frame, c.observer + 10, 16);
  const agentQ = prog(frame, c.observer + 150, 16);
  return (
    <S602 n={12} kicker="Anomaly 3 · Consistent prefix" title="The answer before the question">
      <Phone x={120} y={280} w={560} h={500} title="Asha ↔ Raju (real order)">
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 10}}>
          <Bubble who="① Asha" text={Q} me p={prog(frame, c.q, 16)} />
          <Bubble who="② Raju (rider)" text={A} p={prog(frame, c.a, 16)} />
        </div>
        <div style={{marginTop: 'auto', textAlign: 'center', opacity: prog(frame, c.order, 16)}}>
          <Chip color="#fff" bg={C.good} size={30}>
            order: ① then ② ✓
          </Chip>
        </div>
      </Phone>
      {/* replication race */}
      <div style={{position: 'absolute', left: 720, top: 360, width: 420, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.observer, 16)}}>
        different lag per copy
      </div>
      <div style={{position: 'absolute', left: 720, top: 430, width: 420, height: 6, backgroundColor: C.line, opacity: prog(frame, c.observer, 16)}} />
      <div style={{position: 'absolute', left: 720, top: 560, width: 420, height: 6, backgroundColor: C.line, opacity: prog(frame, c.observer, 16)}} />
      <LoopPacket x1={800} y1={433} x2={1170} y2={433} from={c.observer - 30} period={200} color={C.blue} label="① slow" />
      <LoopPacket x1={800} y1={563} x2={1170} y2={563} from={c.observer - 30} period={60} color={C.good} label="② fast" />
      {/* agent's view */}
      <div style={{position: 'absolute', left: 1180, top: 280, width: 620, height: 500, boxSizing: 'border-box', padding: '22px 26px', borderRadius: 30, backgroundColor: C.ink, opacity: prog(frame, c.observer - 40, 18), border: `5px solid ${spot(frame, c.cause, 0) > 0.05 ? C.bad : '#39405A'}`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#8FA8FF'}}>support agent’s screen</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 18}}>
          <Bubble who="Raju" text={A} p={agentA} s={spot(frame, c.observer + 10, 0.1)} dark tag="shown 1st" tagColor="#FF8A80" />
          <Bubble who="Asha" text={Q} me p={agentQ} tag="2nd?!" tagColor="#FF8A80" />
        </div>
      </div>
      <div style={{position: 'absolute', left: 700, top: 650, width: 460, textAlign: 'center', ...lit(frame, c.cause, c.prefix, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.bad, lineHeight: 1.1}}>Causality broken</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6}}>Raju sees the future?</div>
      </div>
      {/* the guarantee */}
      <div style={{position: 'absolute', left: 120, top: 810, width: 1680, height: 175, boxSizing: 'border-box', padding: '18px 28px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.good}`, display: 'flex', alignItems: 'center', gap: 34, ...lit(frame, c.prefix, undefined, C.good).style}}>
        <div style={{width: 560}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48}}>Consistent prefix reads</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>in the order written</div>
        </div>
        {[
          {t: '[ ]', ok: true},
          {t: '[①]', ok: true},
          {t: '[① ②]', ok: true},
          {t: '[②]', ok: false},
        ].map((v, i) => (
          <div key={v.t} style={{opacity: prog(frame, c.prefix + 60 + i * 25, 14), transform: `translateY(${drift(frame, i, 3)}px)`}}>
            <Chip color="#fff" bg={v.ok ? C.good : C.bad} size={38}>
              {v.t} {v.ok ? '✓' : '✗'}
            </Chip>
          </div>
        ))}
      </div>
    </S602>
  );
};
