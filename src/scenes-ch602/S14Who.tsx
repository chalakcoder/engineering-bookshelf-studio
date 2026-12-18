import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog} from '../common';
import {Chip, Note, S602, cues, lit, pulse} from './kit';

const PATCHES = ['leader reads', '1-min window', '#positions', 'pin by hash', 'shard by chat'];

export const S14Who: React.FC = () => {
  const c = cues(14);
  const frame = useCurrentFrame();
  const secs = Math.round(300 * prog(frame, 60, 220));
  const mm = Math.floor(secs / 60);
  const ss = String(secs % 60).padStart(2, '0');
  return (
    <S602 n={14} kicker="Solutions for lag" title="Who handles lag: app or database?">
      <div style={{position: 'absolute', left: 120, top: 280, width: 1100, height: 170, boxSizing: 'border-box', padding: '18px 28px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.line}`, ...lit(frame, 0, c.fine, C.blue).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 50}}>Lag hits minutes. What breaks?</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, marginTop: 10}}>e.g. Diwali sale load: followers 5 min behind</div>
      </div>
      <div style={{position: 'absolute', left: 1260, top: 280, width: 540, height: 170, boxSizing: 'border-box', borderRadius: 26, backgroundColor: C.ink, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, opacity: prog(frame, 30, 18), boxShadow: `0 0 0 ${10 * pulse(frame, 280, 40)}px ${C.bad}44`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#9AA0B4'}}>lag</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 88, color: secs > 120 ? '#FF8A80' : '#FFB938'}}>
          {mm}:{ss}
        </div>
      </div>
      <Note x={120} y={490} w={820} h={160} title="Nothing breaks?" line="→ eventual consistency is fine" color={C.good} size={46} style={lit(frame, c.fine, c.bad, C.good).style} />
      <Note x={980} y={490} w={820} h={160} title="Users see weird things?" line="→ need read-after-write & co." color={C.bad} size={46} style={lit(frame, c.bad, c.pretend, C.bad).style} />
      {/* the classic mistake */}
      <div style={{position: 'absolute', left: 120, top: 690, width: 560, height: 295, boxSizing: 'border-box', padding: '20px 26px', borderRadius: 26, backgroundColor: C.ink, color: '#fff', ...lit(frame, c.pretend, c.appcode, C.bad).style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FF8A80'}}>✗ the classic mistake</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, lineHeight: 1.5, marginTop: 12}}>
          write(<span style={{color: '#FFB938'}}>leader</span>, addr)
          <br />
          show(read(<span style={{color: '#8FA8FF'}}>follower</span>))
          <br />
          <span style={{color: '#FF8A80'}}># “it’s fresh, right?”</span>
        </div>
      </div>
      {/* patches pile up in app code */}
      <div style={{position: 'absolute', left: 720, top: 690, width: 520, height: 295, boxSizing: 'border-box', padding: '18px 24px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.amber}`, ...lit(frame, c.appcode, c.db, C.amber).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38}}>Fix it all in app code?</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12}}>
          {PATCHES.map((t, i) => (
            <div key={t} style={{transform: `rotate(${(i % 2 ? 3 : -3) + drift(frame, i, 1)}deg)`, opacity: prog(frame, c.appcode + 20 + i * 18, 12)}}>
              <Chip color={C.ink} bg={i % 2 ? C.amberSoft : C.badSoft} size={30}>
                {t}
              </Chip>
            </div>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 1280, top: 690, width: 520, height: 295, boxSizing: 'border-box', padding: '22px 26px', borderRadius: 26, backgroundColor: C.good, color: '#fff', ...lit(frame, c.db, undefined, C.good).style}}>
        <svg width={90} height={100} viewBox="0 0 90 100" style={{position: 'absolute', right: 24, top: 22}}>
          <path d="M45 4 L84 18 L80 58 Q74 84 45 96 Q16 84 10 58 L6 18 Z" fill="#fff" opacity={0.9} />
          <path d="M28 52 L41 65 L64 38" stroke={C.good} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, lineHeight: 1.08, width: 360}}>Database gives guarantees</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, marginTop: 14, lineHeight: 1.3}}>developers stop worrying about lag</div>
      </div>
    </S602>
  );
};
