import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch12-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Reel · DDIA Ch12 · The fake Diwali outage: event time vs processing time (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REEL12_FRAMES = R.FRAMES;

// ---------- Orders-per-minute chart (shared by hook, processing time, event time) ----------
const MINS = ['9:00', '9:01', '9:02', '9:03'];
const CH = 300;
const BW = 150;
const BG = 56;
const barH = (v: number) => (CH - 80) * (v / 2400);
const Chart: React.FC<{vals: number[]; cols: string[]; grow: number[]; flat?: number; arrow?: number}> = ({vals, cols, grow, flat = 0, arrow = 0}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'relative', height: CH + 70, width: 4 * BW + 3 * BG}}>
      {vals.map((v, i) => {
        const g = springAt(frame, grow[i], 13);
        const h = barH(v) * g;
        const zero = v < 30;
        return (
          <div key={i} style={{position: 'absolute', left: i * (BW + BG), top: 0, width: BW, height: CH}}>
            {zero ? (
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: barH(1200), border: `5px dashed ${RED}`, borderRadius: 14, opacity: Math.min(1, g * 1.5), boxSizing: 'border-box'}} />
            ) : (
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h, backgroundColor: cols[i], borderRadius: '14px 14px 4px 4px'}} />
            )}
            <div style={{position: 'absolute', left: -20, right: -20, bottom: (zero ? barH(1200) * 0.5 - 30 : h) + 8, textAlign: 'center', opacity: Math.min(1, g * 1.5)}}>
              <Big size={zero ? 64 : 44} color={zero ? RED : cols[i]}>
                {Math.round(v).toLocaleString('en-IN')}
              </Big>
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: CH + 14, textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 600, color: PALE}}>{MINS[i]}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: CH, height: 4, backgroundColor: LINE}} />
      {flat > 0 ? (
        <svg width={4 * BW + 3 * BG} height={CH} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={0} x2={(4 * BW + 3 * BG) * flat} y1={CH - barH(1200) - 70} y2={CH - barH(1200) - 70} stroke={GREEN} strokeWidth={8} strokeDasharray="22 14" strokeDashoffset={-frame * 2} strokeLinecap="round" />
        </svg>
      ) : null}
      {arrow > 0 ? (
        <div style={{position: 'absolute', left: BW + BG - 20, width: BW + 40, textAlign: 'center', top: CH - barH(1200) - 64, opacity: arrow, transform: `translateY(${(1 - arrow) * 30 + Math.sin(frame / 5) * 6}px)`}}>
          <Big size={38} color={AMBER}>
            backlog ↗
          </Big>
        </div>
      ) : null}
    </div>
  );
};

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const dash = at('dashboard');
  const zero = at('zero');
  const dbl = at('दोगुने');
  const cust = at('customers');
  const live = 0.5 + 0.5 * Math.sin(frame / 4);
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Pop at={at('Diwali')}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Big size={72} color={AMBER}>
              🪔 Diwali Sale
            </Big>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, border: `4px solid ${RED}`, borderRadius: 14, padding: '4px 16px'}}>
              <div style={{width: 22, height: 22, borderRadius: 11, backgroundColor: RED, opacity: live}} />
              <Mono size={34} color={RED}>
                LIVE
              </Mono>
            </div>
          </div>
        </Pop>
        <Pop at={dash} style={{marginTop: 28}}>
          <Frame label="DASHBOARD · ORDERS / MINUTE" color={BLUE} height={490} glow={bump(frame, zero, 24) + bump(frame, dbl, 24)}>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 10, transform: `rotate(${wiggle(frame, dbl, 2)}deg)`}}>
              <Chart vals={[1200, 0, 2400, 1200]} cols={[BLUE, BLUE, AMBER, BLUE]} grow={[dash + 4, zero, dbl, dbl + 14]} />
            </div>
          </Frame>
        </Pop>
        <Pop at={cust} style={{marginTop: 30}}>
          <div style={{backgroundColor: CARD, borderLeft: `12px solid ${GREEN}`, borderRadius: 22, padding: '20px 28px'}}>
            <Big size={48} color={PALE}>
              🛒 Real customers: <span style={{color: GREEN}}>steady</span>
            </Big>
            <svg width={800} height={40} style={{display: 'block', marginTop: 10}}>
              <line x1={0} x2={800 * prog(frame, cust + 6, 30)} y1={20} y2={20} stroke={GREEN} strokeWidth={8} strokeDasharray="22 14" strokeDashoffset={-frame * 2} strokeLinecap="round" />
            </svg>
          </div>
        </Pop>
        <div style={{marginTop: 30}}>
          <Big size={100}>
            <Stagger text="So what broke?" at={at('गड़बड़')} color={(w) => (w === 'broke?' ? RED : undefined)} />
          </Big>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. The redeploy: orders pile up in the log ----------
const CELLS = 16;
const Redeploy: React.FC = () => {
  const frame = useCurrentFrame();
  const s = segFrom(2);
  const down = at('redeploy', 2);
  const up = at('restart', 2);
  const writeAt = (i: number) => s + 4 + i * 17;
  const written = CELLS - [...Array(CELLS)].filter((_, i) => frame < writeAt(i)).length;
  const writtenAt = (fr: number) => CELLS - [...Array(CELLS)].filter((_, i) => fr < writeAt(i)).length;
  const frozen = writtenAt(down);
  const read = frame < down ? written : frame < up ? frozen : Math.round(interpolate(frame, [up, up + 20], [frozen, written], clamp));
  const isDown = frame >= down && frame < up;
  const col = isDown ? RED : GREEN;
  const secs = isDown ? Math.max(0, 60 - Math.floor(((frame - down) / (up - down)) * 60)) : 0;
  const spin = isDown ? (frame - down) * 12 : 0;
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={84}>
          <Stagger text="A 1-minute redeploy" at={segFrom(2)} color={(w) => (w === 'redeploy' ? RED : undefined)} />
        </Big>
        <Pop at={segFrom(2) + 8} style={{marginTop: 34}}>
          <Frame label="KAFKA LOG · orders" color={AMBER} height={230} glow={bump(frame, up, 24)}>
            <div style={{display: 'flex', gap: 6, position: 'relative'}}>
              {[...Array(CELLS)].map((_, i) => {
                const w = springAt(frame, writeAt(i), 14);
                const unread = i >= read;
                return <div key={i} style={{width: 45, height: 70, borderRadius: 10, backgroundColor: unread ? AMBER : 'rgba(127,155,255,0.35)', opacity: Math.min(1, w * 1.5), transform: `translateY(${(1 - w) * -40}px)`}} />;
              })}
            </div>
            <div style={{position: 'absolute', left: 26 + read * 51 - 6, top: 56, width: 8, height: 100, borderRadius: 4, backgroundColor: col, boxShadow: `0 0 16px ${col}`, opacity: prog(frame, segFrom(2) + 8)}} />
            <div style={{marginTop: 18}}>
              <Mono size={32} color={written - read > 0 ? AMBER : DIM}>
                {`unread: ${written - read}`}
              </Mono>
            </div>
          </Frame>
        </Pop>
        <div style={{display: 'flex', justifyContent: 'center', height: 70, alignItems: 'center'}}>
          <Big size={56} color={col}>
            ↓
          </Big>
        </div>
        <Pop at={at('processor', 2)}>
          <div style={{border: `6px solid ${col}`, borderRadius: 28, backgroundColor: isDown ? 'rgba(255,138,128,0.14)' : CARD, padding: '24px 32px', display: 'flex', alignItems: 'center', gap: 30, boxShadow: `0 0 ${40 * bump(frame, down, 20)}px ${RED}88`}}>
            <div style={{fontSize: 90, transform: `rotate(${spin}deg)`, color: col}}>⟳</div>
            <div>
              <Mono size={32} color={DIM}>
                STREAM PROCESSOR
              </Mono>
              <Big size={60} color={col}>
                {frame < down ? 'Running' : isDown ? `Redeploying… 0:${String(secs).padStart(2, '0')}` : 'Back up ✓'}
              </Big>
            </div>
          </div>
        </Pop>
        <Slot height={150} style={{marginTop: 40}}>
          <Step from={at('Orders', 2)} until={up} tag="WHILE IT'S DOWN" text="Orders wait in the log" color={AMBER} />
          <Step from={up} until={segTo(2)} tag="ON RESTART" text="Whole backlog read at once" color={GREEN} />
        </Slot>
        <div style={{display: 'flex', gap: 24, marginTop: 30}}>
          <Pop at={down + 10} style={{flex: 1}}>
            <div style={{border: `5px solid ${RED}`, borderRadius: 22, padding: '14px 22px', backgroundColor: CARD}}>
              <Mono size={32}>DASHBOARD 9:01</Mono>
              <Big size={66} color={RED}>
                0 orders
              </Big>
            </div>
          </Pop>
          <Pop at={up + 12} style={{flex: 1}}>
            <div style={{border: `5px solid ${AMBER}`, borderRadius: 22, padding: '14px 22px', backgroundColor: CARD}}>
              <Mono size={32}>DASHBOARD 9:02</Mono>
              <Big size={66} color={AMBER}>
                <Count to={2400} at={up + 12} len={20} />
              </Big>
            </div>
          </Pop>
        </div>
      </div>
    </Segment>
  );
};

// ---------- Order card with two timestamps ----------
const OrderCard: React.FC<{hl: 'placed' | 'read'; at: number; into: string}> = ({hl, at: a, into}) => {
  const frame = useCurrentFrame();
  const col = hl === 'placed' ? GREEN : RED;
  const row = (k: 'placed' | 'read', label: string, t: string) => {
    const on = k === hl && frame >= a;
    return (
      <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '8px 16px', borderRadius: 14, backgroundColor: on ? `${col}26` : 'transparent', border: `4px solid ${on ? col : 'transparent'}`, transform: `scale(${1 + 0.05 * (k === hl ? bump(frame, a, 16) : 0)})`}}>
        <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 600, color: on ? col : DIM, width: 300}}>{label}</div>
        <Big size={52} color={on ? '#fff' : DIM}>
          {t}
        </Big>
      </div>
    );
  };
  return (
    <div style={{backgroundColor: CARD, borderRadius: 26, padding: '20px 24px', border: `4px solid ${LINE}`}}>
      <Mono size={32} color={PALE}>
        📦 ORDER #4821
      </Mono>
      <div style={{marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6}}>
        {row('placed', 'event time', '9:01:20')}
        {row('read', 'processed at', '9:02:03')}
      </div>
      <div style={{marginTop: 14, opacity: prog(frame, a + 10)}}>
        <Big size={50} color={col}>
          counted in → {into}
        </Big>
      </div>
    </div>
  );
};

// ---------- 3. Processing time ----------
const Processing: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = at('घड़ी', 3);
  const zero = at('zero', 3);
  const back = at('backlog', 3);
  const dbl = at('double', 3);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Pop at={segFrom(3)}>
          <Big size={84} color={RED}>
            Processing time
          </Big>
          <Mono size={36} style={{marginTop: 6}}>
            <span style={{display: 'inline-block', transform: `rotate(${frame * 6}deg)`}}>⏱</span> = the processor's own clock
          </Mono>
        </Pop>
        <Pop at={clock} style={{marginTop: 30}}>
          <OrderCard hl="read" at={at('processing', 3)} into="9:02 ✗" />
        </Pop>
        <Pop at={zero - 10} style={{marginTop: 30}}>
          <Frame label="COUNTED BY PROCESSING TIME" color={RED} height={490} glow={bump(frame, dbl, 24)}>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 6}}>
              <Chart vals={[1200, 0, 2400, 1200]} cols={[BLUE, BLUE, RED, BLUE]} grow={[zero - 10, zero, dbl - 6, zero - 6]} arrow={prog(frame, back, 12)} />
            </div>
          </Frame>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 4. Event time ----------
const EventTime: React.FC = () => {
  const frame = useCurrentFrame();
  const ev = at('event', 4);
  const fix = at('गिनो', 4);
  const graph = at('graph', 4);
  const m = prog(frame, fix, 30);
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Pop at={ev}>
          <Big size={84} color={GREEN}>
            Event time
          </Big>
          <Mono size={36} style={{marginTop: 6}}>
            🛒 = when the customer ordered
          </Mono>
        </Pop>
        <Pop at={at('timestamp', 4)} style={{marginTop: 30}}>
          <OrderCard hl="placed" at={at('सच', 4)} into="9:01 ✓" />
        </Pop>
        <Pop at={at('उसी', 4) - 6} style={{marginTop: 30}}>
          <Frame label="COUNTED BY EVENT TIME" color={GREEN} height={490} glow={bump(frame, graph, 24)}>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 6}}>
              <Chart vals={[1200, 1200 * m, 2400 - 1200 * m, 1200]} cols={[BLUE, GREEN, m > 0.5 ? BLUE : RED, BLUE]} grow={[0, 0, 0, 0]} flat={prog(frame, graph, 24)} />
            </div>
          </Frame>
        </Pop>
        <div style={{marginTop: 26, height: 90}}>
          <Badge at={graph} color={GREEN} size={54}>
            ✓ Flat line. Real traffic.
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. Rule of thumb ----------
const Rule: React.FC = () => (
  <Segment n={5}>
    <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 30}}>
      <RuleHead at={segFrom(5)} />
      <RuleCard at={at('गिनती', 5)} label="Count by" pick="Event time" color={GREEN} />
      <RuleCard at={at('window', 5)} label="Late events?" pick="Hold the window open" color={AMBER} pickSize={62} from="right" />
      <RuleCard at={at('correction', 5)} label="Very late?" pick="Send a correction" color={BLUE} pickSize={66} />
    </div>
  </Segment>
);

export const ReelCh12Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 12" glow={[RED, AMBER, RED, GREEN, GREEN, AMBER]}>
    <Hook />
    <Redeploy />
    <Processing />
    <EventTime />
    <Rule />
    <R.Cta />
  </R.Shell>
);
