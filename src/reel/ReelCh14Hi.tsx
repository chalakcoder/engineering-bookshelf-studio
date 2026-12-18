import React from 'react';
import {useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch14-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Step, bump, createReel, prog, springAt, wiggle} from './kit';

/** Reel · DDIA Ch14 · Deleting the column doesn't delete the bias: proxies (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REEL14_FRAMES = R.FRAMES;

/** Rubber stamp that thumps down. */
const Stamp: React.FC<{at: number; text: string; color: string; size?: number}> = ({at: a, text, color, size = 40}) => {
  const frame = useCurrentFrame();
  const s = springAt(frame, a, 9);
  if (frame < a) return null;
  return (
    <div style={{display: 'inline-block', border: `5px solid ${color}`, borderRadius: 12, padding: '4px 14px', color, fontFamily: MONO, fontWeight: 600, fontSize: size, letterSpacing: 2, transform: `scale(${2 - s}) rotate(-6deg)`, opacity: Math.min(1, s * 1.6), backgroundColor: `${color}1f`}}>
      {text}
    </div>
  );
};

// ---------- 1. Hook: the column is deleted ----------
const ROWS: [string, string, 'A' | 'B'][] = [
  ['₹60k', '0', 'A'],
  ['₹60k', '0', 'B'],
  ['₹55k', '0', 'A'],
  ['₹58k', '0', 'B'],
];
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const del = at('delete');
  const gone = prog(frame, del + 10, 16);
  const relW = 190 * (1 - gone);
  const rej = at('reject');
  const cell = (w: number, children: React.ReactNode, style?: React.CSSProperties) => <div style={{width: w, flexShrink: 0, overflow: 'hidden', whiteSpace: 'nowrap', ...style}}>{children}</div>;
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Pop at={at('loan')}>
          <Big size={76}>🏦 Instant loan app</Big>
        </Pop>
        <Pop at={at('data')} style={{marginTop: 28}}>
          <Frame label="APPLICANTS · MODEL INPUT" color={BLUE} height={520} glow={bump(frame, del, 24)}>
            <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 600}}>
              <div style={{display: 'flex', color: DIM, paddingBottom: 12, borderBottom: `3px solid ${LINE}`}}>
                {cell(170, 'income')}
                {cell(150, 'missed')}
                {cell(relW, <span style={{color: RED, textDecoration: frame >= del ? 'line-through' : undefined}}>religion</span>, {opacity: 1 - gone})}
                {cell(190, 'pincode')}
                {cell(170, 'result', {opacity: prog(frame, rej - 6)})}
              </div>
              {ROWS.map(([inc, miss, area], i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', height: 86, borderBottom: `2px solid ${LINE}`, color: PALE}}>
                  {cell(170, inc)}
                  {cell(150, miss)}
                  {cell(relW, <div style={{width: 120, height: 30, borderRadius: 8, backgroundColor: frame >= del ? RED : DIM, opacity: 0.6}} />, {opacity: 1 - gone})}
                  {cell(190, `Area ${area}`, {color: area === 'B' && frame >= rej ? AMBER : PALE})}
                  {cell(170, <Stamp at={rej + i * 5} text={area === 'A' ? 'OK' : 'NO'} color={area === 'A' ? GREEN : RED} size={34} />, {overflow: 'visible'})}
                </div>
              ))}
            </div>
            <div style={{position: 'absolute', right: 26, top: 18}}>
              <Badge at={del} color={RED} size={40}>
                🗑 deleted
              </Badge>
            </div>
          </Frame>
        </Pop>
        <div style={{marginTop: 34, height: 100}}>
          {frame < at('नहीं') ? (
            <Badge at={at('fair')} color={GREEN} size={60}>
              ✓ Fair now?
            </Badge>
          ) : (
            <Badge at={at('नहीं')} color={RED} size={60}>
              ✗ Nope.
            </Badge>
          )}
        </div>
        <Pop at={at('वही')} style={{marginTop: 20}}>
          <Big size={64} color={PALE}>
            Same people. <span style={{color: RED}}>Still rejected.</span>
          </Big>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 2. Learns from past decisions ----------
const PAST: ['A' | 'B', boolean][] = [
  ['A', true], ['B', false], ['A', true], ['B', false], ['A', true], ['B', true],
  ['B', false], ['A', true], ['A', false], ['B', false], ['A', true], ['B', false],
];
const Past: React.FC = () => {
  const frame = useCurrentFrame();
  const past = at('पुराने', 2);
  const biased = at('biased', 2);
  const pat = at('pattern', 2);
  const scale = at('scale', 2);
  const flow = frame >= pat ? (frame - pat) * 3 : 0;
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          Models learn <span style={{color: AMBER}}>from the past</span>
        </Big>
        <Pop at={past} style={{marginTop: 26}}>
          <Frame label="PAST DECISIONS · made by people" color={AMBER} height={330} glow={bump(frame, biased, 24)}>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>
              {PAST.map(([g, ok], i) => {
                const s = springAt(frame, past + i * 3, 12);
                const hl = frame >= biased && g === 'B';
                return (
                  <div key={i} style={{width: 128, height: 100, borderRadius: 16, border: `4px solid ${hl ? AMBER : LINE}`, backgroundColor: CARD, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: Math.min(1, s * 1.5)}}>
                    <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: hl ? AMBER : DIM}}>Area {g}</div>
                    <Big size={44} color={ok ? GREEN : RED}>
                      {ok ? '✓' : '✗'}
                    </Big>
                  </div>
                );
              })}
            </div>
          </Frame>
        </Pop>
        <svg width={880} height={90} style={{display: 'block'}}>
          <line x1={440} y1={0} x2={440} y2={90} stroke={AMBER} strokeWidth={8} strokeDasharray="16 12" strokeDashoffset={-flow} opacity={prog(frame, pat - 6)} />
        </svg>
        <Pop at={pat}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26, border: `6px solid ${BLUE}`, borderRadius: 26, padding: '18px 28px', backgroundColor: CARD}}>
            <div style={{fontSize: 80, transform: `rotate(${Math.sin(frame / 8) * 6}deg)`}}>🤖</div>
            <div>
              <Mono size={32} color={BLUE}>
                MODEL
              </Mono>
              <Big size={52}>Copies the pattern</Big>
            </div>
          </div>
        </Pop>
        <Pop at={scale} style={{marginTop: 26}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <Big size={80} color={RED}>
              ×<Count from={1} to={100000} at={scale} len={30} />
            </Big>
            <Big size={46} color={PALE}>
              decisions, same bias
            </Big>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 3. Proxies ----------
const Proxies: React.FC = () => {
  const frame = useCurrentFrame();
  const pin = at('pincode', 3);
  const ip = at('IP', 3);
  const leak = at('चुपचाप', 3);
  const proxy = at('proxy', 3);
  const ghostFill = prog(frame, leak, 20);
  const dash = -frame * 2;
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Pop at={segFrom(3)} style={{display: 'flex', justifyContent: 'center'}}>
          <div style={{width: 560, height: 190, border: `6px dashed ${ghostFill > 0.5 ? RED : DIM}`, borderRadius: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: `rgba(255,138,128,${0.16 * ghostFill})`, boxShadow: `0 0 ${40 * bump(frame, leak + 10, 30)}px ${RED}88`}}>
            <Mono size={34} color={DIM}>
              religion column
            </Mono>
            <Big size={56} color={ghostFill > 0.5 ? RED : DIM}>
              {ghostFill > 0.5 ? 'Still inferable' : 'Deleted 🗑'}
            </Big>
          </div>
        </Pop>
        <svg width={880} height={170} style={{display: 'block'}}>
          <path d="M 220 170 C 220 90, 360 80, 380 0" fill="none" stroke={AMBER} strokeWidth={7} strokeDasharray="16 12" strokeDashoffset={dash} opacity={prog(frame, leak)} />
          <path d="M 660 170 C 660 90, 520 80, 500 0" fill="none" stroke={AMBER} strokeWidth={7} strokeDasharray="16 12" strokeDashoffset={dash} opacity={prog(frame, leak + 6)} />
        </svg>
        <div style={{display: 'flex', gap: 30}}>
          {[
            ['📍', 'pincode', pin],
            ['🌐', 'IP address', ip],
          ].map(([icon, name, a]) => (
            <Pop key={name as string} at={a as number} style={{flex: 1}}>
              <div style={{border: `6px solid ${AMBER}`, borderRadius: 26, padding: '22px 20px', backgroundColor: CARD, textAlign: 'center', boxShadow: `0 0 ${36 * bump(frame, a as number, 20)}px ${AMBER}88`, transform: `rotate(${wiggle(frame, leak, 3)}deg)`}}>
                <div style={{fontSize: 70}}>{icon}</div>
                <Big size={54}>{name}</Big>
                <Mono size={32} style={{marginTop: 6}}>
                  still in the data
                </Mono>
              </div>
            </Pop>
          ))}
        </div>
        <Slot height={190} style={{marginTop: 34}}>
          <Step from={at('इलाके', 3)} until={proxy} tag="SEGREGATED AREAS" text="Pincode tells the same story" color={AMBER} />
          <div style={{position: 'absolute', left: 0, top: 0}}>
            <Badge at={proxy} color={AMBER} size={66}>
              PROXY
            </Badge>
            <Pop at={proxy + 8} style={{marginTop: 14}}>
              <Big size={48} color={PALE}>
                a stand-in for the deleted column
              </Big>
            </Pop>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 4. Two applicants ----------
const Applicant: React.FC<{n: number; area: string; verdict: number; ok: boolean; from: 'left' | 'right'}> = ({n, area, verdict, ok, from}) => {
  const frame = useCurrentFrame();
  const sal = at('Salary', 4);
  const emi = at('EMI', 4);
  const pin = at('pincode', 4);
  const row = (a: number, k: string, v: string, hl = false) => (
    <div style={{marginTop: 18, opacity: prog(frame, a, 10)}}>
      <Mono size={30} color={hl ? AMBER : DIM}>
        {k}
      </Mono>
      <Big size={50} color={hl ? AMBER : '#fff'} style={{transform: `scale(${1 + (hl ? 0.08 * bump(frame, a, 16) : 0)})`, transformOrigin: 'left'}}>
        {v}
      </Big>
    </div>
  );
  const col = frame >= verdict ? (ok ? GREEN : RED) : LINE;
  return (
    <Pop at={at('applicants', 4) + (n - 1) * 6} from={from} style={{flex: 1}}>
      <div style={{border: `6px solid ${col}`, borderRadius: 28, backgroundColor: CARD, padding: '24px 26px', height: 560, boxSizing: 'border-box', position: 'relative'}}>
        <Big size={46} color={PALE}>
          👤 Applicant {n}
        </Big>
        {row(sal, 'SALARY', '₹60,000')}
        {row(emi, 'EMIs MISSED', '0')}
        {row(pin, 'PINCODE', area, true)}
        <div style={{position: 'absolute', left: 26, bottom: 28}}>
          <Stamp at={verdict} text={ok ? 'APPROVED' : 'REJECTED'} color={ok ? GREEN : RED} size={44} />
        </div>
      </div>
    </Pop>
  );
};
const TwoApplicants: React.FC = () => {
  const frame = useCurrentFrame();
  const why = at('वजह', 4);
  const blink = Math.floor(frame / 10) % 2 === 0;
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          Same profile. <span style={{color: AMBER}}>Different pin.</span>
        </Big>
        <div style={{display: 'flex', gap: 28, marginTop: 30}}>
          <Applicant n={1} area="Area A" verdict={at('approve', 4)} ok from="left" />
          <Applicant n={2} area="Area B" verdict={at('reject', 4)} ok={false} from="right" />
        </div>
        <Pop at={why} style={{marginTop: 30}}>
          <div style={{backgroundColor: CARD, borderLeft: `12px solid ${RED}`, borderRadius: 22, padding: '20px 28px', display: 'flex', alignItems: 'baseline', gap: 20}}>
            <Mono size={36} color={RED}>
              REASON:
            </Mono>
            <Big size={56} color={DIM}>
              none given{blink ? ' ▍' : ''}
            </Big>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 5. Rule of thumb ----------
const Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const del = at('हटाने', 5);
  const strike = prog(frame, del + 8, 14);
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 30}}>
        <RuleHead at={segFrom(5)} />
        <Pop at={at('bias', 5)}>
          <div style={{position: 'relative', display: 'inline-block'}}>
            <Big size={70} color={DIM}>
              Just delete the column
            </Big>
            <div style={{position: 'absolute', left: -6, top: '52%', height: 10, width: `${strike * 104}%`, backgroundColor: RED, borderRadius: 5}} />
          </div>
        </Pop>
        <RuleCard at={at('outcomes', 5)} label="Measure" pick="Outcomes per group" color={GREEN} pickSize={66} />
        <RuleCard at={at('proxies', 5)} label="Hunt for" pick="Proxies" color={AMBER} from="right" />
        <RuleCard at={at('rejection', 5)} label="Every rejection" pick="Reason + appeal" color={BLUE} pickSize={72} />
      </div>
    </Segment>
  );
};

export const ReelCh14Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 14" glow={[RED, AMBER, AMBER, RED, GREEN, AMBER]}>
    <Hook />
    <Past />
    <Proxies />
    <TwoApplicants />
    <Rule />
    <R.Cta />
  </R.Shell>
);
