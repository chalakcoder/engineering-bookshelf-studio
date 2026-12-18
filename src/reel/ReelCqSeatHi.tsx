import React from 'react';
import {useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-cq-seat-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Stagger, bump, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · DDIA Ch8 · The last flight seat: race conditions and transactions (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_SEAT_FRAMES = R.FRAMES;

const PEOPLE = [
  {name: 'Priya', city: 'Delhi', color: BLUE},
  {name: 'Arjun', city: 'Mumbai', color: AMBER},
];

/** Expanding ring where a finger taps. */
const Ripple: React.FC<{at: number; color?: string}> = ({at: a, color = '#fff'}) => {
  const frame = useCurrentFrame();
  if (frame < a || frame > a + 24) return null;
  const p = (frame - a) / 24;
  return <div style={{position: 'absolute', left: '50%', top: '50%', width: 60 + 220 * p, height: 60 + 220 * p, marginLeft: -(30 + 110 * p), marginTop: -(30 + 110 * p), borderRadius: '50%', border: `6px solid ${color}`, opacity: 1 - p}} />;
};

/** Small seat map: every seat taken except one, which pulses green (or turns red at `gone`). */
const SeatMap: React.FC<{at: number; seat?: number; gone?: number; size?: number}> = ({at: a, seat = 1e9, gone = 1e9, size = 54}) => {
  const frame = useCurrentFrame();
  const rows = 5;
  const free = {r: 2, c: 4};
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
      {Array.from({length: rows}).map((_, r) => (
        <div key={r} style={{display: 'flex', gap: 10}}>
          {Array.from({length: 6}).map((__, c) => {
            const isFree = r === free.r && c === free.c;
            const s = springAt(frame, a + (r * 6 + c) * 0.6, 12);
            const lit = isFree && frame >= seat;
            const dead = isFree && frame >= gone;
            const pulse = lit && !dead ? 1 + 0.08 * Math.sin((frame - seat) / 4) : 1;
            const bg = dead ? RED : lit ? GREEN : LINE;
            return (
              <div
                key={c}
                style={{
                  width: size,
                  height: size,
                  marginLeft: c === 3 ? 26 : 0,
                  borderRadius: '12px 12px 6px 6px',
                  backgroundColor: bg,
                  opacity: Math.min(1, s * 1.4),
                  transform: `scale(${(0.6 + 0.4 * s) * pulse}) rotate(${isFree ? wiggle(frame, gone, 8) : 0}deg)`,
                  boxShadow: lit ? `0 0 ${24 + 20 * bump(frame, seat, 20)}px ${dead ? RED : GREEN}` : undefined,
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Phone with a name, a clock and a Book button. */
const Phone: React.FC<{who: number; clock: number; press: number}> = ({who, clock, press}) => {
  const frame = useCurrentFrame();
  const p = PEOPLE[who];
  return (
    <div style={{width: 410, height: 330, boxSizing: 'border-box', borderRadius: 44, border: `6px solid ${p.color}`, backgroundColor: CARD, padding: '22px 26px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 90, height: 10, borderRadius: 5, backgroundColor: LINE}} />
      <Big size={54} color={p.color} style={{marginTop: 14}}>
        {p.name}
      </Big>
      <Mono size={30}>{p.city.toUpperCase()}</Mono>
      <div style={{height: 50, marginTop: 6, opacity: prog(frame, clock, 8)}}>
        <Mono size={38} color={PALE}>
          ⏱ 18:00:00
        </Mono>
      </div>
      <div style={{position: 'relative', marginTop: 8}}>
        <div style={{backgroundColor: GREEN, borderRadius: 20, padding: '10px 60px', transform: `scale(${1 - 0.12 * bump(frame, press, 10)})`}}>
          <Big size={50} color={INK}>
            Book
          </Big>
        </div>
        <Ripple at={press} />
      </div>
    </div>
  );
};

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const left = at('बाकी');
  const book = at('Book');
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Pop at={at('flight')}>
          <Frame label="✈ DEL → PAT · DIWALI" color={AMBER} height={440} glow={bump(frame, book, 30)} style={{backgroundColor: CARD}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <SeatMap at={at('flight') + 4} seat={at('seat')} />
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginRight: 20}}>
                <Mono size={30}>SEATS LEFT</Mono>
                <Pop at={left}>
                  <Big size={170} color={GREEN} style={{transform: `rotate(${wiggle(frame, left + 4, 6)}deg)`}}>
                    1
                  </Big>
                </Pop>
              </div>
            </div>
          </Frame>
        </Pop>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 34}}>
          {[0, 1].map((w) => (
            <Pop key={w} at={at(w ? 'Arjun' : 'Priya')} from={w ? 'right' : 'left'}>
              <Phone who={w} clock={at('second')} press={book} />
            </Pop>
          ))}
        </div>
        <Big size={120} style={{marginTop: 40, textAlign: 'center'}}>
          <Stagger text="Who gets it?" at={at('किसको')} color={(w) => (w === 'it?' ? AMBER : undefined)} />
        </Big>
      </div>
    </Segment>
  );
};

/** One step of the read-then-write flow. */
const StepCard: React.FC<{at: number; n: string; verb: string; color: string; code: string; result: React.ReactNode; resultAt: number}> = ({at: a, n, verb, color, code, result, resultAt}) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={a} from="left">
      <div style={{borderLeft: `14px solid ${color}`, backgroundColor: CARD, borderRadius: 24, padding: '24px 32px', boxShadow: `0 0 ${36 * bump(frame, resultAt, 26)}px ${color}55`}}>
        <Mono size={36} color={color}>
          {n}. {verb}
        </Mono>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 40, color: PALE, marginTop: 12}}>{code}</div>
        <div style={{height: 90, marginTop: 10}}>
          <Pop at={resultAt}>{result}</Pop>
        </div>
      </div>
    </Pop>
  );
};

// ---------- 2. Read, then write ----------
const ReadWrite: React.FC = () => {
  const frame = useCurrentFrame();
  const zero = at('zero', 2);
  const one = at('एक', 2);
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={84}>
          <Stagger text="Booking = 2 steps" at={at('Booking', 2)} color={(w) => (w === '2' ? AMBER : undefined)} />
        </Big>
        <Pop at={at('steps', 2) + 4} style={{marginTop: 30}}>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 22, border: `4px solid ${DIM}`, borderRadius: 20, padding: '12px 26px'}}>
            <Mono size={34} color={DIM}>
              DB · flight 42
            </Mono>
            <Mono size={38} color={PALE}>
              seats_left =
            </Mono>
            <Big size={64} color={frame >= zero ? RED : GREEN} style={{transform: `rotate(${wiggle(frame, zero, 8)}deg)`}}>
              {frame >= zero ? 0 : 1}
            </Big>
          </div>
        </Pop>
        <div style={{marginTop: 34}}>
          <StepCard
            at={at('पहले', 2)}
            n="1"
            verb="READ"
            color={BLUE}
            code="SELECT seats_left"
            resultAt={one}
            result={
              <Big size={80} color={GREEN}>
                → 1 left
              </Big>
            }
          />
        </div>
        <Pop at={at('फिर', 2)}>
          <div style={{fontSize: 70, color: DIM, textAlign: 'center', lineHeight: '90px'}}>↓</div>
        </Pop>
        <StepCard
          at={at('लिखता', 2)}
          n="2"
          verb="WRITE"
          color={AMBER}
          code="INSERT booking ✓"
          resultAt={zero}
          result={
            <Big size={64} color={RED}>
              seats_left = 0
            </Big>
          }
        />
      </div>
    </Segment>
  );
};

/** One request's lane in the race. */
const Lane: React.FC<{who: number; glow?: number; children: React.ReactNode}> = ({who, glow = 0, children}) => {
  const p = PEOPLE[who];
  return (
    <div style={{width: 425, height: 420, boxSizing: 'border-box', border: `5px solid ${p.color}`, borderRadius: 26, padding: '18px 22px', backgroundColor: 'rgba(26,31,45,0.85)', boxShadow: `0 0 ${36 * glow}px ${p.color}66`, overflow: 'hidden'}}>
      <Mono size={32} color={p.color}>
        REQUEST · {p.name.toUpperCase()}
      </Mono>
      <div style={{marginTop: 12}}>{children}</div>
    </div>
  );
};

// ---------- 3. The race ----------
const Race: React.FC = () => {
  const frame = useCurrentFrame();
  const readA = at('पढ़ा', 3);
  const oneA = at('एक', 3);
  const readB = at('भी', 3);
  const oneB = readB + 23;
  const mine = at('मेरी', 3);
  const write = at('booking', 3);
  const seat = at('seat,', 3);
  const tickets = at('tickets', 3);
  const race = at('race', 3);
  const reads = [
    [readA, oneA],
    [readB, oneB],
  ];
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <Big size={76}>
            <Stagger text="Both at once" at={at('साथ', 3)} />
          </Big>
          <Pop at={at('requests', 3)}>
            <div style={{border: `4px solid ${DIM}`, borderRadius: 18, padding: '8px 20px'}}>
              <Mono size={32} color={PALE}>
                seats_left = <span style={{color: GREEN}}>1</span>
              </Mono>
            </div>
          </Pop>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 30}}>
          {[0, 1].map((w) => {
            const [r, one] = reads[w];
            return (
              <Pop key={w} at={at(w ? 'Arjun' : 'Priya', 3)} from={w ? 'right' : 'left'}>
                <Lane who={w} glow={bump(frame, one, 24) + bump(frame, write + w * 4, 24)}>
                  <Pop at={r} from="left">
                    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 36, color: BLUE}}>1. READ</div>
                  </Pop>
                  <Pop at={one}>
                    <Big size={72} color={GREEN} style={{textShadow: `0 0 ${30 * bump(frame, one, 24)}px ${GREEN}`}}>
                      → 1 left
                    </Big>
                  </Pop>
                  <Pop at={mine + w * 4}>
                    <Big size={42} color={PALE} style={{marginTop: 10}}>
                      💭 “It’s mine!”
                    </Big>
                  </Pop>
                  <Pop at={write + w * 4} from="left">
                    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 36, color: AMBER, marginTop: 18}}>2. WRITE</div>
                  </Pop>
                  <div style={{marginTop: 10}}>
                    <Badge at={write + 6 + w * 4} color={GREEN} size={46}>
                      🎫 Booked
                    </Badge>
                  </div>
                </Lane>
              </Pop>
            );
          })}
        </div>
        <div style={{marginTop: 34, height: 130}}>
          <Pop at={seat}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, backgroundColor: CARD, border: `5px solid ${RED}`, borderRadius: 26, padding: '14px 30px', boxShadow: `0 0 ${40 * bump(frame, tickets, 26)}px ${RED}88`}}>
              <Big size={78}>1 seat</Big>
              <Big size={78} color={RED} style={{opacity: prog(frame, tickets, 8), transform: `rotate(${wiggle(frame, tickets + 4, 5)}deg)`}}>
                · 2 tickets
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{marginTop: 34, textAlign: 'center'}}>
          <Badge at={race} color={RED} size={80}>
            ⚠ RACE CONDITION
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

/** Result line for one request against the guarded UPDATE. */
const Result: React.FC<{at: number; who: number; rows: string; verdict: React.ReactNode; verdictAt: number; color: string}> = ({at: a, who, rows, verdict, verdictAt, color}) => {
  const p = PEOPLE[who];
  return (
    <Pop at={a} from="left">
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: CARD, borderLeft: `12px solid ${p.color}`, borderRadius: 20, padding: '16px 26px', height: 116, boxSizing: 'border-box'}}>
        <div>
          <Mono size={28} color={p.color}>
            {p.name.toUpperCase()}
          </Mono>
          <Mono size={36} color={PALE}>
            {rows}
          </Mono>
        </div>
        <Pop at={verdictAt}>
          <div style={{backgroundColor: color, borderRadius: 18, padding: '8px 24px'}}>
            <Big size={50} color={INK}>
              {verdict}
            </Big>
          </div>
        </Pop>
      </div>
    </Pop>
  );
};

// ---------- 4. The fix ----------
const Fix: React.FC = () => {
  const frame = useCurrentFrame();
  const guard = at('ज़ीरो', 4);
  const second = at('दूसरी', 4);
  const glow = frame >= guard ? 0.5 + 0.5 * bump(frame, guard, 30) : 0;
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Pop at={segFrom(4) + 4}>
          <Mono size={36} color={GREEN}>
            THE FIX · TRANSACTIONS
          </Mono>
        </Pop>
        <Big size={70} style={{marginTop: 12}}>
          <Stagger text="Check + update in one atomic step" at={Math.min(at('check', 4), segFrom(4) + 20)} gap={4} color={(w) => (w === 'atomic' ? GREEN : undefined)} />
        </Big>
        <Pop at={at('seats', 4)} style={{marginTop: 30}}>
          <div style={{backgroundColor: '#0B0E15', border: `4px solid ${LINE}`, borderRadius: 24, padding: '24px 30px', fontFamily: MONO, fontWeight: 600, fontSize: 36, lineHeight: '54px', color: PALE}}>
            <div>
              <span style={{color: BLUE}}>UPDATE</span> flights
            </div>
            <div>
              <span style={{color: BLUE}}>SET</span> seats_left = seats_left - 1
            </div>
            <div>
              <span style={{color: BLUE}}>WHERE</span> id = 42
            </div>
            <div>
              {'  '}
              <span style={{color: BLUE}}>AND</span>{' '}
              <span style={{color: frame >= guard ? INK : PALE, backgroundColor: frame >= guard ? GREEN : 'transparent', borderRadius: 10, padding: '2px 10px', boxShadow: `0 0 ${36 * glow}px ${GREEN}`}}>seats_left &gt; 0</span>;
            </div>
          </div>
        </Pop>
        <div style={{marginTop: 30, display: 'flex', flexDirection: 'column', gap: 20}}>
          <Result at={at('हों', 4)} who={0} rows="1 row updated" verdict="✓ Booked" verdictAt={at('हों', 4) + 8} color={GREEN} />
          <Result at={second} who={1} rows="0 rows updated" verdict="Sold out" verdictAt={at('sold', 4)} color={RED} />
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. Locks and isolation ----------
const Locks: React.FC = () => {
  const frame = useCurrentFrame();
  const lock = at('lock', 5);
  const wait = at('इंतज़ार', 5);
  const ser = at('serializable', 5);
  const clash = at('database', 5);
  const abort = at('टकराव', 5);
  const retry = at('पकड़', 5);
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880, display: 'flex', flexDirection: 'column', gap: 36}}>
        <Pop at={at('row', 5)} from="left">
          <Frame label="OPTION 1 · LOCK THE ROW" color={BLUE} height={380} style={{backgroundColor: CARD}}>
            <Pop at={at('SELECT', 5)}>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 44, color: PALE}}>
                SELECT … <span style={{color: BLUE}}>FOR UPDATE</span>
              </div>
            </Pop>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 24, border: `4px solid ${frame >= lock ? BLUE : LINE}`, borderRadius: 18, padding: '10px 22px', boxShadow: `0 0 ${30 * bump(frame, lock, 24)}px ${BLUE}`}}>
              <Mono size={34} color={PALE}>
                flight 42 · seats_left 1
              </Mono>
              <Pop at={lock}>
                <div style={{fontSize: 56, transform: `rotate(${wiggle(frame, lock + 4, 10)}deg)`}}>🔒</div>
              </Pop>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 26}}>
              <Pop at={lock + 6}>
                <Big size={46} color={BLUE}>
                  Priya ✓ holds it
                </Big>
              </Pop>
              <Pop at={wait}>
                <Big size={46} color={AMBER}>
                  <span style={{display: 'inline-block', transform: `rotate(${Math.floor((frame - wait) / 20) * 180}deg)`}}>⏳</span> Arjun waits
                </Big>
              </Pop>
            </div>
          </Frame>
        </Pop>
        <Pop at={at('strong', 5)} from="right">
          <Frame label="OPTION 2 · STRONGEST ISOLATION" color={GREEN} height={410} style={{backgroundColor: CARD}} glow={bump(frame, clash, 30)}>
            <Pop at={ser}>
              <Big size={68} color={GREEN}>
                SERIALIZABLE
              </Big>
            </Pop>
            <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 22}}>
              <Pop at={clash} from="left">
                <Big size={46} color={PALE}>
                  ⚡ DB catches the conflict
                </Big>
              </Pop>
              <Pop at={abort} from="left">
                <Big size={46} color={RED}>
                  ✕ aborts one request
                </Big>
              </Pop>
              <Pop at={retry} from="left">
                <Big size={46} color={AMBER}>
                  ↻ it retries → sold out
                </Big>
              </Pop>
            </div>
          </Frame>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const bug = at('bug', 6);
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880, display: 'flex', flexDirection: 'column', gap: 34}}>
        <Pop at={at('airlines', 6)}>
          <div style={{border: `4px dashed ${AMBER}`, borderRadius: 24, padding: '18px 28px'}}>
            <Mono size={30} color={AMBER}>
              ASIDE
            </Mono>
            <Big size={52} style={{marginTop: 6}}>
              ✈ Airlines overbook <span style={{color: AMBER}}>on purpose</span>
            </Big>
            <div style={{height: 64, marginTop: 8}}>
              <Pop at={at('business', 6)}>
                <Big size={46} color={PALE}>
                  A business rule,{' '}
                  <span style={{color: GREEN, opacity: prog(frame, bug, 8), display: 'inline-block', transform: `rotate(${wiggle(frame, bug + 4, 5)}deg)`}}>not a bug</span>
                </Big>
              </Pop>
            </div>
          </div>
        </Pop>
        <div style={{marginTop: 10}}>
          <RuleHead at={at('DDIA', 6)} text="TAKEAWAY" />
        </div>
        <RuleCard at={at('जब', 6)} label="Read, then write?" pick="Use a transaction" color={GREEN} pickSize={70} />
        <RuleCard at={at('isolation', 6)} label="And pick the right" pick="Isolation level" color={AMBER} pickSize={70} from="right" who="…or don’t trust the data" />
      </div>
    </Segment>
  );
};

export const ReelCqSeatHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 8" cq="seat" glow={[AMBER, BLUE, RED, GREEN, GREEN, AMBER, AMBER]}>
    <Hook />
    <ReadWrite />
    <Race />
    <Fix />
    <Locks />
    <Takeaway />
    <R.Cta n={7} ask="Who should get the seat: Priya or Arjun?" />
  </R.Shell>
);

