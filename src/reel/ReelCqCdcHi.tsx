import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-cdc-hi.json';
import {Big, Mono, Pop, Stagger, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · CDC into Iceberg without duplicates (Hinglish audio, English visuals). Part 3 of the Iceberg series.
 *  Own "Ice" theme: icy blue-white strata, white cards with soft layered shadows, translucent ice slabs. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_CDC_FRAMES = R.FRAMES;

// ---------- Theme: Ice ----------
const BG = '#F3F8FC';
const BG2 = '#E6F0F8';
const DEEP = '#0B4F8A'; // glacier deep: top rule, series pill
const NAVY = '#12263F'; // ink
const GB = '#1F7AE0'; // glacier blue
const CY = '#0FA3B1'; // teal-cyan
const AQ = '#7FD3E6'; // aqua highlight
const CO = '#E4572E'; // coral: half-written / wrong
const GR = '#2E9E6A'; // success
const MUT = '#5B7089';
const LINE = '#C9DCEC';
const W = '#FFFFFF';
const T_GB = '#E4F0FC';
const T_CO = '#FCE6DF';
const T_GR = '#DFF2E8';
const TRACK = '#E1EBF4';
const GREY = '#A9B9C9';
const SHADOW = '0 1px 2px rgba(18,38,63,0.06), 0 8px 18px rgba(18,38,63,0.10), 0 22px 40px rgba(18,38,63,0.07)';
const PAGE_BG: React.CSSProperties = {
  background: `radial-gradient(ellipse at 20% 12%, rgba(127,211,230,0.18), transparent 45%), radial-gradient(ellipse at 85% 70%, rgba(31,122,224,0.08), transparent 50%), repeating-linear-gradient(180deg, transparent 0 62px, rgba(31,122,224,0.055) 62px 64px), linear-gradient(180deg, ${BG} 0%, ${BG2} 100%)`,
};
const card = (border = LINE, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `1.5px solid ${border}`, borderRadius: 18, boxShadow: SHADOW, boxSizing: 'border-box', ...extra});

/** Start frame of the nth (0-based) word in segment `seg` that equals `word` (punctuation ignored). */
const atW = (word: string, seg: number, nth = 0) => {
  const ws = data.words.filter((w) => w.seg === seg && w.t.replace(/[।,:?.!]/g, '') === word);
  if (!ws[nth]) throw new Error(`word "${word}" #${nth} not found in segment ${seg}`);
  return Math.round(ws[nth].s * 30);
};
const typed = (text: string, frame: number, a: number, cps = 30) => text.slice(0, Math.max(0, Math.floor(((frame - a) / 30) * cps)));
/** Slow, non-aliasing pulse 0..1 (period ≈ 27 frames). */
const pulse = (frame: number, a: number) => (frame < a ? 0 : 0.5 - 0.5 * Math.cos((frame - a) / 4.3));

// ---------- Small parts ----------
const Spinner: React.FC<{color?: string; size?: number}> = ({color = GB, size = 30}) => {
  const frame = useCurrentFrame();
  return <div style={{width: size, height: size, borderRadius: size / 2, border: `${Math.max(5, Math.round(size / 5))}px solid ${TRACK}`, borderTopColor: color, borderRightColor: color, boxSizing: 'border-box', transform: `rotate(${frame * 9}deg)`, flexShrink: 0}} />;
};

const Tick: React.FC<{at: number; size?: number; color?: string; mark?: string}> = ({at: a, size = 48, color = GR, mark = '✓'}) => {
  const frame = useCurrentFrame();
  const s = springAt(frame, a, 9);
  return (
    <div style={{width: size, height: size, borderRadius: size / 2, backgroundColor: color, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: Math.min(1, s * 2), flexShrink: 0, boxShadow: '0 4px 10px rgba(18,38,63,0.18)'}}>
      <Big size={size * 0.56} color={W}>
        {mark}
      </Big>
    </div>
  );
};

/** Rounded label pill (glacier blue by default). */
const Chip: React.FC<{color?: string; ink?: string; size?: number; mono?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({color = GB, ink = W, size = 28, mono, style, children}) => (
  <div style={{display: 'inline-block', backgroundColor: color, color: ink, borderRadius: 999, padding: '6px 20px', fontFamily: mono ? MONO : HEAD, fontWeight: mono ? 600 : 700, fontSize: size, whiteSpace: 'nowrap', boxShadow: '0 4px 12px rgba(18,38,63,0.12)', ...style}}>{children}</div>
);

const Panel: React.FC<{title: React.ReactNode; right?: React.ReactNode; border?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({title, right, border = LINE, style, children}) => (
  <div style={{...card(border), overflow: 'hidden', position: 'relative', ...style}}>
    <div style={{height: 56, backgroundColor: T_GB, borderBottom: `1.5px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px'}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: NAVY, whiteSpace: 'nowrap'}}>{title}</div>
      {right}
    </div>
    {children}
  </div>
);

/** Translucent ice slab: a stack of offset frosted layers with a label tab on its top edge. */
const Slab: React.FC<{tag?: string; color?: string; ghost?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({tag, color = GB, ghost, style, children}) => (
  <div style={{position: 'relative', ...style}}>
    {[2, 1].map((k) => (
      <div key={k} style={{position: 'absolute', inset: 0, transform: `translate(${k * 9}px, ${k * 9}px)`, borderRadius: 18, backgroundColor: `rgba(127,211,230,${0.16 + 0.06 * (2 - k)})`, border: `1.5px solid rgba(31,122,224,0.16)`, opacity: ghost ? 0.4 : 1}} />
    ))}
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, backgroundColor: ghost ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.93)', border: `${ghost ? '2px dashed' : '2px solid'} ${ghost ? GREY : color}`, boxShadow: ghost ? 'none' : SHADOW, boxSizing: 'border-box', overflow: 'hidden', padding: '20px 22px 14px'}}>{children}</div>
    {tag ? (
      <div style={{position: 'absolute', left: 22, top: -19, backgroundColor: ghost ? GREY : color, color: W, borderRadius: 999, padding: '3px 16px', fontFamily: MONO, fontWeight: 600, fontSize: 26, letterSpacing: 1, whiteSpace: 'nowrap'}}>{tag}</div>
    ) : null}
  </div>
);

type FS = 'done' | 'loading' | 'partial' | 'orphan' | 'ghost' | 'skip' | 'hot';
const FileTile: React.FC<{name: string; sub?: string; state?: FS; w: number; h: number; style?: React.CSSProperties; badge?: React.ReactNode}> = ({name, sub, state = 'done', w, h, style, badge}) => {
  const dashed = state === 'loading' || state === 'partial' || state === 'ghost';
  const strip = state === 'partial' || state === 'orphan' ? CO : state === 'loading' || state === 'ghost' ? GREY : state === 'hot' ? GB : CY;
  const border = state === 'hot' ? GB : state === 'partial' || state === 'orphan' ? CO : dashed ? GREY : LINE;
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: 14, backgroundColor: state === 'orphan' ? T_CO : state === 'hot' ? T_GB : dashed ? 'rgba(255,255,255,0.6)' : W, border: `${state === 'hot' ? 3 : 2}px ${dashed ? 'dashed' : 'solid'} ${border}`, boxShadow: state === 'hot' ? '0 0 0 6px rgba(31,122,224,0.18), 0 8px 18px rgba(18,38,63,0.12)' : dashed ? 'none' : '0 4px 12px rgba(18,38,63,0.08)', opacity: state === 'skip' ? 0.28 : state === 'ghost' ? 0.7 : 1, boxSizing: 'border-box', overflow: 'hidden', ...style}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 10, backgroundColor: strip}} />
      <div style={{position: 'absolute', left: 22, top: sub ? h / 2 - 34 : h / 2 - 18}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: state === 'partial' || state === 'orphan' ? CO : NAVY, whiteSpace: 'nowrap'}}>{name}</div>
        {sub ? <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: MUT, whiteSpace: 'nowrap'}}>{sub}</div> : null}
      </div>
      {state === 'loading' || state === 'partial' ? (
        <div style={{position: 'absolute', right: 12, top: h / 2 - 17}}>
          <Spinner color={state === 'partial' ? CO : GREY} size={34} />
        </div>
      ) : null}
      {badge ? <div style={{position: 'absolute', right: 10, top: h / 2 - 22}}>{badge}</div> : null}
    </div>
  );
};

/** Straight arrow drawn to fraction p. */
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; dashed?: boolean}> = ({x1, y1, x2, y2, p = 1, color = GB, w = 5, dashed}) => {
  if (p <= 0) return null;
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hl = 20;
  const pts = [
    [ex, ey],
    [ex - hl * Math.cos(ang - 0.45), ey - hl * Math.sin(ang - 0.45)],
    [ex - hl * Math.cos(ang + 0.45), ey - hl * Math.sin(ang + 0.45)],
  ];
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 4}} width={1} height={1}>
      <line x1={x1} y1={y1} x2={ex - (hl * 0.6) * Math.cos(ang)} y2={ey - (hl * 0.6) * Math.sin(ang)} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dashed ? '12 10' : undefined} />
      <polygon points={pts.map((q) => q.join(',')).join(' ')} fill={color} />
    </svg>
  );
};

/** A bright band sweeping left → right over its (position: relative) parent. */
const Sweep: React.FC<{at: number; dur?: number; color?: string}> = ({at: a, dur = 30, color = 'rgba(127,211,230,0.55)'}) => {
  const frame = useCurrentFrame();
  const p = (frame - a) / dur;
  if (p <= 0 || p >= 1) return null;
  return <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-35 + 135 * p}%`, width: '35%', background: `linear-gradient(90deg, transparent, ${color}, transparent)`, pointerEvents: 'none', zIndex: 5}} />;
};

const Title: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => (
  <Pop at={at}>
    <Big size={64} color={NAVY}>
      {children}
    </Big>
  </Pop>
);
const Line: React.FC<{at: number; size?: number; color?: string; children: React.ReactNode}> = ({at, size = 44, color = NAVY, children}) => (
  <Pop at={at}>
    <Big size={size} color={color} style={{marginTop: 10}}>
      {children}
    </Big>
  </Pop>
);

// ---------- Background ----------
/** Slowly falling frost flakes behind the cards (keeps every moment gently alive). */
const FLAKES = Array.from({length: 28}, (_, i) => ({x: (i * 397) % 1080, y0: (i * 683) % 1920, v: 1.6 + ((i * 7) % 5) * 0.25, s: 16 + ((i * 11) % 4) * 5, c: i % 3 ? 'rgba(31,122,224,0.30)' : 'rgba(15,163,177,0.34)', ph: i * 1.7}));
const Page: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={PAGE_BG}>
      {FLAKES.map((f, i) => {
        const y = ((f.y0 + frame * f.v) % 2000) - 40;
        const x = f.x + 18 * Math.sin(frame / 37 + f.ph);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: f.s, height: f.s, borderRadius: f.s / 2, background: `radial-gradient(circle, ${f.c} 0 55%, transparent 72%)`, border: `2px solid ${f.c}`, boxSizing: 'border-box'}} />;
      })}
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: DEEP}} />
      <div style={{position: 'absolute', left: 56, top: 172, width: 404, height: 64, borderRadius: 32, backgroundColor: DEEP}} />
    </AbsoluteFill>
  );
};

// ---------- Shared pieces for this reel ----------
type CL = {t: string; at: number; c?: string; bg?: string; cps?: number};
/** Dark SQL box; each line types in from its own frame. */
const CodeBox: React.FC<{lines: CL[]; size?: number}> = ({lines, size = 28}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{backgroundColor: NAVY, borderRadius: 12, padding: '10px 16px'}}>
      {lines.map((l, i) => {
        const s = typed(l.t, frame, l.at, l.cps ?? 36);
        const typing = frame >= l.at && s.length < l.t.length;
        return (
          <div key={i} style={{fontFamily: MONO, fontWeight: 600, fontSize: size, lineHeight: 1.5, minHeight: size * 1.5, whiteSpace: 'pre', color: l.c ?? AQ}}>
            <span style={{backgroundColor: s && l.bg ? l.bg : undefined, borderRadius: 6}}>{s}</span>
            {typing ? <span style={{display: 'inline-block', width: 12, height: '0.9em', marginLeft: 2, verticalAlign: '-0.1em', backgroundColor: AQ, opacity: Math.floor(frame / 10) % 2 ? 0 : 1}} /> : null}
          </div>
        );
      })}
    </div>
  );
};

/** One snapshot on a timeline. */
const SnapNode: React.FC<{id: string; x: number; y: number; at: number; color?: string; cur?: boolean; ghost?: boolean; op?: string; size?: number}> = ({id, x, y, at, color = GB, cur, ghost, op, size = 84}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = springAt(frame, at, 11);
  const c = ghost ? GREY : color;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, textAlign: 'center', transform: `scale(${s})`}}>
      <div style={{width: size, height: size, borderRadius: size / 2, backgroundColor: cur ? c : W, border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: cur ? `0 0 0 8px rgba(127,211,230,0.45), ${SHADOW}` : SHADOW, boxSizing: 'border-box'}}>
        <Big size={size * 0.36} color={cur ? W : c}>
          {id}
        </Big>
      </div>
      {op ? (
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: ghost ? GREY : color === CO ? CO : MUT, marginTop: 8, marginLeft: -40, width: size + 80, whiteSpace: 'nowrap'}}>{op}</div>
      ) : null}
    </div>
  );
};


/** Simple database cylinder (no logos). */
const DbIcon: React.FC<{size?: number; color?: string}> = ({size = 70, color = DEEP}) => (
  <svg width={size} height={size * 1.15} viewBox="0 0 60 69" style={{flexShrink: 0}}>
    <path d="M4 10 v48 c0 6 52 6 52 0 v-48" fill={T_GB} stroke={color} strokeWidth={4} />
    <ellipse cx={30} cy={10} rx={26} ry={7} fill={W} stroke={color} strokeWidth={4} />
    <path d="M4 26 c0 6 52 6 52 0 M4 42 c0 6 52 6 52 0" fill="none" stroke={color} strokeWidth={3} />
  </svg>
);

/** Dots flowing along a horizontal pipe while `on`. */
const Flow: React.FC<{x1: number; x2: number; y: number; from: number; stopA?: number; stopB?: number; color?: string}> = ({x1, x2, y, from, stopA = 1e9, stopB = 1e9, color = CY}) => {
  const frame = useCurrentFrame();
  if (frame < from) return null;
  const paused = frame >= stopA && frame < stopB;
  const t = paused ? stopA : frame;
  return (
    <>
      {[0, 1, 2, 3].map((k) => {
        const p = (((t - from) / 40 + k / 4) % 1 + 1) % 1;
        return <div key={k} style={{position: 'absolute', left: x1 + (x2 - x1) * p - 9, top: y - 9, width: 18, height: 18, borderRadius: 9, backgroundColor: paused ? GREY : color, opacity: Math.min(1, p * 5, (1 - p) * 5)}} />;
      })}
    </>
  );
};

const OPC: Record<string, string> = {I: GR, U: GB, D: CO};
const OpTag: React.FC<{op: string; glow?: number}> = ({op, glow = 0}) => (
  <div style={{width: 42, height: 38, borderRadius: 8, backgroundColor: OPC[op], color: W, fontFamily: MONO, fontWeight: 700, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${1 + 0.25 * glow})`, boxShadow: glow > 0 ? `0 0 0 ${6 * glow}px rgba(31,122,224,0.25)` : undefined}}>{op}</div>
);

// ---------- Cover / opening card ----------
const MiniCollapse: React.FC = () => (
  <div style={{...card(), position: 'relative', width: 880, height: 360}}>
    {Array.from({length: 7}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: 30, top: 24 + i * 45, width: 380, height: 38, borderRadius: 8, backgroundColor: i >= 5 ? T_CO : T_GB, border: `2px solid ${i >= 5 ? CO : LINE}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 12px', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: i >= 5 ? CO : NAVY, whiteSpace: 'nowrap'}}>
        #A1042 · {['placed', 'paid', 'packed', 'shipped', 'delivered', 'shipped', 'delivered'][i]}
      </div>
    ))}
    <Arrow x1={430} y1={180} x2={530} y2={180} color={GB} w={7} />
    <div style={{position: 'absolute', left: 552, top: 120}}>
      <Chip color={DEEP} mono size={26}>
        MERGE
      </Chip>
    </div>
    <div style={{position: 'absolute', left: 552, top: 180, width: 312, height: 60, borderRadius: 10, backgroundColor: T_GR, border: `2.5px solid ${GR}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: NAVY, whiteSpace: 'nowrap'}}>
      #A1042 · delivered
    </div>
    <div style={{position: 'absolute', left: 552, top: 256}}>
      <Mono size={26} color={GR} style={{letterSpacing: 0}}>
        1 row ✓
      </Mono>
    </div>
  </div>
);

const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{fontFamily: HEAD, ...(inReel ? {} : PAGE_BG)}}>
    {inReel ? null : (
      <>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: DEEP}} />
        <div style={{position: 'absolute', left: 56, top: 172, width: 404, height: 64, borderRadius: 32, backgroundColor: DEEP}} />
        <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: W, letterSpacing: 2}}>AWS DATA · ICEBERG</div>
      </>
    )}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <Chip color={GB} mono size={34} style={{letterSpacing: 2}}>
        APACHE ICEBERG ON AWS
      </Chip>
      <div style={{fontWeight: 700, fontSize: 88, lineHeight: 1.1, letterSpacing: -2, color: NAVY, marginTop: 30}}>
        <div>1 order.</div>
        <div style={{color: CO}}>7 rows?</div>
        <div style={{color: GB}}>Fix it with MERGE.</div>
      </div>
      <div style={{fontWeight: 500, fontSize: 50, color: MUT, marginTop: 18}}>CDC into Iceberg, no duplicates</div>
      <div style={{marginTop: 46}}>
        <MiniCollapse />
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1480, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: NAVY}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Ice theme. */
export const ReelCqCdcCover: React.FC = () => <CoverBody />;

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const hold = 54;
  if (frame > hold + 12) return null;
  const o = interpolate(frame, [hold, hold + 12], [1, 0], clamp);
  const s = interpolate(frame, [0, hold, hold + 12], [1, 1.03, 1.12], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, bottom: 0, ...PAGE_BG}} />
      <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 55%'}}>
        <CoverBody inReel />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', left: 80, top: 285, width: 880, height: 1100, ...style}}>{children}</div>;

const rowStyle = (bg?: string, color = NAVY): React.CSSProperties => ({display: 'flex', alignItems: 'center', gap: 16, height: 52, padding: '0 18px', borderBottom: `1.5px solid ${TRACK}`, fontFamily: MONO, fontWeight: 600, fontSize: 27, color, backgroundColor: bg, whiteSpace: 'nowrap'});

// ---------- 1. Hook ----------
const STEPS = [
  {s: 'placed', t: '09:02'},
  {s: 'paid', t: '09:04'},
  {s: 'packed', t: '11:30'},
  {s: 'shipped', t: '14:10'},
  {s: 'delivered', t: '18:45'},
];
const LAKE7 = [...STEPS, {...STEPS[3], dup: true}, {...STEPS[4], dup: true}] as {s: string; t: string; dup?: boolean}[];
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const status = atW('status', 1);
  const sAt = ['placed', 'paid', 'packed', 'shipped', 'delivered'].map((w) => atW(w, 1));
  const har = atW('हर', 1);
  const changes = atW('changes', 1);
  const production = atW('production', 1);
  const restart = atW('restart', 1);
  const changes2 = atW('changes', 1, 1);
  const do_ = atW('दो', 1);
  const saat = atW('सात', 1);
  const kaise = atW('कैसे', 1);
  const cur = sAt.filter((x) => frame >= x).length - 1;
  const mins = interpolate(frame, [status, sAt[4]], [9 * 60, 18 * 60 + 45], clamp);
  const clock = `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(Math.floor(mins % 60)).padStart(2, '0')}`;
  const landAt = (k: number) => (k < 5 ? changes + 8 + k * 12 : k === 5 ? do_ : do_ + 12);
  const landed = LAKE7.filter((_, k) => frame >= landAt(k)).length;
  return (
    <Segment n={1}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={14}>
            <div style={{...card(), height: 300, padding: '18px 24px', position: 'relative'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Big size={46} color={NAVY}>
                  Order #A1042
                </Big>
                <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                  <Mono size={30} color={MUT} style={{letterSpacing: 0}}>
                    today {clock}
                  </Mono>
                  {cur >= 0 ? (
                    <Chip color={cur === 4 ? GR : GB} size={30} style={{transform: `scale(${1 + 0.15 * (1 - prog(frame, sAt[cur], 10))})`}}>
                      {STEPS[cur].s}
                    </Chip>
                  ) : (
                    <Chip color={GREY} size={30}>
                      new
                    </Chip>
                  )}
                </div>
              </div>
              <div style={{position: 'absolute', left: 60, right: 60, top: 170, height: 6, borderRadius: 3, backgroundColor: TRACK}} />
              <div style={{position: 'absolute', left: 60, top: 170, height: 6, borderRadius: 3, backgroundColor: GB, width: 712 * Math.max(0, interpolate(frame, [sAt[0], sAt[4]], [0, 1], clamp))}} />
              {STEPS.map((st, k) => (
                <div key={st.s} style={{position: 'absolute', left: 60 + k * 178 - 80, top: 120, width: 160, textAlign: 'center', opacity: frame >= sAt[k] ? 1 : 0.35}}>
                  <div style={{margin: '0 auto', width: 34, height: 34, borderRadius: 17, marginTop: 16, backgroundColor: frame >= sAt[k] ? (k === 4 ? GR : GB) : W, border: `3px solid ${frame >= sAt[k] ? (k === 4 ? GR : GB) : GREY}`, boxSizing: 'border-box', transform: `scale(${1 + 0.4 * (frame >= sAt[k] ? 1 - prog(frame, sAt[k], 12) : 0)})`}} />
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: NAVY, marginTop: 10}}>{st.s}</div>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: MUT}}>{st.t}</div>
                </div>
              ))}
            </div>
          </Pop>
        </div>
        {/* pipeline */}
        <div style={{position: 'absolute', left: 0, top: 330, width: 280}}>
          <Pop at={har - 6}>
            <div style={{...card(), height: 190, padding: '16px 18px', display: 'flex', gap: 14, alignItems: 'center'}}>
              <DbIcon size={64} />
              <div>
                <Big size={34} color={NAVY}>
                  Orders DB
                </Big>
                <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                  production
                </Mono>
                {frame >= production ? (
                  <Pop at={production}>
                    <Chip color={GR} size={26} style={{marginTop: 8, padding: '3px 12px'}}>
                      hands off
                    </Chip>
                  </Pop>
                ) : null}
              </div>
            </div>
          </Pop>
        </div>
        {frame >= har ? <Arrow x1={290} y1={425} x2={575} y2={425} p={prog(frame, har, 14)} color={GB} w={6} /> : null}
        <Flow x1={300} x2={555} y={425} from={har + 10} stopA={restart} stopB={changes2} color={frame >= changes2 && frame < saat ? CO : CY} />
        <div style={{position: 'absolute', left: 320, top: 345, width: 240, textAlign: 'center'}}>
          <Pop at={har + 6}>
            <Mono size={26} color={GB} style={{letterSpacing: 0}}>
              every 5 min
            </Mono>
          </Pop>
        </div>
        {frame >= restart ? (
          <div style={{position: 'absolute', left: 340, top: 455, width: 200, textAlign: 'center'}}>
            <Pop at={restart}>
              <Chip color={CO} size={28}>
                <span style={{display: 'inline-block', transform: `rotate(${frame < changes2 ? (frame - restart) * 12 : 0}deg)`}}>⟳</span> restart
              </Chip>
            </Pop>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 600, top: 350, width: 270}}>
          <Pop at={har + 4}>
            <Slab tag="S3" style={{height: 160}}>
              <Big size={38} color={NAVY}>
                Data lake
              </Big>
              <Mono size={26} color={MUT} style={{letterSpacing: 0, marginTop: 6}}>
                lake.orders
              </Mono>
            </Slab>
          </Pop>
        </div>
        {/* lake table */}
        <div style={{position: 'absolute', left: 0, top: 560, width: 880}}>
          <Pop at={changes - 6}>
            <Panel
              title="lake.orders · #A1042"
              border={frame >= saat ? CO : LINE}
              right={
                <div style={{transform: frame >= saat ? `translateX(${wiggle(frame, saat, 8)}px) scale(${1 + 0.2 * (1 - prog(frame, saat, 14))})` : undefined}}>
                  <Chip color={frame >= saat ? CO : GB} size={28}>
                    {landed} rows{frame >= saat ? ' for 1 order!' : ''}
                  </Chip>
                </div>
              }
              style={{height: 56 + 7 * 52 + 8}}
            >
              {LAKE7.map((r, k) => {
                if (frame < landAt(k)) return null;
                const p = springAt(frame, landAt(k), 12);
                return (
                  <div key={k} style={{...rowStyle(r.dup ? T_CO : undefined, r.dup ? CO : NAVY), transform: `translateX(${(1 - p) * -60}px)`, opacity: Math.min(1, p * 2)}}>
                    <div style={{width: 160}}>#A1042</div>
                    <div style={{width: 200}}>{r.s}</div>
                    <div style={{width: 120}}>{r.t}</div>
                    {r.dup ? (
                      <Chip color={CO} size={26} style={{marginLeft: 'auto', padding: '2px 14px'}}>
                        duplicate
                      </Chip>
                    ) : null}
                  </div>
                );
              })}
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 1010, width: 880}}>
          <Line at={kaise} size={56} color={GB}>
            <Stagger text="How do we avoid this?" at={kaise} gap={4} />
          </Line>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. What CDC is ----------
const CDC_ROWS = [
  {op: 'I', id: 'A1050', s: 'placed', amt: '1,200', t: '18:01'},
  {op: 'U', id: 'A1042', s: 'delivered', amt: '2,400', t: '18:45'},
  {op: 'U', id: 'A1047', s: 'paid', amt: '860', t: '18:46'},
  {op: 'D', id: 'A1031', s: '—', amt: '—', t: '18:50'},
  {op: 'I', id: 'A1051', s: 'placed', amt: '500', t: '18:52'},
];
const LOG = ['INSERT A1050', 'UPDATE A1042', 'UPDATE A1047', 'DELETE A1031', 'INSERT A1051', 'UPDATE A1050'];
const WhatCdc: React.FC = () => {
  const frame = useCurrentFrame();
  const c = atW('C', 2);
  const raat = atW('रात', 2);
  const sirf = atW('सिर्फ़', 2);
  const badlav = atW('बदलाव', 2);
  const aws = atW('A', 2);
  const txn = atW('transaction', 2);
  const lagbhag = atW('लगभग', 2);
  const ins = atW('insert', 2);
  const upd = atW('update', 2);
  const del = atW('delete', 2);
  const files = atW('files', 2);
  const op = atW('op', 2);
  const opI = atW('I', 2);
  const opU = atW('U', 2);
  const opD = atW('D', 2, 2);
  const opAt: Record<string, number> = {I: opI, U: opU, D: opD};
  const rowAt = [ins, upd, upd + 10, del, files];
  const glow = (o: string) => (frame >= opAt[o] ? 1 - prog(frame, opAt[o], 16) : 0);
  return (
    <Segment n={2}>
      <Box>
        <Title at={c}>
          <Stagger text="CDC = change data capture" at={c} gap={4} color={(w) => (w === 'CDC' ? GB : undefined)} />
        </Title>
        <div style={{position: 'absolute', left: 0, top: 100, width: 430}}>
          <Pop at={raat} from="left">
            <div style={{...card(frame >= sirf ? CO : LINE), height: 230, padding: '16px 20px', position: 'relative', overflow: 'hidden', opacity: frame >= sirf ? 0.75 : 1}}>
              <Big size={32} color={NAVY}>
                Nightly full copy
              </Big>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14}}>
                {Array.from({length: 40}, (_, k) => (
                  <div key={k} style={{width: 40, height: 22, borderRadius: 4, backgroundColor: frame >= raat + 6 + k * 1.2 ? GREY : TRACK}} />
                ))}
              </div>
              {frame >= sirf ? <div style={{position: 'absolute', left: 20, right: 20, top: 120, height: 7, borderRadius: 4, backgroundColor: CO, transform: `rotate(-12deg) scaleX(${prog(frame, sirf, 10)})`}} /> : null}
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 450, top: 100, width: 430}}>
          <Pop at={sirf} from="right">
            <div style={{...card(GR), borderWidth: 2.5, height: 230, padding: '16px 20px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <Big size={32} color={NAVY}>
                  Only changes
                </Big>
                <Tick at={badlav + 6} size={40} />
              </div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14}}>
                {Array.from({length: 40}, (_, k) => {
                  const hot = [3, 17, 26].includes(k);
                  return <div key={k} style={{width: 40, height: 22, borderRadius: 4, backgroundColor: hot && frame >= badlav + [3, 17, 26].indexOf(k) * 6 ? GR : TRACK, transform: hot ? `scale(${1 + 0.3 * pulse(frame, badlav)})` : undefined}} />;
                })}
              </div>
            </div>
          </Pop>
        </div>
        {/* pipeline */}
        <div style={{position: 'absolute', left: 0, top: 370, width: 290}}>
          <Pop at={aws - 8}>
            <div style={{...card(), height: 270, padding: '14px 16px', position: 'relative', overflow: 'hidden'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <DbIcon size={44} />
                <Big size={32} color={NAVY}>
                  Orders DB
                </Big>
              </div>
              <Mono size={26} color={GB} style={{letterSpacing: 0, marginTop: 6, opacity: prog(frame, txn, 8)}}>
                transaction log
              </Mono>
              <div style={{position: 'relative', height: 130, overflow: 'hidden', marginTop: 4, opacity: prog(frame, txn, 8)}}>
                <div style={{transform: `translateY(${-((Math.max(0, frame - txn) * 1.1) % (LOG.length * 36))}px)`}}>
                  {[...LOG, ...LOG].map((l, k) => (
                    <div key={k} style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: l.startsWith('DELETE') ? CO : l.startsWith('INSERT') ? GR : NAVY, height: 36}}>
                      {l}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Pop>
        </div>
        <Arrow x1={295} y1={505} x2={340} y2={505} p={prog(frame, aws + 6, 10)} color={GB} />
        <div style={{position: 'absolute', left: 345, top: 400, width: 220}}>
          <Pop at={aws}>
            <div style={{...card(DEEP), borderWidth: 2.5, height: 210, padding: '18px 16px', textAlign: 'center'}}>
              <Big size={36} color={DEEP}>
                AWS DMS
              </Big>
              <Mono size={26} color={MUT} style={{letterSpacing: 0, marginTop: 8}}>
                reads the log
              </Mono>
              <div style={{display: 'flex', justifyContent: 'center', marginTop: 16}}>{frame >= txn ? <Spinner color={GB} size={44} /> : null}</div>
            </div>
          </Pop>
        </div>
        <Arrow x1={570} y1={505} x2={615} y2={505} p={prog(frame, ins - 6, 10)} color={GB} />
        <div style={{position: 'absolute', left: 625, top: 380, width: 255}}>
          <Pop at={ins - 10}>
            <Slab tag="S3" style={{height: 250}}>
              <Big size={30} color={NAVY}>
                cdc/orders/
              </Big>
              {['0001.csv', '0002.csv', '0003.csv'].map((f, k) => {
                const at = [ins, del, files][k];
                return frame >= at ? (
                  <div key={f} style={{marginTop: 10, transform: `scale(${springAt(frame, at, 10)})`, transformOrigin: 'left center'}}>
                    <div style={{display: 'inline-block', backgroundColor: T_GB, border: `2px solid ${k === 2 && frame < opI ? GB : LINE}`, borderRadius: 8, padding: '2px 12px', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: NAVY}}>{f}</div>
                  </div>
                ) : null;
              })}
            </Slab>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 650}}>
          {frame >= lagbhag ? (
            <Pop at={lagbhag}>
              <Chip color={GR} size={28}>
                ≈ no load on the DB
              </Chip>
            </Pop>
          ) : null}
        </div>
        {/* CDC file */}
        <div style={{position: 'absolute', left: 0, top: 715, width: 880}}>
          <Pop at={ins - 4}>
            <Panel title="s3://lake/cdc/orders/0003.csv" style={{height: 56 + 46 + 5 * 50 + 8}}>
              <div style={{position: 'relative'}}>
                {frame >= op ? <div style={{position: 'absolute', left: 8, top: 2, width: 64, height: 46 + 5 * 50 - 4, borderRadius: 10, border: `3px solid ${GB}`, backgroundColor: `rgba(127,211,230,${0.15 + 0.2 * pulse(frame, op)})`, opacity: prog(frame, op, 8)}} /> : null}
                <div style={{...rowStyle(undefined, MUT), height: 46, fontSize: 26}}>
                  <div style={{width: 42}}>op</div>
                  <div style={{width: 140}}>order_id</div>
                  <div style={{width: 180}}>status</div>
                  <div style={{width: 120}}>amount</div>
                  <div style={{width: 170}}>changed_at</div>
                </div>
                {CDC_ROWS.map((r, k) =>
                  frame >= rowAt[k] ? (
                    <div key={k} style={{...rowStyle(), height: 50, opacity: prog(frame, rowAt[k], 8), color: r.op === 'D' ? CO : NAVY}}>
                      <OpTag op={r.op} glow={glow(r.op)} />
                      <div style={{width: 140}}>{r.id}</div>
                      <div style={{width: 180}}>{r.s}</div>
                      <div style={{width: 120}}>{r.amt}</div>
                      <div style={{width: 170}}>{r.t}</div>
                    </div>
                  ) : null,
                )}
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 1090, width: 880, display: 'flex', gap: 18}}>
          {(['I', 'U', 'D'] as const).map((o) => (
            <Pop key={o} at={opAt[o]}>
              <Chip color={W} ink={OPC[o]} size={30} style={{border: `2.5px solid ${OPC[o]}`}}>
                {o} = {o === 'I' ? 'insert' : o === 'U' ? 'update' : 'delete'}
              </Chip>
            </Pop>
          ))}
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Why duplicates ----------
const EvCard: React.FC<{at: number; title: string; states: {at: number; label: string; c: string; spin?: boolean; mark?: string}[]; style?: React.CSSProperties}> = ({at, title, states, style}) => {
  const frame = useCurrentFrame();
  const cur = [...states].reverse().find((s) => frame >= s.at) ?? states[0];
  return (
    <div style={style}>
      <Pop at={at}>
        <div style={{...card(cur.c), borderWidth: 2.5, height: 140, padding: '14px 20px'}}>
          <Big size={34} color={NAVY}>
            {title}
          </Big>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, transform: `translateX(${wiggle(frame, cur.at, 5)}px)`}}>
            {cur.spin ? <Spinner color={cur.c} size={34} /> : <Tick at={cur.at} size={36} color={cur.c} mark={cur.mark} />}
            <Mono size={28} color={cur.c} style={{letterSpacing: 0}}>
              {cur.label}
            </Mono>
          </div>
        </div>
      </Pop>
    </div>
  );
};

const CH7 = [
  {op: 'I', ...STEPS[0]},
  {op: 'U', ...STEPS[1]},
  {op: 'U', ...STEPS[2]},
  {op: 'U', ...STEPS[3]},
  {op: 'U', ...STEPS[4]},
  {op: 'U', ...STEPS[3], dup: true},
  {op: 'U', ...STEPS[4], dup: true},
] as {op: string; s: string; t: string; dup?: boolean}[];
const WhyDup: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const files = atW('files', 3);
  const nahi = atW('नहीं', 3);
  const list = atW('लिस्ट', 3);
  const panch = atW('पाँच', 3);
  const rows = atW('rows', 3);
  const task = atW('task', 3);
  const rukkar = atW('रुककर', 3);
  const dobara = atW('दोबारा', 3);
  const changes = atW('changes', 3);
  const glue = atW('Glue', 3);
  const fail = atW('fail', 3);
  const retry = atW('retry', 3);
  const batch = atW('batch', 3);
  const append = atW('append', 3);
  const revenue = atW('revenue', 3);
  const do_ = atW('दो', 3);
  const gina = atW('गिना', 3);
  const rowAt = (k: number) => (k < 5 ? panch + k * 7 : changes + (k - 5) * 10);
  const n = CH7.filter((_, k) => frame >= rowAt(k)).length;
  const twice = frame >= do_;
  return (
    <Segment n={3}>
      <Box>
        <Pop at={a}>
          <Big size={54} color={NAVY} style={{whiteSpace: 'nowrap'}}>
            <Stagger text="A list of changes, not a table" at={a} gap={4} color={(w) => (w === 'not' || w === 'table' ? CO : w === 'changes,' ? GB : undefined)} />
          </Big>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 100, width: 880, display: 'flex', alignItems: 'center', gap: 16}}>
          {['0001.csv', '0002.csv', '0003.csv'].map((f, k) => (
            <Pop key={f} at={files + k * 5}>
              <FileTile name={f} w={210} h={84} state={frame >= list ? 'hot' : 'done'} />
            </Pop>
          ))}
          <Pop at={nahi}>
            <Chip color={CO} size={30}>
              ≠ table
            </Chip>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 220, width: 880}}>
          <Pop at={panch - 10}>
            <Panel
              title="changes for #A1042"
              border={frame >= changes ? CO : LINE}
              right={
                <Chip color={frame >= changes ? CO : GB} size={28} style={{transform: `scale(${1 + 0.2 * (frame >= rows ? 1 - prog(frame, rows, 12) : 0)})`}}>
                  {n} rows
                </Chip>
              }
              style={{height: 56 + 7 * 50 + 10}}
            >
              <div style={{position: 'relative'}}>
                <Sweep at={batch} dur={30} color="rgba(228,87,46,0.30)" />
                {CH7.map((r, k) =>
                  frame >= rowAt(k) ? (
                    <div key={k} style={{...rowStyle(r.dup ? T_CO : undefined, r.dup ? CO : NAVY), height: 50, opacity: prog(frame, rowAt(k), 8), transform: `translateY(${(1 - springAt(frame, rowAt(k), 12)) * -20}px)`}}>
                      <OpTag op={r.op} />
                      <div style={{width: 150}}>#A1042</div>
                      <div style={{width: 180}}>{r.s}</div>
                      <div style={{width: 110}}>{r.t}</div>
                      {r.dup ? (
                        <Chip color={CO} size={26} style={{marginLeft: 'auto', padding: '2px 14px'}}>
                          {frame >= batch ? 'again!' : 'duplicate'}
                        </Chip>
                      ) : null}
                    </div>
                  ) : null,
                )}
              </div>
            </Panel>
          </Pop>
        </div>
        <EvCard
          at={task}
          title="DMS task"
          style={{position: 'absolute', left: 0, top: 660, width: 430}}
          states={[
            {at: task, label: 'running', c: GB, spin: true},
            {at: rukkar, label: 'stopped', c: CO, mark: '■'},
            {at: dobara, label: 'resumed · rewrites', c: CO, spin: true},
            {at: changes + 24, label: 'resumed', c: MUT},
          ]}
        />
        <EvCard
          at={glue}
          title="Glue job"
          style={{position: 'absolute', left: 450, top: 660, width: 430}}
          states={[
            {at: glue, label: 'running', c: GB, spin: true},
            {at: fail, label: 'failed', c: CO, mark: '✗'},
            {at: retry, label: 'retry · same batch', c: CO, spin: true},
          ]}
        />
        <div style={{position: 'absolute', left: 0, top: 830, width: 880}}>
          <Pop at={append - 6}>
            <div style={{...card(twice ? CO : LINE), borderWidth: 2.5, height: 200, padding: '16px 24px', position: 'relative', backgroundColor: twice ? T_CO : W}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <Chip color={NAVY} mono size={28}>
                  APPEND
                </Chip>
                <Arrow x1={190} y1={41} x2={335} y2={41} p={prog(frame, append, 12)} color={NAVY} w={5} />
                <div style={{marginLeft: 150, fontFamily: MONO, fontWeight: 600, fontSize: 28, color: NAVY}}>lake.orders</div>
              </div>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 22}}>
                <Big size={36} color={NAVY} style={{opacity: prog(frame, revenue, 8)}}>
                  Revenue · #A1042
                </Big>
                <div style={{display: 'flex', alignItems: 'center', gap: 14, transform: `translateX(${wiggle(frame, do_, 8)}px)`}}>
                  {frame >= gina ? (
                    <Pop at={gina}>
                      <Chip color={CO} size={28}>
                        counted twice
                      </Chip>
                    </Pop>
                  ) : null}
                  <Big size={64} color={twice ? CO : NAVY} style={{opacity: prog(frame, revenue, 8)}}>
                    ₹{Math.round(interpolate(frame, [do_, do_ + 16], [2400, 4800], clamp)).toLocaleString('en-IN')}
                  </Big>
                </div>
              </div>
            </div>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Dedupe the batch ----------
type GR_ = {id: string; rows: {s: string; t: string; dup?: boolean}[]};
const GROUPS: GR_[] = [
  {id: '#A1042', rows: [STEPS[0], STEPS[2], STEPS[1], STEPS[4], STEPS[3], {...STEPS[3], dup: true}, {...STEPS[4], dup: true}]},
  {id: '#A1047', rows: [{s: 'paid', t: '10:20'}, {s: 'placed', t: '10:15'}, {s: 'packed', t: '12:05'}]},
  {id: '#A1050', rows: [{s: 'placed', t: '17:40'}, {s: 'paid', t: '17:41'}]},
];
const RH = 50;
const Dedupe: React.FC = () => {
  const frame = useCurrentFrame();
  const ilaj = atW('इलाज', 4);
  const steps = atW('steps', 4);
  const pehla = atW('पहला', 4);
  const batch = atW('batch', 4);
  const order = atW('order', 4);
  const aakhri = atW('आख़िरी', 4);
  const ts = atW('timestamp', 4);
  const group = atW('group', 4);
  const sort = atW('sort', 4);
  const nayi = atW('नई', 4);
  const rowN = atW('Row', 4);
  const ek = atW('एक', 4);
  const ab = atW('अब', 4);
  const latest = atW('latest', 4);
  const g = prog(frame, group, 14);
  const collapse = prog(frame, ab, 18);
  return (
    <Segment n={4}>
      <Box>
        <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
          <Pop at={ilaj}>
            <Big size={56} color={NAVY}>
              The fix:
            </Big>
          </Pop>
          <Pop at={steps}>
            <Chip color={frame >= pehla ? GB : GREY} size={32} style={{transform: `scale(${1 + 0.12 * pulse(frame, pehla) * (frame < batch ? 1 : 0)})`}}>
              ① Dedupe
            </Chip>
          </Pop>
          <Pop at={steps + 8}>
            <Chip color={W} ink={MUT} size={32} style={{border: `2px solid ${LINE}`}}>
              ② MERGE
            </Chip>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 96, width: 880}}>
          <Pop at={batch - 6}>
            <Panel title="dedupe.sql · per batch" style={{height: 56 + 268}}>
              <div style={{padding: '12px 16px'}}>
                <CodeBox
                  size={26}
                  lines={[
                    {t: 'SELECT * FROM (', at: batch},
                    {t: '  SELECT *, ROW_NUMBER() OVER (', at: order},
                    {t: '    PARTITION BY order_id', at: group - 6, bg: frame >= group ? 'rgba(31,122,224,0.55)' : undefined, c: frame >= group ? W : AQ},
                    {t: '    ORDER BY changed_at DESC', at: sort - 6, bg: frame >= sort ? 'rgba(31,122,224,0.55)' : undefined, c: frame >= sort ? W : AQ},
                    {t: '  ) AS rn FROM batch)', at: sort + 22},
                    {t: 'WHERE rn = 1', at: rowN - 4, bg: frame >= rowN ? 'rgba(46,158,106,0.7)' : undefined, c: frame >= rowN ? W : AQ},
                  ]}
                />
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 455, width: 880, height: 420}}>
          {GROUPS.map((G, gi) => {
            const x = gi * 295;
            const sorted = [...G.rows].map((r, i) => ({r, i})).sort((p, q) => (q.r.t > p.r.t ? 1 : q.r.t < p.r.t ? -1 : (p.r.dup ? 1 : 0) - (q.r.dup ? 1 : 0)));
            const rank = (i: number) => sorted.findIndex((o) => o.i === i);
            const hFull = 56 + G.rows.length * RH + 10;
            const h = hFull + (56 + RH + 10 - hFull) * collapse;
            return (
              <div key={G.id} style={{position: 'absolute', left: x, top: 0, width: 290}}>
                <Pop at={batch + gi * 8}>
                  <div style={{...card(frame >= group ? GB : LINE), borderWidth: 1.5 + 1.5 * g, height: h, position: 'relative', overflow: 'hidden'}}>
                    <div style={{height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: frame >= group ? T_GB : W, borderBottom: `1.5px solid ${LINE}`, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: NAVY}}>{G.id}</div>
                    {G.rows.map((r, i) => {
                      const y = 60 + interpolate(frame, [sort, sort + 20], [i, rank(i)], clamp) * RH;
                      const rk = rank(i);
                      const keep = rk === 0;
                      const fade = keep ? 0 : prog(frame, rowN + rk * 3, 12);
                      const appear = batch + gi * 8 + 6 + i * 4;
                      return (
                        <div key={i} style={{position: 'absolute', left: 8, top: y, width: 274, height: RH - 6, borderRadius: 8, display: 'flex', alignItems: 'center', gap: 8, padding: '0 8px', boxSizing: 'border-box', backgroundColor: keep && frame >= nayi ? T_GR : r.dup ? T_CO : '#F6FAFD', border: `2px solid ${keep && frame >= nayi ? GR : r.dup ? CO : 'transparent'}`, fontFamily: MONO, fontWeight: 600, fontSize: 26, color: r.dup ? CO : NAVY, opacity: Math.min(prog(frame, appear, 8), 1 - fade), whiteSpace: 'nowrap'}}>
                          {frame >= nayi ? (
                            <div style={{width: 30, height: 30, borderRadius: 15, backgroundColor: keep ? GR : GREY, color: W, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${springAt(frame, nayi + rk * 2, 10)})`}}>{rk + 1}</div>
                          ) : null}
                          <div style={{flex: 1}}>{r.s}</div>
                          <div style={{color: frame >= ts && frame < sort ? GB : MUT, opacity: prog(frame, ts + i * 2, 8), transform: `scale(${1 + 0.15 * (frame >= ts && frame < group ? pulse(frame, ts) : 0)})`}}>{r.t}</div>
                        </div>
                      );
                    })}
                  </div>
                </Pop>
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 0, top: 900, width: 880}}>
          {frame < ab ? (
            <Pop at={aakhri}>
              <Chip color={DEEP} size={32}>
                keep only the latest change per order_id
              </Chip>
            </Pop>
          ) : (
            <Pop at={ab}>
              <div style={{...card(GR), borderWidth: 2.5, height: 150, padding: '0 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: T_GR}}>
                <Big size={44} color={NAVY}>
                  12 changes → 3 rows
                </Big>
                {frame >= latest ? (
                  <Pop at={latest}>
                    <Chip color={GR} size={30}>
                      latest state ✓
                    </Chip>
                  </Pop>
                ) : null}
              </div>
            </Pop>
          )}
          {frame >= ek && frame < ab ? (
            <div style={{marginTop: 14}}>
              <Pop at={ek}>
                <Chip color={GR} size={30}>
                  rn = 1 survives
                </Chip>
              </Pop>
            </div>
          ) : null}
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. MERGE ----------
const Merge: React.FC = () => {
  const frame = useCurrentFrame();
  const dusra = atW('दूसरा', 5);
  const batch = atW('batch', 5);
  const ice = atW('Iceberg', 5);
  const merge = atW('merge', 5);
  const match = atW('match', 5);
  const opU = atW('U', 5);
  const update = atW('Update', 5);
  const opD = atW('Op', 5);
  const del = atW('Delete', 5);
  const naya = atW('नया', 5);
  const insert = atW('Insert', 5);
  const commit = atW('commit', 5);
  const pura = atW('पूरा', 5);
  const kuch = atW('कुछ', 5);
  const plain = atW('Plain', 5);
  const ice2 = atW('Iceberg', 5, 1);
  const upd5 = atW('update', 5);
  const del5 = atW('delete', 5);
  const statement = atW('statement', 5);
  const hlM = frame >= match && frame < opU;
  const dP = prog(frame, del, 14);
  const iP = springAt(frame, insert, 12);
  const T = [
    {id: 'A1031', s: 'paid', amt: '₹640'},
    {id: 'A1042', s: frame >= update ? 'delivered' : 'shipped', amt: '₹2,400'},
    {id: 'A1047', s: 'packed', amt: '₹860'},
  ];
  return (
    <Segment n={5}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={dusra}>
            <Panel title="merge.sql" right={<Chip color={GB} size={26}>② MERGE</Chip>} style={{height: 56 + 280}}>
              <div style={{padding: '12px 16px'}}>
                <CodeBox
                  size={26}
                  lines={[
                    {t: 'MERGE INTO lake.orders t', at: merge - 4},
                    {t: 'USING latest s', at: merge + 26},
                    {t: 'ON t.order_id = s.order_id', at: match - 8, bg: frame >= match ? 'rgba(31,122,224,0.55)' : undefined, c: frame >= match ? W : AQ},
                    {t: "WHEN MATCHED AND s.op = 'D' THEN DELETE", at: opD - 6, bg: frame >= del ? 'rgba(228,87,46,0.7)' : undefined, c: frame >= del ? W : AQ},
                    {t: 'WHEN MATCHED THEN UPDATE SET *', at: opU - 6, bg: frame >= update ? 'rgba(31,122,224,0.55)' : undefined, c: frame >= update ? W : AQ},
                    {t: 'WHEN NOT MATCHED THEN INSERT *', at: naya - 6, bg: frame >= insert ? 'rgba(46,158,106,0.7)' : undefined, c: frame >= insert ? W : AQ},
                  ]}
                />
              </div>
            </Panel>
          </Pop>
        </div>
        {/* source batch */}
        <div style={{position: 'absolute', left: 0, top: 370, width: 330}}>
          <Pop at={batch} from="left">
            <Panel title="latest s" style={{height: 56 + 3 * 56 + 10}}>
              {[
                {op: 'D', id: 'A1031', at: opD},
                {op: 'U', id: 'A1042', at: opU},
                {op: 'I', id: 'A1051', at: naya},
              ].map((r) => (
                <div key={r.id} style={{...rowStyle(frame >= r.at ? (r.op === 'D' ? T_CO : r.op === 'U' ? T_GB : T_GR) : undefined), height: 56, outline: hlM && r.op !== 'I' ? `3px solid ${GB}` : undefined, outlineOffset: -3}}>
                  <OpTag op={r.op} glow={frame >= r.at ? 1 - prog(frame, r.at, 14) : 0} />
                  <div>{r.id}</div>
                </div>
              ))}
            </Panel>
          </Pop>
        </div>
        <Arrow x1={340} y1={480} x2={385} y2={480} p={prog(frame, match, 10)} color={GB} />
        {/* target table */}
        <div style={{position: 'absolute', left: 395, top: 370, width: 485}}>
          <Pop at={ice} from="right">
            <Panel title="lake.orders t" right={<Mono size={26} color={DEEP} style={{letterSpacing: 0}}>Iceberg</Mono>} style={{height: 56 + 4 * 56 + 10}}>
              {T.map((r, k) => {
                const isD = r.id === 'A1031';
                const isU = r.id === 'A1042';
                const hU = isU && frame >= update;
                return (
                  <div key={r.id} style={{position: 'relative', overflow: 'hidden', height: isD ? 56 * (1 - prog(frame, del + 16, 12)) : 56}}>
                    <div style={{...rowStyle(hU ? `rgba(228,240,252,${0.6 + 0.4 * pulse(frame, update)})` : isD && frame >= del ? T_CO : undefined, isD && frame >= del ? CO : NAVY), height: 56, outline: hlM && k < 2 ? `3px solid ${GB}` : undefined, outlineOffset: -3}}>
                      <div style={{width: 110}}>{r.id}</div>
                      <div style={{width: 160, color: hU ? GB : undefined}}>{r.s}</div>
                      <div style={{width: 120}}>{r.amt}</div>
                    </div>
                    {isD && frame >= del ? <div style={{position: 'absolute', left: 14, top: 27, height: 4, width: 420 * dP, backgroundColor: CO}} /> : null}
                  </div>
                );
              })}
              {frame >= insert ? (
                <div style={{...rowStyle(T_GR), height: 56, transform: `translateX(${(1 - iP) * 120}px)`, opacity: Math.min(1, iP * 2)}}>
                  <div style={{width: 110}}>A1051</div>
                  <div style={{width: 160, color: GR}}>placed</div>
                  <div style={{width: 120}}>₹500</div>
                </div>
              ) : null}
            </Panel>
          </Pop>
        </div>
        {/* snapshot timeline */}
        <div style={{position: 'absolute', left: 0, top: 690, width: 880, height: 190}}>
          <Pop at={ice + 6}>
            <div style={{...card(), height: 190, position: 'relative'}}>
              <div style={{position: 'absolute', left: 20, top: 14}}>
                <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                  snapshots
                </Mono>
              </div>
              <div style={{position: 'absolute', left: 80, top: 86, height: 6, borderRadius: 3, backgroundColor: LINE, width: 140 + 200 * prog(frame, commit, 14)}} />
              <SnapNode id="201" x={90} y={89} at={ice + 10} size={70} />
              <SnapNode id="202" x={230} y={89} at={ice + 14} size={70} />
              <SnapNode id="203" x={370} y={89} at={commit} size={70} cur op="MERGE" />
              {frame >= pura ? (
                <div style={{position: 'absolute', left: 470, top: 40}}>
                  <Pop at={pura}>
                    <Chip color={DEEP} size={30}>
                      one commit
                    </Chip>
                  </Pop>
                  <div style={{marginTop: 12, display: 'flex', gap: 10}}>
                    <Pop at={pura + 10}>
                      <Chip color={GR} size={26}>
                        all ✓
                      </Chip>
                    </Pop>
                    {frame >= kuch ? (
                      <Pop at={kuch}>
                        <Chip color={W} ink={MUT} size={26} style={{border: `2px solid ${LINE}`}}>
                          or nothing
                        </Chip>
                      </Pop>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 910, width: 880}}>
          <Pop at={plain}>
            <Chip color={W} ink={CO} size={32} style={{border: `2.5px solid ${CO}`, opacity: frame >= ice2 ? 0.7 : 1, transform: `translateX(${wiggle(frame, upd5, 7) + wiggle(frame, del5, 7)}px)`}}>
              Plain S3 folder: no UPDATE / DELETE
            </Chip>
          </Pop>
          <div style={{marginTop: 16}}>
            <Pop at={ice2}>
              <Chip color={GB} size={32} style={{transform: `scale(${1 + 0.08 * (frame >= statement ? 1 - prog(frame, statement, 14) : 0)})`, transformOrigin: 'left center'}}>
                Iceberg: one statement ✓
              </Chip>
            </Pop>
          </div>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. Rerun-safe ----------
const DataFile: React.FC<{label: string; c?: string; w?: number; h?: number; dashed?: boolean; style?: React.CSSProperties}> = ({label, c = CY, w = 150, h = 150, dashed, style}) => (
  <div style={{width: w, height: h, borderRadius: 12, border: `2.5px ${dashed ? 'dashed' : 'solid'} ${c}`, backgroundColor: W, boxSizing: 'border-box', padding: 10, position: 'relative', flexShrink: 0, ...style}}>
    {Array.from({length: Math.max(1, Math.floor((h - 50) / 18))}, (_, k) => (
      <div key={k} style={{height: 8, borderRadius: 4, backgroundColor: c, opacity: 0.35, marginBottom: 10}} />
    ))}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 6, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: c === CY ? NAVY : c}}>{label}</div>
  </div>
);

const Rerun: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const glue = atW('Glue', 6);
  const fail = atW('fail', 6);
  const dobara = atW('दोबारा', 6);
  const merge = atW('Merge', 6);
  const orders = atW('orders', 6);
  const set = atW('set', 6);
  const koi = atW('कोई', 6);
  const banegi = atW('बनेगी', 6);
  const idem = atW('idempotent', 6);
  const das = atW('दस', 6);
  const ek = atW('एक', 6);
  const updates = atW('updates', 6);
  const mor = atW('merge', 6);
  const puri = atW('पूरी', 6);
  const chhoti = atW('छोटी', 6);
  const delf = atW('files', 6, 1);
  const runs = Math.max(1, Math.round(interpolate(frame, [das, ek], [1, 10], clamp)));
  const ROWS = [
    {id: 'A1042', s: 'delivered', amt: '₹2,400'},
    {id: 'A1047', s: 'packed', amt: '₹860'},
    {id: 'A1051', s: 'placed', amt: '₹500'},
  ];
  return (
    <Segment n={6}>
      <Box>
        <EvCard
          at={a + 4}
          title="Glue job · cdc_merge"
          style={{position: 'absolute', left: 0, top: 0, width: 880}}
          states={[
            {at: a + 4, label: 'run 1 · done', c: GR},
            {at: fail, label: 'run 2 · failed', c: CO, mark: '✗'},
            {at: dobara, label: 'run 3 · same batch again', c: GB, spin: true},
            {at: set, label: 'run 3 · done', c: GR},
          ]}
        />
        <div style={{position: 'absolute', right: 20, top: 30, opacity: prog(frame, glue, 8)}}>
          <Chip color={DEEP} mono size={26}>
            batch 0003
          </Chip>
        </div>
        <div style={{position: 'absolute', left: 0, top: 170, width: 880}}>
          <Pop at={merge - 6}>
            <Panel
              title="lake.orders"
              right={
                <Chip color={frame >= koi ? GR : GB} size={28}>
                  rows: {frame >= koi ? '3 → 3' : '3'}
                </Chip>
              }
              style={{height: 56 + 3 * 56 + 10}}
            >
              <div style={{position: 'relative'}}>
                <Sweep at={merge} dur={30} />
                {ROWS.map((r, k) => (
                  <div key={r.id} style={{...rowStyle(frame >= orders + k * 5 && frame < koi ? T_GB : undefined), height: 56}}>
                    <div style={{width: 130}}>{r.id}</div>
                    <div style={{width: 200}}>{r.s}</div>
                    <div style={{width: 140}}>{r.amt}</div>
                    {frame >= set + k * 5 ? (
                      <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10}}>
                        <Mono size={26} color={GR} style={{letterSpacing: 0}}>
                          same value
                        </Mono>
                        <Tick at={set + k * 5} size={34} />
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </Panel>
          </Pop>
          {frame >= banegi ? (
            <div style={{marginTop: 12}}>
              <Pop at={banegi}>
                <Mono size={28} color={GR} style={{letterSpacing: 0}}>
                  + 0 new rows
                </Mono>
              </Pop>
            </div>
          ) : null}
        </div>
        <div style={{position: 'absolute', left: 0, top: 500, width: 880}}>
          <Pop at={idem}>
            <div style={{...card(GR), borderWidth: 3, height: 140, padding: '0 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: T_GR}}>
              <div style={{transform: `rotate(-3deg) scale(${1 + 0.3 * (1 - prog(frame, idem, 10))})`, border: `4px solid ${GR}`, borderRadius: 12, padding: '4px 18px'}}>
                <Big size={46} color={GR} font={MONO}>
                  IDEMPOTENT
                </Big>
              </div>
              <div style={{textAlign: 'right', opacity: prog(frame, das, 8)}}>
                <Big size={40} color={NAVY}>
                  run {runs}× → 3 rows
                </Big>
                <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                  same result
                </Mono>
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 670, width: 880}}>
          <Pop at={updates}>
            <div style={{...card(), height: 400, padding: '16px 22px', position: 'relative'}}>
              <Big size={36} color={NAVY}>
                Lots of updates? <span style={{color: GB, opacity: prog(frame, mor, 8)}}>merge-on-read</span>
              </Big>
              <div style={{position: 'absolute', left: 22, top: 80, width: 400}}>
                <Mono size={26} color={CO} style={{letterSpacing: 0, opacity: prog(frame, puri - 6, 8)}}>
                  rewrite whole file
                </Mono>
                <div style={{display: 'flex', alignItems: 'center', gap: 40, marginTop: 12, opacity: prog(frame, puri - 6, 8)}}>
                  <DataFile label="data" style={{opacity: frame >= puri ? 0.4 : 1}} />
                  {frame >= puri ? (
                    <Pop at={puri + 6}>
                      <DataFile label="data v2" c={CO} />
                    </Pop>
                  ) : null}
                </div>
                <Arrow x1={160} y1={200} x2={190} y2={200} p={prog(frame, puri, 8)} color={CO} w={4} />
                <Mono size={26} color={MUT} style={{letterSpacing: 0, marginTop: 10, opacity: prog(frame, puri + 10, 8)}}>
                  slow, heavy
                </Mono>
              </div>
              <div style={{position: 'absolute', left: 450, top: 80, width: 400, borderLeft: `2px dashed ${LINE}`, paddingLeft: 26, height: 300, boxSizing: 'border-box'}}>
                <Mono size={26} color={GR} style={{letterSpacing: 0, opacity: prog(frame, chhoti - 8, 8)}}>
                  keep file + delete file
                </Mono>
                <div style={{display: 'flex', alignItems: 'flex-end', gap: 18, marginTop: 12, opacity: prog(frame, chhoti - 8, 8)}}>
                  <DataFile label="data" />
                  {frame >= chhoti ? (
                    <Pop at={chhoti + 4}>
                      <DataFile label="del" c={GR} w={90} h={78} style={{transform: `scale(${1 + 0.15 * pulse(frame, delf)})`}} />
                    </Pop>
                  ) : null}
                </div>
                <Mono size={26} color={MUT} style={{letterSpacing: 0, marginTop: 10, opacity: prog(frame, delf, 8)}}>
                  tiny, fast
                </Mono>
              </div>
            </div>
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
  const yaad = atW('याद', 7);
  const dedupe = atW('Dedupe', 7);
  const pipeline = atW('pipeline', 7);
  const aap = atW('आपकी', 7);
  const comment = atW('Comment', 7);
  const batao = atW('बताइए', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          <Pop at={a + 2}>
            <div style={{...card(), padding: '28px 30px', width: 880, position: 'relative', overflow: 'hidden'}}>
              <Sweep at={pipeline} dur={34} />
              <Big size={48} color={NAVY}>
                <Stagger text="CDC files are a list of changes, not a table." at={yaad} gap={5} color={(w) => (w === 'not' || w === 'table.' ? CO : undefined)} />
              </Big>
              <Big size={52} color={GB} style={{marginTop: 12}}>
                <Stagger text="Dedupe, then MERGE." at={dedupe} gap={8} />
              </Big>
            </div>
          </Pop>
          <Pop at={aap - 4} style={{marginTop: 50}}>
            <div style={{...card(GB), borderWidth: 3, padding: '28px 34px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={batao} dur={34} />
              <Big size={56} color={NAVY} style={{position: 'relative'}}>
                <Stagger text="Where do your duplicates come from?" at={aap} gap={6} color={(w) => (w === 'duplicates' ? CO : undefined)} />
              </Big>
              <div style={{position: 'relative', marginTop: 18, opacity: prog(frame, comment - 4, 10), transform: `translateY(${(1 - prog(frame, comment - 4, 12)) * 20}px)`}}>
                <Big size={48} color={CY}>
                  Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 16 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
                </Big>
              </div>
            </div>
          </Pop>
          <Pop at={aap + 14} style={{marginTop: 50}}>
            <LogoMark size={170} bg grow={prog(frame, aap + 16, 90)} />
          </Pop>
          <Pop at={comment - 10} style={{marginTop: 24}}>
            <Big size={64} color={NAVY}>
              {CHANNEL}
            </Big>
            <Big size={46} color={MUT} style={{marginTop: 10}}>
              AWS Data · Iceberg
            </Big>
          </Pop>
          <Pop at={follow} style={{marginTop: 44}}>
            <div style={{background: `linear-gradient(135deg, ${GB}, ${DEEP})`, borderRadius: 18, padding: '18px 56px', transform: `scale(${breathe})`, boxShadow: SHADOW}}>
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

export const ReelCqCdcHi: React.FC = () => (
  <R.Shell series="AWS DATA · ICEBERG" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <WhatCdc />
      <WhyDup />
      <Dedupe />
      <Merge />
      <Rerun />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
