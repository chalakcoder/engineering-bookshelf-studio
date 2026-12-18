import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-cq-upi-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · DDIA Ch13 · UPI "debited but failed": logs, unique IDs and reconciliation (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, end, segFrom, segTo, Segment} = R;
export const REELCQ_UPI_FRAMES = R.FRAMES;

const TXN = '4821-77';

const IdChip: React.FC<{color?: string; size?: number; glow?: number}> = ({color = AMBER, size = 30, glow = 0}) => (
  <span style={{fontFamily: MONO, fontWeight: 600, fontSize: size, backgroundColor: color, color: INK, borderRadius: 10, padding: '3px 12px', boxShadow: `0 0 ${30 * glow}px ${color}`}}>{TXN}</span>
);

// ---------- 1. Hook: debited here, failed there ----------
const Screen: React.FC<{label: string; color: string; children: React.ReactNode}> = ({label, color, children}) => (
  <div style={{width: 400, height: 560, borderRadius: 50, border: `7px solid ${color}`, backgroundColor: CARD, padding: '30px 28px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', overflow: 'hidden'}}>
    <Mono size={28} color={DIM}>
      {label}
    </Mono>
    {children}
  </div>
);
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const amt = at('पाँच');
  const sms = at('SMS');
  const deb = at('debited');
  const shop = at('shopkeeper');
  const fail = at('failed');
  const q = at('कहाँ');
  const air = at('हवा');
  const failed = frame >= fail;
  // money coin floats between the two screens once the question lands
  const fly = frame >= q ? (Math.sin((frame - q) / 9) + 1) / 2 : 0;
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <div style={{display: 'flex', justifyContent: 'space-between', position: 'relative'}}>
          <Pop at={at('UPI')} from="left">
            <Screen label="YOUR PHONE" color={PALE}>
              <Big size={40} color={PALE} style={{marginTop: 18}}>
                Paid to shop
              </Big>
              <Big size={104} style={{marginTop: 6}}>
                ₹<Count to={500} at={amt} len={16} />
              </Big>
              <Pop at={sms} style={{marginTop: 26, width: '100%'}}>
                <div style={{backgroundColor: '#242A3B', borderRadius: 22, padding: '18px 20px', border: `4px solid ${frame >= deb ? RED : LINE}`}}>
                  <Mono size={24} color={DIM}>
                    SMS · YOUR BANK
                  </Mono>
                  <Big size={40} color={frame >= deb ? RED : PALE} style={{marginTop: 8, transform: `scale(${1 + 0.12 * bump(frame, deb, 14)})`, transformOrigin: 'left'}}>
                    ₹500 debited
                  </Big>
                  <Mono size={26} color={PALE} style={{marginTop: 6, letterSpacing: 1}}>
                    from A/c XX1234
                  </Mono>
                </div>
              </Pop>
            </Screen>
          </Pop>
          <Pop at={shop} from="right">
            <Screen label="SHOP'S SCREEN" color={failed ? RED : PALE}>
              <Big size={40} color={PALE} style={{marginTop: 18}}>
                Expecting
              </Big>
              <Big size={104} color={failed ? DIM : '#fff'} style={{marginTop: 6, textDecoration: failed ? 'line-through' : undefined}}>
                ₹500
              </Big>
              <div style={{marginTop: 30, height: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                {failed ? (
                  <Pop at={fail}>
                    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `rotate(${wiggle(frame, fail + 4, 5)}deg)`}}>
                      <div style={{width: 110, height: 110, borderRadius: 55, backgroundColor: RED, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        <Big size={78} color={INK}>
                          ✗
                        </Big>
                      </div>
                      <Big size={50} color={RED} style={{marginTop: 14, textAlign: 'center'}}>
                        Payment failed
                      </Big>
                    </div>
                  </Pop>
                ) : (
                  <div style={{width: 70, height: 70, borderRadius: '50%', border: `9px solid ${LINE}`, borderTopColor: AMBER, transform: `rotate(${frame * 12}deg)`}} />
                )}
              </div>
            </Screen>
          </Pop>
          {/* the coin with a question mark, lost in between */}
          <div style={{position: 'absolute', left: 340 + 60 * fly, top: 210 - 40 * Math.sin(fly * Math.PI), opacity: prog(frame, q, 8), transform: `scale(${springAt(frame, q)})`}}>
            <div style={{width: 140, height: 140, borderRadius: 70, backgroundColor: AMBER, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${AMBER}88`}}>
              <Big size={60} color={INK}>
                ₹?
              </Big>
            </div>
          </div>
        </div>
        <div style={{marginTop: 60, textAlign: 'center'}}>
          <Big size={92}>
            <Stagger text="Where did it go?" at={q} color={(w) => (w === 'go?' ? AMBER : undefined)} />
          </Big>
          <div style={{marginTop: 18, opacity: prog(frame, air, 10), transform: `translateY(${(1 - prog(frame, air, 10)) * 30}px)`}}>
            <Big size={62} color={DIM}>
              Vanished into thin air?
            </Big>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. The chain of systems ----------
const Node: React.FC<{icon: string; label: string; on: number; color: string; chip?: React.ReactNode}> = ({icon, label, on, color, chip}) => {
  const frame = useCurrentFrame();
  const lit = frame >= on;
  return (
    <Pop at={on} from="left">
      <div style={{display: 'flex', alignItems: 'center', gap: 26, height: 128, boxSizing: 'border-box', padding: '0 30px', borderRadius: 26, backgroundColor: CARD, border: `5px solid ${lit ? color : LINE}`, boxShadow: `0 0 ${40 * bump(frame, on, 24)}px ${color}88`}}>
        <div style={{fontSize: 64}}>{icon}</div>
        <Big size={56} style={{flex: 1}}>
          {label}
        </Big>
        {chip}
      </div>
    </Pop>
  );
};
const Arrow: React.FC<{on: number; color: string; active?: boolean}> = ({on, color, active}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, on, 10);
  const t = active ? ((frame % 30) / 30) * 44 : -100;
  return (
    <div style={{height: 56, position: 'relative', marginLeft: 76}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 8, height: 56 * p, backgroundColor: p >= 1 ? color : LINE, borderRadius: 4}} />
      {active ? <div style={{position: 'absolute', left: -8, top: t, width: 24, height: 24, borderRadius: 12, backgroundColor: AMBER, boxShadow: `0 0 16px ${AMBER}`}} /> : null}
    </div>
  );
};
const Chain: React.FC = () => {
  const frame = useCurrentFrame();
  const app = at('app,', 2);
  const bank = at('bank,', 2);
  const net = at('network', 2);
  const shop = at('bank.', 2);
  const cut = at('काट', 2);
  const wait = at('इंतज़ार', 2);
  const sending = frame >= at('फिर', 2);
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="One payment, 4 systems" at={segFrom(2) + 4} color={(w) => (w === '4' ? BLUE : undefined)} />
        </Big>
        <div style={{marginTop: 34}}>
          <Node icon="📱" label="Your app" on={app} color={BLUE} />
          <Arrow on={bank} color={BLUE} />
          <Node
            icon="🏦"
            label="Your bank"
            on={bank}
            color={BLUE}
            chip={
              <Pop at={cut}>
                <div style={{backgroundColor: RED, borderRadius: 16, padding: '6px 18px', transform: `rotate(${wiggle(frame, cut + 4, 5)}deg)`}}>
                  <Big size={48} color={INK}>
                    −₹500
                  </Big>
                </div>
              </Pop>
            }
          />
          <Arrow on={net} color={BLUE} active={sending} />
          <Node icon="🌐" label="Network" on={net} color={BLUE} />
          <Arrow on={shop} color={BLUE} active={sending} />
          <Node
            icon="🏪"
            label="Shop's bank"
            on={shop}
            color={BLUE}
            chip={
              <Pop at={wait}>
                <Mono size={34} color={AMBER}>
                  reply?
                </Mono>
              </Pop>
            }
          />
        </div>
        <Slot height={120} style={{marginTop: 40}}>
          <Step from={cut} until={wait} tag="STEP 1" text="Your bank takes the ₹500" color={RED} />
          <Step from={wait} until={segTo(2) + 2} tag="STEP 2" text="…and waits for a reply" color={AMBER} />
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. The timeout ----------
const Timeout: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const late = at('नहीं', 3);
  const stuck = at('अटका', 3);
  const slow = at('धीमा', 3);
  const appQ = at('app', 3);
  const fail = at('failed', 3);
  const pend = at('pending', 3);
  // request flies to shop's bank, the reply starts back and stalls midway
  const req = interpolate(frame, [a, a + 18], [0, 1], clamp);
  const rep = interpolate(frame, [a + 18, late], [0, 0.5], clamp);
  const timer = Math.max(0, Math.round(interpolate(frame, [a, late], [30, 0], clamp)));
  const timedOut = frame >= late;
  const LANE = 620;
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="The reply never came" at={at('जवाब', 3)} color={(w) => (w === 'never' ? RED : undefined)} />
        </Big>
        <div style={{marginTop: 30}}>
          <Frame label="YOUR BANK ⇄ SHOP'S BANK" color={timedOut ? RED : BLUE} height={330} glow={bump(frame, late, 24)}>
            <div style={{position: 'relative', height: 220}}>
              <div style={{position: 'absolute', left: 0, top: 40, fontSize: 90}}>🏦</div>
              <div style={{position: 'absolute', right: 0, top: 40, fontSize: 90, transform: `translateX(${frame >= slow ? Math.sin(frame / 6) * 3 : 0}px)`}}>🏪</div>
              {/* request lane */}
              <div style={{position: 'absolute', left: 120, top: 70, width: LANE, height: 6, backgroundColor: LINE}} />
              <div style={{position: 'absolute', left: 120 + (LANE - 150) * req, top: 46, width: 150, textAlign: 'center', border: `4px solid ${GREEN}`, borderRadius: 12, backgroundColor: INK, fontFamily: MONO, fontSize: 28, fontWeight: 600, color: PALE, padding: '4px 0', opacity: frame < a + 22 ? 1 : 1 - prog(frame, a + 22, 6)}}>
                pay →
              </div>
              {/* reply lane */}
              <div style={{position: 'absolute', left: 120, top: 160, width: LANE, height: 6, backgroundColor: LINE}} />
              <div style={{position: 'absolute', left: 120 + (LANE - 150) * (1 - rep), top: 136, width: 150, textAlign: 'center', border: `4px ${timedOut ? 'dashed' : 'solid'} ${timedOut ? RED : AMBER}`, borderRadius: 12, backgroundColor: INK, fontFamily: MONO, fontSize: 28, fontWeight: 600, color: timedOut ? RED : PALE, padding: '4px 0', opacity: frame >= a + 18 ? 1 : 0, transform: `translateX(${wiggle(frame, stuck, 10)}px)`}}>
                ← ok?
              </div>
              {frame >= stuck ? (
                <div style={{position: 'absolute', left: 120 + (LANE - 150) / 2 + 52, top: 64, transform: `scale(${springAt(frame, stuck)})`}}>
                  <Big size={70} color={RED}>
                    ✗
                  </Big>
                </div>
              ) : null}
              <div style={{position: 'absolute', right: 0, top: 0}}>
                <Pop at={slow}>
                  <Mono size={28} color={AMBER}>
                    slow…
                  </Mono>
                </Pop>
              </div>
            </div>
          </Frame>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 28, height: 100}}>
          <div style={{fontSize: 70, transform: `rotate(${timedOut ? 180 : 0}deg)`}}>⏳</div>
          {timedOut ? (
            <Badge at={late} color={RED} size={58}>
              TIMEOUT
            </Badge>
          ) : (
            <Big size={70} color={AMBER}>
              0:{String(timer).padStart(2, '0')}
            </Big>
          )}
          <div style={{marginLeft: 'auto'}}>
            <Pop at={stuck}>
              <Mono size={30} color={DIM}>
                lost? slow?
              </Mono>
            </Pop>
          </div>
        </div>
        <Pop at={appQ} style={{marginTop: 30}}>
          <div style={{backgroundColor: CARD, borderRadius: 30, border: `5px solid ${frame >= pend ? AMBER : frame >= fail ? RED : PALE}`, padding: '24px 32px', display: 'flex', alignItems: 'center', gap: 28}}>
            <div style={{fontSize: 80}}>📱</div>
            <div>
              <Mono size={30} color={DIM}>
                YOUR APP KNOWS…
              </Mono>
              {frame < fail ? (
                <Big size={64} color={PALE} style={{marginTop: 6}}>
                  Did it arrive? 🤷
                </Big>
              ) : (
                <Big size={64} style={{marginTop: 6, transform: `scale(${1 + 0.08 * bump(frame, fail, 12)})`, transformOrigin: 'left'}}>
                  <span style={{color: RED}}>Failed</span>
                  <span style={{color: DIM, opacity: prog(frame, pend, 8)}}> / </span>
                  <span style={{color: AMBER, opacity: prog(frame, pend, 8)}}>Pending</span>
                </Big>
              )}
            </div>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 4. Nothing is forgotten: the log ----------
const ROWS: {who: string; what: string; color: string}[] = [
  {who: 'APP', what: 'PAY ₹500 sent', color: BLUE},
  {who: 'YOUR BANK', what: 'DEBIT ₹500', color: RED},
  {who: 'NETWORK', what: 'forwarded', color: BLUE},
  {who: 'SHOP BANK', what: 'reply ?', color: AMBER},
];
const Log: React.FC = () => {
  const frame = useCurrentFrame();
  const rowAt = [at('step', 4), at('log', 4), at('लिख', 4), at('रहा', 4)];
  const uid = at('unique', 4);
  const deb = at('debit', 4);
  const rec = at('record', 4);
  const idGlow = frame >= uid ? 0.5 + 0.5 * bump(frame, uid, 30) : 0;
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="But nothing is forgotten" at={at('अच्छी', 4)} color={(w) => (w === 'nothing' ? GREEN : undefined)} />
        </Big>
        <Pop at={at('हर', 4)} style={{marginTop: 30}}>
          <Frame label="LOG · append-only" color={GREEN} height={540}>
            <div style={{display: 'flex', fontFamily: MONO, fontSize: 26, color: DIM, fontWeight: 600, letterSpacing: 2, padding: '0 18px'}}>
              <div style={{width: 200}}>TXN ID</div>
              <div style={{width: 230}}>SYSTEM</div>
              <div>EVENT</div>
            </div>
            {ROWS.map((r, i) => {
              const isDebit = i === 1;
              const hl = isDebit ? prog(frame, deb, 8) : 0;
              return (
                <Pop key={r.who} at={rowAt[i]} from="left">
                  <div style={{display: 'flex', alignItems: 'center', marginTop: 14, backgroundColor: hl > 0 ? `rgba(255,138,128,${0.18 * hl})` : '#222838', border: `4px solid ${hl > 0 ? RED : 'transparent'}`, borderRadius: 16, padding: '14px 14px', fontFamily: MONO, fontSize: 30, fontWeight: 600, color: PALE}}>
                    <div style={{width: 200}}>
                      <IdChip size={28} glow={idGlow} />
                    </div>
                    <div style={{width: 230, color: r.color}}>{r.who}</div>
                    <div>{r.what}</div>
                  </div>
                </Pop>
              );
            })}
            <div style={{marginTop: 14, opacity: prog(frame, deb + 6, 10), display: 'flex', justifyContent: 'flex-end'}}>
              <Big size={40} color={RED}>
                ↑ your ₹500 is right here
              </Big>
            </div>
          </Frame>
        </Pop>
        <div style={{marginTop: 26, height: 100, display: 'flex', alignItems: 'center', gap: 20, opacity: prog(frame, uid, 10)}}>
          <IdChip size={40} glow={idGlow} />
          <Big size={46} color={AMBER}>
            one unique ID, everywhere
          </Big>
        </div>
        <div style={{marginTop: 20}}>
          <Badge at={rec} color={GREEN} size={56}>
            In a log, not in the air
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. Reconciliation ----------
const Ledger: React.FC<{title: string; color: string; on: number; kind: string; val: React.ReactNode; hl: number; hlColor: string}> = ({title, color, on, kind, val, hl, hlColor}) => (
  <Pop at={on} from={title.startsWith('YOUR') ? 'left' : 'right'} style={{width: 420}}>
    <Frame label={title} color={color} height={290}>
      <IdChip size={34} />
      <div style={{marginTop: 18, borderRadius: 16, padding: '10px 16px', border: `4px solid ${hl > 0 ? hlColor : LINE}`, backgroundColor: hl > 0 ? `${hlColor}22` : 'transparent'}}>
        <Mono size={26} color={DIM}>
          {kind}
        </Mono>
        <Big size={50} color={hl > 0 ? hlColor : PALE}>
          {val}
        </Big>
      </div>
    </Frame>
  </Pop>
);
const Reconcile: React.FC = () => {
  const frame = useCurrentFrame();
  const logs = at('logs', 5);
  const match = at('मिलाते', 5);
  const deb = at('debit', 5);
  const cred = at('credit', 5);
  const yes = at('Credit', 5);
  const no = end('का।', 5) + 4;
  const back = at('वापस', 5);
  const rbi = at('RBI', 5);
  const wd = at('working', 5);
  const lineP = prog(frame, match, 14);
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="Reconciliation" at={at('reconciliation', 5)} color={() => GREEN} />
        </Big>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 30, position: 'relative'}}>
          <Ledger title="YOUR BANK" color={BLUE} on={logs} kind="DEBIT" val="₹500" hl={prog(frame, deb, 8)} hlColor={RED} />
          <Ledger title="SHOP'S BANK" color={BLUE} on={logs + 4} kind="CREDIT" val={frame >= yes ? '₹500 ?' : '?'} hl={prog(frame, cred, 8)} hlColor={AMBER} />
          {/* matching line between the two IDs */}
          <div style={{position: 'absolute', left: 222, top: 98, width: 256 * lineP, height: 8, backgroundColor: AMBER, borderRadius: 4, boxShadow: `0 0 16px ${AMBER}`, opacity: frame >= match ? 1 : 0}} />
          <div style={{position: 'absolute', left: 428, top: 30, opacity: prog(frame, at('ID', 5), 8)}}>
            <Big size={48} color={AMBER}>
              =
            </Big>
          </div>
        </div>
        <div style={{marginTop: 30, display: 'flex', flexDirection: 'column', gap: 22}}>
          <Pop at={yes} from="left">
            <div style={{borderLeft: `14px solid ${GREEN}`, backgroundColor: CARD, borderRadius: 22, padding: '20px 30px', boxShadow: `0 0 ${36 * bump(frame, yes + 4, 24)}px ${GREEN}55`}}>
              <Mono size={30} color={GREEN}>
                ✓ CREDIT FOUND
              </Mono>
              <Big size={56} style={{marginTop: 6}}>
                → Shop gets the ₹500
              </Big>
            </div>
          </Pop>
          <Pop at={no} from="right">
            <div style={{borderLeft: `14px solid ${RED}`, backgroundColor: CARD, borderRadius: 22, padding: '20px 30px', boxShadow: `0 0 ${36 * bump(frame, back, 24)}px ${RED}55`}}>
              <Mono size={30} color={RED}>
                ✗ NO CREDIT
              </Mono>
              <Big size={56} style={{marginTop: 6}}>
                → <span style={{color: frame >= back ? GREEN : '#fff'}}>₹500 back to you</span>
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{marginTop: 30}}>
          <Pop at={rbi}>
            <div style={{display: 'inline-block', backgroundColor: AMBER, borderRadius: 22, padding: '12px 28px', transform: `rotate(${wiggle(frame, rbi + 4, 3)}deg)`}}>
              <Mono size={28} color={INK}>
                RBI RULE
              </Mono>
              <Big size={46} color={INK} style={{whiteSpace: 'nowrap'}}>
                Auto-reversal by <span style={{textDecoration: frame >= wd ? 'underline' : undefined}}>next working day</span>
              </Big>
            </div>
          </Pop>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const trust = at('Trust', 6);
  const ver = at('verify', 6);
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 24}}>
        <RuleHead at={a} text="THE LESSON" />
        <div>
          <Pop at={at('chapter', 6)}>
            <Mono size={34} color={DIM}>
              IN DISTRIBUTED SYSTEMS…
            </Mono>
          </Pop>
          <Big size={60} style={{marginTop: 8}}>
            <Stagger text="Something will go wrong." at={at('distributed', 6)} gap={2} color={(w) => (w === 'wrong.' ? RED : undefined)} />
          </Big>
        </div>
        <RuleCard at={at('event', 6)} label="Every event" pick="write to a log" color={GREEN} pickSize={66} />
        <RuleCard at={at('request', 6)} label="Every request" pick="a unique ID" color={AMBER} from="right" pickSize={66} />
        <RuleCard at={at('check', 6)} label="Then" pick="verify (reconcile)" color={BLUE} pickSize={66} />
        <div style={{marginTop: 6, textAlign: 'center'}}>
          <Big size={78}>
            <Stagger text="Trust," at={trust} />
            <span style={{display: 'inline-block', opacity: prog(frame, ver, 8), transform: `scale(${0.8 + 0.2 * springAt(frame, ver)})`, color: GREEN}}>but verify.</span>
          </Big>
        </div>
      </div>
    </Segment>
  );
};

export const ReelCqUpiHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 13" cq="upi" glow={[AMBER, BLUE, RED, GREEN, GREEN, AMBER, AMBER]}>
    <Hook />
    <Chain />
    <Timeout />
    <Log />
    <Reconcile />
    <Takeaway />
    <R.Cta n={7} ask="Has your money ever got stuck like this?" />
  </R.Shell>
);
