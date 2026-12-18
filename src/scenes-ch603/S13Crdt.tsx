import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, S603, cues, lit, pulse} from './kit';

const Slot2: React.FC<{k: string; v: number; col: string; s?: number; p?: number}> = ({k, v, col, s = 0, p = 1}) => (
  <div style={{display: 'flex', borderRadius: 12, overflow: 'hidden', border: `3px solid ${col}`, opacity: p, transform: `scale(${1 + 0.1 * s})`}}>
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#fff', backgroundColor: col, padding: '4px 12px'}}>{k}</div>
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.ink, backgroundColor: '#fff', padding: '4px 14px'}}>{v}</div>
  </div>
);

export const S13Crdt: React.FC = () => {
  const c = cues(13);
  const frame = useCurrentFrame();
  const defn = 1 - prog(frame, c.set - 10, 20);
  const setP = prog(frame, c.set, 18);
  const row = (_y: number, at: number, next: number | undefined, col: string, children: React.ReactNode) => (
    <div style={{width: 820, boxSizing: 'border-box', padding: '14px 24px', borderRadius: 22, backgroundColor: C.card, border: `4px solid ${col}`, ...lit(frame, at, next, col).style}}>{children}</div>
  );
  const flip = Math.floor((frame - c.naive) / 30) % 2 === 0;
  return (
    <S603 n={13} kicker="Automatic resolution · 1 of 2" title="CRDTs: counters and sets">
      {/* the counter */}
      <div style={{position: 'absolute', left: 120, top: 290, display: 'flex', flexDirection: 'column', gap: 16}}>
      {row(
        290,
        c.counter,
        c.naive,
        C.ink,
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Likes</div>
          <Chip color="#fff" bg={C.amber} size={32}>
            Mumbai: 3
          </Chip>
          <Chip color="#fff" bg={C.blue} size={32}>
            Frankfurt: 2
          </Chip>
        </div>,
      )}
      {row(
        400,
        c.naive,
        c.slots,
        C.bad,
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>LWW on the count</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 40, color: C.bad}}>→ {frame < c.naive ? '?' : flip ? '3' : '2'}</div>
          <Chip color="#fff" bg={C.bad} size={32}>
            ✗ should be 5
          </Chip>
        </div>,
      )}
      {row(
        510,
        c.slots,
        c.max,
        C.blue,
        <>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>CRDT: one slot per leader</div>
          <div style={{display: 'flex', gap: 18, marginTop: 12, alignItems: 'center'}}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber}}>MUM</div>
            <Slot2 k="M" v={3} col={C.amber} />
            <Slot2 k="F" v={0} col={C.muted} />
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue, marginLeft: 14}}>FRA</div>
            <Slot2 k="M" v={0} col={C.muted} />
            <Slot2 k="F" v={2} col={C.blue} />
          </div>
        </>,
      )}
      {row(
        690,
        c.max,
        c.set,
        C.good,
        <>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Merge: max per slot, then sum</div>
          <div style={{display: 'flex', gap: 18, marginTop: 12, alignItems: 'center'}}>
            <Slot2 k="M" v={3} col={C.amber} s={spot(frame, c.max + 30, 0)} p={prog(frame, c.max + 30, 14)} />
            <Slot2 k="F" v={2} col={C.blue} s={spot(frame, c.max + 50, 0)} p={prog(frame, c.max + 50, 14)} />
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 40, color: C.good, opacity: prog(frame, c.max + 80, 14)}}>= 5 ✓</div>
          </div>
        </>,
      )}
      </div>
      <div style={{position: 'absolute', left: 120, top: 860, width: 820, textAlign: 'center', opacity: prog(frame, c.max + 160, 16), transform: `translateY(${drift(frame, 2, 3)}px)`}}>
        <Chip color={C.good} bg={C.goodSoft} size={32}>
          any merge order → same answer
        </Chip>
      </div>
      {/* right: definition, then the set */}
      <div style={{position: 'absolute', left: 1000, top: 290, width: 800, height: 580, boxSizing: 'border-box', padding: '30px 34px', borderRadius: 28, backgroundColor: C.ink, color: '#fff', opacity: prog(frame, 0, 20) * defn}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#8FA8FF', letterSpacing: 2}}>CRDT</div>
        {['Conflict-free', 'Replicated', 'Data Type'].map((w, i) => (
          <div key={w} style={{fontFamily: HEAD, fontWeight: 700, fontSize: 76, lineHeight: 1.1, marginTop: i === 0 ? 14 : 0, opacity: prog(frame, 20 + i * 25, 16)}}>
            <span style={{color: '#FFB938'}}>{w[0]}</span>
            {w.slice(1)}
          </div>
        ))}
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#C8CCD8', marginTop: 24, lineHeight: 1.35}}>
          a data type whose copies
          <br />
          always merge to the same value
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 26}}>
          {['counter', 'set', 'map', 'list', 'text'].map((t, i) => (
            <div key={t} style={{transform: `translateY(${drift(frame, i, 4)}px)`}}>
              <Chip color={C.ink} bg="#C9D5FF" size={30}>
                {t}
              </Chip>
            </div>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 1000, top: 290, width: 800, height: 580, boxSizing: 'border-box', padding: '24px 30px', borderRadius: 28, backgroundColor: C.card, border: `4px solid ${C.good}`, opacity: setP, transform: `translateY(${(1 - setP) * 30}px)`}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Set CRDT: the cart, fixed</div>
        {[
          {who: 'Riya', col: C.amber, rm: 'Book'},
          {who: 'Kabir', col: C.blue, rm: 'DVD'},
        ].map((r, i) => (
          <div key={r.who} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 20}}>
            <div style={{width: 110, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: r.col}}>{r.who}</div>
            <Chip color="#fff" bg={C.good} size={32}>
              Soap
            </Chip>
            {['Book', 'DVD'].map((t) =>
              t === r.rm ? (
                <div key={t} style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad, border: `3px dashed ${C.bad}`, borderRadius: 12, padding: '4px 12px', opacity: prog(frame, c.set + 40 + i * 30, 14)}}>
                  {t} ✗ removed
                </div>
              ) : (
                <Chip key={t} color="#fff" bg={C.good} size={32}>
                  {t}
                </Chip>
              ),
            )}
          </div>
        ))}
        <div style={{height: 4, backgroundColor: C.line, marginTop: 26, borderRadius: 2}} />
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 22, opacity: prog(frame, c.fixed, 16)}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted}}>merge =</div>
          <div style={{transform: `scale(${1 + 0.12 * pulse(frame, c.fixed + 10, 60)})`}}>
            <Chip color="#fff" bg={C.good} size={40}>
              {'{ Soap }'}
            </Chip>
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 22, opacity: prog(frame, c.fixed + 50, 16)}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>naive union =</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad, textDecoration: 'line-through'}}>{'{ Soap, Book, DVD }'}</div>
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink, marginTop: 22, lineHeight: 1.3, opacity: prog(frame, c.fixed + 80, 16)}}>
          removals are kept as markers,
          <br />
          so a merge can't bring items back
        </div>
      </div>
      <div style={{position: 'absolute', left: 1000, top: 900, display: 'flex', gap: 14, ...lit(frame, c.who, undefined, C.blue).style}}>
        <Chip color="#fff" bg={C.blue} size={32}>
          Riak data types
        </Chip>
        <Chip color="#fff" bg={C.blue} size={32}>
          Redis Enterprise active-active
        </Chip>
      </div>
    </S603>
  );
};
