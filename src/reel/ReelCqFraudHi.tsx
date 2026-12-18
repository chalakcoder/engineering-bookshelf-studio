import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-cq-fraud-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Stagger, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · DDIA Ch12 · How a bank flags card fraud in seconds: stream processing (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_FRAUD_FRAMES = R.FRAMES;

// ---------- Small event chip used on the streams ----------
const EVENTS: {amt: string; city: string}[] = [
  {amt: '₹450', city: 'DEL'},
  {amt: '₹120', city: 'MUM'},
  {amt: '₹2,300', city: 'BLR'},
  {amt: '₹80', city: 'DEL'},
  {amt: '₹999', city: 'PUN'},
  {amt: '₹60', city: 'CHN'},
];
const Chip: React.FC<{i: number; color?: string; ok?: boolean; w?: number}> = ({i, color = BLUE, ok, w = 150}) => {
  const e = EVENTS[i % EVENTS.length];
  return (
    <div style={{width: w, height: 92, boxSizing: 'border-box', borderRadius: 16, border: `4px solid ${color}`, backgroundColor: CARD, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff'}}>{e.amt}</div>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, color: DIM, letterSpacing: 2}}>{e.city}</div>
      {ok ? <div style={{position: 'absolute', right: -12, top: -14, width: 36, height: 36, borderRadius: 18, backgroundColor: GREEN, color: INK, fontSize: 24, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div> : null}
    </div>
  );
};

// ---------- 1. Hook: 2 am, Delhi card, Dubai payment, SMS in 2 seconds ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const night = at('रात');
  const delhi = at('Delhi');
  const sleep = at('सो');
  const dubai = at('Dubai');
  const amt = at('पचास');
  const pay = at('payment');
  const secs = at('seconds');
  const sms = at('SMS');
  const was = at('"Was');
  const q = at('Bank');
  const t = interpolate(frame, [pay, sms], [0, 2], clamp);
  const ring = frame >= sms ? wiggle(frame, sms, 7, 28) : 0;
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <div style={{display: 'flex', gap: 24}}>
          <Pop at={night} from="left" style={{flex: 1}}>
            <div style={{height: 220, boxSizing: 'border-box', borderRadius: 28, backgroundColor: '#0A0C14', border: `5px solid ${LINE}`, padding: '22px 28px'}}>
              <Mono size={28}>BEDROOM · NIGHT</Mono>
              <Big size={92} color={PALE} style={{marginTop: 10}}>
                2:00<span style={{fontSize: 52, color: DIM}}> am</span>
              </Big>
              <div style={{opacity: prog(frame, sleep, 10), marginTop: 4}}>
                <Big size={40} color={BLUE}>
                  😴 You're asleep
                </Big>
              </div>
            </div>
          </Pop>
          <Pop at={delhi} from="right" style={{flex: 1}}>
            <div style={{height: 220, boxSizing: 'border-box', borderRadius: 28, backgroundColor: CARD, border: `5px solid ${GREEN}`, padding: '22px 28px'}}>
              <Mono size={28}>YOUR CARD</Mono>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 12}}>
                <div style={{fontSize: 70}}>💳</div>
                <div>
                  <Big size={64}>Delhi</Big>
                  <Mono size={26} color={GREEN}>
                    XX12 · at home
                  </Mono>
                </div>
              </div>
            </div>
          </Pop>
        </div>
        <Pop at={dubai} style={{marginTop: 24}}>
          <div style={{borderRadius: 28, backgroundColor: CARD, border: `5px solid ${RED}`, padding: '20px 28px', display: 'flex', alignItems: 'center', boxShadow: `0 0 ${40 * bump(frame, pay, 24)}px ${RED}88`}}>
            <div style={{flex: 1}}>
              <Mono size={28} color={RED}>
                NEW PAYMENT ⚠
              </Mono>
              <Big size={72} style={{marginTop: 6}}>
                <span style={{opacity: prog(frame, amt, 8)}}>
                  ₹<Count to={50000} at={amt} len={18} />
                </span>
                <span style={{color: RED}}> · Dubai</span>
              </Big>
            </div>
            <div style={{opacity: prog(frame, secs, 8), textAlign: 'center', width: 170}}>
              <div style={{fontSize: 56}}>⏱</div>
              <Big size={48} color={frame >= sms ? AMBER : PALE}>
                {t.toFixed(1)} s
              </Big>
            </div>
          </div>
        </Pop>
        <Pop at={sms} style={{marginTop: 24}}>
          <div style={{borderRadius: 32, backgroundColor: '#242A3B', border: `5px solid ${AMBER}`, padding: '22px 30px', transform: `rotate(${ring * 0.4}deg)`, boxShadow: `0 0 ${40 * bump(frame, sms, 24)}px ${AMBER}88`}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <Mono size={28}>💬 SMS · YOUR BANK</Mono>
              <Mono size={26}>now</Mono>
            </div>
            <Big size={46} color={PALE} style={{marginTop: 12}}>
              ₹50,000 at Dubai, card XX12.
            </Big>
            <Big size={60} color={AMBER} style={{marginTop: 8, opacity: prog(frame, was, 8), transform: `scale(${1 + 0.08 * bump(frame, was, 14)})`, transformOrigin: 'left'}}>
              Was this you? Reply Y/N
            </Big>
            <div style={{marginTop: 14}}>
              <Badge at={was + 10} color={RED} size={40}>
                ⏸ Payment on hold
              </Badge>
            </div>
          </div>
        </Pop>
        <div style={{marginTop: 34}}>
          <Big size={74}>
            <Stagger text="How did the bank know so fast?" at={q} gap={3} color={(w) => (w === 'fast?' ? AMBER : undefined)} />
          </Big>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. Every swipe is an event ----------
const Field: React.FC<{on: number; k: string; v: string; color: string}> = ({on, k, v, color}) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={on} style={{flex: '1 1 46%'}}>
      <div style={{borderRadius: 18, backgroundColor: '#222838', padding: '12px 20px', border: `4px solid ${frame < on + 14 ? color : 'transparent'}`}}>
        <Mono size={26} color={color}>
          {k}
        </Mono>
        <Big size={48} style={{marginTop: 2}}>
          {v}
        </Big>
      </div>
    </Pop>
  );
};
const Events: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const swipe = at('swipe', 2);
  const upi = at('UPI', 2);
  const ev = at('event', 2);
  const evs = at('events', 2);
  const file = at('file', 2);
  const nope = at('नहीं', 2);
  const stream = at('stream', 2);
  const SP = 200;
  const LANE = 818;
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="Every swipe is an event" at={a + 4} color={(w) => (w === 'event' ? BLUE : undefined)} />
        </Big>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 26, height: 90}}>
          <Pop at={swipe} from="left">
            <div style={{borderRadius: 20, border: `4px solid ${PALE}`, padding: '10px 20px'}}>
              <Big size={42}>💳 Swipe</Big>
            </div>
          </Pop>
          <Pop at={upi} from="left">
            <div style={{borderRadius: 20, border: `4px solid ${PALE}`, padding: '10px 20px'}}>
              <Big size={42}>📱 UPI</Big>
            </div>
          </Pop>
          <Pop at={ev}>
            <Big size={46} color={BLUE}>
              = 1 event
            </Big>
          </Pop>
        </div>
        <Pop at={ev} style={{marginTop: 22}}>
          <Frame label="EVENT" color={BLUE} height={340} glow={bump(frame, ev, 24)}>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 16}}>
              <Field on={at('कौन', 2)} k="WHO" v="Card XX12" color={BLUE} />
              <Field on={at('कितना', 2)} k="HOW MUCH" v="₹450" color={GREEN} />
              <Field on={at('कहाँ', 2)} k="WHERE" v="Delhi" color={AMBER} />
              <Field on={at('कब', 2)} k="WHEN" v="21:58" color={RED} />
            </div>
          </Frame>
        </Pop>
        <Pop at={evs} style={{marginTop: 24}}>
          <Frame color={frame >= stream ? GREEN : LINE} height={170} glow={bump(frame, stream, 24)} style={{padding: '0 26px'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 80, height: 6, backgroundColor: LINE}} />
            {[...Array(6)].map((_, i) => {
              const x = ((frame - evs) * 5 + i * SP) % (SP * 6) - SP;
              return (
                <div key={i} style={{position: 'absolute', left: x, top: 34}}>
                  <Chip i={i} color={i % 2 ? BLUE : PALE} />
                </div>
              );
            })}
            <div style={{position: 'absolute', right: 16, top: 52, fontSize: 56, color: GREEN, opacity: prog(frame, stream, 8)}}>➜</div>
            <div style={{width: LANE}} />
          </Frame>
        </Pop>
        <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 26, height: 100}}>
          <Pop at={file}>
            <div style={{position: 'relative', fontSize: 60, opacity: frame >= nope ? 0.5 : 1}}>
              📁
              <div style={{position: 'absolute', left: -6, right: -6, top: 36, height: 8, backgroundColor: RED, borderRadius: 4, transform: `rotate(-30deg) scaleX(${prog(frame, nope, 8)})`}} />
            </div>
          </Pop>
          <Pop at={file}>
            <Mono size={30} color={frame >= nope ? RED : DIM}>
              {frame >= nope ? 'not piled in a file' : 'saved in a file?'}
            </Mono>
          </Pop>
        </div>
        <div style={{marginTop: 10}}>
          <Badge at={stream} color={GREEN} size={50}>
            A continuous stream of events
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 3. Batch is too late ----------
const Batch: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const night = at('रात', 3);
  const all = at('सारे', 3);
  const chk = at('check', 3);
  const batch = at('batch', 3);
  const fraud = at('fraud', 3);
  const morning = at('अगली', 3);
  const gone = at('पैसा', 3);
  const N = 8;
  const job = interpolate(frame, [chk, morning], [0, 1], clamp);
  const done = frame >= morning;
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={84}>
          <Stagger text="Batch is too late" at={a + 4} color={(w) => (w === 'late' ? RED : undefined)} />
        </Big>
        <Pop at={night} style={{marginTop: 28}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, borderRadius: 26, backgroundColor: '#0A0C14', border: `5px solid ${LINE}`, padding: '16px 26px'}}>
            <div style={{fontSize: 64}}>🌙</div>
            <div>
              <Mono size={28}>NIGHTLY BATCH</Mono>
              <Big size={60} color={PALE}>
                11:59 pm
              </Big>
            </div>
            <div style={{marginLeft: 'auto', opacity: prog(frame, batch, 8)}}>
              <Mono size={30} color={AMBER}>
                batch processing
              </Mono>
            </div>
          </div>
        </Pop>
        <Pop at={all} style={{marginTop: 24}}>
          <Frame label={`PILE OF THE DAY'S PAYMENTS`} color={AMBER} height={340} glow={bump(frame, chk, 24)}>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
              {[...Array(N)].map((_, i) => {
                const on = all + i * 3;
                const s = springAt(frame, on, 13);
                const fr = i === 6;
                return (
                  <div key={i} style={{opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * -50}px)`}}>
                    <Chip i={i} w={190} color={fr && frame >= fraud ? RED : i < N * job ? GREEN : LINE} />
                  </div>
                );
              })}
            </div>
            <div style={{marginTop: 18, height: 18, borderRadius: 9, backgroundColor: LINE, overflow: 'hidden', opacity: prog(frame, chk, 8)}}>
              <div style={{width: `${job * 100}%`, height: '100%', backgroundColor: done ? GREEN : AMBER}} />
            </div>
          </Frame>
        </Pop>
        <div style={{display: 'flex', gap: 24, marginTop: 24}}>
          <Pop at={fraud} from="left" style={{flex: 1}}>
            <div style={{height: 200, boxSizing: 'border-box', borderRadius: 24, backgroundColor: CARD, border: `5px solid ${RED}`, padding: '18px 24px'}}>
              <Mono size={26} color={RED}>
                FRAUD PAYMENT
              </Mono>
              <Big size={60} style={{marginTop: 6}}>
                2:00 am
              </Big>
              <Mono size={28} color={DIM} style={{marginTop: 6}}>
                ₹50,000 · Dubai
              </Mono>
            </div>
          </Pop>
          <Pop at={morning} from="right" style={{flex: 1}}>
            <div style={{height: 200, boxSizing: 'border-box', borderRadius: 24, backgroundColor: CARD, border: `5px solid ${AMBER}`, padding: '18px 24px'}}>
              <Mono size={26} color={AMBER}>
                BATCH RESULT
              </Mono>
              <Big size={46} style={{marginTop: 12, whiteSpace: 'nowrap'}}>
                ☀️ Next morning
              </Big>
              <Mono size={28} color={DIM} style={{marginTop: 6}}>
                "fraud found"
              </Mono>
            </div>
          </Pop>
        </div>
        <div style={{marginTop: 30, textAlign: 'center'}}>
          <Badge at={gone} color={RED} size={60}>
            ₹50,000 already gone 💸
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 4. Stream processing: check each event as it arrives ----------
const Stream: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const each = at('event', 4);
  const ms = at('milliseconds', 4);
  const rules = at('rules', 4);
  const r1 = at('पिछले', 4);
  const five = at('पाँच', 4);
  const r2 = at('आख़िरी', 4);
  const SP = 180;
  const BOX = 300; // checker x (left edge) inside lane
  const BOXW = 120;
  const WIN = 420; // 5-min window width, right of checker
  const win = prog(frame, five, 12);
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={84}>
          <Stagger text="Stream processing" at={a + 4} color={(w) => (w === 'Stream' ? GREEN : undefined)} />
        </Big>
        <Pop at={a + 10} style={{marginTop: 28}}>
          <Frame label="EVENTS → CHECK → DONE" color={GREEN} height={330} glow={bump(frame, each, 24)}>
            <div style={{position: 'relative', height: 230}}>
              <div style={{position: 'absolute', left: -26, right: -26, top: 120, height: 6, backgroundColor: LINE}} />
              {/* sliding 5-minute window: the recent events, right of the checker */}
              <div style={{position: 'absolute', left: BOX + BOXW + 4, top: 30, width: WIN * win, height: 190, borderRadius: 18, border: `4px dashed ${AMBER}`, backgroundColor: 'rgba(255,185,56,0.10)', opacity: win}} />
              <div style={{position: 'absolute', left: BOX + BOXW + 20, top: -6, opacity: win}}>
                <Mono size={24} color={AMBER}>
                  LAST 5 MIN
                </Mono>
              </div>
              {[...Array(6)].map((_, i) => {
                const x = ((frame - a) * 4 + i * SP) % (SP * 6) - 160;
                const passed = x > BOX;
                if (x > BOX - 150 && x < BOX + BOXW) return null; // inside the checker
                return (
                  <div key={i} style={{position: 'absolute', left: x, top: 74}}>
                    <Chip i={i} color={passed ? GREEN : BLUE} ok={passed} />
                  </div>
                );
              })}
              <div style={{position: 'absolute', left: BOX - 10, top: 46, width: BOXW + 20, height: 156, borderRadius: 20, backgroundColor: INK, border: `6px solid ${GREEN}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${20 + 14 * Math.sin(frame / 4)}px ${GREEN}66`}}>
                <div style={{fontSize: 52}}>🔍</div>
                <Mono size={22} color={GREEN}>
                  CHECK
                </Mono>
              </div>
            </div>
          </Frame>
        </Pop>
        <Pop at={ms} style={{marginTop: 24}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{fontSize: 64}}>⚡</div>
            <Big size={52} style={{whiteSpace: 'nowrap'}}>
              Each event checked in <span style={{color: GREEN}}>~5 ms</span>
            </Big>
          </div>
        </Pop>
        <Pop at={rules} style={{marginTop: 24}}>
          <Frame label="FRAUD RULES" color={BLUE} height={330}>
            {[
              {on: r1, q: 'Payments in last 5 min?', ans: '3', col: AMBER},
              {on: r2, q: 'Where was the last one?', ans: 'Delhi', col: GREEN},
            ].map((r) => (
              <Pop key={r.q} at={r.on} from="left" style={{marginTop: 14}}>
                <div style={{display: 'flex', alignItems: 'center', borderRadius: 18, backgroundColor: '#222838', padding: '18px 22px', border: `4px solid ${frame < r.on + 16 ? r.col : 'transparent'}`}}>
                  <Big size={44} style={{flex: 1}}>
                    {r.q}
                  </Big>
                  <div style={{opacity: prog(frame, r.on + 18, 8)}}>
                    <Big size={46} color={r.col}>
                      {r.ans}
                    </Big>
                  </div>
                </div>
              </Pop>
            ))}
          </Frame>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 5. The rule fires: impossible travel ----------
const Fire: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const delhi = at('Delhi', 5);
  const dubai = at('Dubai', 5);
  const fast = at('इतनी', 5);
  const reach = at('पहुँच', 5);
  const rule = at('Rule', 5);
  const fire = at('fire', 5);
  const hold = at('hold', 5);
  const sms = at('SMS', 5);
  const W = 828;
  const H = 330;
  const DX = 130;
  const DY = 150;
  const LX = 700;
  const LY = 80;
  const line = prog(frame, dubai, 16);
  const fired = frame >= fire;
  const pin = (x: number, y: number, on: number, col: string) => {
    const s = springAt(frame, on);
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <circle r={36} fill={col} opacity={0.25 + 0.15 * Math.sin(frame / 5)} />
        <circle r={16} fill={col} />
      </g>
    );
  };
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="10 minutes later…" at={a + 4} color={(w) => (w === 'later…' ? RED : undefined)} />
        </Big>
        <Pop at={a + 8} style={{marginTop: 24}}>
          <Frame label="WHERE WAS CARD XX12?" color={fired ? RED : BLUE} height={420} glow={bump(frame, fire, 24)}>
            <div style={{position: 'relative', width: W, height: H}}>
              <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
                <path d={`M ${LX} ${LY} Q ${(LX + DX) / 2} ${-20} ${DX} ${DY}`} fill="none" stroke={fired ? RED : AMBER} strokeWidth={7} strokeDasharray="18 12" strokeDashoffset={-frame * 2} strokeLinecap="round" opacity={line > 0 ? 1 : 0} clipPath="url(#fr-clip)" />
                <defs>
                  <clipPath id="fr-clip">
                    <rect x={DX - 40 + (LX - DX + 80) * (1 - line)} y={-40} width={W} height={H + 80} />
                  </clipPath>
                </defs>
                {pin(LX, LY, delhi, GREEN)}
                {pin(DX, DY, dubai, RED)}
              </svg>
              <div style={{position: 'absolute', left: LX - 140, top: LY + 44, width: 280, textAlign: 'center', opacity: prog(frame, delhi, 8)}}>
                <Big size={46}>Delhi</Big>
                <Mono size={30} color={GREEN}>
                  01:50
                </Mono>
              </div>
              <div style={{position: 'absolute', left: DX - 130, top: DY + 34, width: 260, textAlign: 'center', opacity: prog(frame, dubai, 8)}}>
                <Big size={46}>Dubai</Big>
                <Mono size={30} color={RED}>
                  02:00
                </Mono>
              </div>
              <div style={{position: 'absolute', left: 300, top: 170, opacity: prog(frame, fast, 10), transform: `translateY(${(1 - prog(frame, fast, 10)) * 20}px)`}}>
                <Big size={44} color={AMBER}>
                  10 min apart
                </Big>
                <Big size={44} color={AMBER}>
                  2,200 km
                </Big>
                <div style={{opacity: prog(frame, reach, 10), marginTop: 6}}>
                  <Mono size={28} color={PALE}>
                    ✈️ flight: ~3 hours
                  </Mono>
                </div>
              </div>
            </div>
          </Frame>
        </Pop>
        <Pop at={rule} style={{marginTop: 26}}>
          <div style={{borderRadius: 26, backgroundColor: fired ? 'rgba(255,138,128,0.16)' : CARD, border: `6px solid ${fired ? RED : LINE}`, padding: '20px 28px', display: 'flex', alignItems: 'center', gap: 20, boxShadow: `0 0 ${50 * bump(frame, fire, 26)}px ${RED}aa`, transform: `rotate(${wiggle(frame, fire, 3)}deg)`}}>
            <div style={{flex: 1}}>
              <Mono size={28} color={fired ? RED : DIM}>
                RULE
              </Mono>
              <Big size={64} color={fired ? RED : '#fff'}>
                Impossible travel
              </Big>
            </div>
            <div style={{fontSize: 80, opacity: fired ? 1 : 0.25, transform: `scale(${1 + 0.3 * bump(frame, fire, 14)})`}}>🚨</div>
          </div>
        </Pop>
        <div style={{display: 'flex', gap: 24, marginTop: 26}}>
          <Pop at={hold} from="left" style={{flex: 1}}>
            <div style={{height: 170, boxSizing: 'border-box', borderRadius: 24, backgroundColor: CARD, border: `5px solid ${AMBER}`, padding: '18px 24px'}}>
              <Mono size={26} color={AMBER}>
                ₹50,000 PAYMENT
              </Mono>
              <Big size={58} color={AMBER} style={{marginTop: 8}}>
                ⏸ HOLD
              </Big>
            </div>
          </Pop>
          <Pop at={sms} from="right" style={{flex: 1}}>
            <div style={{height: 170, boxSizing: 'border-box', borderRadius: 24, backgroundColor: CARD, border: `5px solid ${GREEN}`, padding: '18px 24px'}}>
              <Mono size={26} color={GREEN}>
                💬 "WAS THIS YOU?"
              </Mono>
              <Big size={58} color={GREEN} style={{marginTop: 8}}>
                SMS sent ✓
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
  const ddia = at('DDIA', 6);
  const now = at('जवाब', 6);
  const evs = at('Events', 6);
  const tw = at('time', 6);
  const SP = 120;
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 30}}>
        <RuleHead at={a + 2} text="THE LESSON" />
        <Pop at={ddia}>
          <Mono size={34} color={DIM}>
            📘 DDIA · Chapter 12
          </Mono>
        </Pop>
        <RuleCard at={now} label="Need the answer now?" pick="don't wait for data to pile up" color={AMBER} pickSize={44} />
        <RuleCard at={evs} label="Process each event" pick="as it arrives, in time windows" color={GREEN} from="right" pickSize={44} />
        <Pop at={tw}>
          <div style={{position: 'relative', height: 120, borderRadius: 22, border: `4px solid ${LINE}`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 58, height: 4, backgroundColor: LINE}} />
            {[...Array(9)].map((_, i) => {
              const x = ((frame - tw) * 3 + i * SP) % (SP * 9) - SP;
              return <div key={i} style={{position: 'absolute', left: x, top: 34, width: 80, height: 52, borderRadius: 12, backgroundColor: i % 3 === 0 ? GREEN : BLUE, opacity: 0.85}} />;
            })}
            {[0, 1, 2].map((k) => (
              <div key={k} style={{position: 'absolute', left: 20 + k * 290, top: 12, width: 260, height: 96, borderRadius: 16, border: `4px dashed ${AMBER}`, opacity: prog(frame, tw + k * 5, 8)}} />
            ))}
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

export const ReelCqFraudHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 12" cq="fraud" glow={[AMBER, BLUE, RED, GREEN, RED, AMBER, AMBER]}>
    <Hook />
    <Events />
    <Batch />
    <Stream />
    <Fire />
    <Takeaway />
    <R.Cta n={7} ask="Has your bank ever sent you an alert like this?" />
  </R.Shell>
);
