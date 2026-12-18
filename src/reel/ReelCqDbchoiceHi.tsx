import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-dbchoice-hi.json';
import {Big, Mono, Pop, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · Which database for which job (Hinglish audio, English visuals).
 *  Own "App map" theme: warm paper with a faint street map, white feature cards, thin connector lines with order dots. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_DBCHOICE_FRAMES = R.FRAMES;

// ---------- Theme: App map ----------
const BG = '#FBF8F3';
const TO = '#E2483D'; // tomato
const LF = '#2E9E6B'; // leaf green
const IN = '#2C3E8F'; // deep indigo
const SA = '#F2A93B'; // saffron
const SL = '#1E2633'; // slate text
const MUT = '#6E7380';
const LINE = '#E6DFD3';
const W = '#FFFFFF';
const T_TO = '#FCE4E1';
const T_LF = '#DDF2E7';
const T_IN = '#E3E7F6';
const T_SA = '#FDEFD6';
const TRACK = '#EFE9DF';
const SHADOW = '0 2px 4px rgba(30,38,51,0.05), 0 10px 24px rgba(30,38,51,0.09)';
const card = (border = LINE, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `2px solid ${border}`, borderRadius: 20, boxShadow: SHADOW, boxSizing: 'border-box', ...extra});

/** Start frame of the nth (0-based) word in segment `seg` that equals `word` (punctuation ignored). */
const atW = (word: string, seg: number, nth = 0) => {
  const ws = data.words.filter((w) => w.seg === seg && w.t.replace(/[।,:?.!]/g, '') === word);
  if (!ws[nth]) throw new Error(`word "${word}" #${nth} not found in segment ${seg}`);
  return Math.round(ws[nth].s * 30);
};
const typed = (text: string, frame: number, a: number, cps = 30) => text.slice(0, Math.max(0, Math.floor(((frame - a) / 30) * cps)));
const pulse = (frame: number, a: number) => (frame < a ? 0 : 0.5 - 0.5 * Math.cos((frame - a) / 4.3));
const bounce = (frame: number, a: number, len = 12) => (frame >= a ? 1 - prog(frame, a, len) : 0);

// ---------- Small parts ----------
const Tick: React.FC<{at: number; size?: number; color?: string; mark?: string}> = ({at: a, size = 44, color = LF, mark = '✓'}) => {
  const frame = useCurrentFrame();
  const s = springAt(frame, a, 9);
  return (
    <div style={{width: size, height: size, borderRadius: size / 2, backgroundColor: color, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: Math.min(1, s * 2), flexShrink: 0}}>
      <Big size={size * 0.56} color={W}>
        {mark}
      </Big>
    </div>
  );
};

const Chip: React.FC<{color?: string; ink?: string; size?: number; mono?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({color = IN, ink = W, size = 28, mono, style, children}) => (
  <div style={{display: 'inline-block', backgroundColor: color, color: ink, borderRadius: 999, padding: '6px 20px', fontFamily: mono ? MONO : HEAD, fontWeight: mono ? 600 : 700, fontSize: size, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

const Panel: React.FC<{title: React.ReactNode; right?: React.ReactNode; border?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({title, right, border = LINE, style, children}) => (
  <div style={{...card(border), overflow: 'hidden', position: 'relative', ...style}}>
    <div style={{height: 58, backgroundColor: '#F7F2EA', borderBottom: `2px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px'}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 27, color: SL, whiteSpace: 'nowrap'}}>{title}</div>
      {right}
    </div>
    {children}
  </div>
);


const Sweep: React.FC<{at: number; dur?: number; color?: string}> = ({at: a, dur = 30, color = 'rgba(242,169,59,0.35)'}) => {
  const frame = useCurrentFrame();
  const p = (frame - a) / dur;
  if (p <= 0 || p >= 1) return null;
  return <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-35 + 135 * p}%`, width: '35%', background: `linear-gradient(90deg, transparent, ${color}, transparent)`, pointerEvents: 'none', zIndex: 5}} />;
};

/** Shown dimmed (a placeholder) from `show`, comes fully alive at `at`, so the frame is filled early. */
const Ghost: React.FC<{show: number; at: number; style?: React.CSSProperties; children: React.ReactNode}> = ({show, at, style, children}) => {
  const frame = useCurrentFrame();
  const st = Math.min(show, at);
  if (frame < st) return null;
  const s = springAt(frame, st, 12);
  const on = prog(frame, at, 10);
  return <div style={{...style, opacity: Math.min(1, s * 1.5) * (0.3 + 0.7 * on), transform: `translateY(${(1 - s) * 30}px) scale(${1 + 0.04 * bounce(frame, at)})`, filter: on < 1 ? `grayscale(${1 - on})` : undefined}}>{children}</div>;
};

/** Thin connector line with order dots travelling along it. */
const Wire: React.FC<{pts: [number, number][]; from: number; color?: string; dots?: number; p?: number}> = ({pts, from, color = SA, dots = 3, p = 1}) => {
  const frame = useCurrentFrame();
  if (frame < from || p <= 0) return null;
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const total = segs.reduce((x, y) => x + y, 0);
  const at = (d: number): [number, number] => {
    let r = d;
    for (let i = 0; i < segs.length; i++) {
      if (r <= segs[i]) {
        const f = segs[i] ? r / segs[i] : 0;
        return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
      }
      r -= segs[i];
    }
    return pts[pts.length - 1];
  };
  const shown = total * p;
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ');
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 3}} width={1} height={1}>
      <path d={d} fill="none" stroke={color} strokeWidth={4} strokeDasharray={`${shown} ${total + 10}`} strokeLinecap="round" opacity={0.75} />
      {p >= 1
        ? Array.from({length: dots}, (_, k) => {
            const f = (((frame - from) / 50 + k / dots) % 1 + 1) % 1;
            const [x, y] = at(f * total);
            return <circle key={k} cx={x} cy={y} r={9} fill={color} stroke={W} strokeWidth={3} />;
          })
        : null}
    </svg>
  );
};

/** Our own simple database glyphs. */
type Kind = 'rel' | 'kv' | 'cache' | 'search' | 'graph' | 'ts' | 'col';
const Glyph: React.FC<{kind: Kind; color: string; size?: number}> = ({kind, color, size = 64}) => {
  const s = {fill: 'none', stroke: color, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{flexShrink: 0}}>
      {kind === 'rel' ? (
        <>
          <ellipse cx={32} cy={14} rx={20} ry={7} {...s} />
          <path d="M12 14 v36 c0 9 40 9 40 0 v-36 M12 32 c0 9 40 9 40 0" {...s} />
        </>
      ) : kind === 'kv' ? (
        <>
          <circle cx={20} cy={32} r={11} {...s} />
          <path d="M31 32 h24 M47 32 v9 M55 32 v7" {...s} />
        </>
      ) : kind === 'cache' ? (
        <path d="M36 6 L14 36 h16 l-4 22 L50 26 h-16 z" {...s} fill={color} fillOpacity={0.18} />
      ) : kind === 'search' ? (
        <>
          <circle cx={27} cy={27} r={16} {...s} />
          <path d="M39 39 L56 56" {...s} />
        </>
      ) : kind === 'graph' ? (
        <>
          <path d="M14 16 L48 22 L30 48 Z M48 22 L52 50" {...s} strokeWidth={4} />
          {[
            [14, 16],
            [48, 22],
            [30, 48],
            [52, 50],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={7} fill={W} stroke={color} strokeWidth={5} />
          ))}
        </>
      ) : kind === 'ts' ? (
        <>
          <circle cx={20} cy={20} r={13} {...s} />
          <path d="M20 12 v8 h6 M8 54 L24 42 L36 48 L56 30" {...s} />
        </>
      ) : (
        <path d="M10 56 h46 M14 56 V24 M26 56 V12 M38 56 V30 M50 56 V18" {...s} strokeWidth={8} />
      )}
    </svg>
  );
};

/** Database card: glyph + product name + sub line. */
const DbCard: React.FC<{kind: Kind; name: string; sub: string; color: string; tint: string; lit?: boolean; h?: number; nameSize?: number; extra?: React.ReactNode}> = ({kind, name, sub, color, tint, lit = true, h = 140, nameSize = 44, extra}) => (
  <div style={{...card(lit ? color : LINE), borderWidth: 3, height: h, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 22, backgroundColor: lit ? tint : W, position: 'relative', overflow: 'hidden', boxShadow: lit ? `0 0 0 6px ${tint}, ${SHADOW}` : SHADOW}}>
    <div style={{width: 92, height: 92, borderRadius: 22, backgroundColor: W, border: `2px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
      <Glyph kind={kind} color={color} size={62} />
    </div>
    <div style={{flex: 1, minWidth: 0}}>
      <Big size={nameSize} color={SL} style={{whiteSpace: 'nowrap'}}>
        {name}
      </Big>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 27, color, marginTop: 6, whiteSpace: 'nowrap'}}>{sub}</div>
    </div>
    {extra}
  </div>
);

/** Feature tile header for a scene. */
const Feature: React.FC<{at: number; icon: string; title: string; color: string; tint: string}> = ({at, icon, title, color, tint}) => (
  <Pop at={at}>
    <div style={{...card(color), borderWidth: 3, width: 820, height: 110, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 18}}>
      <div style={{width: 70, height: 70, borderRadius: 18, backgroundColor: tint, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40}}>{icon}</div>
      <Big size={44} color={SL} style={{whiteSpace: 'nowrap'}}>
        {title}
      </Big>
    </div>
  </Pop>
);

/** Generic food app on a phone (our own drawing, no brand). */
const Phone: React.FC<{w: number; h: number; children?: React.ReactNode}> = ({w, h, children}) => (
  <div style={{width: w, height: h, borderRadius: 44, border: `8px solid ${SL}`, backgroundColor: W, boxSizing: 'border-box', position: 'relative', overflow: 'hidden', boxShadow: SHADOW}}>
    <div style={{position: 'absolute', left: '50%', top: 10, width: 90, height: 22, marginLeft: -45, borderRadius: 11, backgroundColor: SL}} />
    <div style={{position: 'absolute', left: 18, right: 18, top: 46}}>
      <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 30, color: TO}}>food app</div>
      <div style={{marginTop: 10, height: 44, borderRadius: 22, backgroundColor: TRACK, display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: HEAD, fontSize: 26, color: MUT}}>🔍 search dishes</div>
      {[TO, LF, SA].map((c, k) => (
        <div key={k} style={{marginTop: 14, height: 74, borderRadius: 16, border: `2px solid ${LINE}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 10px'}}>
          <div style={{width: 54, height: 54, borderRadius: 12, backgroundColor: c, opacity: 0.85}} />
          <div style={{flex: 1}}>
            <div style={{height: 12, width: '80%', borderRadius: 6, backgroundColor: TRACK}} />
            <div style={{height: 12, width: '50%', borderRadius: 6, backgroundColor: TRACK, marginTop: 10}} />
          </div>
        </div>
      ))}
    </div>
    {children}
  </div>
);

// ---------- Background: faint street map with delivery dots ----------
const STREETS_H = [380, 760, 1140, 1520];
const STREETS_V = [170, 540, 910];
const RIDERS = Array.from({length: 9}, (_, i) => ({h: i % 2 === 0, line: i % 2 === 0 ? STREETS_H[i % 4] : STREETS_V[i % 3], v: 2.2 + (i % 3) * 0.6, o: (i * 271) % 1300, c: i % 3 === 0 ? TO : i % 3 === 1 ? SA : LF}));
const Page: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      {STREETS_H.map((y) => (
        <div key={y} style={{position: 'absolute', left: 0, right: 0, top: y, height: 14, backgroundColor: '#F2ECE2'}} />
      ))}
      {STREETS_V.map((x) => (
        <div key={x} style={{position: 'absolute', top: 0, bottom: 0, left: x, width: 14, backgroundColor: '#F2ECE2'}} />
      ))}
      {RIDERS.map((r, i) => {
        const span = r.h ? 1180 : 2020;
        const p = ((r.o + frame * r.v) % span) - 50;
        return <div key={i} style={{position: 'absolute', left: r.h ? p : r.line - 4, top: r.h ? r.line - 4 : p, width: 22, height: 22, borderRadius: 11, backgroundColor: r.c, opacity: 0.4, border: `3px solid ${W}`}} />;
      })}
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: TO}} />
      <div style={{position: 'absolute', left: 56, top: 172, width: 460, height: 64, borderRadius: 32, backgroundColor: IN}} />
    </AbsoluteFill>
  );
};

// ---------- Cover / opening card ----------
const ALL: {kind: Kind; name: string; color: string; tint: string; feat: string}[] = [
  {kind: 'rel', name: 'Aurora / RDS', color: IN, tint: T_IN, feat: 'Payments'},
  {kind: 'kv', name: 'DynamoDB', color: SA, tint: T_SA, feat: 'Cart · status'},
  {kind: 'cache', name: 'ElastiCache', color: TO, tint: T_TO, feat: 'Menu'},
  {kind: 'search', name: 'OpenSearch', color: LF, tint: T_LF, feat: 'Search'},
  {kind: 'graph', name: 'Neptune', color: IN, tint: T_IN, feat: 'Recommendations'},
  {kind: 'ts', name: 'Timestream', color: SA, tint: T_SA, feat: 'Live map'},
  {kind: 'col', name: 'Redshift', color: TO, tint: T_TO, feat: 'Reports'},
];
const CoverVisual: React.FC = () => (
  <div style={{...card(), position: 'relative', width: 880, height: 470}}>
    <div style={{position: 'absolute', left: 30, top: 25}}>
      <Phone w={240} h={420} />
    </div>
    <svg style={{position: 'absolute', left: 0, top: 0}} width={880} height={470}>
      {ALL.map((_, k) => (
        <path key={k} d={`M270 235 C 380 235, 400 ${40 + k * 62}, 500 ${40 + k * 62}`} fill="none" stroke={SA} strokeWidth={4} opacity={0.8} />
      ))}
    </svg>
    {ALL.map((d, k) => (
      <div key={d.name} style={{position: 'absolute', left: 505, top: 14 + k * 62, display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: 52, height: 52, borderRadius: 14, border: `2px solid ${d.color}`, backgroundColor: d.tint, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Glyph kind={d.kind} color={d.color} size={36} />
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 28, color: SL, whiteSpace: 'nowrap'}}>{d.name}</div>
      </div>
    ))}
  </div>
);

const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{fontFamily: HEAD, ...(inReel ? {} : {backgroundColor: BG})}}>
    {inReel ? null : (
      <>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: TO}} />
        <div style={{position: 'absolute', left: 56, top: 172, width: 460, height: 64, borderRadius: 32, backgroundColor: IN}} />
        <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: W, letterSpacing: 2}}>AWS DATA · DATABASES</div>
      </>
    )}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <Chip color={TO} mono size={34} style={{letterSpacing: 2}}>
        SYSTEM DESIGN ON AWS
      </Chip>
      <div style={{fontWeight: 700, fontSize: 104, lineHeight: 1.08, letterSpacing: -2, color: SL, marginTop: 30}}>
        <div>1 food app.</div>
        <div style={{color: TO}}>7 databases.</div>
      </div>
      <div style={{fontWeight: 600, fontSize: 54, color: IN, marginTop: 18}}>Which database for which job</div>
      <div style={{marginTop: 46}}>
        <CoverVisual />
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1540, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: SL}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the App map theme. */
export const ReelCqDbchoiceCover: React.FC = () => <CoverBody />;

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const hold = 54;
  if (frame > hold + 12) return null;
  const o = interpolate(frame, [hold, hold + 12], [1, 0], clamp);
  const s = interpolate(frame, [0, hold, hold + 12], [1, 1.03, 1.12], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, bottom: 0, backgroundColor: BG}} />
      <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 55%'}}>
        <CoverBody inReel />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', left: 80, top: 285, width: 880, height: 1100, ...style}}>{children}</div>;

/** Right-gutter connector from the feature tile down to the DB card. */
const Gutter: React.FC<{from: number; y2: number; color: string}> = ({from, y2, color}) => {
  const frame = useCurrentFrame();
  return <Wire pts={[[822, 55], [855, 55], [855, y2]]} from={from} color={color} p={prog(frame, from, 20)} />;
};

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const raat = atW('रात', 1);
  const food = atW('food', 1);
  const lakhon = atW('लाखों', 1);
  const order = atW('order', 1);
  const database = atW('database', 1);
  const asal = atW('असल', 1);
  const chhah = atW('छह-सात', 1);
  const kyon = atW('क्यों', 1);
  const kaam = atW('काम', 1);
  const alag = atW('अलग', 1, 1);
  const auzar = atW('औज़ार', 1);
  const n = Math.round(interpolate(frame, [lakhon - 6, asal], [0, 241000], clamp));
  const split = prog(frame, asal, 16);
  return (
    <Segment n={1}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 400}}>
          <Pop at={raat}>
            <div style={{...card(IN), borderWidth: 3, height: 140, padding: '14px 22px', backgroundColor: IN}}>
              <Mono size={26} color={'#C9D1F2'} style={{letterSpacing: 1}}>
                tonight
              </Mono>
              <Big size={64} color={W} font={MONO}>
                8:00 PM
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 430, top: 0, width: 450}}>
          <Pop at={order - 30}>
            <div style={{...card(TO), borderWidth: 3, height: 140, padding: '14px 22px'}}>
              <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                orders right now
              </Mono>
              <Big size={60} color={TO} font={MONO}>
                {n.toLocaleString('en-IN')}
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 180}}>
          <Pop at={food}>
            <Phone w={400} h={620}>
              {Array.from({length: 6}, (_, k) => {
                const t = ((frame - food) / 34 + k / 6) % 1;
                if (frame < lakhon) return null;
                return (
                  <div key={k} style={{position: 'absolute', left: 30 + ((k * 97) % 190), top: 560 - t * 460, opacity: Math.min(1, t * 4, (1 - t) * 4), fontFamily: HEAD, fontWeight: 700, fontSize: 26, color: W, backgroundColor: LF, borderRadius: 999, padding: '4px 12px', whiteSpace: 'nowrap'}}>+1 order</div>
                );
              })}
            </Phone>
          </Pop>
        </div>
        {/* one big database, then seven */}
        <div style={{position: 'absolute', left: 430, top: 180, width: 450, height: 620}}>
          {split < 1 ? (
            <Ghost show={food + 20} at={database}>
              <div style={{...card(), height: 620 - 200 * split, opacity: 1 - split, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20}}>
                <div style={{transform: `scale(${1 + 0.06 * pulse(frame, database)})`}}>
                  <Glyph kind="rel" color={SL} size={200} />
                </div>
                <Big size={44} color={SL}>
                  1 big database?
                </Big>
              </div>
            </Ghost>
          ) : null}
          {frame >= asal
            ? ALL.map((d, k) => {
                const s = springAt(frame, asal + 4 + k * 4, 12);
                return (
                  <div key={d.name} style={{position: 'absolute', left: 0, top: k * 88, width: 450, transform: `translateY(${(1 - s) * (310 - k * 88)}px) scale(${0.6 + 0.4 * s})`, opacity: Math.min(1, s * 1.5)}}>
                    <div style={{...card(d.color), height: 76, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', backgroundColor: d.tint}}>
                      <Glyph kind={d.kind} color={d.color} size={46} />
                      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 32, color: SL, whiteSpace: 'nowrap'}}>{d.name}</div>
                    </div>
                  </div>
                );
              })
            : null}
        </div>
        {frame >= chhah ? (
          <div style={{position: 'absolute', left: 560, top: 815}}>
            <Pop at={chhah}>
              <Chip color={TO} size={34}>
                actually 6–7
              </Chip>
            </Pop>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 880, width: 880}}>
          <Ghost show={asal} at={kyon}>
            <div style={{...card(), height: 210, padding: '18px 24px'}}>
              <Big size={46} color={SL}>
                Every job is <span style={{color: frame >= alag ? TO : SL}}>different</span>
              </Big>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16}}>
                {ALL.map((d, k) => (
                  <Pop key={d.feat} at={kaam + k * 4}>
                    <Chip color={d.tint} ink={SL} size={28} style={{border: `2px solid ${d.color}`, transform: `translateY(${frame >= auzar ? -6 * Math.abs(Math.sin((frame - auzar) / 6 + k)) : 0}px)`}}>
                      {d.feat}
                    </Chip>
                  </Pop>
                ))}
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Payments: relational ----------
const TxCol: React.FC<{x: number; at: number; fail?: boolean; failAt?: number}> = ({x, at, fail, failAt = 0}) => {
  const frame = useCurrentFrame();
  const failed = fail && frame >= failAt;
  const undone = fail && frame >= failAt + 14;
  return (
    <div style={{position: 'absolute', left: x, top: 72, width: 390}}>
      <Pop at={at}>
        <div style={{...card(failed ? TO : LF), borderWidth: 2.5, height: 240, padding: '14px 18px', backgroundColor: failed ? '#FFF7F6' : '#F6FCF8'}}>
          <Mono size={26} color={failed ? TO : LF} style={{letterSpacing: 0}}>
            {fail ? 'case: payment fails' : 'case: all good'}
          </Mono>
          {[
            {t: 'Order #A17', bad: undone, mark: undone ? '↩' : '✓'},
            {t: 'Payment ₹420', bad: failed, mark: failed ? '✗' : '✓'},
          ].map((r, k) => (
            <div key={r.t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 18, transform: `translateX(${r.bad ? wiggle(frame, k ? failAt : failAt + 14, 6) : 0}px)`}}>
              <Tick at={at + 8 + k * 6} size={46} color={r.bad ? TO : LF} mark={r.mark} />
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: r.bad ? TO : SL, textDecoration: r.bad && k === 0 ? 'line-through' : undefined, whiteSpace: 'nowrap'}}>{r.t}</div>
            </div>
          ))}
          <div style={{marginTop: 16, opacity: undone ? 1 : 0}}>
            <Mono size={26} color={TO} style={{letterSpacing: 0}}>
              order undone too
            </Mono>
          </div>
        </div>
      </Pop>
    </div>
  );
};

const TBL = [
  {n: 'customer', x: 20, y: 80},
  {n: 'order', x: 300, y: 150},
  {n: 'restaurant', x: 560, y: 80},
];
const Payments: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const paisa = atW('पैसा', 2);
  const ya = atW('या', 2);
  const save = atW('save', 2);
  const nahi = atW('नहीं', 2, 1);
  const tx = atW('transaction', 2);
  const cust = atW('Customer', 2);
  const rest = atW('restaurant', 2);
  const order2 = atW('order', 2, 1);
  const joins = atW('joins', 2);
  const relational = atW('relational', 2);
  const aurora = atW('Aurora', 2);
  const pg = atW('Postgres', 2);
  const tAt = [cust, order2, rest];
  return (
    <Segment n={2}>
      <Box>
        <Feature at={a + 2} icon="💳" title="Orders & payments" color={IN} tint={T_IN} />
        <Gutter from={a + 20} y2={880} color={IN} />
        <div style={{position: 'absolute', left: 0, top: 140, width: 820}}>
          <Ghost show={a + 10} at={ya}>
            <div style={{...card(frame >= tx ? IN : LINE), borderWidth: 2.5, height: 340, position: 'relative', padding: '14px 20px'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Big size={36} color={SL}>
                  Money: <span style={{color: frame >= paisa ? TO : SL}}>no mistakes</span>
                </Big>
                {frame >= tx ? (
                  <Pop at={tx}>
                    <Chip color={IN} size={28}>
                      TRANSACTION
                    </Chip>
                  </Pop>
                ) : null}
              </div>
              <TxCol x={20} at={save - 10} />
              <TxCol x={420} at={nahi - 10} fail failAt={nahi} />
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 510, width: 820}}>
          <Ghost show={a + 16} at={cust}>
            <Panel title="tables + joins" right={frame >= tx + 10 ? <Mono size={26} color={IN} style={{letterSpacing: 0}}>all or nothing</Mono> : null} style={{height: 340}}>
              <div style={{position: 'relative', height: 282}}>
                <svg style={{position: 'absolute', left: 0, top: 0}} width={820} height={282}>
                  {[
                    [240, 130, 300, 190],
                    [520, 190, 560, 130],
                  ].map(([x1, y1, x2, y2], k) => (
                    <line key={k} x1={x1} y1={y1} x2={x1 + (x2 - x1) * prog(frame, joins + k * 6, 10)} y2={y1 + (y2 - y1) * prog(frame, joins + k * 6, 10)} stroke={IN} strokeWidth={5} strokeDasharray="10 8" />
                  ))}
                </svg>
                {TBL.map((t, k) => (
                  <div key={t.n} style={{position: 'absolute', left: t.x, top: t.y - 60, width: 220, opacity: prog(frame, tAt[k], 8), transform: `scale(${1 + 0.1 * bounce(frame, tAt[k])})`}}>
                    <div style={{...card(IN), borderWidth: 2.5, overflow: 'hidden'}}>
                      <div style={{height: 50, backgroundColor: IN, color: W, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28}}>{t.n}</div>
                      {[0, 1, 2].map((r) => (
                        <div key={r} style={{height: 30, borderTop: `1.5px solid ${LINE}`, display: 'flex', alignItems: 'center', padding: '0 12px'}}>
                          <div style={{height: 10, width: `${60 + ((r * 13 + k * 7) % 30)}%`, borderRadius: 5, backgroundColor: TRACK}} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                {frame >= joins ? (
                  <div style={{position: 'absolute', left: 300, top: 236}}>
                    <Pop at={joins}>
                      <Chip color={T_IN} ink={IN} size={28} style={{border: `2px solid ${IN}`}}>
                        JOIN · JOIN
                      </Chip>
                    </Pop>
                  </div>
                ) : null}
              </div>
            </Panel>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 880, width: 880}}>
          <Ghost show={a + 24} at={relational}>
            <DbCard kind="rel" name={frame >= aurora ? 'Aurora / RDS' : 'Relational DB'} sub={frame >= pg ? 'Postgres · MySQL' : 'tables · joins · transactions'} color={IN} tint={T_IN} lit={frame >= relational} h={150} />
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Cart / session / live status: key-value ----------
const KEYS = ['user#81 → cart', 'session#5 → valid', 'order#2 → status', 'cart#33 → 3 items', 'order#9 → status', 'user#12 → cart'];
const Cart: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const karodon = atW('करोड़ों', 3);
  const key = atW('key', 3);
  const order = atW('Order', 3);
  const status = atW('status', 3, 1);
  const joins = atW('joins', 3);
  const speed = atW('speed', 3);
  const scale = atW('scale', 3);
  const dynamo = atW('DynamoDB', 3);
  const kv = atW('Key', 3);
  const raat = atW('रात', 3);
  const ms = atW('milliseconds', 3);
  const shart = atW('शर्त', 3);
  const key2 = atW('key', 3, 1);
  const spike = interpolate(frame, [raat - 10, raat + 30], [0, 1], clamp);
  return (
    <Segment n={3}>
      <Box>
        <Feature at={a + 2} icon="🛒" title="Cart · session · live status" color={SA} tint={T_SA} />
        <Gutter from={a + 20} y2={870} color={SA} />
        <div style={{position: 'absolute', left: 0, top: 140, width: 820}}>
          <Ghost show={a + 10} at={karodon}>
            <Panel title="tiny reads & writes, each by a key" right={<Mono size={26} color={SA} style={{letterSpacing: 0}}>{frame >= karodon ? 'crores / day' : ''}</Mono>} style={{height: 360}}>
              <div style={{position: 'relative', height: 300, overflow: 'hidden'}}>
                {frame >= karodon
                  ? Array.from({length: 10}, (_, k) => {
                      const t = (((frame - karodon) / 46 + k / 10) % 1 + 1) % 1;
                      return (
                        <div key={k} style={{position: 'absolute', left: -280 + t * 1120, top: 14 + (k % 5) * 40, fontFamily: MONO, fontWeight: 600, fontSize: 26, color: SL, backgroundColor: T_SA, border: `1.5px solid ${SA}`, borderRadius: 8, padding: '0 10px', whiteSpace: 'nowrap', opacity: 0.85}}>
                          {KEYS[k % KEYS.length]}
                        </div>
                      );
                    })
                  : null}
                <div style={{position: 'absolute', left: 20, right: 20, top: 216, height: 70, borderRadius: 14, backgroundColor: SL, display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: W, opacity: prog(frame, order - 4, 8), whiteSpace: 'nowrap'}}>
                  <span style={{color: SA}}>{typed('GET order#2', frame, order, 24)}</span>
                  <span style={{marginLeft: 14, opacity: prog(frame, status, 8)}}>→ out for delivery</span>
                </div>
                {frame >= key && frame < order ? (
                  <div style={{position: 'absolute', right: 20, top: 230}}>
                    <Pop at={key}>
                      <Chip color={SA} ink={SL} size={28}>
                        always by key
                      </Chip>
                    </Pop>
                  </div>
                ) : null}
              </div>
            </Panel>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 530, width: 820}}>
          <Ghost show={a + 16} at={speed}>
            <div style={{...card(), height: 230, padding: '14px 20px', position: 'relative'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <Mono size={27} color={MUT} style={{letterSpacing: 0}}>
                  traffic · 6 PM → 10 PM
                </Mono>
                <div style={{display: 'flex', gap: 10}}>
                  {frame >= joins ? (
                    <Pop at={joins}>
                      <Chip color={W} ink={MUT} size={26} style={{border: `2px solid ${LINE}`, textDecoration: 'line-through'}}>
                        JOIN
                      </Chip>
                    </Pop>
                  ) : null}
                  {frame >= ms ? (
                    <Pop at={ms}>
                      <Chip color={LF} size={26}>
                        ms at any scale
                      </Chip>
                    </Pop>
                  ) : null}
                </div>
              </div>
              <svg width={780} height={150} style={{marginTop: 10}}>
                <path d={`M0 130 C 160 125, 250 ${120 - 20 * spike}, 330 ${110 - 40 * spike} S 420 ${130 - 120 * spike}, 470 ${130 - 118 * spike} S 600 ${120 - 30 * spike}, 780 126`} fill="none" stroke={TO} strokeWidth={5} />
                <path d="M0 100 H780" stroke={LF} strokeWidth={4} strokeDasharray="12 8" opacity={prog(frame, scale, 8)} />
                <text x={540} y={90} fill={LF} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={prog(frame, scale, 8)}>
                  latency: 4 ms
                </text>
                {spike > 0 ? (
                  <text x={380} y={36} fill={TO} fontFamily={HEAD} fontWeight={700} fontSize={28} opacity={spike}>
                    8 PM rush
                  </text>
                ) : null}
              </svg>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 870, width: 880}}>
          <Ghost show={a + 24} at={dynamo}>
            <DbCard kind="kv" name="DynamoDB" sub={frame >= kv ? 'key-value · ms at any scale' : 'key → value'} color={SA} tint={T_SA} lit={frame >= dynamo} h={150} />
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 1040, width: 880}}>
          {frame >= shart ? (
            <Pop at={shart}>
              <Chip color={W} ink={TO} size={32} style={{border: `2.5px solid ${TO}`}}>
                catch: know your access <span style={{backgroundColor: frame >= key2 ? T_SA : undefined, borderRadius: 6, padding: '0 6px'}}>key</span> upfront
              </Chip>
            </Pop>
          ) : null}
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Hot data: cache ----------
const MENU = [
  {n: 'Paneer tikka', p: '₹240'},
  {n: 'Veg biryani', p: '₹210'},
  {n: 'Masala dosa', p: '₹120'},
];
const Cache: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const hazaron = atW('हज़ारों', 4);
  const kam = atW('कम', 4);
  const main = atW('main', 4);
  const thak = atW('थक', 4);
  const ec = atW('ElastiCache', 4);
  const redis = atW('Redis', 4);
  const memory = atW('memory', 4);
  const micro = atW('microseconds', 4);
  const cache = atW('cache', 4);
  const asli2 = atW('असली', 4, 1);
  const reads = Math.round(interpolate(frame, [hazaron - 6, hazaron + 30], [0, 12000], clamp));
  const slide = springAt(frame, ec, 12);
  const heat = frame < ec ? interpolate(frame, [main, thak + 10], [0.2, 0.95], clamp) : interpolate(frame, [ec + 6, ec + 30], [0.95, 0.15], clamp);
  const stopX = frame >= ec + 8 ? 330 : 610;
  return (
    <Segment n={4}>
      <Box>
        <Feature at={a + 2} icon="📋" title="Menu & restaurant details" color={TO} tint={T_TO} />
        <Gutter from={a + 20} y2={830} color={TO} />
        <div style={{position: 'absolute', left: 0, top: 140, width: 820}}>
          <Pop at={a + 8}>
            <Panel title="menu · Spice Garden" right={<Mono size={27} color={TO} style={{letterSpacing: 0}}>{frame >= hazaron - 6 ? `${reads.toLocaleString('en-IN')} reads/s` : ''}</Mono>} style={{height: 268}}>
              <div style={{padding: '8px 20px'}}>
                {MENU.map((m, k) => (
                  <div key={m.n} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 48, borderBottom: k < 2 ? `1.5px solid ${LINE}` : 'none', fontFamily: HEAD, fontWeight: 600, fontSize: 32, color: SL}}>
                    <span>{m.n}</span>
                    <span style={{fontFamily: MONO, color: MUT}}>{m.p}</span>
                  </div>
                ))}
                <div style={{marginTop: 6, opacity: prog(frame, kam, 8)}}>
                  <Mono size={27} color={LF} style={{letterSpacing: 0}}>
                    changes: about 3 times a day
                  </Mono>
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 420, width: 820}}>
          <Ghost show={a + 14} at={main}>
            <div style={{...card(), height: 290, position: 'relative', overflow: 'hidden'}}>
              {['🙂', '🙂', '🙂'].map((e, k) => (
                <div key={k} style={{position: 'absolute', left: 24, top: 40 + k * 76, fontSize: 48}}>
                  {e}
                </div>
              ))}
              {Array.from({length: 9}, (_, k) => {
                const t = (((frame - hazaron) / 28 + k / 9) % 1 + 1) % 1;
                if (frame < hazaron) return null;
                return <div key={k} style={{position: 'absolute', left: 90 + t * (stopX - 90), top: 62 + (k % 3) * 76, width: 20, height: 20, borderRadius: 10, backgroundColor: frame >= ec + 8 ? TO : SA, opacity: Math.min(1, (1 - t) * 6)}} />;
              })}
              {frame >= ec ? (
                <div style={{position: 'absolute', left: 340, top: 30, width: 210, height: 230, transform: `translateY(${(1 - slide) * -300}px)`, ...card(TO), borderWidth: 3, backgroundColor: T_TO, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
                  <Glyph kind="cache" color={TO} size={70} />
                  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: SL}}>cache</div>
                  <Mono size={26} color={TO} style={{letterSpacing: 0}}>
                    in memory
                  </Mono>
                </div>
              ) : null}
              <div style={{position: 'absolute', left: 620, top: 26, width: 180, textAlign: 'center', transform: `translateX(${frame >= thak && frame < ec ? wiggle(frame, thak, 5, 40) : 0}px)`}}>
                <Glyph kind="rel" color={IN} size={100} />
                <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 28, color: SL}}>main DB</div>
                <div style={{margin: '10px auto 0', width: 150, height: 26, borderRadius: 8, border: `2px solid ${SL}`, backgroundColor: TRACK, overflow: 'hidden'}}>
                  <div style={{width: `${heat * 100}%`, height: '100%', backgroundColor: heat > 0.6 ? TO : LF}} />
                </div>
                <Mono size={26} color={heat > 0.6 ? TO : LF} style={{letterSpacing: 0, marginTop: 6}}>
                  {heat > 0.6 ? 'tired 🥵' : 'relaxed'}
                </Mono>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 730, width: 820, display: 'flex', gap: 12}}>
          {frame >= memory ? (
            <Pop at={memory}>
              <Chip color={TO} size={30}>
                memory · {frame >= micro ? 'microseconds' : '…'}
              </Chip>
            </Pop>
          ) : null}
        </div>
        <div style={{position: 'absolute', left: 0, top: 830, width: 880}}>
          <Ghost show={a + 24} at={ec}>
            <DbCard kind="cache" name="ElastiCache" sub={frame >= redis ? 'Redis · Valkey' : 'in-memory cache'} color={TO} tint={T_TO} lit={frame >= ec} h={150} />
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 1000, width: 880}}>
          <Ghost show={a + 30} at={cache}>
            <div style={{...card(IN), borderWidth: 2.5, height: 100, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 16}}>
              <Big size={32} color={SL}>
                A cache, not the real record
              </Big>
              {frame >= asli2 ? (
                <Pop at={asli2}>
                  <Chip color={IN} size={26}>
                    real copy: main DB
                  </Chip>
                </Pop>
              ) : null}
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. Search + recommendations ----------
const RESULTS = [
  {n: 'Paneer Tikka House', d: 2.4},
  {n: 'Spicy Paneer Point', d: 0.8},
  {n: 'Desi Grill', d: 1.5},
];
const GN = [
  {id: 'Riya', x: 90, y: 70, c: IN},
  {id: 'Aman', x: 90, y: 210, c: IN},
  {id: 'Paneer roll', x: 400, y: 50, c: TO},
  {id: 'Mango lassi', x: 400, y: 150, c: TO},
  {id: 'Dal makhani', x: 400, y: 250, c: TO},
  {id: 'Desi Grill', x: 690, y: 110, c: LF},
  {id: 'Spice Garden', x: 690, y: 230, c: LF},
];
const GE = [
  [0, 2],
  [0, 3],
  [1, 2],
  [1, 4],
  [2, 5],
  [3, 5],
  [4, 6],
  [1, 3],
];
const Search: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const type = atW('type', 5);
  const spelling = atW('Spelling', 5);
  const sahi = atW('सही', 5);
  const paas = atW('पास', 5);
  const os = atW('OpenSearch', 5);
  const neeche = atW('नीचे', 5);
  const jinhone = atW('जिन्होंने', 5);
  const rishton = atW('रिश्तों', 5);
  const unhone = atW('उन्होंने', 5);
  const cust = atW('customers', 5);
  const dish = atW('dishes', 5);
  const rest = atW('restaurants', 5);
  const graph = atW('graph', 5);
  const nep = atW('Neptune', 5);
  const q = typed('spicy paner near me', frame, type + 20, 18);
  const sorted = [...RESULTS].sort((x, y) => x.d - y.d);
  const sp = interpolate(frame, [paas, paas + 18], [0, 1], clamp);
  const nodeAt = (k: number) => (k < 2 ? cust : k < 5 ? dish : rest) + (k % 3) * 4;
  return (
    <Segment n={5}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 2}>
            <div style={{...card(LF), borderWidth: 3, height: 96, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 14}}>
              <Glyph kind="search" color={LF} size={50} />
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 36, color: SL, whiteSpace: 'nowrap'}}>
                {q.split(' ').map((w, k) => (
                  <span key={k} style={{textDecoration: w === 'paner' && frame >= spelling ? `underline wavy ${TO}` : undefined}}>{(k ? ' ' : '') + w}</span>
                ))}
                {frame >= type && q.length < 19 ? <span style={{display: 'inline-block', width: 14, height: 34, marginLeft: 2, verticalAlign: '-4px', backgroundColor: SL, opacity: Math.floor(frame / 10) % 2 ? 0 : 1}} /> : null}
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 116, width: 880}}>
          <Ghost show={a + 10} at={sahi}>
            <div style={{...card(), height: 236, position: 'relative', padding: '8px 20px'}}>
              {RESULTS.map((r, k) => {
                const y = 10 + interpolate(sp, [0, 1], [k, sorted.indexOf(r)]) * 72;
                return (
                  <div key={r.n} style={{position: 'absolute', left: 20, right: 20, top: y, height: 62, borderRadius: 12, backgroundColor: sorted.indexOf(r) === 0 && sp > 0.9 ? T_LF : '#FAF7F2', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', fontFamily: HEAD, fontWeight: 700, fontSize: 31, color: SL}}>
                    <span>{r.n}</span>
                    <span style={{fontFamily: MONO, fontSize: 28, color: LF}}>📍 {r.d} km</span>
                  </div>
                );
              })}
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 372, width: 880}}>
          <Ghost show={a + 16} at={os - 20}>
            <DbCard kind="search" name="OpenSearch" sub="typos · ranking · nearby" color={LF} tint={T_LF} lit={frame >= os} h={130} />
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 530, width: 880}}>
          <Ghost show={a + 22} at={neeche}>
            <Panel title={frame >= jinhone ? 'people who ordered this also ordered' : 'recommendations'} border={frame >= rishton ? IN : LINE} style={{height: 380}}>
              <div style={{position: 'relative', height: 322}}>
                <svg style={{position: 'absolute', left: 0, top: 0}} width={880} height={322}>
                  {GE.map(([p, qq], k) => {
                    const s = GN[p];
                    const t = GN[qq];
                    const f = prog(frame, Math.max(nodeAt(p), nodeAt(qq)) + 6, 12);
                    return <line key={k} x1={s.x + 60} y1={s.y + 24} x2={s.x + 60 + (t.x - s.x) * f} y2={s.y + 24 + (t.y - s.y) * f} stroke={IN} strokeWidth={4} opacity={0.5 + 0.3 * pulse(frame, rishton + k * 3)} />;
                  })}
                </svg>
                {frame >= jinhone && frame < cust ? (
                  <div style={{position: 'absolute', left: 30, top: 60, display: 'flex', flexDirection: 'column', gap: 18}}>
                    <Pop at={jinhone}>
                      <Chip color={T_IN} ink={SL} size={32} style={{border: `2px solid ${IN}`}}>
                        Riya ordered: Paneer roll
                      </Chip>
                    </Pop>
                    {frame >= unhone ? (
                      <Pop at={unhone}>
                        <Chip color={T_TO} ink={SL} size={32} style={{border: `2px solid ${TO}`, transform: `translateX(${8 * Math.sin((frame - unhone) / 6)}px)`}}>
                          → people like her also got: Mango lassi
                        </Chip>
                      </Pop>
                    ) : null}
                  </div>
                ) : null}
                {GN.map((nd, k) => (
                  <div key={nd.id} style={{position: 'absolute', left: nd.x - 30, top: nd.y, transform: `scale(${springAt(frame, nodeAt(k), 10)})`}}>
                    <div style={{backgroundColor: W, border: `3px solid ${nd.c}`, borderRadius: 999, padding: '6px 16px', fontFamily: HEAD, fontWeight: 700, fontSize: 27, color: SL, whiteSpace: 'nowrap', boxShadow: SHADOW}}>{nd.id}</div>
                  </div>
                ))}
              </div>
            </Panel>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 940, width: 880}}>
          <Ghost show={a + 28} at={graph}>
            <DbCard kind="graph" name="Neptune" sub="graph · relationships" color={IN} tint={T_IN} lit={frame >= nep} h={130} />
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. GPS pings + reports ----------
const PATH: [number, number][] = [
  [40, 220],
  [220, 220],
  [220, 90],
  [520, 90],
  [520, 180],
  [800, 180],
];
const along = (t: number): [number, number] => {
  const segs = PATH.slice(1).map((q, i) => Math.hypot(q[0] - PATH[i][0], q[1] - PATH[i][1]));
  let r = t * segs.reduce((x, y) => x + y, 0);
  for (let i = 0; i < segs.length; i++) {
    if (r <= segs[i]) return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * (r / segs[i]), PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * (r / segs[i])];
    r -= segs[i];
  }
  return PATH[PATH.length - 1];
};
const CITIES = [
  {c: 'Mumbai', v: 0.95},
  {c: 'Delhi', v: 0.82},
  {c: 'Bengaluru', v: 0.88},
  {c: 'Pune', v: 0.5},
];
const GpsReports: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const panch = atW('पाँच', 6);
  const time = atW('Time', 6);
  const lakhon = atW('लाखों', 6);
  const ts = atW('time', 6);
  const tstream = atW('Timestream', 6);
  const subah = atW('सुबह', 6);
  const kal = atW('कल', 6);
  const karodon = atW('करोड़ों', 6);
  const analytics = atW('analytics', 6);
  const redshift = atW('Redshift', 6);
  const columns = atW('columns', 6);
  const tt = (((frame - a) / 240) % 1 + 1) % 1;
  const [sx, sy] = along(tt);
  const pings = Array.from({length: 8}, (_, k) => k).map((k) => {
    const f = frame - a - k * 20;
    const t = ((((frame - a) - (frame - a) % 20) - k * 20) / 240) % 1;
    return {k, ok: f > 0 && t >= 0, p: along(t < 0 ? 0 : t), age: k};
  });
  return (
    <Segment n={6}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 2}>
            <Panel title="live map · delivery partner" right={frame >= panch ? <Chip color={SA} ink={SL} size={26}>ping every 5 s</Chip> : null} style={{height: 300}}>
              <div style={{position: 'relative', height: 242, backgroundColor: '#F6F1E8'}}>
                <svg style={{position: 'absolute', left: 0, top: 0}} width={880} height={242}>
                  <path d={PATH.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ')} fill="none" stroke={W} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
                  {pings.map((g) => (g.ok ? <circle key={g.k} cx={g.p[0]} cy={g.p[1]} r={9} fill={SA} opacity={1 - g.age * 0.11} /> : null))}
                </svg>
                <div style={{position: 'absolute', left: sx - 26, top: sy - 40, fontSize: 46}}>🛵</div>
                <div style={{position: 'absolute', left: 790, top: 150, fontSize: 40}}>🏠</div>
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 320, width: 880}}>
          <Ghost show={a + 10} at={time}>
            <div style={{...card(), height: 200, padding: '12px 20px', position: 'relative', overflow: 'hidden'}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <Mono size={27} color={MUT} style={{letterSpacing: 0}}>
                  location over time
                </Mono>
                <Mono size={27} color={SA} style={{letterSpacing: 0, opacity: prog(frame, lakhon, 8)}}>
                  lakhs of points / min
                </Mono>
              </div>
              <svg width={840} height={140}>
                {Array.from({length: 40}, (_, k) => {
                  const x = ((k * 22 - (frame - a) * 1.5) % 880 + 880) % 880;
                  const y = 70 + 40 * Math.sin(k * 0.7) + 14 * Math.sin(k * 1.9);
                  return <circle key={k} cx={x} cy={y} r={6} fill={k % 2 ? SA : TO} />;
                })}
              </svg>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 540, width: 880}}>
          <Ghost show={a + 16} at={ts}>
            <DbCard kind="ts" name={frame >= tstream ? 'Timestream for InfluxDB' : 'Time-series DB'} nameSize={38} sub="time-series · fast writes" color={SA} tint={T_SA} lit={frame >= tstream} h={130} />
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 690, width: 880}}>
          <Ghost show={a + 22} at={subah}>
            <div style={{...card(), height: 240, padding: '14px 22px', position: 'relative'}}>
              <Big size={34} color={SL}>
                ☀️ Manager: <span style={{color: frame >= kal ? TO : SL}}>"Yesterday's revenue by city?"</span>
              </Big>
              <div style={{display: 'flex', gap: 20, alignItems: 'flex-end', height: 130, marginTop: 14, width: 560}}>
                {CITIES.map((c, k) => (
                  <div key={c.c} style={{flex: 1, textAlign: 'center'}}>
                    <div style={{height: 100 * c.v * prog(frame, karodon + k * 5, 16), backgroundColor: k % 2 ? IN : TO, borderRadius: '8px 8px 0 0'}} />
                    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 26, color: SL, marginTop: 4}}>{c.c}</div>
                  </div>
                ))}
              </div>
              {frame >= karodon ? (
                <div style={{position: 'absolute', right: 22, top: 130}}>
                  <Pop at={karodon}>
                    <Chip color={T_TO} ink={TO} size={26}>
                      over crores of rows
                    </Chip>
                  </Pop>
                </div>
              ) : null}
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 950, width: 880}}>
          <Ghost show={a + 28} at={analytics}>
            <DbCard kind="col" name="Redshift" sub={frame >= columns ? 'analytics · stores by column' : 'analytics warehouse'} color={TO} tint={T_TO} lit={frame >= redshift} h={130} />
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 7. Summary + CTA ----------
const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const pehle = atW('पहले', 7);
  const puccho = atW('पूछो', 7);
  const likha = atW('लिखा', 7);
  const padha = atW('पढ़ा', 7);
  const jawab = atW('जवाब', 7);
  const aap = atW('आपके', 7);
  const comment = atW('Comment', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a}>
            <div style={{...card(), height: 520, padding: '14px 20px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={jawab} dur={34} />
              {ALL.map((d, k) => (
                <div key={d.name} style={{position: 'relative', display: 'flex', alignItems: 'center', height: 70, opacity: prog(frame, a + 4 + k * 5, 8)}}>
                  <div style={{width: 300, fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: SL, whiteSpace: 'nowrap'}}>{d.feat}</div>
                  <div style={{width: 150, height: 4, backgroundColor: d.color, opacity: 0.6, position: 'relative'}}>
                    <div style={{position: 'absolute', top: -7, left: `${((((frame - a) / 40 + k / 7) % 1) * 100).toFixed(1)}%`, width: 18, height: 18, borderRadius: 9, backgroundColor: d.color}} />
                  </div>
                  <div style={{marginLeft: 16, display: 'flex', alignItems: 'center', gap: 10, backgroundColor: d.tint, border: `2px solid ${d.color}`, borderRadius: 14, padding: '4px 14px'}}>
                    <Glyph kind={d.kind} color={d.color} size={40} />
                    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: SL, whiteSpace: 'nowrap'}}>{d.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 550, width: 880}}>
          <Ghost show={a + 30} at={pehle}>
            <div style={{...card(IN), borderWidth: 3, padding: '22px 26px', height: 230}}>
              <Big size={46} color={SL}>
                Don't pick the database first.
              </Big>
              <Big size={40} color={IN} style={{marginTop: 14, opacity: prog(frame, puccho, 8)}}>
                Ask: how is data <span style={{backgroundColor: frame >= likha ? T_SA : undefined, borderRadius: 8, padding: '0 6px'}}>written</span>?
              </Big>
              <Big size={40} color={IN} style={{marginTop: 6, opacity: prog(frame, padha - 10, 8)}}>
                How is it <span style={{backgroundColor: frame >= padha ? T_SA : undefined, borderRadius: 8, padding: '0 6px'}}>read</span>?
              </Big>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 800, width: 880}}>
          <Ghost show={a + 40} at={aap}>
            <div style={{...card(TO), borderWidth: 3, padding: '18px 26px', height: 200}}>
              <Big size={42} color={SL}>
                How many databases does your project use?
              </Big>
              <div style={{marginTop: 10, opacity: prog(frame, comment - 4, 10)}}>
                <Big size={38} color={TO}>
                  Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 12 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
                </Big>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 1020, width: 880, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <Pop at={comment - 10}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <LogoMark size={90} bg grow={prog(frame, comment - 8, 60)} />
              <Big size={36} color={SL}>
                {CHANNEL}
              </Big>
            </div>
          </Pop>
          <Pop at={follow}>
            <div style={{backgroundColor: TO, borderRadius: 18, padding: '14px 34px', transform: `scale(${breathe})`, boxShadow: SHADOW}}>
              <Big size={46} color={W}>
                Follow →
              </Big>
            </div>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

export const ReelCqDbchoiceHi: React.FC = () => (
  <R.Shell series="AWS DATA · DATABASES" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Payments />
      <Cart />
      <Cache />
      <Search />
      <GpsReports />
      <Summary />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
