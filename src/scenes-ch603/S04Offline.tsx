import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Layer, Packet, S603, Wire, cues, lit, pulse} from './kit';

const Device: React.FC<{x: number; w: number; name: string; p: number; s: number; offline?: number; rows: {t: string; p: number; pending?: boolean}[]; bob: number}> = ({x, w, name, p, s, offline = 0, rows, bob}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: 300,
      width: w,
      height: 390,
      boxSizing: 'border-box',
      borderRadius: 30,
      border: `8px solid ${offline > 0.5 ? C.amber : C.ink}`,
      backgroundColor: C.card,
      padding: '20px 22px',
      opacity: p,
      transform: `translateY(${(1 - p) * 30 + bob}px) scale(${1 + 0.03 * s})`,
      boxShadow: s > 0.02 ? `0 0 0 ${10 * s}px ${C.amber}33` : '0 14px 40px rgba(20,24,33,0.08)',
    }}
  >
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>{name}</div>
      {offline > 0 && <div style={{fontSize: 40, opacity: offline}}>✈</div>}
    </div>
    <div style={{display: 'inline-block', marginTop: 6, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: C.blue, borderRadius: 10, padding: '2px 12px'}}>local leader</div>
    <div style={{marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10}}>
      {rows.map((r) => (
        <div
          key={r.t}
          style={{
            opacity: r.p,
            transform: `translateX(${(1 - r.p) * 30}px)`,
            backgroundColor: r.pending ? C.amberSoft : C.blueSoft,
            borderLeft: `10px solid ${r.pending ? C.amber : C.blue}`,
            borderRadius: 12,
            padding: '8px 14px',
            fontFamily: BODY,
            fontWeight: 700,
            fontSize: 32,
          }}
        >
          {r.t}
          {r.pending && <span style={{fontFamily: MONO, fontSize: 30, color: C.amber}}> · unsynced</span>}
        </div>
      ))}
    </div>
  </div>
);

export const S04Offline: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const off = prog(frame, c.offline, 16);
  const land = c.lag - 80; // the sync happens after "landing"
  const synced = frame >= land + 50;
  const meet = prog(frame, c.offline + 90, 16);
  const lagW = prog(frame, c.lag, 120);
  return (
    <S603 n={4} kicker="Why many leaders · 2 of 3" title="Your phone is a leader too">
      <Layer>
        <Wire x1={285} y1={740} x2={1110} y2={740} p={prog(frame, 20, 30)} color={C.muted} dots={0} dash opacity={0.6} />
      </Layer>
      <Device
        x={120}
        w={330}
        name="Phone"
        p={prog(frame, 0, 18)}
        s={spot(frame, c.phone, 0.15)}
        offline={off * (synced ? 0 : 1)}
        bob={drift(frame, 1, 3)}
        rows={[
          {t: 'Standup 10am', p: prog(frame, c.cal, 16)},
          {t: 'Meeting 3pm', p: meet, pending: !synced},
        ]}
      />
      {[
        {x: 480, w: 430, n: 'Laptop', k: 2},
        {x: 940, w: 340, n: 'Tablet', k: 3},
      ].map((d) => (
        <Device
          key={d.n}
          x={d.x}
          w={d.w}
          name={d.n}
          p={prog(frame, c.cal + d.k * 15, 18)}
          s={spot(frame, land + 50, 0)}
          bob={drift(frame, d.k, 3)}
          rows={[
            {t: 'Standup 10am', p: prog(frame, c.cal + 20, 16)},
            {t: 'Meeting 3pm', p: prog(frame, land + 50, 16)},
          ]}
        />
      ))}
      {frame >= land && (
        <>
          <Packet x1={285} y1={740} x2={695} y2={740} at={land} len={45} color={C.good} label="sync" />
          <Packet x1={285} y1={740} x2={1110} y2={740} at={land + 6} len={55} color={C.good} label="sync" />
        </>
      )}
      {/* lag timeline */}
      <div style={{position: 'absolute', left: 120, top: 800, width: 1160, ...lit(frame, c.offline + 60, c.engine, C.amber).style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.amber}}>replication lag between devices</div>
        <div style={{position: 'relative', marginTop: 12, height: 64, borderRadius: 32, backgroundColor: '#fff', border: `3px solid ${C.line}`, overflow: 'hidden'}}>
          <div style={{width: `${lagW * 100}%`, height: '100%', backgroundColor: C.amber, opacity: 0.85}} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink}}>
            <span>ms</span>
            <span>minutes</span>
            <span>hours</span>
            <span>days ✈</span>
          </div>
        </div>
      </div>
      {/* right column, before the sync-engine card: the flight */}
      <div
        style={{
          position: 'absolute',
          left: 1330,
          top: 300,
          width: 470,
          height: 680,
          boxSizing: 'border-box',
          padding: '24px 28px',
          borderRadius: 28,
          backgroundColor: C.amberSoft,
          border: `4px solid ${C.amber}`,
          opacity: prog(frame, c.offline, 18) * (1 - prog(frame, c.engine - 20, 20)),
          transform: `translateY(${drift(frame, 4, 3)}px)`,
        }}
      >
        <svg width={120} height={120} viewBox="0 0 24 24" style={{transform: `translateX(${Math.min(1, Math.max(0, (frame - c.offline) / 400)) * 280}px) rotate(45deg)`}}>
          <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill={C.amber} />
        </svg>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, marginTop: 10}}>In flight, offline</div>
        {[
          {t: 'meeting added ✓', sub: 'accepted by the phone’s own DB', at: c.offline + 90, col: C.amber},
          {t: 'landed → sync ✓', sub: 'laptop + tablet catch up', at: land, col: C.good},
        ].map((r) => (
          <div key={r.t} style={{marginTop: 24, opacity: prog(frame, r.at, 16), transform: `scale(${1 + 0.04 * spot(frame, r.at, 0)})`, transformOrigin: 'left center'}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42, color: r.col}}>{r.t}</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 4}}>{r.sub}</div>
          </div>
        ))}
      </div>
      {/* right column: sync engines */}
      <div
        style={{
          position: 'absolute',
          left: 1330,
          top: 300,
          width: 470,
          height: 680,
          boxSizing: 'border-box',
          padding: '24px 28px',
          borderRadius: 28,
          backgroundColor: C.ink,
          color: '#fff',
          opacity: prog(frame, c.engine, 18),
          transform: `translateY(${(1 - prog(frame, c.engine, 18)) * 30}px)`,
        }}
      >
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#8FA8FF', letterSpacing: 2}}>SYNC ENGINES · LOCAL-FIRST</div>
        {[
          {t: 'UI reacts instantly', at: c.engine + 60},
          {t: 'offline = a very long network delay', at: c.engine + 150},
        ].map((r) => (
          <div key={r.t} style={{marginTop: 18, fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.12, opacity: prog(frame, r.at, 16), transform: `scale(${1 + 0.04 * spot(frame, r.at, 0)})`, transformOrigin: 'left center'}}>
            {r.t}
          </div>
        ))}
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26}}>
          {['CouchDB', 'PouchDB', 'Automerge', 'Yjs'].map((t, i) => (
            <div key={t} style={{opacity: prog(frame, c.who + i * 25, 14), transform: `translateY(${drift(frame, i, 2)}px)`}}>
              <Chip color={C.ink} bg={i < 2 ? '#FFD98A' : '#C9D5FF'} size={32}>
                {t}
              </Chip>
            </div>
          ))}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 28,
            right: 28,
            bottom: 24,
            padding: '14px 20px',
            borderRadius: 18,
            border: `4px solid #FF8A80`,
            opacity: prog(frame, c.limit, 16),
            boxShadow: `0 0 0 ${8 * pulse(frame, c.limit, 50)}px #FF8A8033`,
          }}
        >
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: '#FF8A80'}}>Limit: needed data must already be on the device</div>
        </div>
      </div>
    </S603>
  );
};
