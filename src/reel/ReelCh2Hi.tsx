import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import data from '../reel-ch2-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Reel · DDIA Ch2 · Why the average lies: p50, p99, fan-out (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REEL2_FRAMES = R.FRAMES;

// ---------- 1. Hook: the dashboard says fine ----------
const COMPLAINTS = ['“So slow 😤”', '“Page stuck again…”', '“Why is it lagging?”'];
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const c = at('complain');
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Pop at={at('dashboard')}>
          <Frame label="DASHBOARD" color={GREEN} height={330}>
            <Mono color={DIM}>AVG LATENCY</Mono>
            <Big size={170} color={GREEN} style={{letterSpacing: -4}}>
              <Count to={100} at={at('average')} len={30} />
              <span style={{fontSize: 70}}> ms</span>
            </Big>
            <div style={{position: 'absolute', right: 30, top: 30}}>
              <Badge at={at('ठीक')} color={GREEN} size={46}>
                ✓ all good
              </Badge>
            </div>
          </Frame>
        </Pop>
        <div style={{position: 'relative', height: 420, marginTop: 30}}>
          {COMPLAINTS.map((t, i) => {
            const a = c + i * 9;
            return (
              <Pop key={t} at={a} from={i % 2 ? 'right' : 'left'} style={{position: 'absolute', top: i * 120, left: i % 2 ? 260 : 0}}>
                <div style={{backgroundColor: CARD, border: `4px solid ${RED}`, borderRadius: 30, padding: '16px 30px', transform: `rotate(${wiggle(frame, a + 4, 3)}deg)`}}>
                  <Big size={52} color={PALE}>
                    {t}
                  </Big>
                </div>
              </Pop>
            );
          })}
        </div>
        <Big size={110}>
          <Stagger text="Why?" at={at('क्यों')} />
        </Big>
      </div>
    </Segment>
  );
};

// ---------- Latency bars ----------
const VALUES = [70, 45, 120, 60, 2000, 85, 95, 50, 140, 75, 900, 65, 110, 55, 80, 160, 90, 40, 100, 130];
const SORTED = [...VALUES].sort((a, b) => a - b);
const BW = 30;
const GAP = 10;
const CH = 400;
const barH = (v: number) => 16 + (CH - 20) * (v / 2000);
const Bars: React.FC<{grow: number; sortP: number; redFrom?: number; red?: number}> = ({grow, sortP, redFrom = 99, red = 0}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'relative', height: CH}}>
      {VALUES.map((v, i) => {
        const to = SORTED.indexOf(v);
        const x = interpolate(sortP, [0, 1], [i, to]) * (BW + GAP);
        const lift = Math.sin(sortP * Math.PI) * 30 * (to > i ? 1 : -1);
        const g = springAt(frame, grow + i * 2, 13);
        const isRed = to >= redFrom;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              bottom: 0,
              width: BW,
              height: barH(v) * g,
              borderRadius: 6,
              backgroundColor: isRed ? `rgb(${Math.round(127 + (255 - 127) * red)},${Math.round(155 - 17 * red)},${Math.round(255 - 127 * red)})` : BLUE,
              transform: `translateY(${-Math.abs(lift) * 0.3}px)`,
            }}
          />
        );
      })}
    </div>
  );
};
const Marker: React.FC<{x: number; label: string; color: string; show: number; right?: boolean}> = ({x, label, color, show, right}) => (
  <>
    <div style={{position: 'absolute', left: x, bottom: 0, width: 5, height: CH * show, backgroundColor: color, borderRadius: 3}} />
    <div style={{position: 'absolute', top: 0, ...(right ? {right: 818 - x + 16} : {left: x + 16}), opacity: show}}>
      <Big size={46} color={color}>
        {label}
      </Big>
    </div>
  </>
);

// ---------- 2. Sort: p50 ----------
const Sort: React.FC = () => {
  const frame = useCurrentFrame();
  const sortAt = at('sort', 2);
  const p50 = at('p50', 2);
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={92}>
          <Stagger text="The average lies." at={at('झूठ', 2)} color={(w) => (w === 'lies.' ? RED : undefined)} />
        </Big>
        <div style={{marginTop: 26}}>
          <Frame label="RESPONSE TIME · EACH REQUEST" color={BLUE} height={530} glow={bump(frame, sortAt, 24)}>
            <div style={{position: 'relative'}}>
              <Bars grow={at('request', 2)} sortP={prog(frame, sortAt, 24)} />
              <Marker x={10 * (BW + GAP) - 7} label="p50 · 88 ms" color={GREEN} show={prog(frame, p50, 12)} />
            </div>
          </Frame>
        </div>
        <Slot height={150}>
          <Step from={at('request', 2)} until={p50} tag="STEP 1" text="Sort every response time" color={BLUE} />
          <Step from={p50} until={segTo(2)} tag="p50 · MEDIAN" text="Half of users are faster" color={GREEN} />
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. Tail: p99 ----------
const Tail: React.FC = () => {
  const frame = useCurrentFrame();
  const p99 = at('p99', 3);
  const secs = at('seconds', 3);
  const tail = at('tail', 3);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={92}>
          Go <span style={{color: RED}}>up the tail</span>
        </Big>
        <div style={{marginTop: 26}}>
          <Frame label="RESPONSE TIME · SORTED" color={RED} height={530} glow={bump(frame, tail, 26)}>
            <div style={{position: 'relative'}}>
              <Bars grow={segFrom(3) - 40} sortP={1} redFrom={18} red={prog(frame, p99, 14)} />
              <Marker x={10 * (BW + GAP) - 7} label="p50" color={GREEN} show={1} />
              <Marker x={19 * (BW + GAP) - 7} label="p99" color={RED} show={prog(frame, p99, 12)} right />
            </div>
          </Frame>
        </div>
        <Slot height={190}>
          <Step from={at('मतलब', 3)} until={secs} tag="p99" text="1 in 100 requests is even slower" color={RED} />
          <div style={{position: 'absolute', left: 0, top: 0, right: 0, opacity: frame >= secs ? 1 : 0}}>
            <Big size={84} color={RED}>
              <Count to={2000} at={secs} len={24} /> ms
            </Big>
            <div style={{marginTop: 14}}>
              <Badge at={tail} color={RED} size={54}>
                🐢 Tail latency
              </Badge>
            </div>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 4. Fan-out ----------
const PER_ROW = 20;
const SQ = 32;
const SG = 8;
// deterministic "random" order for which pages turn slow
const ORDER = Array.from({length: 100}, (_, i) => i).sort((a, b) => ((a * 37) % 101) - ((b * 37) % 101));
const RANK = ORDER.reduce<Record<number, number>>((m, v, i) => ((m[v] = i), m), {});
const Dots: React.FC<{appear: number; isRed: (i: number) => boolean}> = ({appear, isRed}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', gap: SG, width: PER_ROW * SQ + (PER_ROW - 1) * SG}}>
      {Array.from({length: 100}, (_, i) => {
        const s = springAt(frame, appear + Math.floor(i / 4), 14);
        const r = isRed(i);
        return <div key={i} style={{width: SQ, height: SQ, borderRadius: 8, backgroundColor: r ? RED : BLUE, opacity: Math.min(1, s * 1.4) * (r ? 1 : 0.75), transform: `scale(${s})`}} />;
      })}
    </div>
  );
};
const FanOut: React.FC = () => {
  const frame = useCurrentFrame();
  const calls = at('calls', 4);
  const onePct = at('percent', 4);
  const pagesAt = at('लगभग', 4);
  const sixty = at('तिरसठ', 4);
  const slowPages = Math.round(interpolate(frame, [sixty, sixty + 36], [0, 63], clamp));
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Frame label="1 PAGE → 100 BACKEND CALLS" color={BLUE} height={380} glow={bump(frame, onePct, 24)}>
          <Dots appear={calls} isRed={(i) => i === 47 && frame >= onePct} />
          <div style={{marginTop: 22, opacity: prog(frame, onePct)}}>
            <Big size={50} color={PALE}>
              each call: <span style={{color: RED}}>1% slow</span>
            </Big>
          </div>
        </Frame>
        <div style={{height: 30}} />
        <Frame label="100 PAGES" color={RED} height={440} opacity={prog(frame, pagesAt - 6)} glow={bump(frame, sixty + 30, 30)}>
          <Dots appear={pagesAt} isRed={(i) => RANK[i] < slowPages} />
          <div style={{marginTop: 20, display: 'flex', alignItems: 'baseline', gap: 18}}>
            <Big size={110} color={RED}>
              <Count to={63} at={sixty} len={36} suffix="%" />
            </Big>
            <Big size={50} color={PALE}>
              of pages slow
            </Big>
          </div>
        </Frame>
        <Slot height={120}>
          <Step from={at('common', 4)} until={sixty} tag="FAN-OUT" text="One page, many calls" color={BLUE} />
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 5. Rule of thumb ----------
const Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const avg = at('average', 5);
  const strike = prog(frame, avg + 8, 14);
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 30}}>
        <RuleHead at={segFrom(5)} />
        <Pop at={avg}>
          <div style={{position: 'relative', display: 'inline-block'}}>
            <Big size={80} color={DIM}>
              Average latency
            </Big>
            <div style={{position: 'absolute', left: -6, top: '52%', height: 10, width: `${strike * 104}%`, backgroundColor: RED, borderRadius: 5}} />
          </div>
        </Pop>
        <RuleCard at={at('p95', 5)} label="Measure" pick="p95 · p99" color={GREEN} />
        <RuleCard at={at('SLO', 5)} label="Write SLOs on" pick="p99" color={AMBER} from="right" />
        <Big size={62}>
          <Stagger text="Slowest users are often your best customers" at={at('सबसे', 5)} gap={2} color={(w) => (w === 'best' || w === 'customers' ? GREEN : undefined)} />
        </Big>
      </div>
    </Segment>
  );
};

export const ReelCh2Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 2" glow={[GREEN, BLUE, RED, BLUE, GREEN, AMBER]}>
    <Hook />
    <Sort />
    <Tail />
    <FanOut />
    <Rule />
    <R.Cta />
  </R.Shell>
);
