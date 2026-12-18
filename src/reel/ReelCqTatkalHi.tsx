import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-cq-tatkal-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · DDIA Ch2 · Why Tatkal struggles at 10 am: load, queues, retries (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REELCQ_TATKAL_FRAMES = R.FRAMES;

/** Start frame of the nth (0-based) word in segment `seg` containing `needle`. */
const atN = (needle: string, seg: number, nth: number) => {
  const ws = data.words.filter((w) => w.seg === seg && w.t.includes(needle));
  if (!ws[nth]) throw new Error(`word "${needle}" #${nth} not found in segment ${seg}`);
  return Math.round(ws[nth].s * 30);
};

/** Rotating loading ring. */
const Spinner: React.FC<{size?: number; color?: string; width?: number}> = ({size = 120, color = AMBER, width = 12}) => {
  const frame = useCurrentFrame();
  return <div style={{width: size, height: size, borderRadius: '50%', border: `${width}px solid ${LINE}`, borderTopColor: color, transform: `rotate(${frame * 14}deg)`, boxSizing: 'border-box'}} />;
};

/** Expanding ring where a finger taps. */
const Ripple: React.FC<{at: number; color?: string; size?: number}> = ({at: a, color = '#fff', size = 200}) => {
  const frame = useCurrentFrame();
  if (frame < a || frame > a + 20) return null;
  const p = (frame - a) / 20;
  const d = 40 + size * p;
  return <div style={{position: 'absolute', left: '50%', top: '50%', width: d, height: d, marginLeft: -d / 2, marginTop: -d / 2, borderRadius: '50%', border: `6px solid ${color}`, opacity: 1 - p, pointerEvents: 'none'}} />;
};

// ---------- 1. Hook: 9:59 → 10:00 ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const ten = at('दस');
  const spin = ten + 4;
  const err = at('error');
  const login = at('login');
  const why = at('आख़िर');
  const refresh = at('refresh');
  const lakh = at('लाखों');
  const tatkal = at('Tatkal');
  const isTen = frame >= ten;
  const sec = Math.max(50, 60 - Math.ceil((ten - frame) / 30));
  const flip = bump(frame, ten, 10);
  // Repeated refresh taps while waiting for 10:00.
  const taps = [0, 1, 2].map((i) => refresh + i * 14);
  const tapPress = taps.reduce((m, t) => Math.max(m, bump(frame, t, 8)), 0);
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        {/* Clock + crowd */}
        <div style={{width: 880, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <Pop at={0} from="left">
            <div style={{backgroundColor: CARD, border: `5px solid ${isTen ? RED : AMBER}`, borderRadius: 24, padding: '10px 26px', boxShadow: `0 0 ${40 * bump(frame, ten, 30)}px ${RED}`}}>
              <Mono size={26} color={DIM}>
                CLOCK · IST
              </Mono>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 92, color: isTen ? RED : AMBER, transform: `scaleY(${1 - 0.7 * flip})`, lineHeight: 1.05}}>{isTen ? '10:00:00' : `09:59:${sec}`}</div>
            </div>
          </Pop>
          <Pop at={lakh} from="right">
            <div style={{textAlign: 'right'}}>
              <Big size={66} color={PALE}>
                <Count to={1200000} at={lakh} len={36} />
              </Big>
              <Mono size={26} color={DIM}>
                PEOPLE ON THE PAGE
              </Mono>
            </div>
          </Pop>
        </div>
        {/* Phone */}
        <Pop at={at('आप,')} style={{marginTop: 34}}>
          <div style={{width: 620, height: 660, borderRadius: 56, border: `8px solid ${isTen ? RED : PALE}`, backgroundColor: CARD, boxSizing: 'border-box', position: 'relative', overflow: 'hidden', transform: `rotate(${wiggle(frame, err, 3)}deg)`}}>
            <div style={{height: 96, backgroundColor: '#232A3D', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', boxShadow: `inset 0 0 ${40 * bump(frame, tatkal, 24)}px ${AMBER}`}}>
              <Mono size={30} color={AMBER}>
                TATKAL BOOKING
              </Mono>
              <div style={{position: 'relative', fontFamily: MONO, fontSize: 54, color: PALE, transform: `rotate(${taps.reduce((r, t) => r + 360 * prog(frame, t, 12), 0)}deg) scale(${1 + 0.3 * tapPress})`}}>
                ↻
              </div>
            </div>
            {!isTen ? (
              <div style={{padding: '34px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <Big size={60}>Delhi → Patna</Big>
                <Mono size={28} style={{marginTop: 14}}>
                  SLEEPER · 2 PASSENGERS
                </Mono>
                <div style={{marginTop: 34, border: `4px dashed ${AMBER}`, borderRadius: 18, padding: '10px 26px'}}>
                  <Big size={40} color={AMBER}>
                    Opens at 10:00
                  </Big>
                </div>
                <div style={{position: 'relative', marginTop: 44}}>
                  <div style={{backgroundColor: AMBER, borderRadius: 24, padding: '20px 80px', transform: `scale(${1 - 0.08 * tapPress})`}}>
                    <Big size={52} color={INK}>
                      BOOK NOW
                    </Big>
                  </div>
                  {taps.map((t) => (
                    <Ripple key={t} at={t} />
                  ))}
                </div>
              </div>
            ) : frame < login ? (
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 110, opacity: frame >= err ? 0.35 : 1}}>
                <div style={{opacity: prog(frame, spin, 6)}}>
                  <Spinner size={170} width={16} />
                </div>
                <Big size={46} color={PALE} style={{marginTop: 34}}>
                  Loading…
                </Big>
              </div>
            ) : (
              <Pop at={login}>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 70}}>
                  <div style={{fontSize: 110}}>🔒</div>
                  <Big size={50} color={PALE} style={{marginTop: 10}}>
                    Session expired
                  </Big>
                  <div style={{marginTop: 34, backgroundColor: BLUE, borderRadius: 24, padding: '18px 60px'}}>
                    <Big size={48} color={INK}>
                      LOGIN AGAIN
                    </Big>
                  </div>
                </div>
              </Pop>
            )}
            {frame >= err && frame < login ? (
              <div style={{position: 'absolute', left: 30, right: 30, bottom: 60}}>
                <Pop at={err}>
                  <div style={{backgroundColor: RED, borderRadius: 20, padding: '18px 24px', textAlign: 'center'}}>
                    <Big size={44} color={INK}>
                      ⚠ Something went wrong
                    </Big>
                  </div>
                </Pop>
              </div>
            ) : null}
          </div>
        </Pop>
        <Big size={110} style={{marginTop: 34}}>
          <Stagger text="Why 10 am?" at={why} gap={4} color={(w) => (w === '10' || w === 'am?' ? AMBER : undefined)} />
        </Big>
      </div>
    </Segment>
  );
};

// ---------- 2. Average vs peak ----------
const W = 880;
const H = 540;
const X0 = 60;
const X1 = 860;
const BASE = 440; // y of the baseline traffic
const hourX = (h: number) => X0 + ((h - 6) / 18) * (X1 - X0);
const Chart: React.FC = () => {
  const frame = useCurrentFrame();
  const avg = at('average', 2);
  const peak = at('peak.', 2);
  const sec = at('second', 2);
  const draw = prog(frame, avg - 6, 40);
  const sp = springAt(frame, peak, 9);
  const spikeX = hourX(10);
  // Baseline: small wobble across the day.
  const pts: string[] = [];
  for (let i = 0; i <= 90; i++) {
    const h = 6 + (i / 90) * 18;
    const x = hourX(h);
    const wob = 10 * Math.sin(i * 0.9) + 6 * Math.sin(i * 0.37) + (h > 18 && h < 22 ? -16 : 0);
    const near = Math.abs(h - 10) < 0.25 ? 1 - Math.abs(h - 10) / 0.25 : 0;
    const y = BASE + wob - near * 380 * sp;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <svg width={W} height={H} style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="tk-reveal">
          <rect x={0} y={-60} width={X0 + (X1 - X0) * draw + 8} height={H + 80} />
        </clipPath>
      </defs>
      <line x1={X0} y1={500} x2={X1} y2={500} stroke={LINE} strokeWidth={4} />
      {[6, 10, 14, 18, 22].map((h) => (
        <text key={h} x={hourX(h)} y={536} fill={h === 10 && frame >= peak ? RED : DIM} fontFamily={MONO} fontSize={26} fontWeight={600} textAnchor="middle">
          {`${h}:00`}
        </text>
      ))}
      <text x={X0 - 10} y={30} fill={DIM} fontFamily={MONO} fontSize={26} fontWeight={600}>
        REQUESTS / SEC
      </text>
      {/* average dashed line */}
      <g opacity={prog(frame, avg + 10, 10)}>
        <line x1={X0} y1={BASE} x2={X1} y2={BASE} stroke={GREEN} strokeWidth={4} strokeDasharray="14 12" />
        <text x={X1} y={BASE - 34} fill={GREEN} fontFamily={MONO} fontSize={32} fontWeight={600} textAnchor="end">
          AVERAGE: calm
        </text>
      </g>
      <polyline points={pts.join(' ')} fill="none" stroke={frame >= peak ? RED : BLUE} strokeWidth={7} strokeLinejoin="round" clipPath="url(#tk-reveal)" />
      {/* peak label */}
      <g opacity={prog(frame, peak + 6, 8)} transform={`translate(${spikeX + 30}, 70)`}>
        <rect x={0} y={-44} width={210} height={64} rx={16} fill={RED} />
        <text x={105} y={2} fill={INK} fontFamily={MONO} fontSize={40} fontWeight={600} textAnchor="middle">
          PEAK
        </text>
      </g>
      <g opacity={prog(frame, sec, 8)}>
        <line x1={spikeX} y1={80} x2={spikeX} y2={500} stroke={RED} strokeWidth={2} strokeDasharray="6 8" opacity={0.6} />
        <text x={spikeX + 30} y={130} fill={RED} fontFamily={MONO} fontSize={34} fontWeight={600}>
          10:00:01
        </text>
      </g>
    </svg>
  );
};
const Peak: React.FC = () => {
  const lakh = at('लाखों', 2);
  const hours = at('घंटों', 2);
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Pop at={at('load.', 2)}>
          <Big size={92}>
            It's the <span style={{color: AMBER}}>load</span>
          </Big>
        </Pop>
        <Pop at={at('पूरे', 2)} style={{marginTop: 40}}>
          <div style={{backgroundColor: 'rgba(26,31,45,0.7)', borderRadius: 28, border: `4px solid ${LINE}`, padding: '20px 0 10px'}}>
            <Chart />
          </div>
        </Pop>
        <Slot height={150} style={{marginTop: 40}}>
          <Step from={lakh} until={hours} tag="AT 10:00:01" text="Lakhs of requests at once" color={RED} />
          <Step from={hours} until={segTo(2) + 2} tag="IN ONE SECOND" text="Hours of normal traffic" color={AMBER} />
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. The queue ----------
const MAXQ = 50;
const Queue: React.FC = () => {
  const frame = useCurrentFrame();
  const server = at('server', 3);
  const cap = at('गिनी', 3);
  const rest = at('बाकी', 3);
  const ticket = at('ticket', 3);
  const longer = at('जितनी', 3);
  const wait = at('wait', 3);
  const spin = at('spinner', 3);
  const n = Math.floor(interpolate(frame, [rest, longer, wait + 20], [0, 22, MAXQ], clamp));
  const arrival = (i: number) => (i < 22 ? rest + (i * (longer - rest)) / 22 : longer + ((i - 22) * (wait + 20 - longer)) / (MAXQ - 22));
  const full = frame >= rest;
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Pop at={server}>
          <div style={{backgroundColor: CARD, border: `5px solid ${full ? RED : GREEN}`, borderRadius: 28, padding: '22px 30px', display: 'flex', alignItems: 'center', gap: 30, boxShadow: `0 0 ${40 * bump(frame, rest, 26)}px ${RED}`}}>
            <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{width: 120, height: 34, borderRadius: 8, backgroundColor: '#232A3D', border: `3px solid ${LINE}`, display: 'flex', alignItems: 'center', paddingLeft: 12, gap: 8}}>
                  {[0, 1].map((j) => (
                    <div key={j} style={{width: 12, height: 12, borderRadius: 6, backgroundColor: (Math.floor(frame / 4) + i + j) % 3 ? GREEN : LINE}} />
                  ))}
                </div>
              ))}
            </div>
            <div style={{flex: 1}}>
              <Mono size={30}>SERVER</Mono>
              <Pop at={cap}>
                <Big size={56} style={{marginTop: 4}}>
                  handles <span style={{color: AMBER}}>1,000</span> req/s
                </Big>
              </Pop>
              <div style={{marginTop: 14, height: 22, borderRadius: 11, backgroundColor: LINE, overflow: 'hidden'}}>
                <div style={{height: '100%', width: `${100 * prog(frame, cap, 30)}%`, backgroundColor: full ? RED : GREEN}} />
              </div>
            </div>
          </div>
        </Pop>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 90}}>
          <div style={{width: 300, fontSize: 64, color: DIM, lineHeight: 1, opacity: prog(frame, rest, 8), paddingLeft: 40}}>↑</div>
          <Badge at={ticket} color={PALE} size={40}>
            🎫 like a ticket counter
          </Badge>
        </div>
        <Pop at={rest}>
          <div style={{border: `5px solid ${AMBER}`, borderRadius: 28, padding: '20px 26px', height: 420, boxSizing: 'border-box', overflow: 'hidden', position: 'relative'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <Mono size={30} color={AMBER}>
                QUEUE · {(n * 4000).toLocaleString('en-IN')} waiting
              </Mono>
            </div>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18}}>
              {Array.from({length: n}).map((_, i) => {
                const s = springAt(frame, Math.round(arrival(i)), 12);
                return <div key={i} style={{width: 72, height: 54, borderRadius: 12, backgroundColor: i % 7 === 3 ? BLUE : AMBER, opacity: Math.min(1, s * 1.5), transform: `scale(${0.5 + 0.5 * s})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 18, fontWeight: 600, color: INK}}>REQ</div>;
              })}
            </div>
          </div>
        </Pop>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 30, height: 190}}>
          <Pop at={wait} from="left">
            <Mono size={30} color={RED}>
              YOUR WAIT
            </Mono>
            <Big size={120} color={RED} style={{transform: `rotate(${wiggle(frame, wait + 50, 4)}deg)`}}>
              <Count from={1} to={48} at={wait} len={60} suffix=" s" />
            </Big>
          </Pop>
          <Pop at={spin} from="right">
            <div style={{width: 260, height: 190, borderRadius: 34, border: `6px solid ${PALE}`, backgroundColor: CARD, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
              <Spinner size={90} width={11} />
            </div>
          </Pop>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 4. Retry storm ----------
const CX = 440;
const CY = 300;
const RX = 290;
const RY = 225;
const NODES = [
  {label: 'Spinner', icon: '⏳', color: AMBER, x: CX, y: CY - RY},
  {label: 'Refresh!', icon: '↻', color: RED, x: CX + RX, y: CY},
  {label: 'New request', icon: '＋', color: BLUE, x: CX, y: CY + RY},
  {label: 'Longer queue', icon: '⧗', color: RED, x: CX - RX, y: CY},
];
const Storm: React.FC = () => {
  const frame = useCurrentFrame();
  const times = [at('Spinner', 4), at('Refresh', 4), at('request', 4), at('लंबी', 4)];
  const loop = at('लंबा', 4);
  const people = at('लोग', 4);
  const again = atN('refresh', 4, 1);
  const retries = at('Retries', 4);
  const mults: [number, number][] = [
    [0, 1],
    [times[1], 2],
    [loop, 4],
    [again, 8],
    [retries, 16],
  ];
  const cur = mults.filter(([t]) => frame >= t);
  const [lastT, mult] = cur[cur.length - 1];
  // arcs from node i to i+1, clockwise
  const arcs = NODES.map((a, i) => {
    const b = NODES[(i + 1) % NODES.length];
    return `M ${a.x} ${a.y} A ${RX} ${RY} 0 0 1 ${b.x} ${b.y}`;
  });
  const arcAt = [times[1], times[2], times[3], loop];
  const speed = frame >= people ? 1 + (frame - people) / 30 : 1;
  const orbit = frame >= loop ? (((frame - loop) * 0.04 * speed) % (Math.PI * 2)) - Math.PI / 2 : -Math.PI / 2;
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Pop at={at('गड़बड़', 4)}>
          <Big size={92}>
            The <span style={{color: RED}}>retry storm</span>
          </Big>
        </Pop>
        <div style={{position: 'relative', width: 880, height: 620, marginTop: 30}}>
          <svg width={880} height={620} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <defs>
              <marker id="tk-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill={PALE} />
              </marker>
            </defs>
            {arcs.map((d, i) => {
              const p = prog(frame, arcAt[i], 14);
              return p > 0 ? <path key={i} d={d} fill="none" stroke={PALE} strokeWidth={6} pathLength={1} strokeDasharray={`${p} 1`} opacity={0.8} markerEnd={p > 0.95 ? 'url(#tk-arrow)' : undefined} /> : null;
            })}
            {frame >= loop ? <circle cx={CX + RX * Math.cos(orbit)} cy={CY + RY * Math.sin(orbit)} r={16} fill={RED} style={{filter: `drop-shadow(0 0 12px ${RED})`}} /> : null}
          </svg>
          {/* centre multiplier */}
          <div style={{position: 'absolute', left: CX - 170, top: CY - 110, width: 340, textAlign: 'center'}}>
            <Pop at={times[0]}>
              <Mono size={30}>LOAD</Mono>
              <Big size={150} color={mult >= 8 ? RED : mult > 1 ? AMBER : PALE} style={{transform: `scale(${1 + 0.25 * bump(frame, lastT, 12)})`}}>
                ×{mult}
              </Big>
            </Pop>
          </div>
          {NODES.map((nd, i) => (
            <div key={nd.label} style={{position: 'absolute', left: nd.x - 140, top: nd.y - 52, width: 280}}>
              <Pop at={times[i]}>
                <div style={{backgroundColor: CARD, border: `5px solid ${nd.color}`, borderRadius: 22, height: 104, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, boxShadow: `0 0 ${30 * bump(frame, times[i], 24)}px ${nd.color}`}}>
                  {i === 0 ? <Spinner size={50} width={8} /> : <div style={{fontSize: 50, color: nd.color, fontWeight: 800}}>{nd.icon}</div>}
                  <Big size={i >= 2 ? 40 : 46}>{nd.label}</Big>
                </div>
              </Pop>
            </div>
          ))}
        </div>
        {/* chips multiplying */}
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, height: 50, marginTop: 20}}>
          {Array.from({length: mult}).map((_, i) => {
            const born = mults.find(([, m]) => m > i)![0];
            const s = springAt(frame, born + (i % 8), 12);
            return <div key={i} style={{width: 47, height: 44, borderRadius: 10, backgroundColor: i === 0 ? AMBER : RED, opacity: Math.min(1, s * 1.5), transform: `scale(${0.4 + 0.6 * s})`}} />;
          })}
        </div>
        <div style={{marginTop: 24}}>
          <Badge at={retries} color={RED} size={64}>
            Retries multiply load
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. The fix ----------
const FixCard: React.FC<{at: number; n: number; title: string; sub: string; subAt: number; color: string; height: number; children?: React.ReactNode}> = ({at: a, n, title, sub, subAt, color, height, children}) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={a} from="left">
      <div style={{height, boxSizing: 'border-box', backgroundColor: CARD, borderLeft: `14px solid ${color}`, borderRadius: 24, padding: '18px 26px', display: 'flex', alignItems: 'center', gap: 22, boxShadow: `0 0 ${34 * bump(frame, a + 4, 24)}px ${color}66`}}>
        <div style={{width: 64, height: 64, borderRadius: 32, backgroundColor: color, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Big size={40} color={INK}>
            {n}
          </Big>
        </div>
        <div style={{flex: 1}}>
          <Big size={50}>{title}</Big>
          <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 600, color, marginTop: 8, opacity: prog(frame, subAt, 10), letterSpacing: 1}}>{sub}</div>
        </div>
        {children}
      </div>
    </Pop>
  );
};
const Fix: React.FC = () => {
  const frame = useCurrentFrame();
  const servers = at('servers', 5);
  const ready = at('तैयार', 5);
  const spike = at('spike', 5);
  const rate = at('rate', 5);
  const room = at('waiting', 5);
  const noRefresh = at('बार-बार', 5);
  const retry = at('retry', 5);
  const pause = at('रुककर', 5);
  const slow = at('धीरे', 5);
  const nServers = frame >= ready ? 6 : 2;
  const pos = Math.round(interpolate(frame, [room + 8, segTo(5)], [48213, 47380], clamp));
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880, display: 'flex', flexDirection: 'column', gap: 22}}>
        <Pop at={at('systems', 5)}>
          <Big size={88}>
            The <span style={{color: GREEN}}>fix</span>
          </Big>
        </Pop>
        <FixCard at={servers} n={1} title="Pre-scale before 10 am" sub="spike time is known" subAt={spike} color={GREEN} height={180}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 34px)', gap: 8}}>
            {Array.from({length: nServers}).map((_, i) => {
              const s = i < 2 ? 1 : springAt(frame, ready + (i - 2) * 3, 11);
              return <div key={i} style={{width: 34, height: 46, borderRadius: 6, backgroundColor: GREEN, opacity: Math.min(1, s * 1.5), transform: `scale(${s})`}} />;
            })}
          </div>
        </FixCard>
        <FixCard at={rate} n={2} title="Rate limit" sub="extra requests: try later" subAt={rate + 10} color={BLUE} height={170}>
          <div style={{display: 'flex', gap: 6, alignItems: 'flex-end'}}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const s = springAt(frame, rate + 6 + i * 3, 12);
              const over = i >= 4;
              return <div key={i} style={{width: 22, height: 70, borderRadius: 6, backgroundColor: over ? 'transparent' : BLUE, border: `3px solid ${over ? RED : BLUE}`, boxSizing: 'border-box', opacity: Math.min(1, s * 1.5) * (over ? 0.8 : 1), transform: `scaleY(${s})`}} />;
            })}
          </div>
        </FixCard>
        <FixCard at={room} n={3} title="Virtual waiting room" sub="no need to refresh" subAt={noRefresh} color={AMBER} height={250}>
          <div style={{width: 260, height: 196, borderRadius: 26, border: `5px solid ${PALE}`, backgroundColor: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 10, boxSizing: 'border-box'}}>
            <Mono size={20} color={DIM}>
              YOU ARE
            </Mono>
            <Big size={46} color={AMBER}>
              #{pos.toLocaleString('en-US')}
            </Big>
            <Mono size={20} color={DIM}>
              IN LINE
            </Mono>
            <div style={{width: 200, height: 12, borderRadius: 6, backgroundColor: LINE, marginTop: 12, overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${10 + 60 * prog(frame, room + 8, segTo(5) - room)}%`, backgroundColor: AMBER}} />
            </div>
          </div>
        </FixCard>
        <FixCard at={retry} n={4} title="Retry with backoff" sub="wait 1s, 2s, 4s, 8s…" subAt={pause} color={RED} height={180}>
          <div style={{position: 'relative', width: 200, height: 40}}>
            {[0, 26, 78, 182].map((x, i) => (
              <div key={i} style={{position: 'absolute', left: x, top: 8, width: 22, height: 22, borderRadius: 12, backgroundColor: RED, opacity: prog(frame, slow - 8 + i * 6, 6)}} />
            ))}
          </div>
        </FixCard>
      </div>
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const PCTS = [
  {p: 'p50', v: '0.3 s', w: 0.08, color: GREEN},
  {p: 'p95', v: '4 s', w: 0.35, color: AMBER},
  {p: 'p99', v: '12 s', w: 1, color: RED},
];
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const slowest = at('धीमे', 6);
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880, display: 'flex', flexDirection: 'column', gap: 26}}>
        <RuleHead at={segFrom(6)} text="TAKEAWAY" />
        <Pop at={at('Designing', 6)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, border: `4px solid ${LINE}`, borderRadius: 22, padding: '14px 24px'}}>
            <div style={{width: 58, height: 78, borderRadius: 8, backgroundColor: BLUE, flexShrink: 0, boxShadow: `inset -10px 0 0 rgba(0,0,0,0.25)`}} />
            <div>
              <Big size={40} color={PALE}>
                Designing Data-Intensive Applications
              </Big>
              <Mono size={28} color={AMBER} style={{marginTop: 4, opacity: prog(frame, at('chapter', 6), 8)}}>
                CHAPTER 2 · LOAD &amp; PERFORMANCE
              </Mono>
            </div>
          </div>
        </Pop>
        <RuleCard at={at('system', 6)} label="Size the system for" pick="the peak, not avg" color={AMBER} pickSize={70} />
        <RuleCard at={at('latency', 6)} label="Measure latency" pick="in percentiles" color={BLUE} pickSize={70} from="right" />
        <Pop at={slowest - 6}>
          <div style={{backgroundColor: 'rgba(26,31,45,0.7)', border: `4px solid ${LINE}`, borderRadius: 24, padding: '22px 28px'}}>
            {PCTS.map((r, i) => {
              const a = slowest - 6 + i * 6;
              return (
                <div key={r.p} style={{display: 'flex', alignItems: 'center', gap: 20, height: 62}}>
                  <Mono size={34} color={r.color} style={{width: 90}}>
                    {r.p}
                  </Mono>
                  <div style={{flex: 1, height: 36}}>
                    <div style={{height: '100%', width: `${100 * r.w * prog(frame, a, 18)}%`, minWidth: 8, borderRadius: 10, backgroundColor: r.color}} />
                  </div>
                  <Mono size={32} color={PALE} style={{width: 140, textAlign: 'right', whiteSpace: 'nowrap'}}>
                    {r.v}
                  </Mono>
                </div>
              );
            })}
            <div style={{marginTop: 14, opacity: prog(frame, at('परेशान', 6) - 4, 10)}}>
              <Big size={44} color={RED}>
                The slowest users suffer most
              </Big>
            </div>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

export const ReelCqTatkalHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 2" cq="tatkal" glow={[AMBER, BLUE, RED, RED, GREEN, AMBER, AMBER]}>
    <Hook />
    <Peak />
    <Queue />
    <Storm />
    <Fix />
    <Takeaway />
    <R.Cta n={7} ask="Your worst Tatkal experience?" />
  </R.Shell>
);
