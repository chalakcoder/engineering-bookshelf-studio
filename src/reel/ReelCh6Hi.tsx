import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch6-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, DIM, Frame, GREEN, LINE, Mono, PALE, Pop, RED, RuleHead, Slot, Stagger, Step, bump, clamp, createReel, prog, wiggle} from './kit';

/** Reel · DDIA Ch6 · Your comment vanished on refresh: replication lag + read-your-writes (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REEL6_FRAMES = R.FRAMES;

const OLD = ['Nice shot! 📸', 'Where is this? 😍'];
const NEW = 'Great video! 🔥';

/** One comment row: avatar dot + text. */
const Comment: React.FC<{text: string; color?: string; size?: number; o?: number; dx?: number; mine?: boolean}> = ({text, color = PALE, size = 40, o = 1, dx = 0, mine}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, height: size * 2, opacity: o, transform: `translateX(${dx}px)`}}>
    <div style={{width: size * 1.1, height: size * 1.1, borderRadius: 999, backgroundColor: mine ? AMBER : LINE, flexShrink: 0}} />
    <div style={{fontFamily: 'inherit', fontWeight: 700, fontSize: size, color, whiteSpace: 'nowrap'}}>{text}</div>
  </div>
);

/** Dashed "missing" slot where a comment should be. */
const Missing: React.FC<{o: number; text?: string; size?: number}> = ({o, text = 'missing?', size = 40}) => (
  <div style={{height: size * 2 - 12, marginTop: 6, border: `4px dashed ${RED}`, borderRadius: 18, display: 'flex', alignItems: 'center', paddingLeft: 24, opacity: o}}>
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: size * 0.85, color: RED}}>{text}</div>
  </div>
);

// ---------- 1. Hook: the comment vanishes ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const post = at('post');
  const refresh = at('refresh');
  const gone = at('गायब');
  const spin = interpolate(frame, [refresh, refresh + 30], [0, 720], clamp);
  const flash = bump(frame, refresh + 18, 16);
  const fade = prog(frame, refresh + 22, 10);
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Pop at={at('Instagram')}>
          <Frame label="@riya · GOA TRIP" color={BLUE} height={540} glow={bump(frame, gone, 26)}>
            <div style={{height: 130, borderRadius: 18, background: `linear-gradient(180deg, #3D6FD8 0%, #7FC4E8 55%, #E9C98F 56%, #D9B070 100%)`, position: 'relative', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 40 + ((frame * 0.8) % 700), top: 14, fontSize: 50}}>☀️</div>
              <div style={{position: 'absolute', right: 40, bottom: 6, fontSize: 64}}>🏖</div>
            </div>
            <div style={{position: 'absolute', right: 26, top: 14, fontSize: 64, color: AMBER, transform: `rotate(${spin}deg)`, opacity: prog(frame, refresh - 6, 8)}}>⟳</div>
            <div style={{opacity: 1 - flash * 0.8}}>
              <Mono size={30} style={{marginTop: 12, marginBottom: 0}}>
                COMMENTS
              </Mono>
              {OLD.map((t) => (
                <Comment key={t} text={t} />
              ))}
              <div style={{position: 'relative', height: 92}}>
                <div style={{position: 'absolute', inset: 0, opacity: 1 - fade}}>
                  <Pop at={post}>
                    <div style={{backgroundColor: 'rgba(255,185,56,0.14)', borderRadius: 18, paddingLeft: 10}}>
                      <Comment text={NEW} color={AMBER} mine />
                    </div>
                  </Pop>
                </div>
                <div style={{position: 'absolute', inset: 0}}>
                  <Missing o={prog(frame, gone, 10)} text="your comment… gone?" />
                </div>
              </div>
            </div>
          </Frame>
        </Pop>
        <div style={{display: 'flex', gap: 24, marginTop: 34, height: 90}}>
          <Badge at={post} color={GREEN} size={50}>
            ✓ Posted
          </Badge>
          <Badge at={refresh} color={AMBER} size={50}>
            ⟳ Refresh
          </Badge>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 40, marginTop: 50}}>
          <Big size={130} style={{position: 'relative'}}>
            <Stagger text="Bug?" at={at('Bug')} />
            <div style={{position: 'absolute', left: 0, top: '52%', height: 12, borderRadius: 6, backgroundColor: RED, width: 300 * prog(frame, at('नहीं'), 10)}} />
          </Big>
          <Badge at={at('नहीं') + 4} color={RED} size={80}>
            No.
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- Leader / follower cards ----------
const Replica: React.FC<{role: 'LEADER' | 'FOLLOWER'; color: string; glow?: number; children?: React.ReactNode; badge?: React.ReactNode; height?: number}> = ({role, color, glow = 0, children, badge, height = 430}) => (
  <div style={{width: 390, position: 'relative'}}>
    <Frame color={color} height={height} glow={glow} style={{backgroundColor: CARD, padding: '20px 20px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10}}>
        <div style={{fontSize: 44}}>{role === 'LEADER' ? '👑' : '🗄'}</div>
        <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 600, color}}>{role}</div>
      </div>
      {children}
    </Frame>
    {badge ? <div style={{position: 'absolute', left: 0, right: 0, top: height + 16, display: 'flex', justifyContent: 'center'}}>{badge}</div> : null}
  </div>
);

/** Replication pipe between the two cards (x 390..490) with moving dots; `slow` makes it sluggish. */
const Pipe: React.FC<{from: number; color?: string; top?: number; carry?: number}> = ({from, color = BLUE, top = 200, carry = -1}) => {
  const frame = useCurrentFrame();
  const o = prog(frame, from, 10);
  return (
    <div style={{position: 'absolute', left: 390, top, width: 100, height: 60, opacity: o}}>
      <div style={{position: 'absolute', left: 6, right: 6, top: 27, height: 6, backgroundColor: LINE, borderRadius: 3}} />
      {[0, 1, 2].map((i) => {
        const x = ((frame - from) * 1.2 + i * 33) % 100;
        return <div key={i} style={{position: 'absolute', left: x - 8, top: 22, width: 16, height: 16, borderRadius: 8, backgroundColor: color, opacity: frame >= from ? 1 : 0}} />;
      })}
      {carry >= 0 ? <div style={{position: 'absolute', left: 50 * carry - 20, top: -36, fontSize: 52}}>💬</div> : null}
    </div>
  );
};

// ---------- 2. Leader and follower ----------
const Setup: React.FC = () => {
  const frame = useCurrentFrame();
  const writes = at('writes', 2);
  const send = at('followers', 2);
  const async = at('asynchronously', 2);
  const behind = at('पीछे', 2);
  const drop = frame >= writes ? ((frame - writes) % 40) / 40 : 0;
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={84}>
          <Stagger text="Many copies, one leader" at={at('copies', 2)} color={(w) => (w === 'leader' ? AMBER : undefined)} />
        </Big>
        <div style={{position: 'relative', height: 160, marginTop: 20}}>
          <Pop at={writes} style={{position: 'absolute', left: 60, top: 0}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <Big size={52} color={GREEN}>
                ALL WRITES
              </Big>
            </div>
          </Pop>
          <div style={{position: 'absolute', left: 180, top: 70, width: 8, height: 80, backgroundColor: GREEN, borderRadius: 4, opacity: prog(frame, writes, 10), transformOrigin: 'top', transform: `scaleY(${prog(frame, writes, 12)})`}} />
          {frame >= writes ? <div style={{position: 'absolute', left: 172, top: 70 + 70 * drop, width: 24, height: 24, borderRadius: 12, backgroundColor: GREEN}} /> : null}
        </div>
        <div style={{position: 'relative', display: 'flex', justifyContent: 'space-between'}}>
          <Pop at={at('leader', 2)}>
            <Replica role="LEADER" color={AMBER} glow={bump(frame, writes, 24)} height={420}>
              {OLD.map((t) => (
                <Comment key={t} text={t === OLD[0] ? 'Nice shot!' : 'Where is this?'} size={36} />
              ))}
              <Comment text="new write" size={36} color={GREEN} o={prog(frame, writes + 10, 10)} />
            </Replica>
          </Pop>
          <Pipe from={send} color={BLUE} top={190} />
          <Pop at={send - 6} from="right">
            <div style={{transform: `translateX(${18 * prog(frame, behind, 20)}px)`}}>
              <Replica role="FOLLOWER" color={BLUE} glow={bump(frame, behind, 24)} height={420}>
                {OLD.map((t) => (
                  <Comment key={t} text={t === OLD[0] ? 'Nice shot!' : 'Where is this?'} size={36} />
                ))}
                <Missing o={prog(frame, behind, 10)} text="not yet…" size={36} />
              </Replica>
            </div>
          </Pop>
        </div>
        <Slot height={170} style={{marginTop: 50}}>
          <Step from={send} until={async} tag="REPLICATION" text="Leader ships every change" color={AMBER} />
          <Step from={async} until={behind} tag="ASYNCHRONOUS" text="Leader doesn't wait for it" color={BLUE} />
          <Step from={behind} until={segTo(2)} tag="SO" text="The follower lags behind" color={RED} />
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. The vanishing comment ----------
const Vanish: React.FC = () => {
  const frame = useCurrentFrame();
  const wrote = at('लिख', 3);
  const refresh = at('Refresh', 3);
  const toFollower = at('follower', 3);
  const two = at('दो', 3);
  const none = at('नहीं!', 3);
  const lag = at('replication', 3);
  // the new comment crawls along the pipe and never quite arrives during this part
  const carry = frame >= wrote ? Math.min(0.75, (frame - wrote) / 360) : -1;
  const arrow = prog(frame, toFollower, 14);
  const pulse = frame >= toFollower ? ((frame - toFollower) % 30) / 30 : 0;
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={84}>
          Where did it <span style={{color: RED}}>go?</span>
        </Big>
        <div style={{position: 'relative', display: 'flex', justifyContent: 'space-between', marginTop: 40}}>
          <Replica role="LEADER" color={AMBER} glow={bump(frame, wrote, 24)} height={380}>
            <Comment text="Nice shot!" size={36} />
            <Comment text="Where is this?" size={36} />
            <Pop at={wrote}>
              <Comment text="Great video!" size={36} color={AMBER} mine />
            </Pop>
          </Replica>
          <Pipe from={segFrom(3)} color={BLUE} top={170} carry={carry} />
          <Replica role="FOLLOWER" color={frame >= none ? RED : BLUE} glow={bump(frame, toFollower, 24) + bump(frame, none, 30)} height={380}>
            <Comment text="Nice shot!" size={36} />
            <Comment text="Where is this?" size={36} />
            <div style={{transform: `rotate(${wiggle(frame, none, 3)}deg)`}}>
              <Missing o={prog(frame, none, 8)} text="✗ not here" size={36} />
            </div>
          </Replica>
        </div>
        <div style={{position: 'relative', height: 270}}>
          <div style={{position: 'absolute', left: 0, top: 30}}>
            <Badge at={two} color={RED} size={44}>
              ⏱ 2 s behind
            </Badge>
          </div>
          {/* read arrow from you up to the follower */}
          <div style={{position: 'absolute', left: 680, top: 10, width: 10, height: 120 * arrow, backgroundColor: BLUE, borderRadius: 5}} />
          {frame >= toFollower ? <div style={{position: 'absolute', left: 673, top: 130 - 120 * pulse, width: 24, height: 24, borderRadius: 12, backgroundColor: PALE}} /> : null}
          <div style={{position: 'absolute', left: 664, top: -6, fontSize: 40, color: BLUE, opacity: arrow}}>▲</div>
          <Pop at={refresh} style={{position: 'absolute', left: 470, top: 150}}>
            <div style={{backgroundColor: CARD, border: `4px solid ${BLUE}`, borderRadius: 999, padding: '10px 30px', display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap'}}>
              <span style={{fontSize: 44}}>📱</span>
              <Big size={44}>You: refresh</Big>
            </div>
          </Pop>
        </div>
        <Slot height={140} style={{marginTop: 20}}>
          <Step from={wrote} until={refresh} tag="WRITE" text="Your comment hits the leader" color={AMBER} />
          <Step from={refresh} until={lag} tag="READ" text="Refresh reads the follower" color={BLUE} />
          <div style={{position: 'absolute', left: 0, top: 0}}>
            <Badge at={lag} color={AMBER} size={62}>
              🐢 Replication lag
            </Badge>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 4. Read-your-writes ----------
const Countdown: React.FC<{at: number}> = ({at: a}) => {
  const frame = useCurrentFrame();
  const left = Math.max(0, 60 - Math.floor(Math.max(0, frame - a) / 6));
  return <span style={{fontFamily: MONO, color: GREEN}}>{`0:${String(left).padStart(2, '0')}`}</span>;
};
const Fix: React.FC = () => {
  const frame = useCurrentFrame();
  const ryw = at('read-your-writes', 4);
  const own = at('data', 4);
  const lead = at('leader', 4);
  const minute = at('minute', 4);
  const route = prog(frame, lead, 14);
  const flow = frame >= lead ? ((frame - lead) % 24) / 24 : 0;
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Pop at={segFrom(4)}>
          <Mono color={GREEN}>THE FIX</Mono>
        </Pop>
        <Big size={92} color={AMBER} style={{marginTop: 6}}>
          <Stagger text="Read-your-writes" at={ryw} gap={4} />
        </Big>
        {/* routing diagram: your reads go to the leader */}
        <div style={{position: 'relative', height: 300, marginTop: 30}}>
          <Pop at={own} style={{position: 'absolute', left: 0, top: 100}}>
            <div style={{backgroundColor: CARD, border: `4px solid ${GREEN}`, borderRadius: 999, padding: '12px 28px'}}>
              <Big size={46}>📱 You</Big>
            </div>
          </Pop>
          <div style={{position: 'absolute', left: 240, top: 50, width: 260 * route, height: 8, backgroundColor: GREEN, borderRadius: 4, transformOrigin: 'left', transform: 'rotate(-12deg)'}} />
          {frame >= lead ? <div style={{position: 'absolute', left: 240 + 240 * flow, top: 44 - 54 * flow, width: 22, height: 22, borderRadius: 11, backgroundColor: GREEN}} /> : null}
          <div style={{position: 'absolute', left: 240, top: 210, width: 260, height: 8, backgroundColor: LINE, borderRadius: 4, transformOrigin: 'left', transform: 'rotate(12deg)', opacity: 0.6 * prog(frame, own, 10)}} />
          <Pop at={segFrom(4)} style={{position: 'absolute', left: 520, top: 0}}>
            <div style={{width: 360, boxSizing: 'border-box', border: `5px solid ${AMBER}`, borderRadius: 22, padding: '14px 22px', backgroundColor: CARD, boxShadow: `0 0 ${40 * route}px ${AMBER}66`}}>
              <Big size={44} color={AMBER}>
                👑 LEADER
              </Big>
              <div style={{fontFamily: MONO, fontSize: 30, color: GREEN, opacity: route}}>✓ Great video!</div>
            </div>
          </Pop>
          <Pop at={segFrom(4)} style={{position: 'absolute', left: 520, top: 190}}>
            <div style={{width: 360, boxSizing: 'border-box', border: `5px solid ${LINE}`, borderRadius: 22, padding: '14px 22px', opacity: 1 - 0.45 * route}}>
              <Big size={44} color={DIM}>
                🗄 FOLLOWER
              </Big>
              <div style={{fontFamily: MONO, fontSize: 30, color: DIM}}>others read here</div>
            </div>
          </Pop>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 26, marginTop: 34}}>
          <Pop at={own} from="left">
            <div style={{borderLeft: `14px solid ${GREEN}`, backgroundColor: CARD, borderRadius: 24, padding: '22px 30px', boxShadow: `0 0 ${36 * bump(frame, lead, 26)}px ${GREEN}55`}}>
              <Big size={50}>Your profile, your comments</Big>
              <Big size={58} color={GREEN} style={{marginTop: 6}}>
                → read from leader
              </Big>
            </div>
          </Pop>
          <Pop at={minute} from="right">
            <div style={{borderLeft: `14px solid ${AMBER}`, backgroundColor: CARD, borderRadius: 24, padding: '22px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div>
                <Big size={50}>Just wrote something?</Big>
                <Big size={58} color={AMBER} style={{marginTop: 6}}>
                  → leader for 1 min
                </Big>
              </div>
              <Big size={56}>
                <Countdown at={minute} />
              </Big>
            </div>
          </Pop>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. Takeaway ----------
const LagMeter: React.FC<{at: number}> = ({at: a}) => {
  const frame = useCurrentFrame();
  const v = 0.3 + 1.7 * (0.5 + 0.5 * Math.sin((frame - a) / 9) * Math.cos((frame - a) / 23));
  const o = prog(frame, a - 30, 12);
  return (
    <div style={{marginTop: 40, opacity: o, display: 'flex', alignItems: 'center', gap: 22}}>
      <Mono size={32} color={BLUE} style={{width: 270, whiteSpace: 'nowrap'}}>
        FOLLOWER LAG
      </Mono>
      <div style={{width: 400, height: 44, borderRadius: 12, backgroundColor: CARD, overflow: 'hidden'}}>
        <div style={{width: 400 * (v / 2), height: '100%', backgroundColor: BLUE, borderRadius: 12}} />
      </div>
      <Big size={48} font={MONO} color={BLUE}>
        {v.toFixed(1)}s
      </Big>
    </div>
  );
};
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const show = at('दिखना', 5);
  const glow = frame >= show ? 0.6 + 0.4 * Math.sin((frame - show) / 6) : 0;
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <RuleHead at={segFrom(5)} text="TAKEAWAY" />
        <LagMeter at={at('पीछे', 5)} />
        <Big size={100} style={{marginTop: 50}}>
          <Stagger text="Replicas may lag." at={at('replica', 5)} color={(w) => (w === 'lag.' ? BLUE : undefined)} />
        </Big>
        <Big size={100} style={{marginTop: 36}}>
          <Stagger text="Your own writes must never vanish." at={at('लेकिन', 5)} color={(w) => (w === 'never' || w === 'vanish.' ? GREEN : undefined)} />
        </Big>
        <Pop at={at('अपना', 5)} style={{marginTop: 70}}>
          <div style={{backgroundColor: CARD, border: `5px solid ${GREEN}`, borderRadius: 26, padding: '14px 28px', boxShadow: `0 0 ${50 * glow}px ${GREEN}77`}}>
            <Comment text="Great video! 🔥" color={AMBER} size={58} mine />
            <Mono color={GREEN} size={34}>
              ✓ STILL THERE AFTER REFRESH
            </Mono>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

export const ReelCh6Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 6" glow={[RED, AMBER, RED, GREEN, GREEN, AMBER]}>
    <Hook />
    <Setup />
    <Vanish />
    <Fix />
    <Takeaway />
    <R.Cta />
  </R.Shell>
);

