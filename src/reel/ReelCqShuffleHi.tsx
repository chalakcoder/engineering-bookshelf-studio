import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-shuffle-hi.json';
import {Big, Mono, Pop, Stagger, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · Spark shuffle and broadcast join (Hinglish audio, English visuals). Spark series part 4.
 *  Own "Spark notebook" theme: cream graph paper, ink cards with hard offset shadows. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_SHUFFLE_FRAMES = R.FRAMES;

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
const T_TE = '#D9EFEE';
const T_CR = '#F7DCE1';
const PAPER2 = '#F3EADC';
const TRACK = '#E7DDCF';
const GREY = '#B9AE9F';
const SH = `6px 6px 0 ${INK}`;
const GRID_BG: React.CSSProperties = {backgroundColor: BG, backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`, backgroundSize: '40px 40px'};
const card = (border = INK, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `2px solid ${border}`, borderRadius: 14, boxShadow: SH, boxSizing: 'border-box', ...extra});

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
/** Standard scene container (before the 120px shift). */
const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', left: 80, top: 285, width: 880, height: 1100, ...style}}>{children}</div>;

/** Slow, non-aliasing pulse 0..1 (period ≈ 27 frames). */
const pulse = (frame: number, a: number) => (frame < a ? 0 : 0.5 - 0.5 * Math.cos((frame - a) / 4.3));
/** One caption line that pops in on a word. */
const Line: React.FC<{at: number; size?: number; color?: string; children: React.ReactNode}> = ({at, size = 44, color = INK, children}) => (
  <Pop at={at}>
    <Big size={size} color={color} style={{marginTop: 10}}>
      {children}
    </Big>
  </Pop>
);


// ---------- Shared pieces for this reel ----------
const MUS = '#D99A1E';
/** Key colours: store #7 is orange. */
const KEYS = [OR, TE, VI, MUS];
const KEYN = ['#7', '#12', '#3', '#9'];

/** Dense block of table rows (stripes). */
const RowsBlock: React.FC<{w: number; h: number; color?: string; rowH?: number; offset?: number}> = ({w, h, color = TE, rowH = 12, offset = 0}) => (
  <div style={{width: w, height: h, borderRadius: 8, border: `2px solid ${INK}`, boxSizing: 'border-box', backgroundColor: W, backgroundImage: `repeating-linear-gradient(180deg, ${color} 0 ${rowH - 4}px, transparent ${rowH - 4}px ${rowH}px)`, backgroundPosition: `0 ${offset}px`, backgroundClip: 'content-box', padding: 6, flexShrink: 0}} />
);

const Node: React.FC<{x: number; y: number; w: number; h?: number; at: number; color?: string; fill?: string; children: React.ReactNode}> = ({x, y, w, h = 92, at, color = INK, fill = W, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w}}>
    <Pop at={at}>
      <div style={{...card(color), borderWidth: 3, height: h, backgroundColor: fill, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: MONO, fontWeight: 700, fontSize: 31, color: INK, whiteSpace: 'nowrap'}}>{children}</div>
    </Pop>
  </div>
);

/** Plain straight arrow (svg, in parent coordinates). */
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number}> = ({x1, y1, x2, y2, p = 1, color = INK, w = 5}) => {
  if (p <= 0) return null;
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hl = 18;
  const pts = [
    [ex, ey],
    [ex - hl * Math.cos(ang - 0.45), ey - hl * Math.sin(ang - 0.45)],
    [ex - hl * Math.cos(ang + 0.45), ey - hl * Math.sin(ang + 0.45)],
  ];
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 3}} width={1} height={1}>
      <line x1={x1} y1={y1} x2={ex - hl * 0.6 * Math.cos(ang)} y2={ey - hl * 0.6 * Math.sin(ang)} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <polygon points={pts.map((q) => q.join(',')).join(' ')} fill={color} />
    </svg>
  );
};

// ---------- Cover / opening card ----------
const CoverVisual: React.FC = () => (
  <div style={{...card(), width: 880, height: 400, position: 'relative'}}>
    <div style={{position: 'absolute', left: 28, top: 26}}>
      <Mono size={28} color={INK} style={{letterSpacing: 0}}>
        orders · 50 crore rows
      </Mono>
      <div style={{marginTop: 10}}>
        <RowsBlock w={380} h={290} />
      </div>
    </div>
    <div style={{position: 'absolute', left: 440, top: 160, width: 190, textAlign: 'center'}}>
      <div style={{display: 'inline-block', backgroundColor: CR, border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 16px', fontFamily: MONO, fontWeight: 700, fontSize: 34, color: W}}>300 GB</div>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: CR, marginTop: 8}}>shuffled</div>
    </div>
    <div style={{position: 'absolute', left: 660, top: 26}}>
      <Mono size={28} color={INK} style={{letterSpacing: 0}}>
        stores · 500
      </Mono>
      <div style={{marginTop: 10}}>
        <RowsBlock w={110} h={70} color={OR} />
      </div>
    </div>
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
      <div style={{fontWeight: 700, fontSize: 98, lineHeight: 1.08, letterSpacing: -2, color: INK, marginTop: 30}}>
        <div>500-row table.</div>
        <div>
          <span style={{color: CR}}>300 GB</span> shuffle?
        </div>
      </div>
      <div style={{fontWeight: 500, fontSize: 52, color: TE, marginTop: 18}}>Broadcast join fixes it</div>
      <div style={{marginTop: 56}}>
        <CoverVisual />
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1450, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: INK}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Spark notebook theme. */
export const ReelCqShuffleCover: React.FC = () => <CoverBody />;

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

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const job = atW('job', 1);
  const join = atW('join', 1);
  const orders = atW('Orders', 1);
  const pachas = atW('पचास', 1);
  const stores = atW('stores', 1);
  const panch = atW('पाँच', 1);
  const chalis = atW('चालीस', 1);
  const chala = atW('चला', 1);
  const spark = atW('Spark', 1);
  const stage = atW('stage', 1);
  const shuffle = atW('shuffle', 1);
  const teen = atW('तीन', 1);
  const panch2 = atW('पाँच', 1, 1);
  const network = atW('network', 1);
  const kyon = atW('क्यों', 1);
  const mins = interpolate(frame, [job, chala + 6], [0, 40], clamp);
  const done = frame >= chala + 6;
  const gb = interpolate(frame, [shuffle, teen + 24], [0, 300], clamp);
  return (
    <Segment n={1}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={job - 4}>
            <div style={{...card(done ? CR : INK), borderWidth: 3, height: 110, padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                {done ? <Tick at={chala + 6} size={46} color={CR} mark="!" /> : <Spinner color={OR} size={44} />}
                <Big size={40} color={INK}>
                  Glue job · simple join
                </Big>
              </div>
              <Big size={54} color={frame >= chalis ? CR : INK} font={MONO} style={{transform: `scale(${1 + 0.12 * (frame >= chalis && frame < chala + 20 ? pulse(frame, chalis) : 0)})`}}>
                {Math.floor(mins)} min
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 150, width: 560}}>
          <Pop at={orders} from="left">
            <div style={{...card(), borderWidth: 3, height: 450, padding: '16px 20px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <Big size={36} color={INK}>
                  orders
                </Big>
                <Mono size={30} color={TE} style={{letterSpacing: 0, opacity: prog(frame, pachas, 8)}}>
                  50 crore rows
                </Mono>
              </div>
              <div style={{marginTop: 14}}>
                <RowsBlock w={516} h={350} offset={frame * 0.6} />
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 600, top: 150, width: 280}}>
          <Pop at={join}>
            <div style={{textAlign: 'center', marginBottom: 20}}>
              <span style={{display: 'inline-block', backgroundColor: INK, color: CREAM, borderRadius: 10, padding: '6px 18px', fontFamily: MONO, fontWeight: 700, fontSize: 30}}>⋈ JOIN</span>
            </div>
          </Pop>
          <Pop at={stores} from="right">
            <div style={{...card(OR), borderWidth: 3, height: 230, padding: '16px 20px'}}>
              <Big size={36} color={INK}>
                stores
              </Big>
              <Mono size={30} color={OR} style={{letterSpacing: 0, opacity: prog(frame, panch, 8)}}>
                500 rows
              </Mono>
              <div style={{marginTop: 12, transform: `scale(${1 + 0.15 * (frame >= panch ? pulse(frame, panch) : 0)})`, transformOrigin: 'left center'}}>
                <RowsBlock w={90} h={50} color={OR} />
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 640, width: 880}}>
          <Pop at={spark}>
            <Panel title="Spark UI · stages" style={{height: 56 + 2 * 96 + 8}}>
              <div style={{display: 'flex', alignItems: 'center', height: 96, padding: '0 20px', borderBottom: `2px solid ${TRACK}`, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: INK}}>
                <div style={{width: 160}}>stage 3</div>
                <div style={{width: 300}}>scan + filter</div>
                <div style={{marginLeft: 'auto', color: MUT}}>2 min</div>
              </div>
              <div style={{position: 'relative', display: 'flex', alignItems: 'center', height: 96, padding: '0 20px', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: INK, opacity: prog(frame, stage, 8), backgroundColor: frame >= shuffle ? T_CR : undefined}}>
                <div style={{width: 160}}>stage 4</div>
                <div style={{width: 300, color: frame >= shuffle ? CR : INK}}>shuffle write</div>
                <div style={{width: 150, height: 26, borderRadius: 6, border: `2px solid ${INK}`, overflow: 'hidden', backgroundColor: TRACK}}>
                  <div style={{width: `${(gb / 300) * 100}%`, height: '100%', backgroundColor: CR}} />
                </div>
                <div style={{marginLeft: 'auto', color: CR, fontWeight: 700, fontSize: 40}}>{Math.round(gb)} GB</div>
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 920, width: 880}}>
          <Pop at={panch2}>
            <div style={{...card(), borderWidth: 3, height: 230, position: 'relative', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 24, top: 70}}>
                <RowsBlock w={90} h={50} color={OR} />
                <Mono size={26} color={OR} style={{letterSpacing: 0, marginTop: 6}}>
                  500 rows
                </Mono>
              </div>
              <div style={{position: 'absolute', left: 150, right: 230, top: 100, height: 6, borderRadius: 3, backgroundColor: TRACK}} />
              <Packets x1={160} y1={103} x2={640} y2={103} from={network - 10} color={CR} n={4} size={30} square />
              <div style={{position: 'absolute', left: 240, top: 136, opacity: prog(frame, network, 8)}}>
                <Mono size={28} color={CR} style={{letterSpacing: 0}}>
                  300 GB over the network
                </Mono>
              </div>
              <div style={{position: 'absolute', right: 40, top: 20}}>
                <Pop at={kyon}>
                  <div style={{transform: `rotate(${wiggle(frame, kyon + 4, 8)}deg)`}}>
                    <Big size={170} color={OR}>
                      ?
                    </Big>
                  </div>
                </Pop>
              </div>
            </div>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Why a join needs a shuffle ----------
/** Mixed colour layout per executor: 12 squares, 3 of each key. */
const MIX = [
  [3, 2, 3, 1, 1, 3, 0, 1, 0, 0, 1, 0, 3, 2, 2, 2],
  [0, 1, 2, 2, 0, 1, 3, 3, 0, 2, 0, 3, 3, 1, 2, 1],
  [2, 1, 1, 3, 1, 0, 2, 3, 3, 2, 0, 2, 0, 0, 3, 1],
  [2, 2, 0, 2, 1, 0, 1, 3, 3, 0, 1, 2, 3, 0, 1, 3],
];
const EX_W = 205;
const EX_X = (e: number) => e * 225;
const EX_TOP = 150;
const SQ = 40;
const SQH = 52;
const SQG = 9;
const EX_H = 470;
const slot = (e: number, c: number, r: number) => ({x: EX_X(e) + 13 + c * (SQ + SQG), y: EX_TOP + 84 + r * (SQH + 12)});
const ExecShell: React.FC<{e: number; at: number; h: number; label?: string; border?: string}> = ({e, at, h, label, border = INK}) => (
  <div style={{position: 'absolute', left: EX_X(e), top: EX_TOP, width: EX_W}}>
    <Pop at={at}>
      <div style={{...card(border), borderWidth: 3, height: h, overflow: 'hidden'}}>
        <div style={{height: 62, backgroundColor: T_TE, borderBottom: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK}}>{label ?? `Exec ${e + 1}`}</div>
      </div>
    </Pop>
  </div>
);

const WhyShuffle: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const lekin = atW('लेकिन', 2);
  const files = atW('files', 2);
  const nahi = atW('नहीं', 2);
  const store = atW('Store', 2);
  const thode = atW('थोड़े-थोड़े', 2);
  const shuffle = atW('shuffle', 2);
  const key = atW('key', 2, 2);
  const buckets = atW('buckets', 2);
  const disk = atW('disk', 2);
  const har = atW('हर', 2, 2);
  const network = atW('network', 2);
  const khinchta = atW('खींचता', 2);
  const sevenHot = frame >= store;
  return (
    <Segment n={2}>
      <Box>
        <Pop at={a}>
          <Big size={50} color={INK} style={{whiteSpace: 'nowrap'}}>
            <Stagger text="Join rule: same key, same machine" at={a} gap={4} color={(w) => (w === 'key,' || w === 'machine' ? OR : undefined)} />
          </Big>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 74}}>
          <Line at={lekin} size={36} color={MUT}>
            Data is split by <span style={{color: TE}}>file</span>
            {frame >= nahi ? <span style={{color: CR}}>, not by key</span> : null}
          </Line>
        </div>
        {[0, 1, 2, 3].map((e) => (
          <ExecShell key={e} e={e} at={a + 34 + e * 4} h={EX_H} />
        ))}
        {[0, 1, 2, 3].map((e) =>
          frame >= files ? (
            <div key={e} style={{position: 'absolute', left: EX_X(e), top: EX_TOP + EX_H - 64, width: EX_W, textAlign: 'center', opacity: prog(frame, files + e * 3, 8)}}>
              <Mono size={30} color={frame >= disk ? TE : MUT} style={{letterSpacing: 0}}>
                {frame >= disk ? '💾 on disk' : `file ${e + 1}`}
              </Mono>
            </div>
          ) : null,
        )}
        {/* squares */}
        {MIX.map((row, e) => {
          const seen = [0, 0, 0, 0];
          return row.map((c, i) => {
            const j = seen[c]++;
            const p0 = slot(e, i % 4, Math.floor(i / 4));
            const p1 = slot(e, c, j);
            const p2 = slot(c, e, j);
            const fly = network + (e * 3 + j) * 3;
            const bP = interpolate(frame, [buckets + i * 1.2, buckets + i * 1.2 + 14], [0, 1], clamp);
            const nP = interpolate(frame, [fly, fly + 22], [0, 1], clamp);
            const x = p0.x + (p1.x - p0.x) * bP + (p2.x - p1.x) * nP;
            const arc = 44 * Math.sin(Math.PI * nP);
            const bob = nP > 0 && nP < 1 ? 0 : 6 * Math.sin(frame / 7 + e * 1.3 + i * 0.9);
            const y = p0.y + (p1.y - p0.y) * bP + (p2.y - p1.y) * nP + arc + bob;
            const hot = sevenHot && c === 0 && frame < buckets;
            return (
              <div key={`${e}-${i}`} style={{position: 'absolute', left: x, top: y, width: SQ, height: SQH, borderRadius: 7, backgroundColor: KEYS[c], border: `2px solid ${INK}`, boxSizing: 'border-box', opacity: prog(frame, a + 40 + e * 4 + i, 6), transform: `scale(${hot ? 1 + 0.25 * pulse(frame, store) : 1})`, boxShadow: hot ? `0 0 0 5px rgba(226,90,28,0.35)` : undefined, zIndex: nP > 0 && nP < 1 ? 5 : 1}}>
                {c === 0 && frame >= store ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: W, textAlign: 'center', lineHeight: `${SQH - 4}px`}}>7</div> : null}
              </div>
            );
          });
        })}
        {/* network band */}
        <div style={{position: 'absolute', left: 0, top: 640, width: 880, height: 70}}>
          {frame >= network ? (
            <>
              <div style={{position: 'absolute', left: 0, right: 0, top: 32, height: 6, borderRadius: 3, backgroundColor: VI, opacity: 0.35}} />
              <Packets x1={40} y1={35} x2={840} y2={35} from={network} color={VI} n={3} />
              <Packets x1={840} y1={35} x2={40} y2={35} from={network + 9} color={VI} n={3} />
            </>
          ) : null}
        </div>
        {frame >= thode && frame < shuffle + 40 ? (
          <div style={{position: 'absolute', left: 0, top: 640}}>
            <Pop at={thode}>
              <div style={{display: 'inline-block', backgroundColor: OR, border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 18px', fontFamily: HEAD, fontWeight: 700, fontSize: 32, color: W}}>store #7 is on every executor</div>
            </Pop>
          </div>
        ) : null}
        {/* steps */}
        <div style={{position: 'absolute', left: 0, top: 730, width: 880}}>
          <Pop at={shuffle}>
            <Big size={46} color={VI}>
              So Spark shuffles:
            </Big>
          </Pop>
          {[
            {at: key, n: '1', t: 'sort rows into key buckets', c: OR},
            {at: disk, n: '2', t: 'write buckets to disk', c: TE},
            {at: har, n: '3', t: 'pull my bucket from everyone', c: VI},
          ].map((s) => (
            <div key={s.n} style={{marginTop: 16}}>
              <Pop at={s.at} from="left">
                <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                  <div style={{width: 54, height: 54, borderRadius: 27, backgroundColor: s.c, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 800, fontSize: 30, color: W, transform: `scale(${1 + 0.2 * (frame >= s.at ? 1 - prog(frame, s.at, 12) : 0)})`}}>{s.n}</div>
                  <Big size={40} color={INK}>
                    {s.t}
                  </Big>
                </div>
              </Pop>
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 0, top: 1050, width: 880}}>
          <Pop at={khinchta + 14}>
            <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, ...card(TE), borderWidth: 3, padding: '12px 22px'}}>
              {KEYS.map((c, k) => (
                <div key={k} style={{display: 'flex', alignItems: 'center', gap: 6}}>
                  <div style={{width: 26, height: 26, borderRadius: 5, backgroundColor: c, border: `2px solid ${INK}`}} />
                  <Mono size={26} color={INK} style={{letterSpacing: 0}}>
                    {KEYN[k]}
                  </Mono>
                </div>
              ))}
              <Big size={32} color={TE}>
                one key per executor ✓
              </Big>
            </div>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Why shuffle is expensive ----------
const CostCard: React.FC<{x: number; at: number; n: string; title: string; icon: string; color: string; val: string}> = ({x, at, n, title, icon, color, val}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: 90, width: 270}}>
      <Pop at={at}>
        <div style={{...card(color), borderWidth: 3, height: 280, padding: '18px 16px', textAlign: 'center', position: 'relative', overflow: 'hidden'}}>
          <Sweep at={at + 4} dur={26} />
          <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
            step {n}
          </Mono>
          <div style={{fontSize: 80, marginTop: 4, transform: `translateY(${frame >= at ? -6 * Math.abs(Math.sin((frame - at) / 9)) : 0}px)`}}>{icon}</div>
          <Big size={40} color={INK}>
            {title}
          </Big>
          <Mono size={36} color={color} style={{letterSpacing: 0, marginTop: 8}}>
            {val}
          </Mono>
        </div>
      </Pop>
    </div>
  );
};

const Costly: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const disk = atW('Disk', 3);
  const network = atW('network', 3);
  const disk2 = atW('disk', 3);
  const dono = atW('दोनों', 3);
  const badi = atW('बड़ी', 3);
  const pure = atW('पूरे', 3);
  const panch = atW('पाँच', 3);
  const exch = atW('Exchange', 3);
  const sort = atW('Sort', 3);
  const crore = Math.round(interpolate(frame, [pure, pure + 40], [0, 50], clamp));
  const g = (at: number) => Math.round(interpolate(frame, [at, at + 30], [0, 300], clamp));
  const march = (frame - dono) * 3;
  return (
    <Segment n={3}>
      <Box>
        <Pop at={a}>
          <Big size={50} color={INK} style={{whiteSpace: 'nowrap'}}>
            <Stagger text="Shuffle: Spark's most costly step" at={a} gap={4} color={(w) => (w === 'costly' ? CR : undefined)} />
          </Big>
        </Pop>
        <CostCard x={0} at={disk} n="1" title="Disk write" icon="💾" color={TE} val={`${g(disk)} GB`} />
        <Arrow x1={278} y1={230} x2={300} y2={230} p={prog(frame, network - 4, 6)} />
        <CostCard x={305} at={network} n="2" title="Network" icon="📡" color={VI} val={`${g(network)} GB`} />
        <Arrow x1={583} y1={230} x2={605} y2={230} p={prog(frame, disk2 - 4, 6)} />
        <CostCard x={610} at={disk2} n="3" title="Disk read" icon="💾" color={OR} val={`${g(disk2)} GB`} />
        {/* both tables move */}
        <div style={{position: 'absolute', left: 0, top: 410, width: 880}}>
          <Pop at={dono - 6}>
            <Panel title="both tables shuffled" right={frame >= pure ? <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: CR}}>{crore} crore rows moved</span> : null} border={frame >= badi ? CR : INK} style={{height: 56 + 340}}>
              <div style={{position: 'relative', height: 340}}>
                <div style={{position: 'absolute', left: 20, top: 20}}>
                  <Mono size={28} color={INK} style={{letterSpacing: 0}}>
                    orders
                  </Mono>
                </div>
                <div style={{position: 'absolute', left: 170, right: 20, top: 14, height: 150, overflow: 'hidden', borderRadius: 8, border: `2px dashed ${frame >= badi ? CR : GREY}`}}>
                  {Array.from({length: 22}, (_, k) => {
                    const x = (((k * 34 + Math.max(0, march)) % 748) + 748) % 748 - 34;
                    return <div key={k} style={{position: 'absolute', left: x, top: 12 + (k % 4) * 33, width: 28, height: 28, borderRadius: 5, backgroundColor: frame >= badi ? CR : TE, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />;
                  })}
                </div>
                <div style={{position: 'absolute', left: 20, top: 194}}>
                  <Mono size={28} color={INK} style={{letterSpacing: 0}}>
                    stores
                  </Mono>
                </div>
                <div style={{position: 'absolute', left: 170, right: 20, top: 186, height: 50, overflow: 'hidden', borderRadius: 8, border: `2px dashed ${GREY}`}}>
                  {[0, 1].map((k) => {
                    const x = (((k * 340 + Math.max(0, march)) % 690) + 690) % 690 - 34;
                    return <div key={k} style={{position: 'absolute', left: x, top: 8, width: 28, height: 26, borderRadius: 5, backgroundColor: OR, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />;
                  })}
                </div>
                <div style={{position: 'absolute', left: 20, top: 266, display: 'flex', gap: 14}}>
                  {frame >= badi ? (
                    <Pop at={badi}>
                      <div style={{backgroundColor: CR, border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 16px', fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: W}}>big table moved too</div>
                    </Pop>
                  ) : null}
                  {frame >= panch ? (
                    <Pop at={panch}>
                      <div style={{backgroundColor: W, border: `2px solid ${OR}`, borderRadius: 10, padding: '6px 16px', fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: OR}}>…to meet 500 stores</div>
                    </Pop>
                  ) : null}
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
        {/* plan */}
        <div style={{position: 'absolute', left: 0, top: 850, width: 880, height: 300}}>
          <Pop at={exch - 30}>
            <Mono size={30} color={MUT} style={{letterSpacing: 0}}>
              Spark UI · query plan
            </Mono>
          </Pop>
          <Node x={0} y={50} w={250} at={exch - 24}>
            Scan orders
          </Node>
          <Node x={0} y={185} w={250} at={exch - 20}>
            Scan stores
          </Node>
          <Arrow x1={256} y1={96} x2={300} y2={96} p={prog(frame, exch, 8)} />
          <Arrow x1={256} y1={231} x2={300} y2={231} p={prog(frame, exch, 8)} />
          <Node x={305} y={50} w={230} at={exch} color={VI} fill="#ECE6FF">
            Exchange
          </Node>
          <Node x={305} y={185} w={230} at={exch + 4} color={VI} fill="#ECE6FF">
            Exchange
          </Node>
          <Arrow x1={541} y1={96} x2={592} y2={140} p={prog(frame, sort, 8)} />
          <Arrow x1={541} y1={231} x2={592} y2={186} p={prog(frame, sort, 8)} />
          <Node x={600} y={117} w={280} at={sort} color={CR} fill={T_CR}>
            SortMergeJoin
          </Node>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Broadcast join ----------
const Broadcast: React.FC = () => {
  const frame = useCurrentFrame();
  const tarkib = atW('तरकीब', 4);
  const chhoti = atW('छोटी', 4);
  const hilao = atW('हिलाओ', 4);
  const copy = atW('copy', 4);
  const bhej = atW('भेज', 4);
  const bc = atW('broadcast', 4);
  const apne = atW('अपने', 4);
  const join = atW('join', 4, 1);
  const koi = atW('कोई', 4);
  const teen = atW('तीन', 4);
  const copies = atW('copies', 4);
  const chalis = atW('चालीस', 4);
  const chhah = atW('छह', 4);
  const min = Math.round(interpolate(frame, [chhah - 10, chhah + 14], [40, 6], clamp));
  const EY = 250;
  return (
    <Segment n={4}>
      <Box>
        <Pop at={tarkib}>
          <Big size={46} color={INK} style={{whiteSpace: 'nowrap'}}>
            The trick: <span style={{color: TE}}>don't move the big table</span>
          </Big>
        </Pop>
        {/* the small table */}
        <div style={{position: 'absolute', left: 300, top: 90, width: 280}}>
          <Pop at={chhoti}>
            <div style={{...card(OR), borderWidth: 3, height: 120, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 16}}>
              <RowsBlock w={70} h={70} color={OR} />
              <div>
                <Big size={34} color={INK}>
                  stores
                </Big>
                <Mono size={26} color={OR} style={{letterSpacing: 0}}>
                  500 rows
                </Mono>
              </div>
            </div>
          </Pop>
        </div>
        {frame >= bc ? (
          <div style={{position: 'absolute', left: 610, top: 120}}>
            <Pill at={bc} color={OR} size={36}>
              BROADCAST
            </Pill>
          </div>
        ) : null}
        {/* executors */}
        {[0, 1, 2, 3].map((e) => {
          const x = e * 225;
          const land = bhej + e * 6;
          const fp = interpolate(frame, [copy + e * 6, land + 8], [0, 1], clamp);
          const jt = join + e * 6;
          return (
            <React.Fragment key={e}>
              <div style={{position: 'absolute', left: x, top: EY, width: 205}}>
                <Pop at={chhoti + 6 + e * 3}>
                  <div style={{...card(frame >= jt ? TE : INK), borderWidth: 3, height: 550, overflow: 'hidden', position: 'relative'}}>
                    <div style={{height: 62, backgroundColor: T_TE, borderBottom: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK}}>Exec {e + 1}</div>
                    <div style={{position: 'absolute', left: 14, top: 80}}>
                      <Mono size={30} color={TE} style={{letterSpacing: 0}}>
                        orders
                      </Mono>
                      <div style={{marginTop: 6, position: 'relative'}}>
                        <RowsBlock w={112} h={290} offset={frame * (frame >= join + e * 6 && frame < join + e * 6 + 16 ? 2.5 : 0.5)} />
                        {frame >= hilao ? (
                          <div style={{position: 'absolute', left: 78, top: -20, fontSize: 42, transform: `scale(${springAt(frame, hilao + e * 3, 9)})`}}>⚓</div>
                        ) : null}
                      </div>
                    </div>
                    {frame >= jt ? (
                      <div style={{position: 'absolute', left: 14, right: 10, bottom: 26, display: 'flex', alignItems: 'center', gap: 10}}>
                        {frame < jt + 16 ? <Spinner color={TE} size={40} /> : <Tick at={jt + 16} size={44} />}
                        <Mono size={30} color={TE} style={{letterSpacing: 0}}>
                          {frame < jt + 16 ? 'joining' : 'joined'}
                        </Mono>
                      </div>
                    ) : frame >= hilao ? (
                      <div style={{position: 'absolute', left: 14, bottom: 32}}>
                        <Mono size={30} color={MUT} style={{letterSpacing: 0}}>
                          stays put
                        </Mono>
                      </div>
                    ) : null}
                  </div>
                </Pop>
              </div>
              {frame >= copy + e * 6 ? (
                <div style={{position: 'absolute', left: 340 + (x + 134 - 340) * fp, top: 110 + (EY + 150 - 110) * fp, transform: `scale(${1 - 0.1 * fp})`, transformOrigin: 'left top', zIndex: 5}}>
                  <div style={{...card(OR), borderWidth: 2, width: 64, height: 76, padding: 6, boxShadow: `3px 3px 0 ${INK}`}}>
                    <RowsBlock w={48} h={58} color={OR} rowH={10} />
                  </div>
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
        <div style={{position: 'absolute', left: 0, top: 830, width: 880}}>
          {frame >= koi ? (
            <Pop at={koi}>
              <div style={{display: 'inline-block', backgroundColor: TE, border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 18px', fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: W}}>no shuffle ✓</div>
            </Pop>
          ) : frame >= apne ? (
            <Pop at={apne}>
              <Mono size={30} color={TE} style={{letterSpacing: 0}}>
                each executor joins its own orders, locally
              </Mono>
            </Pop>
          ) : null}
        </div>
        <div style={{position: 'absolute', left: 0, top: 910, width: 880}}>
          <Pop at={teen}>
            <div style={{...card(), borderWidth: 3, padding: '18px 24px'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Mono size={30} color={MUT} style={{letterSpacing: 0}}>
                  network
                </Mono>
                <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                  <Big size={44} color={CR} font={MONO} style={{textDecoration: frame >= copies - 20 ? 'line-through' : undefined, opacity: frame >= copies - 20 ? 0.55 : 1}}>
                    300 GB
                  </Big>
                  {frame >= copies - 20 ? (
                    <Pop at={copies - 20}>
                      <Big size={44} color={TE} font={MONO}>
                        → 500 rows × 4
                      </Big>
                    </Pop>
                  ) : null}
                </div>
              </div>
              <div style={{height: 2, backgroundColor: TRACK, margin: '16px 0'}} />
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: prog(frame, chalis, 8)}}>
                <Mono size={30} color={MUT} style={{letterSpacing: 0}}>
                  same job
                </Mono>
                <Big size={64} color={frame >= chhah ? TE : CR} font={MONO} style={{transform: `scale(${1 + 0.15 * (frame >= chhah + 14 ? 1 - prog(frame, chhah + 14, 14) : 0)})`}}>
                  {min} min
                </Big>
              </div>
            </div>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. How to get it ----------
type CodeL = {t: string; at: number; c?: string; hl?: number};
const Code: React.FC<{lines: CodeL[]}> = ({lines}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{padding: '14px 20px'}}>
      {lines.map((l, i) => {
        const s = typed(l.t, frame, l.at, 40);
        const typing = frame >= l.at && s.length < l.t.length;
        return (
          <div key={i} style={{fontFamily: MONO, fontWeight: 600, fontSize: 31, lineHeight: 1.55, minHeight: 48, whiteSpace: 'pre', color: l.c ?? CREAM}}>
            <span style={{backgroundColor: l.hl !== undefined && frame >= l.hl ? 'rgba(226,90,28,0.55)' : undefined, borderRadius: 6}}>{s}</span>
            {typing ? <Caret /> : null}
          </div>
        );
      })}
    </div>
  );
};

const HowTo: React.FC = () => {
  const frame = useCurrentFrame();
  const kaise = atW('कैसे', 5);
  const khud = atW('ख़ुद', 5);
  const das = atW('दस', 5);
  const auto = atW('auto', 5);
  const thr = atW('threshold', 5);
  const code = atW('code', 5);
  const bc = atW('broadcast', 5, 2);
  const stores = atW('stores', 5);
  const aqe = atW('A', 5);
  const chalu = atW('चालू', 5);
  const filter = atW('filter', 5);
  const size = atW('size', 5);
  const sw = atW('switch', 5);
  const plan = atW('plan', 5);
  const bhj = atW('Broadcast', 5);
  const join = atW('Join', 5);
  const mb = interpolate(frame, [filter, size + 10], [2000, 8], clamp);
  const on = prog(frame, chalu, 8);
  return (
    <Segment n={5}>
      <Box>
        <Pop at={kaise}>
          <Big size={56} color={INK}>
            How do you get it?
          </Big>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 86}}>
          <Line at={khud} size={38} color={INK}>
            Auto, if the small table is <span style={{color: OR, display: 'inline-block', transform: `scale(${1 + 0.2 * (frame >= das ? 1 - prog(frame, das, 14) : 0)})`}}>{frame >= das ? '< 10 MB' : '…'}</span>
          </Line>
        </div>
        <div style={{position: 'absolute', left: 770, top: 40, width: 110, textAlign: 'center'}}>
          <Pop at={khud}>
            <RowsBlock w={80} h={70} color={OR} offset={frame * 0.5} />
            <Mono size={26} color={OR} style={{letterSpacing: 0, marginTop: 4}}>
              8 KB
            </Mono>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 160, width: 880}}>
          <Pop at={khud + 2}>
            <CodeCard title="job.py" style={{height: 52 + 6 * 48 + 34}}>
              <Code
                lines={[
                  {t: '# Spark checks the small side first', at: khud + 8, c: '#9FB0C4'},
                  {t: '# auto limit', at: auto - 4, c: '#9FB0C4'},
                  {t: 'spark.sql.autoBroadcastJoinThreshold', at: auto, hl: thr},
                  {t: '    = 10 MB', at: thr + 4},
                  {t: '# or say it in code', at: code, c: '#9FB0C4'},
                  {t: 'orders.join(broadcast(stores), "store_id")', at: bc - 14, hl: stores, c: '#FFD7C2'},
                ]}
              />
            </CodeCard>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 580, width: 880}}>
          <Pop at={aqe}>
            <div style={{...card(), borderWidth: 3, height: 240, padding: '20px 24px', position: 'relative'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Big size={44} color={INK}>
                  AQE
                </Big>
                <div style={{width: 84, height: 44, borderRadius: 22, border: `2px solid ${INK}`, backgroundColor: on > 0.5 ? TE : TRACK, position: 'relative'}}>
                  <div style={{position: 'absolute', top: 4, left: 4 + 40 * on, width: 32, height: 32, borderRadius: 16, backgroundColor: W, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />
                </div>
                <Mono size={28} color={on > 0.5 ? TE : MUT} style={{letterSpacing: 0}}>
                  {on > 0.5 ? 'on' : 'off'}
                </Mono>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 22, opacity: prog(frame, filter, 8)}}>
                <Mono size={32} color={INK} style={{letterSpacing: 0, width: 280}}>
                  after filter:
                </Mono>
                <div style={{width: 260, height: 36, borderRadius: 8, border: `2px solid ${INK}`, backgroundColor: TRACK, overflow: 'hidden'}}>
                  <div style={{width: `${Math.max(3, (mb / 2000) * 100)}%`, height: '100%', backgroundColor: mb > 10 ? CR : TE}} />
                </div>
                <Big size={40} color={mb > 10 ? CR : TE} font={MONO} style={{transform: `scale(${1 + 0.15 * (frame >= size + 10 && frame < sw ? pulse(frame, size + 10) : 0)})`}}>
                  {mb >= 100 ? `${(mb / 1000).toFixed(1)} GB` : `${Math.round(mb)} MB`}
                </Big>
              </div>
              {frame >= sw ? (
                <div style={{position: 'absolute', right: 22, bottom: 16}}>
                  <Pop at={sw}>
                    <div style={{backgroundColor: OR, border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 18px', fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: W, transform: `scale(${1 + 0.08 * (frame < bhj ? pulse(frame, sw + 12) : 0)})`}}>switch to broadcast mid-job</div>
                  </Pop>
                </div>
              ) : null}
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 860, width: 880}}>
          <Pop at={plan - 6}>
            <Panel title="check the plan" style={{height: 56 + 230}}>
              <div style={{position: 'relative', height: 230}}>
                <div style={{position: 'absolute', left: 30, top: 30, fontFamily: MONO, fontWeight: 700, fontSize: 42, color: frame >= bhj ? GREY : CR, textDecoration: frame >= bhj ? 'line-through' : undefined}}>SortMergeJoin</div>
                {frame >= bhj ? (
                  <div style={{position: 'absolute', left: 30, top: 110, display: 'flex', alignItems: 'center', gap: 18}}>
                    <Pop at={bhj}>
                      <div style={{...card(TE), borderWidth: 3, backgroundColor: T_TE, padding: '10px 22px', fontFamily: MONO, fontWeight: 700, fontSize: 44, color: INK}}>BroadcastHashJoin</div>
                    </Pop>
                    <Tick at={join + 6} size={56} />
                  </div>
                ) : null}
              </div>
            </Panel>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. The catch ----------
const Catch: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const bc = atW('Broadcast', 6);
  const driver = atW('driver', 6);
  const exec = atW('executor', 6);
  const badi = atW('बड़ी', 6);
  const out = atW('out', 6);
  const gc = atW('G', 6);
  const sirf = atW('सिर्फ़', 6);
  const dasiyon = atW('दसियों', 6);
  const group = atW('group', 6);
  const filter = atW('filter', 6);
  const cols = atW('columns', 6);
  const chhota = atW('छोटा', 6);
  const big = frame >= badi;
  const dFill = big ? interpolate(frame, [badi, badi + 20], [0.15, 0.95], clamp) : 0.15 * prog(frame, driver + 8, 12);
  const shuffleW = interpolate(frame, [filter, filter + 16, cols, cols + 16], [1, 0.45, 0.45, 0.16], clamp);
  return (
    <Segment n={6}>
      <Box>
        <Pop at={a}>
          <Big size={56} color={CR}>
            The catch
          </Big>
        </Pop>
        {/* driver */}
        <div style={{position: 'absolute', left: 270, top: 80, width: 340}}>
          <Pop at={bc}>
            <div style={{...card(OR), borderWidth: 3, height: 210, padding: '16px 20px', position: 'relative'}}>
              <Big size={42} color={INK}>
                Driver
              </Big>
              <Mono size={30} color={MUT} style={{letterSpacing: 0, marginTop: 6}}>
                memory
              </Mono>
              <div style={{marginTop: 12, height: 44, borderRadius: 8, border: `2px solid ${INK}`, backgroundColor: TRACK, overflow: 'hidden'}}>
                <div style={{width: `${dFill * 100}%`, height: '100%', backgroundColor: big ? CR : OR}} />
              </div>
            </div>
          </Pop>
        </div>
        {frame >= bc ? (
          <div style={{position: 'absolute', left: interpolate(frame, [driver - 6, driver + 8], [20, 290], clamp), top: 200 + (frame < driver - 6 ? 8 * Math.sin((frame - bc) / 6) : interpolate(frame, [driver - 6, driver + 8], [0, -60], clamp)), opacity: frame > driver + 10 ? 0 : prog(frame, bc, 8)}}>
            <div style={{boxShadow: `3px 3px 0 ${INK}`, borderRadius: 8}}>
              <RowsBlock w={64} h={64} color={big ? CR : OR} rowH={10} />
            </div>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 130, opacity: prog(frame, bc + 6, 8)}}>
          <Mono size={30} color={OR} style={{letterSpacing: 0}}>
            whole table →
          </Mono>
        </div>
        {/* executors with memory */}
        {[0, 1, 2, 3].map((e) => {
          const x = e * 225;
          const arrive = exec + e * 5;
          const f = frame < arrive ? 0 : big ? interpolate(frame, [badi + 6 + e * 4, badi + 26 + e * 4], [0.18, 1], clamp) : 0.18 * prog(frame, arrive, 10);
          const oom = frame >= out + e * 4;
          return (
            <div key={e} style={{position: 'absolute', left: x, top: 350, width: 205}}>
              <Pop at={exec - 10 + e * 3}>
                <div style={{...card(oom ? CR : INK), borderWidth: 3, height: 330, padding: '12px 16px', position: 'relative', transform: oom ? `translateX(${wiggle(frame, out + e * 4, 5)}px)` : undefined}}>
                  <Mono size={30} color={INK} style={{letterSpacing: 0}}>
                    Exec {e + 1}
                  </Mono>
                  <div style={{display: 'flex', alignItems: 'flex-end', gap: 12, marginTop: 10}}>
                    <div style={{width: 64, height: 180, borderRadius: 10, border: `2px solid ${INK}`, backgroundColor: TRACK, overflow: 'hidden', display: 'flex', alignItems: 'flex-end'}}>
                      <div style={{width: '100%', height: `${f * 100}%`, backgroundColor: f > 0.5 ? CR : TE}} />
                    </div>
                    <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                      memory
                    </Mono>
                  </div>
                  {oom ? (
                    <div style={{marginTop: 12, display: 'flex', alignItems: 'center', gap: 8}}>
                      {frame >= gc && e % 2 ? <Spinner color={CR} size={30} /> : null}
                      <Big size={30} color={CR} font={MONO}>
                        {frame >= gc && e % 2 ? 'long GC' : 'OOM'}
                      </Big>
                    </div>
                  ) : null}
                </div>
              </Pop>
            </div>
          );
        })}
        {[0, 1, 2, 3].map((e) => (
          <Packets key={e} x1={440} y1={292} x2={e * 225 + 102} y2={350} from={exec + e * 3} until={out + 30} color={big ? CR : OR} n={2} size={22} square />
        ))}
        {big ? (
          <div style={{position: 'absolute', left: 640, top: 120}}>
            <Pop at={badi}>
              <div style={{backgroundColor: CR, border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 14px', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: W}}>4 GB table</div>
            </Pop>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 702, width: 880}}>
          <Pop at={sirf}>
            <div style={{...card(TE), borderWidth: 3, padding: '14px 22px', display: 'flex', alignItems: 'center', gap: 16, backgroundColor: T_TE}}>
              <Tick at={dasiyon} size={46} />
              <Big size={36} color={INK}>
                Broadcast only small tables <span style={{color: TE, opacity: prog(frame, dasiyon, 8)}}>(tens of MB)</span>
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 806, width: 880}}>
          <Pop at={group - 10}>
            <Panel title="groupBy / distinct still shuffle" style={{height: 56 + 282}}>
              <div style={{padding: '22px 24px', position: 'relative'}}>
                <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                  shuffle size
                </Mono>
                <div style={{marginTop: 10, height: 50, borderRadius: 10, border: `2px solid ${INK}`, backgroundColor: TRACK, overflow: 'hidden', position: 'relative'}}>
                  <div style={{width: `${shuffleW * 100}%`, height: '100%', backgroundColor: shuffleW > 0.5 ? VI : TE}} />
                  <Packets x1={10} y1={25} x2={Math.max(40, 820 * shuffleW)} y2={25} from={group} color={W} n={3} size={18} />
                </div>
                <div style={{display: 'flex', gap: 14, marginTop: 18}}>
                  <Pop at={filter}>
                    <div style={{backgroundColor: W, border: `2px solid ${TE}`, borderRadius: 10, padding: '6px 16px', fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: TE}}>① filter early</div>
                  </Pop>
                  <Pop at={cols}>
                    <div style={{backgroundColor: W, border: `2px solid ${TE}`, borderRadius: 10, padding: '6px 16px', fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: TE}}>② only needed columns</div>
                  </Pop>
                </div>
                <div style={{marginTop: 22}}>
                  <Pop at={chhota}>
                    <Big size={40} color={TE}>
                      Less data → smaller shuffle ✓
                    </Big>
                  </Pop>
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 7. CTA ----------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const chhoti = atW('छोटी', 7);
  const kabhi = atW('कभी', 7);
  const aap = atW('आपके', 7);
  const comment = atW('Comment', 7);
  const batao = atW('बताइए', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', height: 1120}}>
          <Pop at={a + 2}>
            <div style={{...card(), borderWidth: 3, padding: '30px 30px', width: 880, position: 'relative', overflow: 'hidden'}}>
              <Sweep at={kabhi} dur={34} />
              <Big size={62} color={INK} style={{position: 'relative'}}>
                <Stagger text="A small table should never move a big one." at={chhoti} gap={5} color={(w) => (w === 'never' ? CR : w === 'small' ? OR : undefined)} />
              </Big>
            </div>
          </Pop>
          <Pop at={aap - 4} style={{marginTop: 44}}>
            <div style={{...card(OR), borderWidth: 4, padding: '30px 34px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={batao} dur={34} />
              <Big size={70} color={INK} style={{position: 'relative'}}>
                <Stagger text="What's your biggest shuffle?" at={aap} gap={8} color={(w) => (w === 'shuffle?' ? VI : undefined)} />
              </Big>
              <div style={{position: 'relative', marginTop: 18, opacity: prog(frame, comment - 4, 10), transform: `translateY(${(1 - prog(frame, comment - 4, 12)) * 20}px)`}}>
                <Big size={48} color={OR}>
                  Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 16 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
                </Big>
              </div>
            </div>
          </Pop>
          <Pop at={aap + 14} style={{marginTop: 40}}>
            <LogoMark size={190} bg grow={prog(frame, aap + 16, 90)} />
          </Pop>
          <Pop at={comment - 10} style={{marginTop: 24}}>
            <Big size={66} color={INK}>
              {CHANNEL}
            </Big>
            <Big size={48} color={MUT} style={{marginTop: 10}}>
              AWS Data · Spark
            </Big>
          </Pop>
          <Pop at={follow} style={{marginTop: 36}}>
            <div style={{backgroundColor: OR, border: `3px solid ${INK}`, borderRadius: 14, padding: '18px 56px', transform: `scale(${breathe})`, boxShadow: SH}}>
              <Big size={64} color={W}>
                Follow for more →
              </Big>
            </div>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

export const ReelCqShuffleHi: React.FC = () => (
  <R.Shell series="AWS DATA · SPARK" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <WhyShuffle />
      <Costly />
      <Broadcast />
      <HowTo />
      <Catch />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
