import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-cq-reply-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, DIM, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Stagger, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · DDIA Ch9 · No reply: unreliable networks, timeouts and acks (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_REPLY_FRAMES = R.FRAMES;

const TICK_GREY = '#9AA3B8';
const TICK_BLUE = '#4FC3FF';

/** Generic delivery ticks: 0 none, 1 single grey, 2 double grey, 3 double blue. */
const Ticks: React.FC<{n: number; size?: number}> = ({n, size = 34}) => {
  if (n <= 0) return null;
  const c = n >= 3 ? TICK_BLUE : TICK_GREY;
  const w = n >= 2 ? 34 : 26;
  return (
    <svg width={(size * w) / 26} height={size} viewBox={`0 0 ${w} 26`} style={{display: 'inline-block', verticalAlign: 'middle'}}>
      <path d="M2 14 L9 21 L23 5" fill="none" stroke={c} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
      {n >= 2 ? <path d="M15 19 L17 21 L31 5" fill="none" stroke={c} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </svg>
  );
};

/** Outgoing chat bubble. */
const Bubble: React.FC<{text: string; time: string; ticks: number; size?: number}> = ({text, time, ticks, size = 56}) => (
  <div style={{backgroundColor: '#2B4A8C', borderRadius: '30px 30px 8px 30px', padding: '18px 28px 12px', display: 'inline-block'}}>
    <Big size={size}>{text}</Big>
    <div style={{display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 16, marginTop: 6}}>
      <span style={{fontFamily: MONO, fontSize: 28, color: '#C8D2F0'}}>{time}</span>
      <Ticks n={ticks} />
    </div>
  </div>
);

/** Small server box. */
const Server: React.FC<{name: string; color: string; w?: number; h?: number; icon?: string; glow?: number; tilt?: number; size?: number}> = ({name, color, w = 220, h = 200, icon = '🖥️', glow = 0, tilt = 0, size = 80}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', borderRadius: 26, border: `5px solid ${color}`, backgroundColor: CARD, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${40 * glow}px ${color}88`, transform: `rotate(${tilt}deg)`}}>
    <div style={{fontSize: size, lineHeight: 1}}>{icon}</div>
    <div style={{fontFamily: MONO, fontSize: size * 0.42, fontWeight: 600, color, marginTop: 8}}>{name}</div>
  </div>
);

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const movie = at('movie');
  const ten = at('दस');
  const reply = at('reply');
  const mins = Math.round(interpolate(frame, [ten, ten + 36], [2, 12], clamp));
  const ticking = frame >= ten && frame < ten + 36;
  const cant = at('बता');
  const srv = at('servers');
  const thoughts: [string, string, number][] = [
    ['Ignoring me?', '😒', at('ignore')],
    ['Phone dead?', '🪫', at('phone')],
    ['Bad network?', '📶', at('network')],
  ];
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Pop at={at('message')}>
          <div style={{height: 470, borderRadius: 36, border: `5px solid ${LINE}`, backgroundColor: '#141926', overflow: 'hidden', position: 'relative'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '18px 28px', backgroundColor: CARD, borderBottom: `3px solid ${LINE}`}}>
              <div style={{width: 70, height: 70, borderRadius: 35, backgroundColor: LINE, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42}}>🙂</div>
              <div style={{flex: 1}}>
                <Big size={44}>Friend</Big>
                <Mono size={26}>last seen today at 6:40 pm</Mono>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 10, transform: `scale(${1 + 0.2 * bump(frame, ten + 36, 14)})`}}>
                <span style={{fontSize: 46, transform: `rotate(${ticking ? (frame % 6) * 60 : 0}deg)`, display: 'inline-block'}}>🕖</span>
                <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 46, color: frame >= ten ? AMBER : PALE}}>7:{String(mins).padStart(2, '0')}</span>
              </div>
            </div>
            <div style={{padding: '40px 30px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
              <Pop at={movie} from="right">
                <Bubble text="Movie tonight? 🍿" time="7:02 pm" ticks={2} size={60} />
              </Pop>
              <div style={{alignSelf: 'flex-start', marginTop: 50}}>
                <Pop at={reply}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 18, border: `4px dashed ${DIM}`, borderRadius: 26, padding: '16px 28px'}}>
                    <span style={{fontSize: 48, opacity: 0.4 + 0.6 * Math.abs(Math.sin(frame / 10))}}>…</span>
                    <Big size={46} color={DIM}>
                      10 min. No reply.
                    </Big>
                  </div>
                </Pop>
              </div>
            </div>
          </div>
        </Pop>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 34, height: 190}}>
          {thoughts.map(([t, e, a], i) => (
            <Pop key={i} at={a}>
              <div style={{width: 280, height: 180, boxSizing: 'border-box', borderRadius: 90, backgroundColor: PALE, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `rotate(${wiggle(frame, a + 4, 5)}deg)`, opacity: frame >= cant ? 0.55 : 1}}>
                <div style={{fontSize: 60, lineHeight: 1}}>{e}</div>
                <Big size={38} color={INK} style={{marginTop: 8}}>
                  {t}
                </Big>
              </div>
            </Pop>
          ))}
        </div>
        <div style={{position: 'relative', height: 260, marginTop: 30}}>
          {frame < srv ? (
            <Pop at={cant} style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center'}}>
              <Big size={84}>
                You <span style={{color: AMBER}}>can't tell</span> 🤷
              </Big>
            </Pop>
          ) : (
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
              <Pop at={srv}>
                <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
                  <Server name="A" color={BLUE} w={170} h={140} size={56} />
                  <Big size={80} color={AMBER} style={{transform: `scale(${1 + 0.3 * bump(frame, srv + 8, 16)})`}}>
                    ? ? ?
                  </Big>
                  <Server name="B" color={BLUE} w={170} h={140} size={56} />
                </div>
              </Pop>
              <Pop at={srv + 8} style={{marginTop: 18}}>
                <Big size={64}>
                  Servers <span style={{color: AMBER}}>can't tell</span> either
                </Big>
              </Pop>
            </div>
          )}
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. Four possibilities ----------
type Fault = 'req' | 'crash' | 'slow' | 'reply';
const CASES: [Fault, string, string][] = [
  ['req', 'Request lost', RED],
  ['crash', 'Server crashed', RED],
  ['slow', 'Alive but slow', AMBER],
  ['reply', 'Reply lost', RED],
];

/** Tiny A ⇄ B diagram showing where it went wrong. */
const Mini: React.FC<{fault: Fault; a: number}> = ({fault, a}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, a, 20);
  const box = (name: string, color: string, icon?: string) => (
    <div style={{width: 92, height: 92, borderRadius: 18, border: `4px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: icon ? 50 : 40, color, backgroundColor: INK}}>{icon ?? name}</div>
  );
  const bColor = fault === 'crash' ? RED : fault === 'slow' ? AMBER : PALE;
  const bIcon = fault === 'crash' ? '💥' : fault === 'slow' ? '🐢' : undefined;
  const xAt = fault === 'req' ? 0.5 : fault === 'reply' ? 0.5 : 1;
  const dir = fault === 'reply' ? -1 : 1;
  // packet travels from its sender toward the receiver; lost ones stop halfway.
  const travel = Math.min(p, fault === 'slow' ? 0.35 : xAt);
  const left = dir === 1 ? travel : 1 - travel;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 0, marginTop: 14}}>
      {box('A', BLUE)}
      <div style={{position: 'relative', flex: 1, height: 92}}>
        <div style={{position: 'absolute', left: 6, right: 6, top: 44, height: 4, backgroundColor: LINE}} />
        <div style={{position: 'absolute', left: `calc(${left * 100}% - 18px)`, top: 30, width: 36, height: 32, borderRadius: 8, backgroundColor: fault === 'reply' ? GREEN : BLUE, opacity: fault === 'req' || fault === 'reply' ? 1 - prog(frame, a + 22, 8) : 1}} />
        {(fault === 'req' || fault === 'reply') && frame >= a + 20 ? (
          <div style={{position: 'absolute', left: 'calc(50% - 24px)', top: 14, fontSize: 56, fontWeight: 900, color: RED, lineHeight: 1, transform: `scale(${springAt(frame, a + 20)})`}}>✕</div>
        ) : null}
      </div>
      {box('B', bColor, bIcon)}
    </div>
  );
};

const Four: React.FC = () => {
  const frame = useCurrentFrame();
  const s = segFrom(2);
  const req = at('request', 2);
  const nope = at('नहीं', 2);
  const four = at('चार', 2);
  const anchors = [at('Request', 2), at('crash', 2), at('ज़िंदा', 2), at('उसने', 2)];
  const pkt = prog(frame, req, 24);
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Pop at={s}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <Server name="Server A" color={BLUE} w={260} h={190} size={70} />
            <div style={{position: 'relative', flex: 1, height: 190}}>
              <div style={{position: 'absolute', left: 20, right: 20, top: 93, height: 5, backgroundColor: LINE}} />
              {frame >= req ? (
                <div style={{position: 'absolute', left: `calc(${10 + pkt * 55}% )`, top: 70, backgroundColor: BLUE, color: INK, borderRadius: 12, padding: '6px 14px', fontFamily: MONO, fontWeight: 700, fontSize: 30, opacity: 1 - prog(frame, req + 30, 10)}}>req</div>
              ) : null}
              <Pop at={nope} style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}>
                <Mono size={30} color={AMBER}>
                  … no reply
                </Mono>
              </Pop>
            </div>
            <Server name="Server B" color={PALE} w={260} h={190} size={70} icon="❔" />
          </div>
        </Pop>
        <Pop at={four} style={{marginTop: 36}}>
          <Big size={70}>
            <span style={{color: AMBER}}>4</span> possible reasons
          </Big>
        </Pop>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 30}}>
          {CASES.map(([f, label, c], i) => (
            <Pop key={f} at={anchors[i]} from={i % 2 ? 'right' : 'left'}>
              <div style={{height: 250, boxSizing: 'border-box', borderRadius: 26, backgroundColor: CARD, border: `4px solid ${c}`, padding: '20px 24px', boxShadow: `0 0 ${36 * bump(frame, anchors[i] + 4, 22)}px ${c}77`}}>
                <Mono size={28} color={c}>
                  CASE {i + 1}
                </Mono>
                <Big size={48} style={{marginTop: 4}}>
                  {label}
                </Big>
                <Mini fault={f} a={anchors[i] + 4} />
              </div>
            </Pop>
          ))}
        </div>
      </div>
    </Segment>
  );
};

// ---------- 3. Silence looks the same ----------
const Silence: React.FC = () => {
  const frame = useCurrentFrame();
  const s = segFrom(3);
  const all = at('चारों', 3);
  const same = at('एक', 3);
  const quiet = at('सन्नाटा', 3);
  const net = at('Network', 3);
  const when = at('कब', 3);
  const ifAt = at('भी', 3);
  const merge = prog(frame, same, 22);
  const positions = [
    [0, 0],
    [450, 0],
    [0, 130],
    [450, 130],
  ];
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Pop at={s}>
          <Mono size={34} color={BLUE}>
            WHAT SERVER A SEES
          </Mono>
        </Pop>
        <div style={{position: 'relative', height: 260, marginTop: 24}}>
          {CASES.map(([f, label, c], i) => {
            const [x, y] = positions[i];
            const tx = interpolate(merge, [0, 1], [x, 225]);
            const ty = interpolate(merge, [0, 1], [y, 65]);
            const o = Math.min(prog(frame, s + i * 3, 8), 1 - prog(frame, quiet - 6, 10));
            return (
              <div key={f} style={{position: 'absolute', left: tx, top: ty, width: 430, height: 110, boxSizing: 'border-box', borderRadius: 22, border: `4px solid ${c}`, backgroundColor: CARD, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, transform: `scale(${1 + 0.06 * bump(frame, all + i * 4, 12)})`}}>
                <Big size={44}>{label}</Big>
              </div>
            );
          })}
          <Pop at={quiet - 4} style={{position: 'absolute', left: 90, right: 90, top: 10}}>
            <div style={{height: 220, borderRadius: 30, border: `5px dashed ${DIM}`, backgroundColor: '#141926', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <Big size={90} color={DIM}>
                <span style={{opacity: 0.3 + 0.7 * Math.abs(Math.sin(frame / 12))}}>…</span>
              </Big>
              <Big size={62} color={PALE}>
                no response
              </Big>
            </div>
          </Pop>
        </div>
        <Pop at={same} style={{marginTop: 30, textAlign: 'center'}}>
          <Big size={64}>
            All 4 look <span style={{color: RED}}>identical</span>
          </Big>
        </Pop>
        <Pop at={net} style={{marginTop: 70}}>
          <div style={{borderLeft: `14px solid ${AMBER}`, backgroundColor: CARD, borderRadius: 24, padding: '26px 34px'}}>
            <Mono size={30} color={AMBER}>
              🌐 THE NETWORK MAKES NO PROMISES
            </Mono>
            <div style={{display: 'flex', gap: 40, marginTop: 18}}>
              <Pop at={when}>
                <Big size={56}>
                  <span style={{color: RED}}>✕</span> When?
                </Big>
              </Pop>
              <Pop at={ifAt}>
                <Big size={56}>
                  <span style={{color: RED}}>✕</span> Even if?
                </Big>
              </Pop>
            </div>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 4. The timeout ----------
const Timeout: React.FC = () => {
  const frame = useCurrentFrame();
  const t0 = segFrom(4) + 4;
  const secs = at('seconds', 4);
  const dead = at('dead', 4);
  const howLong = at('कितना', 4);
  const short = at('छोटा', 4);
  const slow = at('धीमे', 4);
  const fail = at('failover', 4);
  const long = at('लंबा', 4);
  const users = at('users', 4);
  const elapsed = interpolate(frame, [secs, dead], [0, 3], clamp);
  // knob: centre → left on "too short" → right on "too long"
  const k = frame < long ? interpolate(prog(frame, short, 18), [0, 1], [0.5, 0.08]) : interpolate(prog(frame, long, 22), [0, 1], [0.08, 0.92]);
  const knobColor = frame >= long ? AMBER : frame >= short ? RED : PALE;
  const waitDots = '.'.repeat(1 + (Math.floor(frame / 8) % 3));
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={100} color={AMBER}>
          <Stagger text="Timeout ⏱" at={t0} />
        </Big>
        <Pop at={secs} style={{marginTop: 24}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24, backgroundColor: CARD, borderRadius: 24, padding: '18px 28px'}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 64, color: frame >= dead ? RED : PALE, width: 190}}>{elapsed.toFixed(1)}s</div>
            <div>
              <Big size={46}>No reply in 3 s →</Big>
              <Big size={46} color={RED} style={{opacity: prog(frame, dead, 8)}}>
                assume it's dead 💀
              </Big>
            </div>
          </div>
        </Pop>
        <Pop at={howLong} style={{marginTop: 50}}>
          <Mono size={34} color={PALE}>
            HOW LONG?
          </Mono>
          <div style={{position: 'relative', height: 90, marginTop: 10}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 33, height: 24, borderRadius: 12, background: `linear-gradient(90deg, ${RED}, ${GREEN} 50%, ${AMBER})`, opacity: 0.8}} />
            <div style={{position: 'absolute', left: `calc(${k * 100}% - 40px)`, top: 5, width: 80, height: 80, borderRadius: 40, backgroundColor: knobColor, border: `6px solid ${INK}`, boxShadow: `0 0 24px ${knobColor}aa`}} />
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 30, color: DIM, marginTop: 4}}>
            <span>short</span>
            <span>long</span>
          </div>
        </Pop>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 40}}>
          <Pop at={short} from="left">
            <div style={{width: 430, height: 350, boxSizing: 'border-box', borderRadius: 26, border: `5px solid ${RED}`, backgroundColor: CARD, padding: '22px 26px'}}>
              <Big size={54} color={RED}>
                Too short
              </Big>
              <Pop at={slow} style={{marginTop: 16}}>
                <Big size={40}>🐢 Slow but alive server…</Big>
                <Big size={40} color={RED} style={{marginTop: 6}}>
                  declared dead
                </Big>
              </Pop>
              <Pop at={fail} style={{marginTop: 20}}>
                <div style={{display: 'inline-block', backgroundColor: RED, borderRadius: 16, padding: '8px 18px', transform: `rotate(${wiggle(frame, fail + 4, 4)}deg)`}}>
                  <Big size={38} color={INK}>
                    Needless failover
                  </Big>
                </div>
              </Pop>
            </div>
          </Pop>
          <Pop at={long} from="right">
            <div style={{width: 430, height: 350, boxSizing: 'border-box', borderRadius: 26, border: `5px solid ${AMBER}`, backgroundColor: CARD, padding: '22px 26px'}}>
              <Big size={54} color={AMBER}>
                Too long
              </Big>
              <Pop at={users} style={{marginTop: 16}}>
                <div style={{fontSize: 70, lineHeight: 1}}>⏳ 🙍 🙍</div>
                <Big size={40} style={{marginTop: 14}}>
                  Users wait
                </Big>
                <Big size={40} color={AMBER}>
                  and wait{waitDots}
                </Big>
              </Pop>
            </div>
          </Pop>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. Ticks are evidence ----------
const Evidence: React.FC = () => {
  const frame = useCurrentFrame();
  const s = segFrom(5);
  const one = at('tick:', 5);
  const two = at('ticks:', 5);
  const blue = at('Blue', 5);
  const ack = at('acknowledgement', 5);
  const n = frame >= blue ? 3 : frame >= two ? 2 : frame >= one ? 1 : 0;
  const rows: [number, number, string, string][] = [
    [1, one, 'Reached the server', '🖥️'],
    [2, two, 'Reached their phone', '📱'],
    [3, blue, 'Read', '👀'],
  ];
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={88}>
          <Stagger text="Ticks = evidence" at={at('ticks', 5)} color={(w) => (w === 'evidence' ? GREEN : undefined)} />
        </Big>
        <Pop at={s + 6} style={{marginTop: 30, display: 'flex', justifyContent: 'flex-end'}}>
          <div style={{transform: `scale(${1 + 0.05 * (bump(frame, one, 12) + bump(frame, two, 12) + bump(frame, blue, 12))})`, transformOrigin: 'right center'}}>
            <Bubble text="Movie tonight? 🍿" time="7:02 pm" ticks={n} size={58} />
          </div>
        </Pop>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 40}}>
          {rows.map(([t, a, label, icon]) => (
            <Pop key={t} at={a} from="left">
              <div style={{display: 'flex', alignItems: 'center', gap: 26, backgroundColor: CARD, borderRadius: 24, padding: '20px 28px', borderLeft: `12px solid ${t === 3 ? TICK_BLUE : TICK_GREY}`, boxShadow: `0 0 ${30 * bump(frame, a + 4, 20)}px ${TICK_BLUE}55`}}>
                <div style={{width: 110, textAlign: 'center'}}>
                  <Ticks n={t} size={52} />
                </div>
                <Big size={46} style={{flex: 1}}>
                  {label}
                </Big>
                <div style={{fontSize: 56}}>{icon}</div>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: GREEN, border: `3px solid ${GREEN}`, borderRadius: 12, padding: '4px 10px', opacity: prog(frame, ack + t * 4, 8)}}>ACK</div>
              </div>
            </Pop>
          ))}
        </div>
        <div style={{marginTop: 50}}>
          <Badge at={at('ताकि', 5)} color={GREEN} size={56}>
            Acks replace guessing ✓
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const Takeaway: React.FC = () => (
  <Segment n={6}>
    <div style={{position: 'absolute', left: 80, top: 290, width: 880, display: 'flex', flexDirection: 'column', gap: 40}}>
      <RuleHead at={at('chapter', 6)} text="CHAPTER 9 SAYS" />
      <Big size={64} color={PALE}>
        <Stagger text="In distributed systems…" at={at('distributed', 6)} />
      </Big>
      <RuleCard at={at('पक्का', 6)} label="You can't know" pick="what happened over there" color={RED} pickSize={54} />
      <RuleCard at={at('इसलिए', 6)} label="So" pick="use acks + sensible timeouts" color={GREEN} pickSize={54} />
      <RuleCard at={at('हमेशा', 6)} label="Assume" pick="anything can fail" color={AMBER} pickSize={54} />
    </div>
  </Segment>
);

export const ReelCqReplyHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 9" cq="reply" glow={[AMBER, BLUE, RED, AMBER, GREEN, GREEN, AMBER]}>
    <Hook />
    <Four />
    <Silence />
    <Timeout />
    <Evidence />
    <Takeaway />
    <R.Cta n={7} ask="How long do you wait for a reply?" />
  </R.Shell>
);

