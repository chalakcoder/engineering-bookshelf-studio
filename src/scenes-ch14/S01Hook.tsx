import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';
import {pulse} from './kit';

const BLUE = '#8FA8FF';
const AMB = '#FFB938';
const RED = '#FF6B61';
const GRN = '#5FD39A';
const CARD = '#1C2130';

/** A loan app: form filled, Apply pressed, spinner, then REJECTED; then the model's eye lands on the pincode. */
const PhoneArt: React.FC<{c: Record<string, number>}> = ({c}) => {
  const f = useCurrentFrame();
  const press = c.reject - 60;
  const rejected = f >= c.reject;
  const fields = [
    {k: 'Salary', v: '₹85,000 / mo', ok: true, at: 20},
    {k: 'EMIs missed', v: '0', ok: true, at: 50},
    {k: 'Pincode', v: '5600X1', ok: false, at: 80},
  ];
  const pinS = spot(f, c.pin, 0.4);
  const spin = (f - press) * 9;
  return (
    <svg width={560} height={820} viewBox="0 0 560 820" style={{overflow: 'visible'}}>
      <rect x={20} y={10} width={520} height={800} rx={60} fill="#0E1118" stroke="#3A4152" strokeWidth={6} />
      <rect x={210} y={30} width={140} height={18} rx={9} fill="#3A4152" />
      <text x={60} y={110} fontFamily={HEAD} fontWeight={700} fontSize={44} fill="#fff">
        QuickLoan
      </text>
      <text x={500} y={110} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={30} fill={BLUE}>
        ₹5 L
      </text>
      {fields.map((x, i) => {
        const p = prog(f, x.at, 14);
        const isPin = !x.ok;
        const col = isPin && f >= c.pin ? AMB : x.ok ? GRN : BLUE;
        const y = 150 + i * 120;
        return (
          <g key={x.k} opacity={p} transform={`translate(${(1 - p) * 30} 0)`}>
            {isPin && pinS > 0 && <rect x={50 - 10 * pinS} y={y - 10 * pinS} width={460 + 20 * pinS} height={100 + 20 * pinS} rx={22} fill={AMB} opacity={0.25 * pinS} />}
            <rect x={50} y={y} width={460} height={100} rx={18} fill={CARD} stroke={col} strokeWidth={isPin && f >= c.pin ? 5 : 3} />
            <text x={74} y={y + 40} fontFamily={MONO} fontWeight={600} fontSize={30} fill="#9AA0B4">
              {x.k}
            </text>
            <text x={74} y={y + 82} fontFamily={MONO} fontWeight={600} fontSize={34} fill="#fff">
              {x.v}
            </text>
            {x.ok && (
              <text x={480} y={y + 66} textAnchor="end" fontFamily={HEAD} fontWeight={700} fontSize={44} fill={GRN}>
                ✓
              </text>
            )}
          </g>
        );
      })}
      {/* Apply button / result */}
      {!rejected ? (
        <g opacity={prog(f, 110, 14)}>
          <rect x={50} y={530} width={460} height={110} rx={55} fill={f >= press ? '#2B3245' : BLUE} />
          {f < press ? (
            <text x={280} y={600} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={46} fill="#0E1118">
              Apply
            </text>
          ) : (
            <g transform={`translate(280 585) rotate(${spin})`}>
              <circle r={28} fill="none" stroke="#3A4152" strokeWidth={8} />
              <path d="M 0 -28 A 28 28 0 0 1 28 0" fill="none" stroke={BLUE} strokeWidth={8} strokeLinecap="round" />
            </g>
          )}
        </g>
      ) : (
        <g opacity={prog(f, c.reject, 8)} transform={`translate(280 590) scale(${1.4 - 0.4 * prog(f, c.reject, 10)}) rotate(-6)`}>
          <rect x={-215} y={-62} width={430} height={124} rx={22} fill="none" stroke={RED} strokeWidth={8} />
          <text x={0} y={22} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={66} fill={RED} letterSpacing={4}>
            REJECTED
          </text>
        </g>
      )}
      <text x={280} y={720} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#9AA0B4" opacity={prog(f, c.reject + 40)}>
        reason: — · contact: —
      </text>
      {/* the model's eye scanning the pincode */}
      {f >= c.pin && (
        <g opacity={prog(f, c.pin, 14)} transform={`translate(${600 + drift(f, 1, 6)} 400)`}>
          <line x1={-30} y1={0} x2={-80} y2={0} stroke={AMB} strokeWidth={5} strokeDasharray="10 8" />
          <ellipse cx={30} cy={0} rx={56} ry={34} fill="none" stroke={AMB} strokeWidth={6} />
          <circle cx={30 + 14 * Math.sin(f / 14)} cy={0} r={16} fill={AMB} />
          <text x={30} y={78} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={AMB}>
            model
          </text>
        </g>
      )}
    </svg>
  );
};

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 14);
  const c = t.cues;
  const frame = useCurrentFrame();
  const heroS = spot(frame, c.hero, 0.2);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 100, width: 1100}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 14 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 128, fontWeight: 700, lineHeight: 1.0, marginTop: 26, letterSpacing: -3}}>
            Doing the
            <br />
            <span style={{color: AMB}}>right thing</span>
          </div>
        </Reveal>
        <Reveal at={20}>
          <div style={{fontSize: 50, marginTop: 44, color: '#D9DCE6', lineHeight: 1.25, height: 130}}>
            {frame < c.reject ? (
              <>
                Good salary. <b style={{color: GRN}}>Zero</b> missed EMIs.
              </>
            ) : frame < c.pin ? (
              <span style={{opacity: prog(frame, c.reject)}}>
                <b style={{color: RED}}>Rejected</b> in 2 seconds. No reason given.
              </span>
            ) : (
              <span style={{opacity: prog(frame, c.pin)}}>
                The model looked at your <b style={{color: AMB}}>pincode</b>.
              </span>
            )}
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 200, top: 150, opacity: prog(frame, 0, 24)}}>
        <PhoneArt c={c} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 620, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 26}}>
        <div style={{opacity: prog(frame, c.ch, 16), transform: `translateY(${(1 - prog(frame, c.ch, 16)) * 40 + drift(frame, 0, 4)}px) scale(${1 + spot(frame, c.ch, 0) * 0.04})`, border: `4px solid ${BLUE}`, borderRadius: 20, padding: '14px 28px'}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: BLUE}}>The final chapter</div>
          <div style={{fontFamily: MONO, fontSize: 32, color: '#C8CCD8', marginTop: 4}}>what our systems do to people</div>
        </div>
        <div style={{opacity: prog(frame, c.hero, 16), transform: `translateY(${(1 - prog(frame, c.hero, 16)) * 40 + drift(frame, 2, 4)}px) scale(${1 + heroS * 0.05})`, border: `4px solid ${GRN}`, borderRadius: 20, padding: '14px 28px', display: 'flex', gap: 20, alignItems: 'center', boxShadow: `0 0 ${30 + 20 * pulse(frame, 16)}px ${GRN}55`}}>
          <svg width={70} height={80} viewBox="-35 -45 70 80">
            <circle cx={0} cy={-22} r={16} fill={GRN} />
            <path d="M -28 30 Q -28 0 0 0 Q 28 0 28 30 Z" fill={GRN} />
          </svg>
          <div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: GRN}}>The hero: you</div>
            <div style={{fontFamily: MONO, fontSize: 32, color: '#C8CCD8', marginTop: 4}}>the engineer</div>
          </div>
        </div>
      </div>
      <Reveal at={c.hero + 60} style={{position: 'absolute', left: 140, bottom: 60, fontFamily: MONO, fontSize: 30, color: '#9AA0B4'}}>
        Visual summary · DDIA 2nd ed. · Kleppmann &amp; Riccomini
      </Reveal>
    </AbsoluteFill>
  );
};
