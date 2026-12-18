import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Ghost, KPage, Layer, Panel, S402, Wire, cues, pageW, pulse} from './kit';

const PY = 320;
const LY = 600;

export const S05Split: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const split = prog(frame, c.split + 20, 30);
  const before = 1 - prog(frame, c.split + 10, 14);
  const parentNew = frame >= c.parent + 20;
  const parentKeys = parentNew ? ['300', '333', '337', '345', '400'] : ['300', '333', '345', '400'];
  const pw = pageW(parentKeys.length, 120);
  const px = 960 - 160 - pw / 2;
  const findP = prog(frame, c.find, 18);
  // the incoming key bounces against the full page
  const bounce = frame >= c.full && frame < c.split + 10 ? Math.abs(Math.sin((frame - c.full) / 9)) * 30 : 0;
  const keyIn = prog(frame, c.split + 40, 20);
  const fullW = pageW(5, 110);
  const halfW = pageW(3, 110);
  const leftX = 800 - fullW / 2 + (120 - (800 - fullW / 2)) * split;
  const rightX = 800 - fullW / 2 + (840 - (800 - fullW / 2)) * split;
  // ripple diagram on the right
  const rip = prog(frame, c.ripple, 18);
  const grow = prog(frame, c.grow + 20, 22);
  const rows = [
    {t: 'leaf', y: 760, at: c.ripple},
    {t: 'parent', y: 610, at: c.ripple + 40},
    {t: 'root', y: 460, at: c.ripple + 80},
  ];
  return (
    <S402 n={5} kicker="B-trees · inserting a key" title="Insert 334: the page split">
      <Layer>
        {!parentNew && <Wire x1={px + 14 + 2 * 130 - 5} y1={PY + 86} x2={800} y2={LY} p={findP} color={C.amber} dots={1} period={70} />}
        {parentNew && (
          <>
            <Wire x1={px + 14 + 2 * 130 - 5} y1={PY + 86} x2={120 + halfW / 2} y2={LY} p={prog(frame, c.parent + 20, 18)} color={C.amber} dots={1} period={70} />
            <Wire x1={px + 14 + 3 * 130 - 5} y1={PY + 86} x2={840 + halfW / 2} y2={LY} p={prog(frame, c.parent + 34, 18)} color={C.good} dots={1} period={70} />
          </>
        )}
      </Layer>
      <KPage x={px} y={PY} keys={parentKeys} cellW={120} label="parent page" p={prog(frame, 10, 18)} s={spot(frame, c.parent, 0.1)} hot={parentNew ? [2] : []} bob={drift(frame, 0, 2)} />

      {/* the full leaf, before the split */}
      {before > 0 && (
        <KPage x={800 - fullW / 2} y={LY} keys={['333', '335', '337', '340', '344']} label={frame >= c.full ? 'leaf · FULL (5 of 5)' : 'leaf · 333 … 344'} labelColor={frame >= c.full ? C.bad : C.muted} full={frame >= c.full} p={findP * before} s={spot(frame, c.find, 0.1)} />
      )}
      {/* after the split: two half-full pages */}
      {split > 0 && (
        <>
          <KPage x={leftX} y={LY} keys={keyIn > 0.5 ? ['333', '334', '335'] : ['333', '335', '·']} label="left half" labelColor={C.amber} p={split} hot={keyIn > 0.5 ? [1] : []} s={spot(frame, c.split + 60, 0.1)} />
          <KPage x={rightX} y={LY} keys={['337', '340', '344']} label="right half · new page" labelColor={C.good} color={C.good} p={split} s={spot(frame, c.parent, 0.1)} />
        </>
      )}
      {/* the incoming key */}
      {frame >= 20 && keyIn < 0.5 && (
        <div
          style={{
            position: 'absolute',
            left: 120 + bounce,
            top: frame < c.full ? 340 : LY + 12,
            opacity: prog(frame, 20, 16) * (frame >= c.split + 40 ? 1 - keyIn * 2 : 1),
            fontFamily: MONO,
            fontWeight: 600,
            fontSize: 36,
            color: '#fff',
            backgroundColor: frame >= c.full ? C.bad : C.amber,
            borderRadius: 14,
            padding: '8px 18px',
            boxShadow: `0 0 0 ${8 * pulse(frame, c.full, 30)}px ${C.bad}33`,
          }}
        >
          334?
        </div>
      )}
      <Ghost x={120} y={770} w={1080} h={200} p={prog(frame, 30, 20)} gone={prog(frame, c.split + 90, 10)} label="split rule" />
      <Ghost x={1280} y={290} w={520} h={680} p={prog(frame, 30, 20)} gone={prog(frame, c.ripple, 10)} label="what if…" />
      {/* rule card */}
      <Panel x={120} y={770} w={1080} h={200} color={C.blue} p={prog(frame, c.split + 90, 18)} s={spot(frame, c.split + 90, 0.1)} dim={prog(frame, c.ripple, 20) * 0.4}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 6}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>1 full page</div>
          <div style={{fontFamily: MONO, fontSize: 40, color: C.muted}}>→</div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.amber}}>2 half-full</div>
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, marginTop: 14, opacity: prog(frame, c.parent + 40, 18)}}>
          + boundary key 337 goes up to the parent
        </div>
      </Panel>

      {/* ripple and growth */}
      <Panel x={1280} y={290} w={520} h={680} title="Parent full too?" color={C.bad} p={rip} s={spot(frame, c.ripple, 0.1)} titleSize={44} />
      {rows.map((r, k) => {
        const p = prog(frame, r.at, 16);
        const s = spot(frame, r.at, 0.2);
        return (
          <div key={r.t}>
            <div style={{position: 'absolute', left: 1330, top: r.y, display: 'flex', gap: 16, opacity: p, transform: `scale(${1 + 0.04 * s})`}}>
              {[0, 1].map((h) => (
                <div key={h} style={{width: 190, height: 74, borderRadius: 14, backgroundColor: h === 0 ? C.blueSoft : C.goodSoft, border: `4px solid ${h === 0 ? C.blue : C.good}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30}}>
                  {r.t} {h === 0 ? 'A' : 'B'}
                </div>
              ))}
            </div>
            {k > 0 && (
              <div style={{position: 'absolute', left: 1530, top: r.y + 82, fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: C.bad, opacity: p, transform: `translateY(${-pulse(frame, r.at, 40) * 10}px)`}}>↑</div>
            )}
          </div>
        );
      })}
      {/* new root on top */}
      <div style={{position: 'absolute', left: 1430, top: 375 - (1 - grow) * 30, opacity: grow, transform: `scale(${1 + 0.06 * spot(frame, c.grow + 20, 0)})`, width: 220, height: 74, borderRadius: 14, backgroundColor: C.amber, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 32}}>
        new root
      </div>
      <div style={{position: 'absolute', left: 1330, top: 880, opacity: grow, transform: `translateY(${drift(frame, 4, 2)}px)`}}>
        <Chip color={C.amber} bg={C.amberSoft} size={34}>
          depth +1, at the top
        </Chip>
      </div>
    </S402>
  );
};
