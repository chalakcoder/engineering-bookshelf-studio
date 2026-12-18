import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-spark-hi.json';
import {Big, Mono, Pop, Stagger, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · Spark architecture (Hinglish audio, English visuals).
 *  Own "Spark notebook" theme: cream graph paper, ink cards with hard offset shadows. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_SPARK_FRAMES = R.FRAMES;

// ---------- Theme: Spark notebook ----------
const BG = '#FBF6EE';
const GRID = '#EADFCF';
const INK = '#1E2A3A';
const OR = '#E25A1C'; // Spark orange: driver, highlights
const TE = '#0E7C7B'; // teal: executors, done
const VI = '#6D4AFF'; // violet: shuffle / network
const CR = '#C2253D'; // crimson: warnings / skew
const MUT = '#7A6F63';
const W = '#FFFFFF';
const CREAM = '#FBF6EE';
const T_OR = '#FCE3D6';
const T_TE = '#D9EFEE';
const T_VI = '#E9E3FF';
const T_CR = '#F7DCE1';
const PAPER2 = '#F3EADC';
const TRACK = '#E7DDCF';
const GREY = '#B9AE9F';
const SH = `6px 6px 0 ${INK}`;
const GRID_BG: React.CSSProperties = {backgroundColor: BG, backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`, backgroundSize: '40px 40px'};
const card = (border = INK, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `2px solid ${border}`, borderRadius: 14, boxShadow: SH, boxSizing: 'border-box', ...extra});
const CITY = {
  P: {t: 'Pune', c: OR},
  D: {t: 'Delhi', c: TE},
  M: {t: 'Mumbai', c: VI},
};
type City = keyof typeof CITY;

/** Start frame of the nth (0-based) word in segment `seg` that equals `word` (punctuation ignored). */
const atW = (word: string, seg: number, nth = 0) => {
  const ws = data.words.filter((w) => w.seg === seg && w.t.replace(/[।,:?.!]/g, '') === word);
  if (!ws[nth]) throw new Error(`word "${word}" #${nth} not found in segment ${seg}`);
  return Math.round(ws[nth].s * 30);
};

/** Characters of `text` typed so far (≈ cps chars/sec) from frame `a`. */
const typed = (text: string, frame: number, a: number, cps = 30) => text.slice(0, Math.max(0, Math.floor(((frame - a) / 30) * cps)));

// ---------- Small parts ----------
const Tick: React.FC<{at: number; size?: number; color?: string; mark?: string}> = ({at: a, size = 56, color = TE, mark = '✓'}) => {
  const frame = useCurrentFrame();
  const s = springAt(frame, a, 9);
  return (
    <div style={{width: size, height: size, borderRadius: size / 2, backgroundColor: color, border: `2px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: Math.min(1, s * 2), flexShrink: 0}}>
      <Big size={size * 0.58} color={W}>
        {mark}
      </Big>
    </div>
  );
};

const Pill: React.FC<{at: number; color: string; ink?: string; size?: number; children: React.ReactNode}> = ({at: a, color, ink = W, size = 52, children}) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={a}>
      <div style={{display: 'inline-block', backgroundColor: color, border: `2px solid ${INK}`, borderRadius: 14, padding: '10px 28px', boxShadow: SH, transform: `rotate(${wiggle(frame, a + 4, 3)}deg)`}}>
        <Big size={size} color={ink}>
          {children}
        </Big>
      </div>
    </Pop>
  );
};

const FileIcon: React.FC<{w: number; h: number; color: string}> = ({w, h, color}) => (
  <div style={{width: w, height: h, backgroundColor: color, clipPath: 'polygon(0 0, 68% 0, 100% 24%, 100% 100%, 0 100%)', borderRadius: 4, flexShrink: 0}} />
);

/** White notebook panel with a paper header strip. */
const Panel: React.FC<{title: React.ReactNode; right?: React.ReactNode; border?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({title, right, border = INK, style, children}) => (
  <div style={{...card(border), borderWidth: 3, overflow: 'hidden', position: 'relative', ...style}}>
    <div style={{height: 56, backgroundColor: PAPER2, borderBottom: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px'}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: INK, whiteSpace: 'nowrap'}}>{title}</div>
      {right}
    </div>
    {children}
  </div>
);

/** Dark code card with an orange offset shadow. */
const CodeCard: React.FC<{title: string; border?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({title, border = INK, style, children}) => (
  <div style={{backgroundColor: INK, border: `3px solid ${border}`, borderRadius: 14, boxShadow: `6px 6px 0 ${OR}`, overflow: 'hidden', boxSizing: 'border-box', ...style}}>
    <div style={{height: 52, backgroundColor: '#2B3A4F', display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px'}}>
      {[OR, '#3FC1BF', CREAM].map((c) => (
        <div key={c} style={{width: 14, height: 14, borderRadius: 7, backgroundColor: c}} />
      ))}
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: CREAM, marginLeft: 8}}>{title}</div>
    </div>
    {children}
  </div>
);

/** Code text with simple syntax colours (strings teal, method calls orange). */
const Code: React.FC<{text: string}> = ({text}) => (
  <>
    {text.split(/("[^"]*"|\.[A-Za-z_]+(?=\())/).map((p, i) => (
      <span key={i} style={{color: p.startsWith('"') ? '#3FC1BF' : p.startsWith('.') ? '#FF8A57' : CREAM}}>
        {p}
      </span>
    ))}
  </>
);

const Caret: React.FC<{color?: string}> = ({color = CREAM}) => {
  const frame = useCurrentFrame();
  return <span style={{display: 'inline-block', width: 14, height: '0.9em', marginLeft: 2, verticalAlign: '-0.1em', backgroundColor: color, opacity: Math.floor(frame / 12) % 2 ? 0 : 1}} />;
};

const Spinner: React.FC<{color?: string; size?: number}> = ({color = TE, size = 30}) => {
  const frame = useCurrentFrame();
  return <div style={{width: size, height: size, borderRadius: size / 2, border: `${Math.max(6, Math.round(size / 5))}px solid ${TRACK}`, borderTopColor: color, borderRightColor: color, boxSizing: 'border-box', transform: `rotate(${frame * 9}deg)`, flexShrink: 0}} />;
};

/** A bright band sweeping left → right over its (position: relative) parent. */
const Sweep: React.FC<{at: number; dur?: number; color?: string}> = ({at: a, dur = 30, color = 'rgba(226,90,28,0.45)'}) => {
  const frame = useCurrentFrame();
  const p = (frame - a) / dur;
  if (p <= 0 || p >= 1) return null;
  return <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-35 + 135 * p}%`, width: '35%', background: `linear-gradient(90deg, transparent, ${color}, transparent)`, pointerEvents: 'none'}} />;
};

/** Arrow that grows from (x1,y1) to (x2,y2). Positioned in its container's coordinates. */
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; at: number; color?: string; w?: number; dashed?: boolean; len?: number}> = ({x1, y1, x2, y2, at: a, color = INK, w = 5, dashed, len = 12}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, a, len);
  if (p <= 0) return null;
  const xe = x1 + (x2 - x1) * p;
  const ye = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  return (
    <svg width={10} height={10} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <line x1={x1} y1={y1} x2={xe} y2={ye} stroke={color} strokeWidth={w} strokeDasharray={dashed ? '14 9' : undefined} />
      {p > 0.9 ? <polygon points={`${xe},${ye} ${xe - 20 * c + 11 * s},${ye - 20 * s - 11 * c} ${xe - 20 * c - 11 * s},${ye - 20 * s + 11 * c}`} fill={color} /> : null}
    </svg>
  );
};

/** Dots travelling along a line, on a loop, while from ≤ frame ≤ until. */
const Packets: React.FC<{x1: number; y1: number; x2: number; y2: number; from: number; until?: number; color?: string; n?: number; size?: number; square?: boolean}> = ({x1, y1, x2, y2, from, until = 1e9, color = OR, n = 3, size = 22, square}) => {
  const frame = useCurrentFrame();
  // spacing of 28 frames between dots: a 0.5 s sample step never lands on a look-alike frame
  const period = 28 * n;
  if (frame < from || frame > until) return null;
  return (
    <>
      {Array.from({length: n}).map((_, i) => {
        const p = ((frame - from) / period + i / n) % 1;
        return <div key={i} style={{position: 'absolute', left: x1 + (x2 - x1) * p - size / 2, top: y1 + (y2 - y1) * p - size / 2, width: size, height: size, borderRadius: square ? 4 : size / 2, backgroundColor: color, border: `2px solid ${INK}`, boxSizing: 'border-box', opacity: Math.min(1, p * 6, (1 - p) * 6)}} />;
      })}
    </>
  );
};

// ---------- Background ----------
const Page: React.FC = () => (
  <AbsoluteFill style={GRID_BG}>
    <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: OR}} />
    <div style={{position: 'absolute', left: 56, top: 172, width: 372, height: 64, borderRadius: 32, backgroundColor: INK}} />
  </AbsoluteFill>
);

// ---------- Cover / opening card ----------
const FAN = {chipX: 450, chipY: 74, boxW: 160, boxH: 66, gap: 14, top: 170};
const fanBox = (i: number) => ({x: 6 + (i % 5) * (FAN.boxW + FAN.gap), y: FAN.top + Math.floor(i / 5) * (FAN.boxH + 16)});
const FanOut: React.FC = () => (
  <div style={{position: 'relative', width: 880, height: 340}}>
    <svg width={880} height={340} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 10}).map((_, i) => {
        const b = fanBox(i);
        return <line key={i} x1={FAN.chipX} y1={FAN.chipY} x2={b.x + FAN.boxW / 2} y2={b.y} stroke={OR} strokeWidth={3} />;
      })}
    </svg>
    <div style={{position: 'absolute', left: FAN.chipX, top: 0, transform: 'translateX(-50%)', backgroundColor: INK, border: `2px solid ${INK}`, borderRadius: 12, boxShadow: `5px 5px 0 ${OR}`, padding: '12px 22px', fontFamily: MONO, fontWeight: 600, fontSize: 34, whiteSpace: 'nowrap'}}>
      <Code text={'df.groupBy("city").sum()'} />
    </div>
    {Array.from({length: 10}).map((_, i) => {
      const b = fanBox(i);
      return (
        <div key={i} style={{position: 'absolute', left: b.x, top: b.y, width: FAN.boxW, height: FAN.boxH, ...card(INK), boxShadow: `4px 4px 0 ${INK}`, backgroundColor: T_TE, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Mono size={28} color={INK} style={{letterSpacing: 0}}>
            W{i + 1}
          </Mono>
        </div>
      );
    })}
  </div>
);

const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{fontFamily: HEAD, ...(inReel ? {} : GRID_BG)}}>
    {inReel ? null : (
      <>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: OR}} />
        <div style={{position: 'absolute', left: 56, top: 172, width: 372, height: 64, borderRadius: 32, backgroundColor: INK}} />
        <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: CREAM, letterSpacing: 2}}>AWS DATA · SPARK</div>
      </>
    )}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <div style={{display: 'inline-block', backgroundColor: OR, border: `2px solid ${INK}`, boxShadow: `4px 4px 0 ${INK}`, borderRadius: 10, padding: '8px 22px', fontFamily: MONO, fontWeight: 600, fontSize: 34, color: W, letterSpacing: 2}}>APACHE SPARK ON AWS GLUE</div>
      <div style={{fontWeight: 700, fontSize: 112, lineHeight: 1.06, letterSpacing: -2, color: INK, marginTop: 30}}>
        <div>1 line of code.</div>
        <div>10 machines.</div>
        <div style={{color: OR}}>How?</div>
      </div>
      <div style={{fontWeight: 500, fontSize: 52, color: MUT, marginTop: 18}}>Spark architecture, end to end</div>
      <div style={{marginTop: 56}}>
        <FanOut />
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1450, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: INK}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Spark notebook theme. */
export const ReelCqSparkCover: React.FC = () => <CoverBody />;

/** Opening card: the cover, held ~1.8 s, then zooming away into the reel. */
const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const hold = 54;
  if (frame > hold + 12) return null;
  const o = interpolate(frame, [hold, hold + 12], [1, 0], clamp);
  const s = interpolate(frame, [0, hold, hold + 12], [1, 1.03, 1.12], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, bottom: 0, ...GRID_BG, backgroundPosition: '0 -250px'}} />
      <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 55%'}}>
        <CoverBody inReel />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Standard scene container (before the 120px shift). */
const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', left: 80, top: 285, width: 880, height: 1100, ...style}}>{children}</div>;

// ---------- 1. Hook: one line, ten machines ----------
const GY = 0;
const CY = 392;
const wBox = (i: number) => ({x: 22 + (i % 5) * 168, y: GY + 56 + 74 + Math.floor(i / 5) * 84});
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const glue = atW('Glue', 1);
  const das = atW('दस', 1);
  const python = atW('Python', 1);
  const machine = atW('machine', 1);
  const line = atW('line', 1);
  const df = atW('df', 1);
  const das2 = atW('दस', 1, 1);
  const machines = atW('machines', 1);
  const kaise = atW('कैसे', 1);
  const spark = atW('Spark', 1);
  const arch = atW('architecture', 1);
  const query = atW('query', 1);
  const follow = atW('follow', 1);
  const L1 = 'df = spark.read.parquet("s3://sales/")';
  const L2 = 'df.groupBy("city").sum("amount")';
  const t1 = typed(L1, frame, python, 34);
  const t2 = typed(L2, frame, df, 20);
  return (
    <Segment n={1}>
      <Box>
        {/* Glue job */}
        <div style={{position: 'absolute', left: 0, top: GY, width: 880}}>
          <Pop at={glue}>
            <Panel
              title="Glue job · sales_job"
              right={
                <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  <Spinner color={OR} size={30} />
                  <Mono size={26} color={INK} style={{letterSpacing: 0}}>
                    Running
                  </Mono>
                </div>
              }
              style={{height: 330}}
            >
              <div style={{height: 74, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 14}}>
                <Big size={38} color={INK}>
                  Workers: <span style={{color: TE}}>{frame >= das ? '10' : ''}</span>
                </Big>
                <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                  · G.1X
                </Mono>
              </div>
            </Panel>
          </Pop>
        </div>
        {/* fan-out from the code to the ten workers */}
        {Array.from({length: 10}).map((_, i) => {
          const b = wBox(i);
          return (
            <React.Fragment key={i}>
              <Arrow x1={330} y1={CY} x2={b.x + 78} y2={b.y + 72} at={das2 + i} color={OR} w={4} />
              <Packets x1={330} y1={CY} x2={b.x + 78} y2={b.y + 72} from={machines + 10} until={600} n={2} size={18} />
            </React.Fragment>
          );
        })}
        <Packets x1={330} y1={CY} x2={wBox(0).x + 78} y2={wBox(0).y + 72} from={machine} until={das2} n={2} size={22} />
        {Array.from({length: 10}).map((_, i) => {
          const b = wBox(i);
          const lit = frame >= machines + i * 3;
          return (
            <div key={i} style={{position: 'absolute', left: b.x, top: b.y, width: 156, height: 70}}>
              <Pop at={das + 4 + i * 2}>
                <div style={{width: 156, height: 70, ...card(lit ? TE : INK), borderWidth: 3, boxShadow: `4px 4px 0 ${INK}`, backgroundColor: lit ? T_TE : W, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.18 * bump(frame, machines + i * 3, 14)})`}}>
                  <Mono size={28} color={INK} style={{letterSpacing: 0}}>
                    W{i + 1}
                  </Mono>
                </div>
              </Pop>
            </div>
          );
        })}
        {/* code */}
        <div style={{position: 'absolute', left: 0, top: CY, width: 880}}>
          <Pop at={python - 4}>
            <CodeCard title="glue_job.py" border={frame >= line && frame < das2 + 20 ? OR : INK} style={{height: 226}}>
              <div style={{padding: '20px 22px', fontFamily: MONO, fontWeight: 600, fontSize: 31, lineHeight: 1.7}}>
                {[t1, t2].map((l, i) => (
                  <div key={i} style={{display: 'flex', gap: 18, whiteSpace: 'nowrap'}}>
                    <span style={{color: GREY}}>{i + 1}</span>
                    <span style={{backgroundColor: i === 1 && frame >= das2 ? 'rgba(226,90,28,0.35)' : undefined, borderRadius: 6}}>
                      <Code text={l} />
                      {(i === 0 && frame >= python && l.length < L1.length) || (i === 1 && frame >= df && l.length < L2.length) ? <Caret /> : null}
                    </span>
                  </div>
                ))}
              </div>
            </CodeCard>
          </Pop>
        </div>
        {/* compare */}
        <div style={{position: 'absolute', left: 0, top: 656, width: 880, display: 'flex', gap: 22}}>
          <Pop at={machine}>
            <div style={{...card(), padding: '12px 20px'}}>
              <Big size={36} color={INK}>
                Your code: <span style={{color: OR}}>1 machine</span>
              </Big>
            </div>
          </Pop>
          <Pop at={machines}>
            <div style={{...card(), padding: '12px 20px'}}>
              <Big size={36} color={INK}>
                Glue: <span style={{color: TE}}>10 machines</span>
              </Big>
            </div>
          </Pop>
        </div>
        {/* question → title */}
        <div style={{position: 'absolute', left: 0, top: 780, width: 880}}>
          {frame >= kaise && frame < spark ? (
            <Pop at={kaise}>
              <div style={{transform: `rotate(${wiggle(frame, kaise + 4, 8, 40)}deg)`, transformOrigin: 'left center'}}>
                <Big size={170} color={OR}>
                  How?
                </Big>
              </div>
            </Pop>
          ) : null}
          {frame >= spark ? (
            <>
              <Big size={100} color={INK}>
                <Stagger text="Spark" at={spark} />
              </Big>
              <Big size={100} color={OR}>
                <Stagger text="architecture" at={arch} />
              </Big>
              <Pop at={query} style={{marginTop: 22}}>
                <div style={{...card(OR), borderWidth: 3, display: 'inline-flex', alignItems: 'center', gap: 14, padding: '10px 22px'}}>
                  <Big size={38} color={INK}>
                    follow 1 query end to end
                  </Big>
                  <Big size={44} color={OR} style={{transform: `translateX(${frame >= follow ? 12 * Math.sin((frame - follow) / 4) : 0}px)`}}>
                    →
                  </Big>
                </div>
              </Pop>
            </>
          ) : null}
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Driver ----------
const EXX = (i: number) => i * 228;
const Driver: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const drv = atW('driver', 2);
  const code = atW('code', 2);
  const drv2 = atW('driver', 2, 1);
  const dat = atW('data', 2);
  const nahi = atW('नहीं', 2);
  const plan = atW('plan', 2);
  const machines = atW('machines', 2);
  const bant = atW('बाँटना', 2);
  const head = atW('head', 2);
  const orders = atW('orders', 2);
  const steps = ['read', 'groupBy', 'sum'];
  return (
    <Segment n={2}>
      <Box>
        <Pop at={a}>
          <Big size={66} color={INK}>
            The <span style={{color: OR}}>driver</span>
          </Big>
        </Pop>
        {/* driver box */}
        <div style={{position: 'absolute', left: 0, top: 96, width: 540}}>
          <Pop at={drv}>
            <div style={{...card(OR), borderWidth: 4, height: 380, padding: '20px 24px', backgroundColor: T_OR, transform: `scale(${1 + 0.06 * bump(frame, drv2, 18)})`}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Big size={50} color={INK}>
                  DRIVER
                </Big>
                {frame >= drv + 8 ? <Spinner color={OR} size={56} /> : null}
              </div>
              <Mono size={28} color={MUT} style={{letterSpacing: 0, marginTop: 6, opacity: prog(frame, code, 8)}}>
                your code runs here
              </Mono>
              <div style={{marginTop: 12, opacity: prog(frame, code + 6, 8), display: 'inline-block', backgroundColor: INK, borderRadius: 10, padding: '8px 14px', fontFamily: MONO, fontWeight: 600, fontSize: 28}}>
                <Code text={'df.groupBy("city").sum()'} />
              </div>
              <div style={{...card(), marginTop: 18, padding: '10px 16px', opacity: prog(frame, plan - 4, 8), transform: `rotate(${-1.5 + wiggle(frame, plan, 3)}deg)`}}>
                <Mono size={28} color={OR} style={{letterSpacing: 1}}>
                  📋 PLAN
                </Mono>
                <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 4}}>
                  {steps.map((s, i) => (
                    <React.Fragment key={s}>
                      {i ? <Big size={30} color={MUT} style={{opacity: prog(frame, plan + i * 6, 6)}}>→</Big> : null}
                      <Big size={32} color={INK} style={{opacity: prog(frame, plan + i * 6, 6)}}>
                        {s}
                      </Big>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </Pop>
        </div>
        {/* data */}
        <div style={{position: 'absolute', left: 620, top: 140, width: 260}}>
          <Pop at={dat}>
            <div style={{...card(), height: 290, padding: '18px 20px'}}>
              <Big size={40} color={INK}>
                S3 data
              </Big>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 54px)', gap: 14, marginTop: 20}}>
                {Array.from({length: 6}).map((_, i) => (
                  <FileIcon key={i} w={54} h={70} color={GREY} />
                ))}
              </div>
            </div>
          </Pop>
        </div>
        <Arrow x1={545} y1={285} x2={612} y2={285} at={dat + 6} color={GREY} dashed />
        {frame >= nahi ? (
          <div style={{position: 'absolute', left: 548, top: 250}}>
            <Tick at={nahi} size={70} color={CR} mark="✗" />
          </div>
        ) : null}
        {/* executors */}
        {[0, 1, 2, 3].map((i) => (
          <React.Fragment key={i}>
            <Arrow x1={270} y1={478} x2={EXX(i) + 98} y2={640} at={machines + i * 4} color={OR} w={4} />
            <Packets x1={270} y1={478} x2={EXX(i) + 98} y2={640} from={bant} n={2} size={24} square />
            <div style={{position: 'absolute', left: EXX(i), top: 644, width: 196}}>
              <Pop at={machines + i * 4}>
                <div style={{...card(TE), borderWidth: 3, height: 150, backgroundColor: T_TE, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.12 * bump(frame, orders + i * 3, 16)})`}}>
                  <Big size={32} color={INK}>
                    Executor
                  </Big>
                  <Mono size={30} color={TE}>
                    #{i + 1}
                  </Mono>
                </div>
              </Pop>
            </div>
          </React.Fragment>
        ))}
        {/* labels */}
        <div style={{position: 'absolute', left: 0, top: 836, width: 880}}>
          <Pop at={nahi}>
            <Big size={42} color={CR}>
              ✗ Never touches the data
            </Big>
          </Pop>
          <Pop at={plan} style={{marginTop: 12}}>
            <Big size={42} color={TE}>
              ✓ Plans + hands out work
            </Big>
          </Pop>
          <div style={{marginTop: 26}}>
            <Pill at={head} color={W} ink={INK} size={36}>
              👨‍🍳 Head chef: takes orders, doesn&apos;t cook
            </Pill>
          </div>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Lazy plan ----------
const PLAN = ['Read parquet', 'Filter amount > 0', 'GroupBy city · sum'];
const Lazy: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const rd = atW('read', 3);
  const fl = atW('filter', 3);
  const gb = atW('groupBy', 3);
  const kuch = atW('कुछ', 3);
  const plan = atW('plan', 3);
  const action = atW('action', 3);
  const write = atW('write', 3);
  const count = atW('count', 3);
  const lazy = atW('lazy', 3);
  const full = atW('पूरा', 3);
  const opt = atW('optimize', 3);
  const lines = ['df = spark.read.parquet("s3://sales/")', 'df = df.filter(df.amount > 0)', 'out = df.groupBy("city").sum("amount")'];
  const starts = [rd, fl, gb];
  const running = frame >= write;
  const op = prog(frame, opt, 20);
  const rowY = [0, 88 * (1 - op), 176 - 88 * op];
  return (
    <Segment n={3}>
      <Box>
        <Pop at={a}>
          <Big size={66} color={INK}>
            Nothing runs… <span style={{color: OR}}>yet</span>
          </Big>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 96, width: 880}}>
          <Pop at={a + 6}>
            <CodeCard title="glue_job.py" style={{height: 250}}>
              <div style={{padding: '16px 22px', fontFamily: MONO, fontWeight: 600, fontSize: 29, lineHeight: 1.75}}>
                {lines.map((l, i) => {
                  const t = typed(l, frame, starts[i] - (i === 0 ? 12 : 0), 44);
                  return (
                    <div key={i} style={{display: 'flex', gap: 16, whiteSpace: 'nowrap', minHeight: 50}}>
                      <span style={{color: GREY}}>{i + 1}</span>
                      <span>
                        <Code text={t} />
                        {frame >= starts[i] && t.length < l.length ? <Caret /> : null}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CodeCard>
          </Pop>
        </div>
        {/* plan */}
        <div style={{position: 'absolute', left: 0, top: 376, width: 880}}>
          <Pop at={rd + 6}>
            <Panel
              title="Spark plan"
              border={running ? TE : INK}
              right={
                running ? (
                  <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                    <Spinner color={TE} />
                    <Mono size={26} color={TE} style={{letterSpacing: 0}}>
                      running
                    </Mono>
                  </div>
                ) : (
                  <Mono size={26} color={MUT} style={{letterSpacing: 0, opacity: prog(frame, kuch, 8)}}>
                    💤 not running
                  </Mono>
                )
              }
              style={{height: 340}}
            >
              <div style={{position: 'relative', margin: '14px 16px', height: 260}}>
                {PLAN.map((p, i) => {
                  const act = frame >= write + i * 8;
                  const fill = prog(frame, write + i * 8, 50);
                  const label = i === 0 && op > 0.5 ? 'Read parquet + filter' : p;
                  return (
                    <div key={p} style={{position: 'absolute', left: 0, right: 0, top: rowY[i], height: 76, borderRadius: 10, border: `3px ${act ? 'solid' : 'dashed'} ${act ? TE : GREY}`, overflow: 'hidden', opacity: prog(frame, starts[i] + 10, 8) * (i === 1 ? 1 - op : 1), display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px', backgroundColor: W, boxSizing: 'border-box'}}>
                      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, backgroundColor: T_TE}} />
                      <div style={{position: 'relative', width: 46, height: 46, borderRadius: 23, border: `2px solid ${act ? TE : GREY}`, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: W}}>
                        <Big size={28} color={act ? TE : MUT}>
                          {i + 1}
                        </Big>
                      </div>
                      <Big size={36} color={act ? INK : MUT} style={{position: 'relative'}}>
                        {label}
                      </Big>
                      {i === 0 && frame >= opt + 10 ? (
                        <div style={{position: 'relative', marginLeft: 'auto', transform: `scale(${springAt(frame, opt + 10)})`, backgroundColor: TE, border: `2px solid ${INK}`, borderRadius: 8, padding: '2px 12px'}}>
                          <Mono size={26} color={W} style={{letterSpacing: 0}}>
                            ✓ optimized
                          </Mono>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
                {/* zzz while lazy */}
                {frame >= gb + 25 && !running
                  ? [0, 1, 2].map((j) => {
                      const ph = ((frame - gb - 25) / 84 + j / 3) % 1;
                      return (
                        <div key={j} style={{position: 'absolute', left: 740 + j * 34, top: 200 - 170 * ph, opacity: Math.sin(Math.PI * ph)}}>
                          <Big size={40 + j * 8} color={VI}>
                            z
                          </Big>
                        </div>
                      );
                    })
                  : null}
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 760, width: 880, display: 'flex', alignItems: 'center', gap: 20}}>
          <Mono size={30} color={MUT} style={{opacity: prog(frame, plan, 8)}}>
            {frame >= action ? 'ACTION:' : 'just a plan…'}
          </Mono>
          {['write()', 'count()'].map((b, i) => {
            const on = frame >= (i ? count : write);
            return (
              <Pop key={b} at={action + i * 4}>
                <div style={{...card(), backgroundColor: on ? OR : W, padding: '8px 22px', transform: `scale(${1 + 0.2 * bump(frame, i ? count : write, 14)})`}}>
                  <Mono size={38} color={on ? W : INK} style={{letterSpacing: 0}}>
                    {b}
                  </Mono>
                </div>
              </Pop>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 0, top: 880, width: 880}}>
          <Pop at={lazy}>
            <Big size={64} color={OR}>
              Lazy evaluation
            </Big>
          </Pop>
          <Big size={38} color={INK} style={{marginTop: 12}}>
            <Stagger text="→ Spark sees the full plan → optimizes it" at={full} gap={5} />
          </Big>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Stages + shuffle ----------
const SRC: City[][] = [
  ['P', 'D', 'M', 'D', 'P'],
  ['M', 'P', 'D', 'M', 'D'],
  ['P', 'M', 'P', 'D', 'M'],
];
const COLX = [0, 305, 610];
const DEST: Record<City, number> = {P: 0, D: 1, M: 2};
const S1Y = 200;
const S2Y = 726;
const FLIGHTS = (() => {
  const rows: {m: number; k: number; c: City; j: number; idx: number}[] = [];
  const perCity: Record<City, number> = {P: 0, D: 0, M: 0};
  (['P', 'D', 'M'] as City[]).forEach((c) => {
    SRC.forEach((col, m) =>
      col.forEach((cc, k) => {
        if (k === 4 || cc !== c) return;
        rows.push({m, k, c, j: perCity[c]++, idx: rows.length});
      }),
    );
  });
  return rows;
})();
const Shuffle: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const stages = atW('stages', 4);
  const rd = atW('Read', 4);
  const fl = atW('filter', 4);
  const mach = atW('machine', 4);
  const gb = atW('groupBy', 4);
  const pune = atW('Pune', 4);
  const rows = atW('rows', 4);
  const dat = atW('data', 4, 1);
  const net = atW('network', 4);
  const sh = atW('shuffle', 4);
  const sh2 = atW('shuffle', 4, 1);
  const naya = atW('नया', 4);
  const stg = atW('stage', 4);
  const s2on = frame >= naya;
  const band = (top: number, h: number, at: number, active: boolean, color: string, label: React.ReactNode) => (
    <div style={{position: 'absolute', left: -10, top, width: 900, height: h, opacity: prog(frame, at, 10)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `3px ${active ? 'solid' : 'dashed'} ${active ? color : GREY}`, backgroundColor: active ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.35)'}} />
      <div style={{position: 'absolute', left: 20, top: 12}}>
        <Mono size={30} color={active ? color : MUT} style={{letterSpacing: 1}}>
          {label}
        </Mono>
      </div>
    </div>
  );
  return (
    <Segment n={4}>
      <Box>
        <Pop at={a}>
          <Big size={64} color={INK}>
            Stages + <span style={{color: VI}}>shuffle</span>
          </Big>
        </Pop>
        {band(92, 380, stages, frame >= rd, OR, 'STAGE 1 · read → filter')}
        {/* shuffle band */}
        <div style={{position: 'absolute', left: -10, top: 494, width: 900, height: 104, opacity: prog(frame, stages + 8, 10), borderRadius: 16, border: `3px ${frame >= net ? 'solid' : 'dashed'} ${frame >= net ? VI : GREY}`, backgroundColor: frame >= sh ? T_VI : 'rgba(255,255,255,0.35)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Sweep at={sh} dur={30} color="rgba(109,74,255,0.45)" />
          <Big size={34} color={frame >= net ? VI : MUT} style={{position: 'relative', opacity: frame >= net ? 1 : 0.6, transform: `scale(${1 + 0.12 * bump(frame, sh, 18)})`}}>
            {frame >= net ? 'SHUFFLE = data moves over the network' : 'shuffle'}
          </Big>
        </div>
        {band(620, 400, stages + 14, s2on, TE, 'STAGE 2 · sum per city')}
        {/* machine labels */}
        {COLX.map((x, m) => (
          <React.Fragment key={m}>
            <div style={{position: 'absolute', left: x + 10, top: 148, display: 'flex', alignItems: 'center', gap: 10, opacity: prog(frame, stages + 20 + m * 4, 8)}}>
              <Mono size={28} color={INK} style={{letterSpacing: 0}}>
                Machine {m + 1}
              </Mono>
              {frame >= mach - 6 && frame < dat ? <Spinner color={OR} size={34} /> : null}
            </div>
            <div style={{position: 'absolute', left: x + 10, top: 184, width: 250 * interpolate(frame, [mach - 6, gb], [0, 1], clamp), height: 10, borderRadius: 5, backgroundColor: OR, opacity: frame >= mach - 6 ? 1 : 0}} />
            <div style={{position: 'absolute', left: x + 10, top: 676, display: 'flex', alignItems: 'center', gap: 10, opacity: prog(frame, stages + 24 + m * 4, 8)}}>
              <Mono size={28} color={INK} style={{letterSpacing: 0}}>
                M{m + 1}
              </Mono>
              {frame >= rows ? (
                <Mono size={28} color={CITY[(['P', 'D', 'M'] as City[])[m]].c} style={{letterSpacing: 0, opacity: prog(frame, rows, 8)}}>
                  → {CITY[(['P', 'D', 'M'] as City[])[m]].t}
                </Mono>
              ) : null}
              {frame >= dat + 100 ? <Spinner color={TE} size={28} /> : null}
            </div>
            {/* target slots */}
            {[0, 1, 2, 3].map((j) => (
              <div key={j} style={{position: 'absolute', left: x + 10, top: S2Y + j * 52, width: 250, height: 44, borderRadius: 8, border: `2px dashed ${CITY[(['P', 'D', 'M'] as City[])[m]].c}`, boxSizing: 'border-box', opacity: prog(frame, rows + j * 3, 8)}} />
            ))}
            {/* sums */}
            <div style={{position: 'absolute', left: x + 10, top: 940, width: 250}}>
              <Pop at={stg + m * 5}>
                <div style={{...card(CITY[(['P', 'D', 'M'] as City[])[m]].c), borderWidth: 3, boxShadow: `4px 4px 0 ${INK}`, padding: '4px 0', textAlign: 'center'}}>
                  <Big size={32} color={INK}>
                    Σ {CITY[(['P', 'D', 'M'] as City[])[m]].t}
                  </Big>
                </div>
              </Pop>
            </div>
          </React.Fragment>
        ))}
        {/* network packets */}
        <Packets x1={40} y1={576} x2={840} y2={576} from={net} color={VI} n={3} size={20} />
        <Packets x1={840} y1={576} x2={40} y2={576} from={net + 10} color={OR} n={2} size={20} />
        {/* rows */}
        {SRC.map((col, m) =>
          col.map((c, k) => {
            const f = FLIGHTS.find((r) => r.m === m && r.k === k);
            const dropped = k === 4;
            const appear = rd - 14 + m * 4 + k * 3;
            const t0 = f ? dat + f.idx * 6 : 0;
            const p = f ? prog(frame, t0, 36) : 0;
            const sx = COLX[m] + 10;
            const sy = S1Y + k * 52;
            const dx = f ? COLX[DEST[c]] + 10 : sx;
            const dy = f ? S2Y + f.j * 52 : sy;
            const x = sx + (dx - sx) * p;
            const y = sy + (dy - sy) * p;
            const o = prog(frame, appear, 8) * (dropped ? 1 - prog(frame, fl + 16, 12) : 1);
            const glow = c === 'P' && frame >= pune && frame < dat + 6 ? 0.5 - 0.5 * Math.cos((frame - pune) / 4.5) : 0;
            const hl = bump(frame, gb + 4, 20);
            return (
              <div key={`${m}-${k}`} style={{position: 'absolute', left: x, top: y - (1 - prog(frame, appear, 10)) * 30, width: 250, height: 44, borderRadius: 8, backgroundColor: CITY[c].c, border: `2px solid ${INK}`, boxSizing: 'border-box', opacity: o, display: 'flex', alignItems: 'center', paddingLeft: 14, transform: `scale(${1 + 0.1 * Math.sin(Math.PI * p) + 0.12 * glow + 0.05 * hl})`, boxShadow: glow > 0.1 ? `0 0 ${30 * glow}px ${OR}` : `3px 3px 0 ${INK}`, zIndex: p > 0 && p < 1 ? 5 : 1}}>
                <Big size={28} color={W}>
                  {CITY[c].t}
                </Big>
                {dropped ? <div style={{position: 'absolute', left: 6, right: 6, top: 19, height: 4, backgroundColor: INK, transform: `scaleX(${prog(frame, fl + 4, 10)})`, transformOrigin: 'left'}} /> : null}
              </div>
            );
          }),
        )}
        <div style={{position: 'absolute', left: 0, top: 1034, width: 880}}>
          <Pop at={sh2}>
            <Big size={40} color={INK}>
              New <span style={{color: TE}}>stage</span> starts at every <span style={{color: VI}}>shuffle</span>
            </Big>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. Partitions + tasks ----------
const S0 = atW('cores', 5) + 12;
const dur = (id: number) => 56 + ((id * 37) % 34);
const SCHED = (() => {
  const start: number[] = [];
  const end: number[] = [];
  for (let s = 0; s < 40; s++) {
    let t = S0 + (s % 7) * 2;
    for (let id = s; id < 100; id += 40) {
      start[id] = t;
      end[id] = t + dur(id);
      t = end[id] + 3;
    }
  }
  return {start, end};
})();
const exPos = (e: number) => ({x: (e % 5) * 179, y: 430 + Math.floor(e / 5) * 214});
const Tasks: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const tuk = atW('टुकड़ों', 5);
  const parts = atW('partitions', 5);
  const task = atW('task', 5);
  const execs = atW('executors', 5);
  const exec = atW('executor', 5);
  const cores = atW('cores', 5);
  const core = atW('core', 5);
  const das = atW('दस', 5);
  const sath = atW('साथ-साथ', 5);
  const done = SCHED.end.filter((e) => e <= frame).length;
  const nTasks = Math.round(100 * prog(frame, task, 60));
  return (
    <Segment n={5}>
      <Box>
        <Pop at={a}>
          <Big size={64} color={INK}>
            Partitions → <span style={{color: TE}}>tasks</span>
          </Big>
        </Pop>
        {/* data block → 100 tiles */}
        <div style={{position: 'absolute', left: 0, top: 100, width: 876, height: 216}}>
          <div style={{position: 'absolute', inset: 0, ...card(), backgroundColor: OR, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(frame, a + 2, 8) * (1 - prog(frame, tuk + 10, 24))}}>
            <Big size={48} color={W}>
              sales data
            </Big>
          </div>
          {Array.from({length: 100}).map((_, i) => {
            const col = i % 20;
            const row = Math.floor(i / 20);
            const st = SCHED.start[i];
            const en = SCHED.end[i];
            const bg = frame >= en ? TE : frame >= st ? OR : T_OR;
            return <div key={i} style={{position: 'absolute', left: col * 44, top: row * 44, width: 40, height: 40, borderRadius: 6, backgroundColor: bg, border: `2px solid ${INK}`, boxSizing: 'border-box', opacity: prog(frame, tuk + col * 2, 8), transform: `scale(${1 + 0.25 * bump(frame, task + col * 2, 12) + (frame >= parts && frame < S0 && ((((frame - parts) / 1.5 - col) % 24) + 24) % 24 < 3 ? 0.18 : 0)})`, borderColor: frame >= parts && frame < S0 && ((((frame - parts) / 1.5 - col) % 24) + 24) % 24 < 3 ? OR : INK}} />;
          })}
        </div>
        <div style={{position: 'absolute', left: 0, top: 336, width: 880, display: 'flex', alignItems: 'baseline', gap: 16}}>
          <Pop at={parts}>
            <Big size={42} color={INK}>
              100 partitions
            </Big>
          </Pop>
          {frame >= task ? (
            <Big size={42} color={TE}>
              = {nTasks} tasks
            </Big>
          ) : null}
          <div style={{marginLeft: 'auto', opacity: prog(frame, S0, 8)}}>
            <Mono size={30} color={TE} style={{letterSpacing: 0}}>
              done {done}/100
            </Mono>
          </div>
        </div>
        {/* executors */}
        {Array.from({length: 10}).map((_, e) => {
          const p = exPos(e);
          return (
            <div key={e} style={{position: 'absolute', left: p.x, top: p.y, width: 164}}>
              <Pop at={execs + e * 3}>
                <div style={{...card(TE), borderWidth: 3, height: 196, padding: '8px 10px', backgroundColor: W, transform: `scale(${1 + 0.1 * bump(frame, exec, 18)})`}}>
                  <Mono size={28} color={INK} style={{letterSpacing: 0}}>
                    Exec {e + 1}
                  </Mono>
                  <div style={{display: 'flex', gap: 8, marginTop: 8}}>
                    {[0, 1, 2, 3].map((c) => {
                      const s = e * 4 + c;
                      let fill = 0;
                      let col = OR;
                      for (let id = s; id < 100; id += 40) {
                        if (frame >= SCHED.start[id] && frame < SCHED.end[id]) {
                          fill = (frame - SCHED.start[id]) / (SCHED.end[id] - SCHED.start[id]);
                          col = OR;
                        } else if (frame >= SCHED.end[id]) {
                          fill = 1;
                          col = TE;
                        }
                      }
                      return (
                        <div key={c} style={{position: 'relative', width: 30, height: 124, borderRadius: 6, border: `2px solid ${frame >= cores ? INK : GREY}`, backgroundColor: TRACK, overflow: 'hidden', boxSizing: 'border-box', transform: `scale(${1 + 0.2 * bump(frame, cores + c * 2, 14)})`}}>
                          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fill * 100}%`, backgroundColor: col}} />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Pop>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 0, top: 400 - 4, opacity: prog(frame, cores, 8)}}>
          <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
            10 executors × 4 cores
          </Mono>
        </div>
        <div style={{position: 'absolute', left: 0, top: 880, width: 880}}>
          <Pop at={core}>
            <Big size={46} color={INK}>
              1 core = <span style={{color: OR}}>1 task</span> at a time
            </Big>
          </Pop>
          <Pop at={das} style={{marginTop: 14}}>
            <Big size={38} color={TE} style={{transform: `scale(${1 + 0.06 * bump(frame, sath, 20)})`, transformOrigin: 'left center'}}>
              10 machines → hundreds of tasks in parallel
            </Big>
          </Pop>
        </div>
        {/* extra beat before scheduling: tasks flow toward the executors */}
        <Packets x1={640} y1={320} x2={640} y2={430} from={task} until={S0} color={OR} n={3} size={24} square />
      </Box>
    </Segment>
  );
};

// ---------- 6. Executors + Glue ----------
const CHECKS = [
  {t: 'Driver plans', w: 'driver', n: 1, c: OR},
  {t: 'Shuffle splits stages', w: 'shuffle', n: 0, c: VI},
  {t: '1 partition = 1 task', w: 'partition', n: 0, c: OR},
  {t: 'Executors do the work', w: 'executors', n: 1, c: TE},
];
const Glue: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const s3 = atW('S', 6);
  const padh = atW('पढ़ते', 6);
  const kaam = atW('काम', 6);
  const result = atW('result', 6);
  const drv = atW('driver', 6);
  const glue = atW('Glue', 6);
  const workers = atW('workers', 6);
  const dpu = atW('D', 6);
  const execs = atW('executors', 6);
  const spark = atW('Spark', 6);
  const stages = atW('stages', 6);
  const tasks = atW('tasks', 6);
  const yaad = atW('याद', 6);
  const phaseB = prog(frame, yaad - 6, 12);
  const box = (x: number, at: number, border: string, tint: string, title: string, sub: React.ReactNode) => (
    <div style={{position: 'absolute', left: x, top: 90, width: 230}}>
      <Pop at={at}>
        <div style={{...card(border), borderWidth: 3, height: 190, backgroundColor: tint, padding: '16px 18px'}}>
          <Big size={38} color={INK}>
            {title}
          </Big>
          <div style={{marginTop: 10}}>{sub}</div>
        </div>
      </Pop>
    </div>
  );
  const uiRows = [
    {id: '0', d: 'read + filter', n: 100, at: stages},
    {id: '1', d: 'sum by city', n: 200, at: tasks},
  ];
  return (
    <Segment n={6}>
      <Box>
        <Pop at={a}>
          <Big size={64} color={INK}>
            Executors <span style={{color: TE}}>do the work</span>
          </Big>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 1100, opacity: 1 - phaseB}}>
          {box(
            0,
            s3 - 4,
            INK,
            W,
            'S3',
            <div style={{display: 'flex', gap: 10}}>
              {[0, 1, 2].map((i) => (
                <FileIcon key={i} w={44} h={58} color={GREY} />
              ))}
            </div>,
          )}
          {box(
            325,
            a + 4,
            TE,
            T_TE,
            'Executor',
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <Spinner color={TE} size={40} />
              <Mono size={28} color={TE} style={{letterSpacing: 0, opacity: prog(frame, kaam, 8)}}>
                working
              </Mono>
            </div>,
          )}
          {box(
            650,
            drv - 4,
            OR,
            T_OR,
            'Driver',
            <Mono size={28} color={OR} style={{letterSpacing: 0}}>
              gets results
            </Mono>,
          )}
          <Arrow x1={232} y1={185} x2={322} y2={185} at={padh} color={INK} />
          <Packets x1={232} y1={185} x2={322} y2={185} from={padh + 10} until={yaad + 6} color={GREY} n={2} size={20} square />
          <Arrow x1={557} y1={185} x2={647} y2={185} at={result} color={TE} />
          <Packets x1={557} y1={185} x2={647} y2={185} from={result + 10} until={yaad + 6} color={TE} n={2} size={20} />
          <div style={{position: 'absolute', left: 236, top: 296, opacity: prog(frame, padh, 8)}}>
            <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
              read
            </Mono>
          </div>
          <div style={{position: 'absolute', left: 560, top: 296, opacity: prog(frame, result, 8)}}>
            <Mono size={26} color={TE} style={{letterSpacing: 0}}>
              result
            </Mono>
          </div>
          {/* Glue config */}
          <div style={{position: 'absolute', left: 0, top: 344, width: 880}}>
            <Pop at={glue}>
              <Panel title="Glue job · Job details" style={{height: 364}}>
                <div style={{padding: '10px 22px'}}>
                  {[
                    {k: 'Worker type', v: 'G.1X', at: glue + 6},
                    {k: 'Number of workers', v: '10', at: workers},
                  ].map((r, i) => (
                    <div key={r.k} style={{display: 'flex', alignItems: 'center', gap: 18, height: 80, opacity: prog(frame, r.at - 4, 8)}}>
                      <Big size={32} color={MUT} style={{width: 320}}>
                        {r.k}
                      </Big>
                      <div style={{...card(i === 1 && frame >= workers ? OR : INK), boxShadow: 'none', padding: '6px 18px', minWidth: 120, transform: `scale(${1 + 0.15 * bump(frame, r.at, 14)})`}}>
                        <Mono size={34} color={INK} style={{letterSpacing: 0}}>
                          {r.v}
                        </Mono>
                      </div>
                      {i === 1 && frame >= execs ? (
                        <Pop at={execs}>
                          <div style={{display: 'flex', alignItems: 'center', gap: 10, backgroundColor: TE, border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 16px', boxShadow: `4px 4px 0 ${INK}`}}>
                            <Big size={32} color={W}>
                              = executors
                            </Big>
                          </div>
                        </Pop>
                      ) : null}
                    </div>
                  ))}
                  <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 14, height: 56}}>
                    <Pop at={dpu}>
                      <div style={{backgroundColor: OR, border: `2px solid ${INK}`, borderRadius: 10, padding: '4px 16px'}}>
                        <Mono size={30} color={W} style={{letterSpacing: 1}}>
                          DPU
                        </Mono>
                      </div>
                    </Pop>
                    <Mono size={28} color={INK} style={{letterSpacing: 0, opacity: prog(frame, dpu + 8, 8)}}>
                      G.1X = 1 DPU · 4 vCPU · 16 GB
                    </Mono>
                  </div>
                  <Mono size={26} color={MUT} style={{letterSpacing: 0, marginTop: 4, opacity: prog(frame, execs + 12, 8)}}>
                    (one worker hosts the driver)
                  </Mono>
                </div>
              </Panel>
            </Pop>
          </div>
          {/* Spark UI */}
          <div style={{position: 'absolute', left: 0, top: 736, width: 880}}>
            <Pop at={spark}>
              <Panel title="Spark UI › Stages" border={frame >= stages ? TE : INK} style={{height: 300}}>
                <div style={{display: 'flex', height: 56, alignItems: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: MUT, borderBottom: `2px solid ${TRACK}`}}>
                  <div style={{width: 130, paddingLeft: 18}}>Stage</div>
                  <div style={{width: 300}}>Description</div>
                  <div>Tasks</div>
                </div>
                {uiRows.map((r) => {
                  const p = prog(frame, r.at, 30);
                  return (
                    <div key={r.id} style={{display: 'flex', height: 86, alignItems: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: INK, borderBottom: `2px solid ${TRACK}`, opacity: prog(frame, spark + 8 + Number(r.id) * 6, 8)}}>
                      <div style={{width: 130, paddingLeft: 18}}>{r.id}</div>
                      <div style={{width: 300}}>{r.d}</div>
                      <div style={{width: 180, height: 26, borderRadius: 6, backgroundColor: TRACK, overflow: 'hidden', border: `2px solid ${INK}`}}>
                        <div style={{width: `${p * 100}%`, height: '100%', backgroundColor: TE}} />
                      </div>
                      <div style={{marginLeft: 14, fontSize: 28}}>
                        {Math.round(r.n * p)}/{r.n}
                        {p >= 1 ? ' ✓' : ''}
                      </div>
                    </div>
                  );
                })}
              </Panel>
            </Pop>
          </div>
        </div>
        {/* recap */}
        {frame >= yaad - 6 ? (
          <div style={{position: 'absolute', left: 0, top: 100, width: 880, opacity: phaseB}}>
            <Mono size={38} color={INK}>
              REMEMBER
            </Mono>
            <div style={{height: 12, width: 880 * interpolate(frame, [yaad, yaad + 230], [0, 1], clamp), backgroundColor: OR, border: `2px solid ${INK}`, borderRadius: 6, marginTop: 10, marginBottom: 28, boxSizing: 'border-box'}} />
            {CHECKS.map((c, i) => {
              const t = atW(c.w, 6, c.n);
              const on = frame >= t;
              return (
                <div key={c.t} style={{...card(on ? c.c : INK), borderWidth: 3, height: 160, marginBottom: 26, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', position: 'relative', overflow: 'hidden', backgroundColor: on ? W : '#FFFDF9', opacity: prog(frame, yaad + i * 4, 8), transform: `translateX(${(1 - prog(frame, yaad + i * 4, 12)) * -40}px) scale(${1 + 0.05 * bump(frame, t, 16)})`}}>
                  <Sweep at={t} dur={26} />
                  <div style={{position: 'relative', width: 72, height: 72, borderRadius: 36, backgroundColor: on ? c.c : W, border: `3px solid ${on ? INK : GREY}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                    <Big size={40} color={on ? W : MUT}>
                      {on ? '✓' : String(i + 1)}
                    </Big>
                  </div>
                  <Big size={56} color={INK} style={{position: 'relative'}}>
                    {c.t}
                  </Big>
                </div>
              );
            })}
          </div>
        ) : null}
      </Box>
    </Segment>
  );
};

// ---------- 7. Cliffhanger + CTA ----------
const SKEW = 3;
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const socho = atW('सोचो', 7);
  const part = atW('partition', 7);
  const pachas = atW('पचास', 7);
  const khali = atW('खाली', 7);
  const ghante = atW('घंटों', 7);
  const agli = atW('अगली', 7);
  const aap = atW('आपने', 7);
  const atka = atW('अटका', 7);
  const dekha = atW('देखा', 7);
  const comment = atW('Comment', 7);
  const follow = atW('Follow', 7);
  const phase = prog(frame, aap - 8, 12);
  const sw = 14 + 686 * interpolate(frame, [part, aap], [0, 1], clamp);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      {phase < 1 ? (
        <Box style={{opacity: 1 - phase}}>
          <Pop at={socho - 8}>
            <Big size={58} color={INK}>
              What if 1 partition is <span style={{color: CR}}>50× bigger</span>?
            </Big>
          </Pop>
          {Array.from({length: 6}).map((_, i) => {
            const y = 190 + i * 112;
            const skew = i === SKEW;
            const w = skew ? sw : 14 * prog(frame, part + i * 3, 6);
            const idle = !skew && frame >= khali;
            return (
              <div key={i} style={{position: 'absolute', left: 0, top: y, width: 880, height: 80, opacity: prog(frame, a + 4 + i * 3, 8)}}>
                <div style={{position: 'absolute', left: 0, top: 18}}>
                  <Mono size={30} color={idle ? GREY : INK} style={{letterSpacing: 0}}>
                    Task {i + 1}
                  </Mono>
                </div>
                <div style={{position: 'absolute', left: 160, top: 10, width: 720, height: 60, borderRadius: 10, backgroundColor: TRACK, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />
                <div style={{position: 'absolute', left: 160, top: 10, width: w, height: 60, borderRadius: 10, backgroundColor: skew ? CR : TE, border: `2px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 16, overflow: 'hidden'}}>
                  {skew && frame >= pachas && w > 220 ? (
                    <Big size={30} color={W} style={{whiteSpace: 'nowrap'}}>
                      50× data
                    </Big>
                  ) : null}
                </div>
                {skew && frame < aap ? (
                  <div style={{position: 'absolute', left: 160 + w + 10, top: 24}}>
                    <Spinner color={CR} size={32} />
                  </div>
                ) : null}
                {!skew && frame >= part + i * 3 + 10 ? (
                  <div style={{position: 'absolute', left: 190, top: 16, display: 'flex', alignItems: 'center', gap: 12}}>
                    <Tick at={part + i * 3 + 10} size={46} />
                    {idle ? (
                      <Pop at={khali + i * 3}>
                        <div style={{backgroundColor: W, border: `2px solid ${GREY}`, borderRadius: 8, padding: '2px 12px'}}>
                          <Mono size={26} color={MUT} style={{letterSpacing: 1}}>
                            idle
                          </Mono>
                        </div>
                      </Pop>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 0, top: 900, width: 880, display: 'flex', alignItems: 'center', gap: 18}}>
            <Pop at={ghante}>
              <div style={{...card(CR), borderWidth: 3, backgroundColor: T_CR, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 12}}>
                <Spinner color={CR} size={34} />
                <Big size={34} color={CR}>
                  Job runs for hours
                </Big>
              </div>
            </Pop>
            <Pill at={agli} color={OR} size={38}>
              Next reel: data skew
            </Pill>
          </div>
        </Box>
      ) : null}
      {frame >= aap - 8 ? (
        <div style={{position: 'absolute', left: 80, top: 330, width: 880, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', opacity: phase}}>
          <div style={{...card(OR), borderWidth: 4, padding: '36px 36px', marginBottom: 56, position: 'relative', overflow: 'hidden'}}>
            <Sweep at={atW('बताइए', 7)} dur={34} />
            <Big size={62} color={INK} style={{position: 'relative'}}>
              <Stagger text="Ever seen a stuck task in the Spark UI?" at={aap} gap={8} color={(w) => (w === 'stuck' && frame >= atka ? CR : w === 'Spark' ? OR : undefined)} />
            </Big>
            <div style={{position: 'relative', marginTop: 24, opacity: prog(frame, comment - 4, 10), transform: `translateY(${(1 - prog(frame, comment - 4, 12)) * 20}px)`}}>
              <Big size={50} color={OR}>
                Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 16 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
              </Big>
            </div>
          </div>
          <Pop at={aap + 60}>
            <LogoMark size={190} bg grow={prog(frame, aap + 62, 90)} />
          </Pop>
          <Pop at={dekha} style={{marginTop: 36}}>
            <Big size={76} color={INK}>
              {CHANNEL}
            </Big>
            <Big size={54} color={MUT} style={{marginTop: 16}}>
              AWS Data · Spark
            </Big>
          </Pop>
          <Pop at={follow} style={{marginTop: 60}}>
            <div style={{backgroundColor: OR, border: `3px solid ${INK}`, borderRadius: 14, padding: '22px 60px', transform: `scale(${breathe})`, boxShadow: SH}}>
              <Big size={70} color={W}>
                Follow for more →
              </Big>
            </div>
          </Pop>
        </div>
      ) : null}
    </Segment>
  );
};

export const ReelCqSparkHi: React.FC = () => (
  <R.Shell series="AWS DATA · SPARK" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Driver />
      <Lazy />
      <Shuffle />
      <Tasks />
      <Glue />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
