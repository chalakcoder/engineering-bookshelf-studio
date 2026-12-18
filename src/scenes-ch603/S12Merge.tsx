import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, S603, cues, lit, pulse} from './kit';

const Item: React.FC<{t: string; gone?: boolean; back?: number; p?: number}> = ({t, gone, back = 0, p = 1}) => (
  <div
    style={{
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: 32,
      padding: '6px 14px',
      borderRadius: 12,
      color: gone ? C.muted : '#fff',
      backgroundColor: gone ? 'transparent' : back > 0 ? C.bad : C.good,
      border: `3px ${gone ? 'dashed' : 'solid'} ${gone ? C.muted : back > 0 ? C.bad : C.good}`,
      textDecoration: gone ? 'line-through' : undefined,
      opacity: p,
      transform: `scale(${1 + 0.06 * back})`,
    }}
  >
    {t}
  </div>
);

export const S12Merge: React.FC = () => {
  const c = cues(12);
  const frame = useCurrentFrame();
  const card = (x: number, y: number, w: number, h: number, at: number, next: number | undefined, col: string, children: React.ReactNode) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', padding: '16px 26px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${col}`, ...lit(frame, at, next, col).style}}>
      {children}
    </div>
  );
  const gear = (frame * 2) % 360;
  const back = pulse(frame, c.union + 30, 45);
  return (
    <S603 n={12} kicker="Write conflicts · 4 of 5" title="Merge, or keep both versions">
      {card(
        120,
        290,
        800,
        235,
        c.concat,
        c.sib,
        C.amber,
        <>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Merge the values</div>
          <div style={{marginTop: 18, display: 'inline-block', fontFamily: HEAD, fontWeight: 700, fontSize: 46, padding: '8px 18px', borderRadius: 14, backgroundColor: C.amberSoft}}>
            "Goa, Dec 20 / Dec 27"
          </div>
        </>,
      )}
      {card(
        980,
        290,
        820,
        235,
        c.sib,
        c.onw,
        C.blue,
        <>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Keep both: siblings</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>→ the app</div>
          </div>
          <div style={{display: 'flex', gap: 16, marginTop: 18}}>
            {[
              {v: 'Dec 20', col: C.amber},
              {v: 'Dec 27', col: C.blue},
            ].map((s, i) => (
              <div key={s.v} style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: '#fff', backgroundColor: s.col, borderRadius: 14, padding: '10px 20px', transform: `translateY(${drift(frame, i + 3, 4)}px)`, opacity: prog(frame, c.sib + 30 + i * 20, 14)}}>
                v{i + 1}: {s.v}
              </div>
            ))}
          </div>
        </>,
      )}
      {card(
        120,
        550,
        800,
        250,
        c.onw,
        c.onr,
        C.ink,
        <>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <svg width={54} height={54} viewBox="0 0 54 54" style={{transform: `rotate(${gear}deg)`}}>
              {Array.from({length: 8}).map((_, i) => (
                <rect key={i} x={23} y={0} width={8} height={54} rx={3} fill={C.ink} transform={`rotate(${i * 22.5} 27 27)`} />
              ))}
              <circle cx={27} cy={27} r={16} fill={C.ink} />
              <circle cx={27} cy={27} r={7} fill="#fff" />
            </svg>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Resolve on write</div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 16}}>
            {['conflict arrives', 'your handler()', 'resolved'].map((t, i) => (
              <React.Fragment key={t}>
                <div style={{opacity: prog(frame, c.onw + 40 + i * 40, 14)}}>
                  <Chip color="#fff" bg={i === 2 ? C.good : C.ink} size={30}>
                    {t}
                  </Chip>
                </div>
                {i < 2 && <div style={{fontFamily: MONO, fontSize: 32, color: C.muted, opacity: prog(frame, c.onw + 60 + i * 40, 14)}}>→</div>}
              </React.Fragment>
            ))}
          </div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, marginTop: 16, opacity: prog(frame, c.onw + 150, 14)}}>runs in background · can't ask the user</div>
        </>,
      )}
      {card(
        980,
        550,
        820,
        250,
        c.onr,
        c.cart,
        C.blue,
        <>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Resolve on read</div>
            <div style={{opacity: prog(frame, c.onr + 200, 14)}}>
              <Chip color={C.ink} bg={C.amberSoft} size={30}>
                e.g. CouchDB
              </Chip>
            </div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, flexWrap: 'wrap'}}>
            {['read → v1 + v2', 'pick', 'write back'].map((t, i) => (
              <React.Fragment key={t}>
                <div style={{opacity: prog(frame, c.onr + 40 + i * 50, 14)}}>
                  <Chip color="#fff" bg={i === 2 ? C.good : C.blue} size={30}>
                    {t}
                  </Chip>
                </div>
                {i < 2 && <div style={{fontFamily: MONO, fontSize: 32, color: C.muted, opacity: prog(frame, c.onr + 60 + i * 50, 14)}}>→</div>}
              </React.Fragment>
            ))}
          </div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 16, opacity: prog(frame, c.onr + 150, 14)}}>the next reader sees both versions</div>
        </>,
      )}
      {/* naive merge: the shopping cart */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 825,
          width: 1680,
          height: 160,
          boxSizing: 'border-box',
          padding: '14px 26px',
          borderRadius: 24,
          backgroundColor: C.card,
          border: `4px solid ${C.bad}`,
          ...lit(frame, c.cart, undefined, C.bad).style,
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Naive merge: the shopping cart</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 12}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber}}>Riya</div>
          <Item t="Soap" />
          <Item t="Book" gone={frame >= c.cart + 50} />
          <Item t="DVD" />
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 40, color: C.muted, margin: '0 6px'}}>∪</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue}}>Kabir</div>
          <Item t="Soap" />
          <Item t="Book" />
          <Item t="DVD" gone={frame >= c.cart + 90} />
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 40, color: C.muted, margin: '0 6px', opacity: prog(frame, c.union, 14)}}>=</div>
          <Item t="Soap" p={prog(frame, c.union + 10, 14)} />
          <Item t="Book" p={prog(frame, c.union + 20, 14)} back={frame >= c.union + 30 ? 0.3 + back : 0} />
          <Item t="DVD" p={prog(frame, c.union + 30, 14)} back={frame >= c.union + 30 ? 0.3 + back : 0} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 1000, top: 838, opacity: prog(frame, c.union + 60, 14), transform: `scale(${1 + 0.06 * spot(frame, c.union + 60, 0)})`}}>
        <Chip color="#fff" bg={C.bad} size={30}>
          deleted items are back!
        </Chip>
      </div>
    </S603>
  );
};
