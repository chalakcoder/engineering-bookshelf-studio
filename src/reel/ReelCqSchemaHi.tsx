import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-schema-hi.json';
import {Big, Mono, Pop, Stagger, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · Iceberg schema evolution (Hinglish audio, English visuals). Part 4 of the Iceberg series.
 *  Own "Ice" theme: icy blue-white strata, white cards with soft layered shadows, translucent ice slabs. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_SCHEMA_FRAMES = R.FRAMES;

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



/** Shown dimmed (a placeholder) from `show`, comes fully alive at `at`, so the frame is filled early. */
const Ghost: React.FC<{show: number; at: number; style?: React.CSSProperties; children: React.ReactNode}> = ({show, at, style, children}) => {
  const frame = useCurrentFrame();
  const st = Math.min(show, at);
  if (frame < st) return null;
  const s = springAt(frame, st, 12);
  const on = prog(frame, at, 10);
  return <div style={{...style, opacity: Math.min(1, s * 1.5) * (0.3 + 0.7 * on), transform: `translateY(${(1 - s) * 30}px) scale(${1 + 0.04 * (frame >= at ? 1 - prog(frame, at, 12) : 0)})`, filter: on < 1 ? `grayscale(${1 - on})` : undefined}}>{children}</div>;
};

/** Column chip: a fixed ID badge plus a (replaceable) name label. */
const IdChip: React.FC<{id: number; label: React.ReactNode; color?: string; ghost?: boolean; w?: number; size?: number; style?: React.CSSProperties}> = ({id, label, color = GB, ghost, w = 400, size = 32, style}) => (
  <div style={{display: 'flex', alignItems: 'center', width: w, height: size * 2, borderRadius: 14, backgroundColor: ghost ? 'rgba(255,255,255,0.5)' : W, border: `2.5px ${ghost ? 'dashed' : 'solid'} ${ghost ? GREY : color}`, boxSizing: 'border-box', overflow: 'hidden', boxShadow: ghost ? 'none' : '0 4px 12px rgba(18,38,63,0.10)', ...style}}>
    <div style={{height: '100%', padding: '0 14px', display: 'flex', alignItems: 'center', backgroundColor: ghost ? GREY : DEEP, color: W, fontFamily: MONO, fontWeight: 700, fontSize: size * 0.85, whiteSpace: 'nowrap'}}>ID {id}</div>
    <div style={{padding: '0 16px', fontFamily: MONO, fontWeight: 600, fontSize: size, color: ghost ? GREY : NAVY, whiteSpace: 'nowrap', textDecoration: ghost ? 'line-through' : undefined, perspective: 400}}>{label}</div>
  </div>
);

/** Old text flips to new text around frame `at`. */
const Flip: React.FC<{from: string; to: string; at: number; color?: string}> = ({from, to, at, color = GB}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 14], [0, 1], clamp);
  const first = p < 0.5;
  const ang = first ? p * 180 : (1 - p) * 180;
  return <span style={{display: 'inline-block', transform: `rotateX(${ang}deg)`, color: first ? undefined : color}}>{first ? from : to}</span>;
};

/** Yellow sticky note. */
const Sticky: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{backgroundColor: '#FFF1A8', border: '2px solid #E8D46A', borderRadius: 6, boxShadow: '0 10px 24px rgba(18,38,63,0.14)', padding: '18px 24px', transform: 'rotate(-2deg)', boxSizing: 'border-box', ...style}}>{children}</div>
);

const Cell: React.FC<{w: number; color?: string; bg?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({w, color = NAVY, bg, children, style}) => (
  <div style={{width: w, height: 60, display: 'flex', alignItems: 'center', padding: '0 14px', boxSizing: 'border-box', fontFamily: MONO, fontWeight: 600, fontSize: 30, color, backgroundColor: bg, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

// ---------- Cover / opening card ----------
const CoverVisual: React.FC = () => (
  <div style={{...card(), position: 'relative', width: 880, height: 330, padding: '30px 34px'}}>
    <IdChip id={3} w={810} size={40} label={<><span style={{color: GREY, textDecoration: 'line-through'}}>amount</span> → <span style={{color: GB}}>order_amount</span></>} />
    <div style={{display: 'flex', gap: 16, marginTop: 34, alignItems: 'center'}}>
      {['part-1', 'part-2', 'part-3'].map((f) => (
        <div key={f} style={{border: `2px solid ${LINE}`, borderRadius: 10, padding: '8px 14px', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: NAVY, backgroundColor: T_GB, whiteSpace: 'nowrap'}}>
          {f} · <span style={{color: DEEP}}>ID 3</span>
        </div>
      ))}
    </div>
    <div style={{marginTop: 22}}>
      <Mono size={30} color={GR} style={{letterSpacing: 0}}>
        ID stays → data stays ✓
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
      <div style={{fontWeight: 700, fontSize: 90, lineHeight: 1.1, letterSpacing: -2, color: NAVY, marginTop: 30}}>
        <div>Renamed 1 column.</div>
        <div style={{color: CO}}>Lost 3 years</div>
        <div style={{color: CO}}>of data?</div>
      </div>
      <div style={{fontWeight: 600, fontSize: 52, color: GB, marginTop: 18}}>Iceberg column IDs fix it</div>
      <div style={{marginTop: 46}}>
        <CoverVisual />
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1560, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: NAVY}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Ice theme. */
export const ReelCqSchemaCover: React.FC = () => <CoverBody />;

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

// ---------- 1. Hook ----------
const BARS = [62, 70, 66, 78, 74, 82, 88, 85, 92, 96, 90, 100];
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const monday = atW('Monday', 1);
  const dash = atW('dashboard', 1);
  const teen = atW('तीन', 1);
  const rev2 = atW('revenue', 1, 1);
  const khali = atW('ख़ाली', 1);
  const nulls = [atW('Null', 1), atW('null', 1), atW('null', 1, 1)];
  const del = atW('delete', 1);
  const nahi = atW('नहीं', 1);
  const weekend = atW('weekend', 1);
  const colW = atW('column', 1);
  const badal = atW('बदल', 1);
  const amount = atW('amount', 1);
  const order = atW('order', 1);
  const kaise = atW('कैसे', 1);
  const gayab = atW('ग़ायब', 1);
  const drop = prog(frame, khali, 16);
  return (
    <Segment n={1}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={monday + 4}>
            <Panel title="Revenue · last 3 years" right={<Mono size={26} color={MUT} style={{letterSpacing: 0}}>Monday 09:00</Mono>} border={frame >= khali ? CO : LINE} style={{height: 590}}>
              <div style={{position: 'relative', height: 534}}>
                <div style={{position: 'absolute', left: 30, right: 30, top: 420, height: 3, backgroundColor: LINE}} />
                {BARS.map((b, k) => {
                  const grow = prog(frame, dash + k * 2, 14);
                  const h = 360 * (b / 100) * grow * (1 - drop);
                  return (
                    <div key={k} style={{position: 'absolute', left: 40 + k * 67, top: 420 - Math.max(h, frame >= khali ? 360 * (b / 100) : 0), width: 50, height: Math.max(h, frame >= khali ? 360 * (b / 100) : 0), borderRadius: '8px 8px 0 0', backgroundColor: h > 2 ? (k >= 8 ? GB : CY) : 'transparent', border: frame >= khali ? `2.5px dashed ${CO}` : 'none', boxSizing: 'border-box', opacity: frame >= khali ? 0.5 + 0.5 * pulse(frame, khali) : 1}} />
                  );
                })}
                {['2024', '2025', '2026'].map((y, k) => (
                  <div key={y} style={{position: 'absolute', left: 40 + k * 268, top: 434, width: 250, textAlign: 'center', opacity: prog(frame, teen, 8)}}>
                    <Mono size={30} color={NAVY} style={{letterSpacing: 0}}>
                      {y}
                    </Mono>
                  </div>
                ))}
                {frame >= khali ? (
                  <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center'}}>
                    <Pop at={khali + 6}>
                      <Big size={64} color={CO}>
                        empty
                      </Big>
                    </Pop>
                  </div>
                ) : null}
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 620, width: 880}}>
          <Pop at={rev2 - 4}>
            <Panel title="orders · revenue by year" right={frame >= nahi ? <Pop at={nahi}><Chip color={GR} size={26}>files all still there ✓</Chip></Pop> : null} style={{height: 56 + 3 * 66 + 8}}>
              {['2024', '2025', '2026'].map((y, k) => {
                const isNull = frame >= nulls[k];
                return (
                  <div key={y} style={{display: 'flex', alignItems: 'center', height: 66, borderBottom: `1.5px solid ${TRACK}`}}>
                    <Cell w={220}>{y}</Cell>
                    <Cell w={300} color={isNull ? CO : NAVY} bg={isNull ? T_CO : undefined} style={{transform: `scale(${1 + 0.12 * (isNull ? 1 - prog(frame, nulls[k], 10) : 0)})`, transformOrigin: 'left center', borderRadius: 8}}>
                      {isNull ? 'null' : ['₹4.1 Cr', '₹5.3 Cr', '₹6.0 Cr'][k]}
                    </Cell>
                  </div>
                );
              })}
            </Panel>
          </Pop>
        </div>
        {frame >= del && frame < weekend ? (
          <div style={{position: 'absolute', left: 560, top: 720}}>
            <Pop at={del}>
              <Mono size={30} color={GR} style={{letterSpacing: 0}}>
                nothing deleted
              </Mono>
            </Pop>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 10, top: 930, width: 620}}>
          <Ghost show={monday + 40} at={weekend}>
            <Sticky style={{height: 180, transform: `rotate(${-2 + wiggle(frame, badal, 2.5)}deg)`}}>
              <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                weekend change: rename a column
              </Mono>
              <div style={{height: 4, borderRadius: 2, backgroundColor: CO, marginTop: 4, width: 520 * interpolate(frame, [colW, amount - 4], [0, 1], clamp)}} />
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 38, color: NAVY, marginTop: 18, whiteSpace: 'nowrap'}}>
                <span style={{opacity: prog(frame, amount, 6)}}>amount</span>
                <span style={{opacity: prog(frame, order - 4, 6), color: CO}}> → order_amount</span>
              </div>
            </Sticky>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 690, top: 900}}>
          <Pop at={kaise}>
            <div style={{transform: `rotate(${wiggle(frame, gayab, 8)}deg)`}}>
              <Big size={190} color={CO}>
                ?
              </Big>
            </div>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Why plain tables break ----------
const PFile: React.FC<{x: number; at: number; name: string; missAt: number; hl: boolean}> = ({x, at, name, missAt, hl}) => {
  const miss = useCurrentFrame() >= missAt;
  return (
    <div style={{position: 'absolute', left: x, top: 280, width: 280}}>
      <Pop at={at}>
        <div style={{...card(miss ? CO : LINE), borderWidth: 2, height: 270, overflow: 'hidden', position: 'relative'}}>
          <div style={{height: 52, backgroundColor: T_GB, borderBottom: `1.5px solid ${LINE}`, display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: NAVY}}>{name}</div>
          {['order_id', 'store', 'amount'].map((c) => (
            <div key={c} style={{margin: '12px 14px 0', height: 48, borderRadius: 8, display: 'flex', alignItems: 'center', padding: '0 12px', fontFamily: MONO, fontWeight: 600, fontSize: 28, color: NAVY, backgroundColor: c === 'amount' && hl ? T_GB : '#F6FAFD', border: `2px solid ${c === 'amount' && hl ? GB : 'transparent'}`}}>{c}</div>
          ))}
          {miss ? (
            <div style={{position: 'absolute', right: 12, top: 60}}>
              <Tick at={missAt} size={44} color={CO} mark="✗" />
            </div>
          ) : null}
        </div>
      </Pop>
    </div>
  );
};

const PlainBreak: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const parquet = atW('Parquet', 2);
  const naam = atW('नाम', 2);
  const amount = atW('amount', 2);
  const ab = atW('अब', 2);
  const dhundh = atW('ढूँढती', 2);
  const nahi = atW('नहीं', 2);
  const nul = atW('null', 2);
  const csv = atW('CSV', 2);
  const pos = atW('position', 2);
  const order = atW('Order', 2);
  const values = atW('values', 2);
  const galat = atW('ग़लत', 2);
  const err = atW('error', 2);
  const sw = interpolate(frame, [values, values + 18], [0, 1], clamp);
  return (
    <Segment n={2}>
      <Box>
        <Pop at={a}>
          <Big size={52} color={NAVY} style={{whiteSpace: 'nowrap'}}>
            <Stagger text="Plain table: columns matched by name" at={a} gap={4} color={(w) => (w === 'name' ? CO : undefined)} />
          </Big>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 90, width: 880}}>
          <Pop at={a + 14}>
            <Panel title="Athena table · orders" style={{height: 56 + 100}}>
              <div style={{display: 'flex', gap: 14, padding: '18px 18px'}}>
                {['order_id', 'store'].map((c) => (
                  <div key={c} style={{height: 62, borderRadius: 10, padding: '0 18px', display: 'flex', alignItems: 'center', border: `2px solid ${LINE}`, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: NAVY}}>{c}</div>
                ))}
                <div style={{height: 62, borderRadius: 10, padding: '0 18px', display: 'flex', alignItems: 'center', border: `2.5px solid ${frame >= ab ? CO : LINE}`, backgroundColor: frame >= ab ? T_CO : W, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: NAVY, transform: `scale(${1 + 0.08 * (frame >= dhundh && frame < nul ? pulse(frame, dhundh) : 0)})`}}>
                  <Flip from="amount" to="order_amount" at={ab + 4} color={CO} />
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
        {[0, 1, 2].map((k) => (
          <PFile key={k} x={k * 300} at={parquet + k * 6} name={`part-${k + 1}.parquet`} missAt={nahi + k * 4} hl={frame >= amount} />
        ))}
        {[0, 1, 2].map((k) => (
          <Arrow key={k} x1={515} y1={238} x2={k * 300 + 200} y2={276} p={prog(frame, dhundh + k * 4, 10)} color={frame >= nahi ? CO : GB} w={4} />
        ))}
        {frame >= naam && frame < ab ? (
          <div style={{position: 'absolute', left: 0, top: 560}}>
            <Pop at={naam}>
              <Chip color={DEEP} size={30}>
                lookup by column name
              </Chip>
            </Pop>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 575, width: 880}}>
          <Ghost show={ab} at={nul - 6}>
            <div style={{...card(CO), borderWidth: 2.5, height: 96, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 18}}>
              <Mono size={30} color={NAVY} style={{letterSpacing: 0}}>
                order_amount =
              </Mono>
              {[0, 1, 2].map((k) => (
                <Pop key={k} at={nul + k * 4}>
                  <div style={{backgroundColor: T_CO, borderRadius: 8, padding: '6px 16px', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: CO}}>null</div>
                </Pop>
              ))}
            </div>
          </Ghost>
        </div>
        {/* CSV */}
        <div style={{position: 'absolute', left: 0, top: 700, width: 880}}>
          <Ghost show={a + 36} at={csv}>
            <Panel title="CSV table · matched by position" border={frame >= galat ? CO : LINE} style={{height: 56 + 64 + 2 * 64 + 12}}>
              <div style={{display: 'flex', height: 64, alignItems: 'center', borderBottom: `1.5px solid ${LINE}`, backgroundColor: '#F6FAFD'}}>
                {['1 · order_id', '2 · store', '3 · amount'].map((h, k) => (
                  <Cell key={h} w={k === 0 ? 300 : 290} color={MUT} style={{opacity: prog(frame, pos + k * 4, 8)}}>
                    {h}
                  </Cell>
                ))}
              </div>
              {[
                ['A1042', 'Pune', '2400'],
                ['A1047', 'Delhi', '860'],
              ].map((r, ri) => (
                <div key={ri} style={{position: 'relative', height: 64, borderBottom: `1.5px solid ${TRACK}`}}>
                  <div style={{position: 'absolute', left: 0, top: 2}}>
                    <Cell w={300}>{r[0]}</Cell>
                  </div>
                  <div style={{position: 'absolute', left: 300 + 290 * sw, top: 2}}>
                    <Cell w={290} color={sw > 0.5 ? CO : NAVY}>
                      {r[1]}
                    </Cell>
                  </div>
                  <div style={{position: 'absolute', left: 590 - 290 * sw, top: 2}}>
                    <Cell w={290} color={sw > 0.5 ? CO : NAVY}>
                      {r[2]}
                    </Cell>
                  </div>
                </div>
              ))}
            </Panel>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 980, width: 880, display: 'flex', gap: 16, alignItems: 'center'}}>
          {frame >= order ? (
            <Pop at={order}>
              <Chip color={W} ink={NAVY} size={30} style={{border: `2px solid ${LINE}`}}>
                file order changed: amount, store
              </Chip>
            </Pop>
          ) : null}
        </div>
        <div style={{position: 'absolute', left: 0, top: 1050}}>
          <Pop at={err}>
            <Chip color={CO} size={32} style={{transform: `translateX(${wiggle(frame, err + 4, 6)}px)`}}>
              wrong values · no error ⚠
            </Chip>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Iceberg's trick: column IDs ----------
const IceIds: React.FC = () => {
  const frame = useCurrentFrame();
  const ice = atW('Iceberg', 3);
  const col = atW('column', 3);
  const pakki = atW('पक्की', 3);
  const amount = atW('amount', 3);
  const teen = atW('तीन', 3);
  const meta = atW('metadata', 3);
  const data_ = atW('data', 3);
  const andar = atW('अंदर', 3);
  const label = atW('label', 3);
  const rename = atW('Rename', 3);
  const meta2 = atW('metadata', 3, 1);
  const badalta = atW('बदलता', 3);
  const teen2 = atW('तीन', 3, 1);
  const query = atW('Query', 3);
  const dhundh = atW('ढूँढती', 3);
  const purana = atW('पुराना', 3);
  const naye = atW('नए', 3);
  const vaisa = atW('वैसा', 3);
  const hot3 = frame >= amount;
  return (
    <Segment n={3}>
      <Box>
        <Pop at={ice}>
          <Big size={54} color={NAVY} style={{whiteSpace: 'nowrap'}}>
            Iceberg: every column has an <span style={{color: GB}}>ID</span>
          </Big>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 110, width: 880}}>
          <Pop at={col - 6}>
            <Slab tag="metadata · schema" style={{height: 300}}>
              <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 8}}>
                {[
                  {id: 1, l: 'order_id'},
                  {id: 2, l: 'store'},
                ].map((c, k) => (
                  <Pop key={c.id} at={col + k * 6}>
                    <IdChip id={c.id} label={c.l} w={500} color={LINE} />
                  </Pop>
                ))}
                <Pop at={col + 12}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                    <IdChip id={3} w={500} color={hot3 ? GB : LINE} label={<Flip from="amount" to="order_amount" at={badalta} />} style={{boxShadow: hot3 ? `0 0 0 ${6 + 4 * pulse(frame, teen)}px rgba(31,122,224,0.18)` : undefined}} />
                    {frame >= teen2 ? (
                      <Pop at={teen2}>
                        <Chip color={GR} size={30}>
                          ID 3 stays
                        </Chip>
                      </Pop>
                    ) : frame >= label ? (
                      <Pop at={label}>
                        <Chip color={W} ink={MUT} size={28} style={{border: `2px solid ${LINE}`}}>
                          name = just a label
                        </Chip>
                      </Pop>
                    ) : null}
                  </div>
                </Pop>
              </div>
              {frame >= meta && frame < label ? (
                <div style={{position: 'absolute', right: 22, top: 20}}>
                  <Pop at={meta}>
                    <Chip color={DEEP} size={26}>
                      IDs live here
                    </Chip>
                  </Pop>
                </div>
              ) : null}
              <Sweep at={meta2} dur={28} />
            </Slab>
          </Pop>
        </div>
        {frame >= pakki && frame < data_ ? (
          <div style={{position: 'absolute', left: 0, top: 422}}>
            <Pop at={pakki}>
              <Mono size={30} color={DEEP} style={{letterSpacing: 0}}>
                a permanent ID per column
              </Mono>
            </Pop>
          </div>
        ) : null}
        {[0, 1, 2].map((k) => (
          <div key={k} style={{position: 'absolute', left: k * 300, top: 470, width: 280}}>
            <Ghost show={col + 14 + k * 4} at={data_ + k * 5}>
              <div style={{...card(frame >= dhundh ? GB : LINE), borderWidth: 2, height: 280, overflow: 'hidden', position: 'relative'}}>
                <div style={{height: 52, backgroundColor: T_GB, borderBottom: `1.5px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: NAVY}}>
                  <span>part-00{k + 1}</span>
                  {frame >= rename ? <span style={{fontSize: 30}}>🔒</span> : null}
                </div>
                {[1, 2, 3].map((id) => {
                  const hl = id === 3 && frame >= andar;
                  return (
                    <div key={id} style={{margin: '12px 14px 0', height: 50, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', fontFamily: MONO, fontWeight: 600, fontSize: 28, color: NAVY, backgroundColor: hl ? T_GB : '#F6FAFD', border: `2px solid ${hl ? GB : 'transparent'}`}}>
                      <span style={{color: DEEP, fontWeight: 700}}>ID {id}</span>
                      <span style={{color: id === 3 && frame >= purana ? GR : MUT}}>{id === 3 ? ['2,400', '860', '5,100'][k] : id === 1 ? `A10${42 + k}` : ['Pune', 'Delhi', 'Goa'][k]}</span>
                    </div>
                  );
                })}
              </div>
            </Ghost>
          </div>
        ))}
        {frame >= rename ? (
          <div style={{position: 'absolute', left: 0, top: 422}}>
            <Pop at={meta2}>
              <Mono size={30} color={GR} style={{letterSpacing: 0}}>
                data files untouched
              </Mono>
            </Pop>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 820, width: 880}}>
          <Ghost show={col + 26} at={query}>
            <Panel title="query" border={frame >= vaisa ? GR : LINE} style={{height: 56 + 200}}>
              <div style={{padding: '18px 22px'}}>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: NAVY}}>
                  SELECT order_amount <span style={{color: GB, opacity: prog(frame, dhundh - 10, 8)}}>→ ID 3</span>
                </div>
                <div style={{display: 'flex', gap: 14, marginTop: 20, alignItems: 'center'}}>
                  {['2,400', '860', '5,100'].map((v, k) => (
                    <Pop key={v} at={purana + k * 5}>
                      <div style={{backgroundColor: T_GR, border: `2px solid ${GR}`, borderRadius: 10, padding: '6px 16px', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: NAVY}}>{v}</div>
                    </Pop>
                  ))}
                  {frame >= naye ? (
                    <Pop at={vaisa - 10}>
                      <Chip color={GR} size={30}>
                        3 years back ✓
                      </Chip>
                    </Pop>
                  ) : null}
                </div>
              </div>
            </Panel>
          </Ghost>
        </div>
        {[0, 1, 2].map((k) => (
          <Arrow key={k} x1={k * 300 + 140} y1={755} x2={k * 300 + 140} y2={818} p={prog(frame, dhundh + k * 4, 10)} color={GB} w={4} />
        ))}
      </Box>
    </Segment>
  );
};

// ---------- 4. What is safe ----------
const SafeRow: React.FC<{y: number; h: number; show: number; at: number; title: string; children: React.ReactNode}> = ({y, h, show, at, title, children}) => (
  <div style={{position: 'absolute', left: 0, top: y, width: 880}}>
    <Ghost show={show} at={at}>
      <div style={{...card(), height: h, position: 'relative', padding: '16px 20px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Tick at={at + 6} size={44} />
          <Big size={38} color={NAVY}>
            {title}
          </Big>
        </div>
        {children}
      </div>
    </Ghost>
  </div>
);

const Safe: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const naya = atW('नया', 4);
  const rewrite = atW('rewrite', 4);
  const nul = atW('null', 4);
  const col = atW('Column', 4);
  const retire = atW('retire', 4);
  const kabhi = atW('कभी', 4);
  const naya2 = atW('नया', 4, 1);
  const zinda = atW('ज़िंदा', 4);
  const rename = atW('Rename', 4);
  const reorder = atW('reorder', 4);
  const type = atW('type', 4);
  const int = atW('int', 4);
  const bigint = atW('bigint', 4);
  const meta = atW('metadata', 4);
  const version = atW('version', 4);
  const pal = atW('पल', 4);
  const swap = interpolate(frame, [reorder, reorder + 16], [0, 1], clamp);
  return (
    <Segment n={4}>
      <Box>
        <Pop at={a}>
          <Big size={54} color={NAVY}>
            All <span style={{color: GR, display: 'inline-block', transform: `scale(${1 + 0.15 * (frame >= a + 40 && frame < naya ? pulse(frame, a + 40) : 0)})`}}>safe</span> in Iceberg
          </Big>
        </Pop>
        <SafeRow y={90} h={180} show={a + 16 + 0} at={naya} title="Add a column">
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 18}}>
            <IdChip id={5} label="discount" color={GR} w={330} size={28} />
            {frame >= rewrite ? (
              <Pop at={rewrite}>
                <Chip color={GR} size={28}>
                  no rewrite
                </Chip>
              </Pop>
            ) : null}
            {frame >= nul ? (
              <Pop at={nul}>
                <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                  old rows: null
                </Mono>
              </Pop>
            ) : null}
          </div>
        </SafeRow>
        <SafeRow y={295} h={250} show={a + 16 + 6} at={col} title="Drop a column">
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 18}}>
            <IdChip id={4} label="coupon" w={300} size={28} ghost={frame >= retire} />
            {frame >= retire ? (
              <Pop at={retire}>
                <Chip color={GREY} size={28}>
                  ID 4 retired{frame >= kabhi ? ' · never reused' : ''}
                </Chip>
              </Pop>
            ) : null}
          </div>
          {frame >= naya2 ? (
            <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
              <Pop at={naya2}>
                <IdChip id={6} label="coupon" color={GB} w={300} size={28} />
              </Pop>
              {frame >= zinda ? (
                <Pop at={zinda}>
                  <Mono size={28} color={CO} style={{letterSpacing: 0}}>
                    new ID · old data stays dead
                  </Mono>
                </Pop>
              ) : null}
            </div>
          ) : null}
        </SafeRow>
        <SafeRow y={570} h={170} show={a + 16 + 12} at={rename} title="Rename · reorder">
          <div style={{position: 'relative', height: 70, marginTop: 14}}>
            <div style={{position: 'absolute', left: 300 * swap, top: 0}}>
              <IdChip id={2} label="store" w={280} size={28} />
            </div>
            <div style={{position: 'absolute', left: 300 - 300 * swap, top: 0}}>
              <IdChip id={3} label={<Flip from="amount" to="order_amt" at={rename + 4} />} w={280} size={28} color={GB} />
            </div>
          </div>
        </SafeRow>
        <SafeRow y={765} h={140} show={a + 16 + 18} at={type} title="Widen a type">
          <div style={{position: 'absolute', right: 24, top: 40, display: 'flex', alignItems: 'center', gap: 14, opacity: prog(frame, int, 8)}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: MUT}}>int</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: GB}}>→</div>
            <div style={{fontFamily: MONO, fontWeight: 700, color: GB, fontSize: 34 * interpolate(frame, [bigint, bigint + 12], [0.7, 1.15], clamp), opacity: prog(frame, bigint, 8)}}>bigint</div>
          </div>
        </SafeRow>
        <div style={{position: 'absolute', left: 0, top: 930, width: 880}}>
          <Ghost show={a + 40} at={meta}>
            <div style={{...card(GB), borderWidth: 2.5, height: 160, padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: T_GB, position: 'relative', overflow: 'hidden'}}>
              <Sweep at={pal} dur={24} />
              <div>
                <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                  metadata only
                </Mono>
                <Big size={48} color={NAVY} font={MONO}>
                  v7 {frame >= version ? <span style={{color: GB}}>→ v8</span> : null}
                </Big>
              </div>
              <div style={{textAlign: 'right'}}>
                <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                  files rewritten: 0
                </Mono>
                {frame >= pal ? (
                  <Pop at={pal}>
                    <Big size={46} color={GR}>
                      instant ⚡
                    </Big>
                  </Pop>
                ) : null}
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. How to do it ----------
const HowTo: React.FC = () => {
  const frame = useCurrentFrame();
  const athena = atW('Athena', 5);
  const alter = atW('ALTER', 5);
  const add = atW('ADD', 5);
  const change = atW('CHANGE', 5);
  const amount = atW('amount', 5);
  const glue = atW('Glue', 5);
  const rename = atW('RENAME', 5);
  const catalog = atW('Catalog', 5);
  const schema = atW('schema', 5);
  const version = atW('version', 5);
  const time = atW('time', 5);
  const snap = atW('snapshot', 5);
  const schema2 = atW('schema', 5, 1);
  const vAt = [catalog, schema, version];
  return (
    <Segment n={5}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={athena}>
            <Panel title="Athena · query editor" right={<Chip color={GB} size={26}>Iceberg table</Chip>} style={{height: 56 + 272}}>
              <div style={{padding: '14px 16px'}}>
                <CodeBox
                  size={29}
                  lines={[
                    {t: 'ALTER TABLE orders', at: alter},
                    {t: '  ADD COLUMNS (discount decimal(10,2))', at: add - 4, bg: frame >= add + 30 ? 'rgba(46,158,106,0.55)' : undefined, c: frame >= add + 30 ? W : AQ},
                    {t: 'ALTER TABLE orders CHANGE COLUMN', at: change - 8},
                    {t: '  amount order_amount decimal(10,2)', at: amount - 2, bg: frame >= amount + 32 ? 'rgba(31,122,224,0.6)' : undefined, c: frame >= amount + 32 ? W : AQ},
                  ]}
                />
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 360, width: 880}}>
          <Pop at={glue}>
            <Panel title="Glue job · Spark SQL" style={{height: 56 + 150}}>
              <div style={{padding: '14px 16px'}}>
                <CodeBox
                  size={29}
                  lines={[
                    {t: 'ALTER TABLE glue_catalog.db.orders', at: glue + 6},
                    {t: '  RENAME COLUMN amount TO order_amount', at: rename - 4},
                  ]}
                />
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 620, width: 880}}>
          <Ghost show={athena + 24} at={catalog - 6}>
            <Slab tag="Glue Data Catalog · schema versions" color={DEEP} style={{height: 226}}>
              <div style={{position: 'relative', height: 180, marginTop: 6}}>
                {['v1 · amount', 'v2 · + discount', 'v3 · order_amount'].map((v, k) =>
                  frame >= vAt[k] ? (
                    <div key={v} style={{position: 'absolute', left: k * 30, top: 116 - k * 58, transform: `translateY(${(1 - springAt(frame, vAt[k], 11)) * 40}px)`, opacity: prog(frame, vAt[k], 8)}}>
                      <div style={{...card(k === 2 ? GB : LINE), borderWidth: 2, width: 460, height: 58, padding: '0 18px', display: 'flex', alignItems: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: k === 2 ? GB : NAVY}}>{v}</div>
                    </div>
                  ) : null,
                )}
                {frame >= version + 12 ? (
                  <div style={{position: 'absolute', right: 0, top: 50}}>
                    <Pop at={version + 12}>
                      <Chip color={DEEP} size={28}>
                        every version kept
                      </Chip>
                    </Pop>
                  </div>
                ) : null}
              </div>
            </Slab>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 870, width: 880}}>
          <Ghost show={athena + 30} at={time}>
            <div style={{...card(), height: 200, padding: '18px 22px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={schema2} dur={26} />
              <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                time travel
              </Mono>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: NAVY, marginTop: 8, whiteSpace: 'nowrap'}}>
                {typed("SELECT * FROM orders FOR TIMESTAMP", frame, time + 4, 40)}
              </div>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: NAVY, whiteSpace: 'nowrap'}}>{typed("  AS OF '2025-06-01'", frame, snap - 4, 40)}</div>
              <div style={{marginTop: 10, opacity: prog(frame, schema2, 8)}}>
                <Mono size={30} color={GB} style={{letterSpacing: 0}}>
                  → old snapshot reads with old schema (amount)
                </Mono>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. The catch ----------
const Catch: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const pehli = atW('पहली', 6);
  const bigint = atW('bigint', 6);
  const string = atW('string', 6);
  const naya = atW('नया', 6);
  const data_ = atW('data', 6);
  const dusri = atW('दूसरी', 6);
  const table = atW('table', 6);
  const dash = atW('dashboards', 6);
  const queries = atW('queries', 6);
  const toot = atW('टूटेंगे', 6);
  const pehle = atW('पहले', 6);
  const view = atW('view', 6);
  const dheere = atW('धीरे-धीरे', 6);
  const hatao = atW('हटाओ', 6);
  const broke = frame >= toot;
  const fill = prog(frame, data_, 30);
  const stepAt = [pehle, dheere, hatao];
  return (
    <Segment n={6}>
      <Box>
        <Pop at={a}>
          <Big size={54} color={CO}>
            Two catches
          </Big>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 90, width: 880}}>
          <Pop at={pehli}>
            <Panel title="① can't shrink a type" border={CO} style={{height: 56 + 260}}>
              <div style={{padding: '16px 22px'}}>
                {[
                  {t: 'bigint → int', at: bigint},
                  {t: 'string → number', at: string},
                ].map((r) => (
                  <div key={r.t} style={{display: 'flex', alignItems: 'center', gap: 16, height: 66, opacity: prog(frame, r.at, 8)}}>
                    <Tick at={r.at + 8} size={44} color={CO} mark="✗" />
                    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: NAVY}}>{r.t}</div>
                  </div>
                ))}
                <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 10, opacity: prog(frame, naya, 8)}}>
                  <Chip color={GR} size={30}>
                    fix: new column + backfill
                  </Chip>
                  <div style={{width: 200, height: 30, borderRadius: 8, border: `2px solid ${GR}`, overflow: 'hidden', backgroundColor: TRACK}}>
                    <div style={{width: `${fill * 100}%`, height: '100%', backgroundColor: GR}} />
                  </div>
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 440, width: 880}}>
          <Ghost show={a + 24} at={dusri}>
            <Panel title="② old names break downstream" style={{height: 56 + 270}}>
              <div style={{position: 'relative', height: 270}}>
                <div style={{position: 'absolute', left: 22, top: 22, opacity: prog(frame, table, 8)}}>
                  <IdChip id={3} label="order_amount" color={GR} w={420} size={30} />
                </div>
                {[
                  {t: 'Dashboard · "amount"', at: dash, x: 22},
                  {t: 'Query · SELECT amount', at: queries, x: 450},
                ].map((c, k) => (
                  <div key={c.t} style={{position: 'absolute', left: c.x, top: 120, width: 400}}>
                    <Pop at={c.at}>
                      <div style={{...card(broke ? CO : LINE), borderWidth: 2.5, height: 120, padding: '14px 18px', backgroundColor: broke ? T_CO : W, transform: broke ? `translateX(${wiggle(frame, toot + k * 4, 6)}px)` : undefined}}>
                        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: NAVY, whiteSpace: 'nowrap'}}>{c.t}</div>
                        <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 10}}>
                          {broke ? <Tick at={toot + k * 4} size={38} color={CO} mark="✗" /> : <Spinner color={GB} size={34} />}
                          <Mono size={28} color={broke ? CO : MUT} style={{letterSpacing: 0}}>
                            {broke ? 'column not found' : 'running…'}
                          </Mono>
                        </div>
                      </div>
                    </Pop>
                  </div>
                ))}
              </div>
            </Panel>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 800, width: 880}}>
          <Ghost show={a + 30} at={pehle}>
            <div style={{...card(GR), borderWidth: 2.5, height: 250, padding: '18px 22px', position: 'relative'}}>
              <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                safe way
              </Mono>
              <div style={{position: 'relative', height: 160, marginTop: 10}}>
                <div style={{position: 'absolute', left: 30, right: 60, top: 48, height: 6, borderRadius: 3, backgroundColor: TRACK}} />
                <div style={{position: 'absolute', left: 30, top: 48, height: 6, borderRadius: 3, backgroundColor: GR, width: 746 * interpolate(frame, [pehle, hatao + 10], [0, 1], clamp)}} />
                {['add new name / view', 'migrate users', 'drop old'].map((s, k) => (
                  <div key={s} style={{position: 'absolute', left: k * 268, top: 0, width: 300, textAlign: k === 0 ? 'left' : k === 1 ? 'center' : 'right'}}>
                    <div style={{display: 'inline-block'}}>
                      <Tick at={stepAt[k] + (k === 0 && frame >= view ? 0 : 0)} size={54} />
                    </div>
                    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 29, color: NAVY, marginTop: 12, opacity: prog(frame, stepAt[k], 8)}}>{k === 0 && frame >= view ? 'add new name / view' : k === 0 ? 'add new name' : s}</div>
                  </div>
                ))}
              </div>
            </div>
          </Ghost>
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
  const pehchan = atW('पहचान', 7);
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
            <div style={{...card(), padding: '30px 30px', width: 880, position: 'relative', overflow: 'hidden'}}>
              <Sweep at={pehchan} dur={34} />
              <Big size={58} color={NAVY}>
                <Stagger text="A column's name is a label." at={yaad} gap={5} color={(w) => (w === 'label.' ? MUT : undefined)} />
              </Big>
              <Big size={58} color={GB} style={{marginTop: 12}}>
                <Stagger text="Its ID is its identity." at={pehchan - 6} gap={6} />
              </Big>
            </div>
          </Pop>
          <Pop at={aap - 4} style={{marginTop: 44}}>
            <div style={{...card(GB), borderWidth: 3, padding: '30px 34px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={batao} dur={34} />
              <Big size={62} color={NAVY} style={{position: 'relative'}}>
                <Stagger text="What schema change broke your pipeline?" at={aap} gap={5} color={(w) => (w === 'broke' ? CO : undefined)} />
              </Big>
              <div style={{position: 'relative', marginTop: 18, opacity: prog(frame, comment - 4, 10), transform: `translateY(${(1 - prog(frame, comment - 4, 12)) * 20}px)`}}>
                <Big size={48} color={CY}>
                  Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 16 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
                </Big>
              </div>
            </div>
          </Pop>
          <Pop at={aap + 14} style={{marginTop: 44}}>
            <LogoMark size={180} bg grow={prog(frame, aap + 16, 90)} />
          </Pop>
          <Pop at={comment - 10} style={{marginTop: 24}}>
            <Big size={64} color={NAVY}>
              {CHANNEL}
            </Big>
            <Big size={46} color={MUT} style={{marginTop: 10}}>
              AWS Data · Iceberg
            </Big>
          </Pop>
          <Pop at={follow} style={{marginTop: 40}}>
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

export const ReelCqSchemaHi: React.FC = () => (
  <R.Shell series="AWS DATA · ICEBERG" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <PlainBreak />
      <IceIds />
      <Safe />
      <HowTo />
      <Catch />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
