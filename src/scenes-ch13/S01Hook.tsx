import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';
import {along} from './kit';

const BLUE = '#8FA8FF';
const AMB = '#FFB938';
const RED = '#FF6B61';
const GRN = '#5FD39A';
const CARD = '#1C2130';

/** Seller changes a price; dual writes leave search stale; an ordered log fixes it. */
const PriceArt: React.FC<{c: Record<string, number>}> = ({c}) => {
  const f = useCurrentFrame();
  const changed = f >= 40;
  const logOn = f >= c.log;
  const dbNew = f >= c.split;
  const searchNew = f >= c.log + 70;
  const dualOp = 1 - prog(f, c.log, 20);
  // dual-write packets
  const pDb = along(f, c.split - 50, c.split, 310, 120, 145, 470);
  const pSe = along(f, c.split - 50, c.split, 310, 120, 475, 470);
  const seFail = f >= c.split - 25;
  const failX = 310 + (475 - 310) * 0.5;
  const failY = 120 + (470 - 120) * 0.5;
  const stale = f >= c.split && !searchNew;
  const days = Math.max(1, Math.floor((f - c.forever) / 10) + 1);
  const priceBox = (x: number, label: string, isNew: boolean, bad: boolean, hot: number) => {
    const s = spot(f, hot, 0.15);
    const col = bad ? RED : isNew ? GRN : BLUE;
    return (
      <g transform={`translate(0 ${drift(f, x / 100, 3)})`}>
        <rect x={x - s * 6} y={470 - s * 6} width={290 + s * 12} height={200 + s * 12} rx={22} fill={CARD} stroke={col} strokeWidth={5} />
        <text x={x + 145} y={525} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#C8CCD8">
          {label}
        </text>
        <text x={x + 145} y={605} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={56} fill={col}>
          {isNew ? '₹17,000' : '₹20,000'}
        </text>
        {bad && (
          <text x={x + 145} y={650} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={RED}>
            stale
          </text>
        )}
      </g>
    );
  };
  return (
    <svg width={620} height={800} viewBox="0 0 620 800" style={{overflow: 'visible'}}>
      {/* seller */}
      <g transform={`translate(0 ${drift(f, 0, 3)})`}>
        <rect x={160} y={0} width={300} height={120} rx={22} fill={CARD} stroke={AMB} strokeWidth={5} />
        <text x={310} y={44} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={AMB}>
          SELLER · PRICE
        </text>
        <text x={310} y={100} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={48} fill="#fff">
          {changed ? '₹17,000' : '₹20,000'}
        </text>
        {changed && <rect x={170} y={0} width={280} height={120} rx={22} fill="none" stroke={AMB} strokeWidth={8} opacity={spot(f, 40, 0, 30)} />}
      </g>
      {/* dual writes */}
      <g opacity={dualOp * prog(f, 10)}>
        <line x1={310} y1={120} x2={145} y2={470} stroke="#5A6275" strokeWidth={5} strokeDasharray="12 10" />
        <line x1={310} y1={120} x2={475} y2={470} stroke="#5A6275" strokeWidth={5} strokeDasharray="12 10" />
        {pDb.k > 0 && pDb.k < 1 && <circle cx={pDb.x} cy={pDb.y} r={14} fill={AMB} />}
        {pSe.k > 0 && !seFail && <circle cx={pSe.x} cy={pSe.y} r={14} fill={AMB} />}
        {seFail && f < c.log && (
          <g opacity={prog(f, c.split - 25, 8)}>
            <circle cx={failX} cy={failY} r={34} fill={RED} />
            <text x={failX} y={failY + 14} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={44} fill="#fff">
              ✗
            </text>
          </g>
        )}
      </g>
      {/* the ordered log */}
      {logOn && (
        <g opacity={prog(f, c.log, 18)}>
          <line x1={310} y1={120} x2={310} y2={232} stroke={GRN} strokeWidth={5} />
          <rect x={90} y={232} width={440} height={86} rx={16} fill={CARD} stroke={GRN} strokeWidth={5} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={106 + i * 104} y={248} width={92} height={54} rx={10} fill={i === 3 ? GRN : '#2A3142'} opacity={i === 3 ? prog(f, c.log + 20) : 1} />
          ))}
          <text x={310} y={360} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={GRN}>
            ordered log
          </text>
          <line x1={200} y1={318} x2={145} y2={470} stroke={GRN} strokeWidth={5} />
          <line x1={420} y1={318} x2={475} y2={470} stroke={GRN} strokeWidth={5} />
          {[0, 0.5].map((o) => {
            const k = ((f - c.log) / 50 + o) % 1;
            return (
              <g key={o}>
                <circle cx={200 + (145 - 200) * k} cy={318 + (470 - 318) * k} r={11} fill={GRN} />
                <circle cx={420 + (475 - 420) * k} cy={318 + (470 - 318) * k} r={11} fill={GRN} />
              </g>
            );
          })}
        </g>
      )}
      {priceBox(0, 'DATABASE', dbNew, false, c.split)}
      {priceBox(330, 'SEARCH', searchNew, stale, c.split + 20)}
      {stale && (
        <g opacity={prog(f, c.split + 20)}>
          <circle cx={310} cy={580} r={34} fill={C.ink} stroke={RED} strokeWidth={4} />
          <text x={310} y={600} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={56} fill={RED}>
            ≠
          </text>
        </g>
      )}
      {f >= c.forever && !searchNew && (
        <text x={310} y={740} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={34} fill={RED} opacity={prog(f, c.forever)}>
          still stale · day {days}
        </text>
      )}
      {searchNew && (
        <text x={310} y={740} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={34} fill={GRN} opacity={prog(f, c.log + 70)}>
          ✓ both derived from the log
        </text>
      )}
    </svg>
  );
};

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 13);
  const c = t.cues;
  const frame = useCurrentFrame();
  const line =
    frame < c.ch ? (
      <>
        <b style={{color: AMB}}>Diwali sale.</b> The price drops, but search still shows the old one.
      </>
    ) : frame < c.log ? (
      <span style={{opacity: prog(frame, c.ch)}}>
        This chapter <b style={{color: AMB}}>takes a side.</b>
      </span>
    ) : (
      <span style={{opacity: prog(frame, c.log)}}>
        Write each fact <b style={{color: GRN}}>once</b>. Derive the rest.
      </span>
    );
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 100, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 13 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 108, fontWeight: 700, lineHeight: 1.02, marginTop: 26, letterSpacing: -3}}>
            A philosophy of
            <br />
            <span style={{color: AMB}}>streaming systems</span>
          </div>
        </Reveal>
        <Reveal at={20}>
          <div style={{fontSize: 50, marginTop: 44, color: '#D9DCE6', lineHeight: 1.25, height: 130}}>{line}</div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 100, top: 150, opacity: prog(frame, 0, 24)}}>
        <PriceArt c={c} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 720, display: 'flex', gap: 24}}>
        {[
          {at: c.forever, t: 'Dual writes', s: 'copies drift apart', col: RED},
          {at: c.log, t: 'One ordered log', s: 'every copy derived', col: GRN},
        ].map((x, i) => {
          const p = prog(frame, x.at, 16);
          const s = spot(frame, x.at, 0.2);
          const dim = i === 0 && frame > c.log ? 0.55 : 1;
          return (
            <div
              key={x.t}
              style={{
                opacity: p * dim,
                transform: `translateY(${(1 - p) * 40 + drift(frame, i, 4)}px) scale(${1 + s * 0.04})`,
                border: `4px solid ${x.col}`,
                borderRadius: 20,
                padding: '14px 28px',
              }}
            >
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: x.col}}>{x.t}</div>
              <div style={{fontFamily: MONO, fontSize: 32, color: '#C8CCD8', marginTop: 4}}>{x.s}</div>
            </div>
          );
        })}
      </div>
      <Reveal at={c.log + 60} style={{position: 'absolute', left: 140, bottom: 60, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed. · Kleppmann &amp; Riccomini
      </Reveal>
    </AbsoluteFill>
  );
};
