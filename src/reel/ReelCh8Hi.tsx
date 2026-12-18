import React from 'react';
import {useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch8-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, createReel, prog, springAt, wiggle} from './kit';

/** Reel · DDIA Ch8 · The on-call doctors bug: write skew under snapshot isolation (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REEL8_FRAMES = R.FRAMES;

const DOCS = [
  {name: 'Dr. Anjali', icon: '👩‍⚕️', color: BLUE},
  {name: 'Dr. Rohan', icon: '👨‍⚕️', color: AMBER},
];

/** On-call status pill that flips from ON to OFF at `off`. */
const Status: React.FC<{off: number; size?: number}> = ({off, size = 40}) => {
  const frame = useCurrentFrame();
  const isOff = frame >= off;
  const flip = bump(frame, off, 12);
  return (
    <div style={{display: 'inline-block', backgroundColor: isOff ? RED : GREEN, borderRadius: 14, padding: '6px 20px', transform: `scaleY(${1 - 0.8 * flip})`}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: size, color: INK}}>{isOff ? 'OFF' : 'ON CALL'}</div>
    </div>
  );
};

/** "ON CALL: n" counter with an alarm once it hits zero. */
const OnCall: React.FC<{zero: number; from?: number; size?: number}> = ({zero, from = 2, size = 110}) => {
  const frame = useCurrentFrame();
  const hit = frame >= zero;
  const blink = hit ? 0.55 + 0.45 * Math.abs(Math.sin((frame - zero) / 5)) : 1;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
      <Mono size={40} color={hit ? RED : DIM}>
        ON CALL
      </Mono>
      <Big size={size} color={hit ? RED : GREEN} style={{opacity: blink, transform: `rotate(${wiggle(frame, zero, 6)}deg)`}}>
        {hit ? <Count from={from} to={0} at={zero} len={8} /> : from}
      </Big>
      {hit ? (
        <Pop at={zero}>
          <div style={{fontSize: size * 0.8, opacity: blink}}>🚨</div>
        </Pop>
      ) : null}
    </div>
  );
};

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const zero = at('zero!');
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Pop at={at('Hospital')}>
          <Frame label="🏥 CITY HOSPITAL · ON-CALL BOARD" color={frame >= zero ? RED : GREEN} height={560} glow={bump(frame, zero, 30)}>
            {DOCS.map((d, i) => (
              <Pop key={d.name} at={at('doctors') + i * 6} from="left">
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 140, borderBottom: i === 0 ? `3px solid ${LINE}` : undefined}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
                    <div style={{fontSize: 84}}>{d.icon}</div>
                    <Big size={62}>{d.name}</Big>
                  </div>
                  <Status off={zero + i * 4} size={42} />
                </div>
              </Pop>
            ))}
            <div style={{marginTop: 40}}>
              <Pop at={at('गिनती')}>
                <OnCall zero={zero} />
              </Pop>
            </div>
          </Frame>
        </Pop>
        <div style={{marginTop: 44, height: 100}}>
          <Badge at={at('second')} color={AMBER} size={62}>
            ⏱ 1 second later…
          </Badge>
        </div>
         <Big size={150} style={{marginTop: 50}}>
          <Stagger text="How?" at={at('कैसे')} />
        </Big>
      </div>
    </Segment>
  );
};

// ---------- 2. The rule ----------
const Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const fever = at('बुखार', 2);
  const same = at('पल', 2);
  const leave = at('छुट्टी', 2);
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Pop at={at('Rule', 2)}>
          <div style={{borderLeft: `14px solid ${AMBER}`, backgroundColor: CARD, borderRadius: 24, padding: '24px 32px', boxShadow: `0 0 ${40 * bump(frame, at('हमेशा', 2), 26)}px ${AMBER}66`}}>
            <Mono color={AMBER}>HOSPITAL RULE</Mono>
            <Big size={64} style={{marginTop: 8}}>
              <Stagger text="At least 1 doctor on call" at={at('कम', 2)} color={(w) => (w === '1' ? AMBER : undefined)} />
            </Big>
          </div>
        </Pop>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 50}}>
          {DOCS.map((d, i) => {
            const a = at(i === 0 ? 'Anjali' : 'Rohan', 2);
            const shake = wiggle(frame, fever + i * 5, 5, 30);
            return (
              <Pop key={d.name} at={a} from={i ? 'right' : 'left'}>
                <div style={{width: 410, height: 540, boxSizing: 'border-box', backgroundColor: CARD, border: `5px solid ${d.color}`, borderRadius: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 30, position: 'relative'}}>
                  <div style={{fontSize: 160, transform: `rotate(${shake}deg)`}}>{d.icon}</div>
                  <Big size={58} style={{marginTop: 14}}>
                    {d.name}
                  </Big>
                  <div style={{position: 'absolute', right: 20, top: 20, fontSize: 70, opacity: prog(frame, fever + i * 5, 10)}}>🤒</div>
                  <div style={{marginTop: 40}}>
                    <Badge at={leave + i * 2} color={RED} size={42}>
                      📱 Go off call
                    </Badge>
                  </div>
                </div>
              </Pop>
            );
          })}
        </div>
        <Slot height={150} style={{marginTop: 40}}>
          <Step from={fever} until={same} tag="BOTH" text="have a fever" color={RED} />
          <Step from={same} until={segTo(2)} tag="AT THE SAME INSTANT" text="Both tap “go off call”" color={AMBER} />
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- Shared: doctors table + two transactions ----------
const Table: React.FC<{offA?: number; offB?: number; scan?: number}> = ({offA = 1e9, offB = 1e9, scan = -1}) => {
  const frame = useCurrentFrame();
  const scanY = scan >= 0 && frame >= scan && frame < scan + 40 ? ((frame - scan) / 40) * 150 : -1;
  return (
    <Frame label="TABLE doctors" color={DIM} height={260} style={{backgroundColor: CARD}}>
      <div style={{position: 'relative'}}>
        {DOCS.map((d, i) => (
          <div key={d.name} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 82, borderTop: i ? `3px solid ${LINE}` : undefined, boxShadow: `inset 0 0 ${40 * bump(frame, i ? offB : offA, 24)}px ${d.color}`}}>
            <Big size={50} color={d.color}>
              {d.icon} {d.name}
            </Big>
            <Status off={i ? offB : offA} size={36} />
          </div>
        ))}
        {scanY >= 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: scanY, height: 6, backgroundColor: PALE, boxShadow: `0 0 18px ${PALE}`, borderRadius: 3}} /> : null}
      </div>
    </Frame>
  );
};
const Lane: React.FC<{who: number; children: React.ReactNode; glow?: number}> = ({who, children, glow = 0}) => {
  const d = DOCS[who];
  return (
    <div style={{width: 425, height: 400, boxSizing: 'border-box', border: `5px solid ${d.color}`, borderRadius: 26, padding: '18px 18px', backgroundColor: 'rgba(26,31,45,0.85)', boxShadow: `0 0 ${36 * glow}px ${d.color}66`, overflow: 'hidden'}}>
      <Mono size={32} color={d.color}>
        TXN {who ? 'B' : 'A'} · {d.name.replace('Dr. ', '')}
      </Mono>
      <div style={{marginTop: 12}}>{children}</div>
    </div>
  );
};
const Code: React.FC<{at: number; children: React.ReactNode; color?: string}> = ({at: a, children, color = PALE}) => (
  <Pop at={a} from="left">
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color, lineHeight: '42px', marginTop: 8}}>{children}</div>
  </Pop>
);

// ---------- 3. Both check ----------
const Check: React.FC = () => {
  const frame = useCurrentFrame();
  const check = at('check', 3);
  const howMany = at('कितने', 3);
  const two = at('दो।', 3);
  const ok = at('ठीक', 3);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          Step 1: <span style={{color: BLUE}}>both check</span>
        </Big>
        <div style={{marginTop: 26}}>
          <Table scan={howMany} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 30}}>
          {[0, 1].map((w) => (
            <Lane key={w} who={w} glow={bump(frame, two + w * 3, 24)}>
              <Code at={at('transaction', 3) + w * 3} color={DIM}>
                BEGIN
              </Code>
              <Code at={check + w * 3}>
                SELECT count(*)
                <br />
                WHERE on_call
              </Code>
              <Pop at={two + w * 3}>
                <Big size={84} color={GREEN} style={{marginTop: 10}}>
                  → 2
                </Big>
              </Pop>
              <Pop at={ok + w * 4}>
                <Big size={44} color={PALE} style={{marginTop: 6}}>
                  ✓ “OK, I can go”
                </Big>
              </Pop>
            </Lane>
          ))}
        </div>
        <Slot height={120} style={{marginTop: 30}}>
          <Step from={howMany} until={segTo(3)} tag="SNAPSHOT ISOLATION" text="Each sees the same snapshot" color={BLUE} />
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 4. Both write ----------
const Write: React.FC = () => {
  const frame = useCurrentFrame();
  const offA = at('Anjali', 4);
  const offB = at('Rohan', 4);
  const commit = at('commit', 4);
  const zero = at('zero', 4);
  const si = at('Snapshot', 4);
  const skew = at('skew', 4);
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Table offA={offA + 10} offB={offB + 10} />
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 26}}>
          {[0, 1].map((w) => (
            <Lane key={w} who={w} glow={bump(frame, w ? offB : offA, 24)}>
              <Code at={w ? offB : offA}>
                UPDATE doctors
                <br />
                SET on_call = false
                <br />
                WHERE name='{w ? 'Rohan' : 'Anjali'}'
              </Code>
              <div style={{marginTop: 24}}>
                <Badge at={commit + w * 4} color={GREEN} size={48}>
                  COMMIT ✓
                </Badge>
              </div>
            </Lane>
          ))}
        </div>
        <div style={{marginTop: 30, height: 130}}>
          <Pop at={zero - 4}>
            <OnCall zero={zero} size={100} />
          </Pop>
        </div>
        <Slot height={150} style={{marginTop: 10}}>
          <Step from={si} until={skew} tag="SNAPSHOT ISOLATION SEES NO CONFLICT" text="They wrote different rows" color={BLUE} />
          <div style={{position: 'absolute', left: 0, top: 0}}>
            <Badge at={skew} color={RED} size={80}>
              ⚠ WRITE SKEW
            </Badge>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 5. Takeaway ----------
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const when = at('जब', 5);
  const steps = ['check', 'write', 'check is now wrong'];
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880, display: 'flex', flexDirection: 'column', gap: 36}}>
        <RuleHead at={segFrom(5)} text="TAKEAWAY" />
        <div style={{display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 16}}>
          {steps.map((s, i) => {
            const a = when + i * 12;
            const sp = springAt(frame, a, 11);
            const last = i === steps.length - 1;
            return (
              <React.Fragment key={s}>
                {i ? <div style={{fontSize: 56, color: DIM, opacity: sp}}>→</div> : null}
                <div style={{opacity: Math.min(1, sp * 1.4), transform: `scale(${0.7 + 0.3 * sp})`, backgroundColor: last ? RED : CARD, border: `4px solid ${last ? RED : BLUE}`, borderRadius: 18, padding: '10px 24px'}}>
                  <Big size={54} color={last ? INK : PALE}>
                    {s}
                  </Big>
                </div>
              </React.Fragment>
            );
          })}
        </div>
        <RuleCard at={at('SELECT', 5)} label="Lock the rows you checked" pick="SELECT … FOR UPDATE" color={GREEN} pickSize={62} who="🔒 the other txn has to wait" />
        <Pop at={at('lock', 5) + 6} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 22, border: `4px dashed ${GREEN}`, borderRadius: 22, padding: '14px 26px'}}>
            <Big size={46} color={PALE}>
              Rohan waits → sees 1 → stays
            </Big>
            <div style={{transform: `scale(${1 + 0.08 * Math.sin(frame / 6)})`}}>
              <div style={{backgroundColor: GREEN, borderRadius: 14, padding: '6px 18px', fontFamily: MONO, fontWeight: 600, fontSize: 36, color: INK}}>1 ✓</div>
            </div>
          </div>
        </Pop>
        <RuleCard at={at('serializable', 5)} label="Or let the database guard it" pick="Serializable isolation" color={AMBER} pickSize={62} from="right" />
      </div>
    </Segment>
  );
};

export const ReelCh8Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 8" glow={[RED, AMBER, BLUE, RED, GREEN, AMBER]}>
    <Hook />
    <Rule />
    <Check />
    <Write />
    <Takeaway />
    <R.Cta />
  </R.Shell>
);
