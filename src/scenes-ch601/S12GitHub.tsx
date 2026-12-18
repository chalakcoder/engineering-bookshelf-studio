import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Cross, Crown, Msg, S601, Slot, cues, lit} from './kit';

const X0 = 420;
const SW = 124;
const STEP = 134;
const colX = (i: number) => X0 + i * STEP;
const IDS = [5001, 5002, 5003, 5004, 5005];

export const S12GitHub: React.FC = () => {
  const c = cues(12);
  const frame = useCurrentFrame();
  const dead = prog(frame, c.promote, 14);
  const promoted = prog(frame, c.promote + 30, 16);
  const again = (k: number) => c.promote + 90 + k * 45;
  const eRedis = lit(frame, c.redis, c.lag, C.bad);
  const eMix = lit(frame, c.mix, c.lesson, C.bad);
  const rowLabel = (t: string, col: string, y: number, p: number, sub?: string) => (
    <div style={{position: 'absolute', left: 120, top: y, width: 290, opacity: p}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: col, lineHeight: 1.05}}>{t}</div>
      {sub && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{sub}</div>}
    </div>
  );
  return (
    <S601 n={12} kicker="What goes wrong · 2" title="The GitHub incident, traced">
      {/* old leader's IDs */}
      {rowLabel('MySQL leader', dead > 0.5 ? C.bad : C.amber, 300, prog(frame, c.ids, 16), dead > 0.5 ? 'crashed' : 'auto-increment')}
      <div style={{position: 'absolute', left: X0, top: 305, display: 'flex', gap: STEP - SW, opacity: 1 - dead * 0.45}}>
        {IDS.map((id, i) => (
          <Slot key={id} t={`${id}`} w={SW} color={i >= 3 ? C.amber : C.muted} p={prog(frame, c.ids + 20 + i * 18, 12)} s={i >= 3 ? spot(frame, c.lag, 0.15) : 0} />
        ))}
      </div>
      <Cross x={colX(5) + 30} y={330} size={70} p={dead} />
      {/* lagging follower */}
      {rowLabel(promoted > 0.5 ? 'New leader' : 'Follower', promoted > 0.5 ? C.amber : C.blue, 440, prog(frame, c.lag, 16), promoted > 0.5 ? 'counter at 5003' : 'lagging')}
      <Crown x={380} y={430} p={promoted} />
      <div style={{position: 'absolute', left: X0, top: 445, display: 'flex', gap: STEP - SW, opacity: prog(frame, c.lag, 16)}}>
        {IDS.map((id, i) =>
          i < 3 ? (
            <Slot key={id} t={`${id}`} w={SW} color={C.blue} />
          ) : frame >= again(i - 3) ? (
            <Slot key={id} t={`${id}`} w={SW} color={C.bad} p={prog(frame, again(i - 3), 12)} s={Math.max(spot(frame, again(i - 3), 0.1), eMix.s * (i === 3 ? 1 : 0))} sub="again!" />
          ) : (
            <Slot key={id} t={`${id}`} w={SW} ghost />
          ),
        )}
      </div>
      <div style={{position: 'absolute', left: colX(3), top: 560, width: 2 * STEP, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.lag + 40, 14) * (1 - prog(frame, again(0), 12))}}>
        never arrived
      </div>
      <div style={{position: 'absolute', left: 120, top: 660, width: 1000, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, again(1) + 30, 14)}}>
        new users get reused IDs (values illustrative)
      </div>
      {/* Redis outside the database */}
      <div style={{position: 'absolute', left: 1180, top: 300, width: 620, boxSizing: 'border-box', padding: '18px 24px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${C.bad}`, borderLeft: `14px solid ${C.bad}`, ...eRedis.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42}}>Redis · outside MySQL</div>
        {[5004, 5005].map((id, k) => (
          <div key={id} style={{marginTop: 12, fontFamily: MONO, fontWeight: 600, fontSize: 32, padding: '8px 14px', borderRadius: 12, backgroundColor: k === 0 && eMix.s > 0.05 ? C.badSoft : '#F3F1EA', transform: `scale(${1 + 0.04 * (k === 0 ? eMix.s : 0)})`}}>
            {id} → asha's private data
          </div>
        ))}
      </div>
      <Msg x1={colX(3) + SW / 2} y1={566} x2={1250} y2={542} at={c.mix} color={C.bad} label="lookup 5004" labelDy={22} />
      {/* the leak */}
      <div style={{position: 'absolute', left: 1180, top: 610, width: 620, boxSizing: 'border-box', padding: '18px 24px', borderRadius: 24, backgroundColor: C.ink, color: '#fff', ...eMix.style, opacity: eMix.p}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#C8CCD8'}}>signed in as ravi</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42, color: '#FF8A80', marginTop: 6}}>sees asha's private data</div>
      </div>
      {/* lesson */}
      <div style={{position: 'absolute', left: 120, top: 820, width: 1680, ...lit(frame, c.lesson, undefined, C.ink).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, lineHeight: 1.15, color: '#fff', backgroundColor: C.ink, borderRadius: 24, padding: '22px 34px', transform: `translateY(${drift(frame, 0, 3)}px)`}}>
          Throwing writes away is worst when <span style={{color: '#FFB938'}}>other systems</span> rely on them
        </div>
      </div>
    </S601>
  );
};
