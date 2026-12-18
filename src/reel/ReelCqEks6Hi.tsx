import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-eks6-hi.json';
import {Big, Mono, Pop, clamp, createReel, prog, springAt} from './kit';

/** Curiosity reel · AWS EKS part 6 (Hinglish audio, English visuals). Harbour theme shared by all 6 parts. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_EKS6_FRAMES = R.FRAMES;

/* =====================================================================
 * THEME "Harbour" for the 6-part EKS series. Copy this whole block
 * (down to "END THEME") into parts 2–6; change only the json import above.
 * Metaphor: control plane = port tower, worker nodes = ships, pods = containers.
 * ===================================================================== */
const BG = '#F2F7F8'; // sea mist
const NV = '#14324A'; // deep navy: text, hulls, pill
const TE = '#138A8A'; // sea teal: healthy, Kubernetes parts
const OR = '#EE7A2F'; // container orange
const RD = '#D64545'; // signal red
const SD = '#E9DCC4'; // sand
const MUT = '#5E7686';
const LINE = '#D3E2E6';
const W = '#FFFFFF';
const T_TE = '#DCF0EF';
const T_OR = '#FDE7D8';
const T_RD = '#F8DEDE';
const T_SD = '#F6EFE2';
const GREY = '#AFC0C8';
const TRACK = '#E3EDF0';
/** Container colours (pods). */
const BOX = [OR, TE, '#3D7CC9', '#E2B23A', '#8E5BB5'];
const SHADOW = '0 2px 4px rgba(20,50,74,0.06), 0 10px 24px rgba(20,50,74,0.10)';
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

const Tick: React.FC<{at: number; size?: number; color?: string; mark?: string}> = ({at: a, size = 44, color = TE, mark = '✓'}) => {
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

const Chip: React.FC<{color?: string; ink?: string; size?: number; mono?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({color = NV, ink = W, size = 28, mono, style, children}) => (
  <div style={{display: 'inline-block', backgroundColor: color, color: ink, borderRadius: 999, padding: '6px 20px', fontFamily: mono ? MONO : HEAD, fontWeight: mono ? 600 : 700, fontSize: size, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

const Sweep: React.FC<{at: number; dur?: number; color?: string}> = ({at: a, dur = 30, color = 'rgba(19,138,138,0.25)'}) => {
  const frame = useCurrentFrame();
  const p = (frame - a) / dur;
  if (p <= 0 || p >= 1) return null;
  return <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-35 + 135 * p}%`, width: '35%', background: `linear-gradient(90deg, transparent, ${color}, transparent)`, pointerEvents: 'none', zIndex: 5}} />;
};

/** Shown dimmed with a moving shimmer (a placeholder) from `show`, comes fully alive at `at`, so the frame is filled early. */
const Ghost: React.FC<{show: number; at: number; style?: React.CSSProperties; children: React.ReactNode}> = ({show, at, style, children}) => {
  const frame = useCurrentFrame();
  const st = Math.min(show, at);
  if (frame < st) return null;
  const s = springAt(frame, st, 12);
  const on = prog(frame, at, 10);
  const band = ((frame - st) % 54) / 54;
  return (
    <div style={{position: 'relative', ...style, opacity: Math.min(1, s * 1.5) * (0.3 + 0.7 * on), transform: `translateY(${(1 - s) * 30}px) scale(${1 + 0.04 * bounce(frame, at)})`, filter: on < 1 ? `grayscale(${1 - on})` : undefined}}>
      {children}
      {on < 1 ? (
        <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 20, pointerEvents: 'none', zIndex: 10, opacity: 1 - on}}>
          <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-40 + 140 * band}%`, width: '40%', background: 'linear-gradient(90deg, rgba(19,138,138,0), rgba(19,138,138,0.22) 50%, rgba(19,138,138,0))'}} />
        </div>
      ) : null}
    </div>
  );
};

/** Thin line with dots travelling along it (orders, heartbeats). `stopAt` freezes and greys it. */
const Wire: React.FC<{pts: [number, number][]; from: number; color?: string; dots?: number; stopAt?: number; speed?: number}> = ({pts, from, color = TE, dots = 2, stopAt = 1e9, speed = 40}) => {
  const frame = useCurrentFrame();
  if (frame < from) return null;
  const dead = frame >= stopAt;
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
  const shown = total * prog(frame, from, 14);
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ');
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 3}} width={1} height={1}>
      <path d={d} fill="none" stroke={dead ? GREY : color} strokeWidth={4} strokeDasharray={dead ? '8 10' : `${shown} ${total + 10}`} strokeLinecap="round" opacity={0.8} />
      {!dead && shown >= total
        ? Array.from({length: dots}, (_, k) => {
            const f = (((frame - from) / speed + k / dots) % 1 + 1) % 1;
            const [x, y] = at(f * total);
            return <circle key={k} cx={x} cy={y} r={9} fill={color} stroke={W} strokeWidth={3} />;
          })
        : null}
    </svg>
  );
};

/** One container (pod): a coloured block with corrugation stripes. */
const Crate: React.FC<{c: string; w?: number; h?: number; style?: React.CSSProperties}> = ({c, w = 40, h = 30, style}) => (
  <div style={{width: w, height: h, borderRadius: 5, backgroundColor: c, backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.14) 0 2px, transparent 2px 8px)', border: '2px solid rgba(20,50,74,0.35)', boxSizing: 'border-box', flexShrink: 0, ...style}} />
);

/** A worker node as a ship: crates on deck, a navy hull with its name. Bobs gently. */
const Ship: React.FC<{label: string; w?: number; crates?: {c: string; style?: React.CSSProperties}[]; dim?: boolean; phase?: number; badge?: React.ReactNode; bw?: number; bh?: number; deckH?: number; style?: React.CSSProperties}> = ({label, w = 260, crates = [], dim, phase = 0, badge, bw = 40, bh = 30, deckH = 80, style}) => {
  const frame = useCurrentFrame();
  const y = dim ? 0 : 5 * Math.sin(frame / 15 + phase);
  const r = dim ? 0 : 1.2 * Math.sin(frame / 19 + phase);
  const hullH = Math.round(w * 0.27);
  return (
    <div style={{position: 'relative', width: w, height: deckH + hullH, transform: `translateY(${y}px) rotate(${r}deg)`, filter: dim ? 'grayscale(1) brightness(0.85)' : undefined, opacity: dim ? 0.55 : 1, ...style}}>
      <div style={{position: 'absolute', left: w * 0.12, right: w * 0.12, bottom: hullH, height: deckH, display: 'flex', flexWrap: 'wrap-reverse', alignContent: 'flex-start', justifyContent: 'center', gap: 4}}>
        {crates.map((k, i) => (
          <Crate key={i} c={k.c} w={bw} h={bh} style={k.style} />
        ))}
      </div>
      <svg style={{position: 'absolute', left: 0, bottom: 0}} width={w} height={hullH}>
        <path d={`M0 0 H${w} L${w - hullH * 0.8} ${hullH} H${hullH * 0.8} Z`} fill={dim ? GREY : NV} />
        <path d={`M${hullH * 0.4} ${hullH * 0.45} H${w - hullH * 0.4}`} stroke={W} strokeOpacity={0.25} strokeWidth={3} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: hullH * 0.14, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: Math.max(26, Math.round(hullH * 0.36)), color: W}}>{label}</div>
      {badge ? <div style={{position: 'absolute', right: -6, top: -10}}>{badge}</div> : null}
    </div>
  );
};

/** The control plane as a port tower: antenna roof + navy header + body. */
const Tower: React.FC<{title: React.ReactNode; dark?: boolean; border?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({title, dark, border = NV, style, children}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'relative', ...style}}>
      <svg style={{position: 'absolute', left: '50%', top: -46, marginLeft: -30}} width={60} height={50}>
        <path d="M30 48 V10" stroke={dark ? GREY : NV} strokeWidth={5} />
        <circle cx={30} cy={10} r={8} fill={dark ? GREY : OR} opacity={dark ? 1 : 0.6 + 0.4 * pulse(frame, 0)} />
      </svg>
      <div style={{...card(dark ? RD : border), borderWidth: 3, overflow: 'hidden', height: '100%', backgroundColor: dark ? '#DDE4E8' : W, position: 'relative'}}>
        <div style={{height: 64, backgroundColor: dark ? '#7D8E98' : NV, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: W, whiteSpace: 'nowrap'}}>{title}</div>
        {children}
      </div>
    </div>
  );
};

/** Our own ship-wheel glyph. */
const Helm: React.FC<{size?: number; color?: string}> = ({size = 60, color = NV}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{flexShrink: 0}}>
    <circle cx={32} cy={32} r={18} fill="none" stroke={color} strokeWidth={5} />
    <circle cx={32} cy={32} r={5} fill={color} />
    {Array.from({length: 8}, (_, k) => {
      const a = (k * Math.PI) / 4;
      return <line key={k} x1={32 + 6 * Math.cos(a)} y1={32 + 6 * Math.sin(a)} x2={32 + 29 * Math.cos(a)} y2={32 + 29 * Math.sin(a)} stroke={color} strokeWidth={5} strokeLinecap="round" />;
    })}
  </svg>
);

/** Background: sea mist with gently drifting water lines. */
const Page: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
        {Array.from({length: 14}, (_, k) => {
          const y = 300 + k * 118;
          const off = ((frame * (0.5 + (k % 3) * 0.25) + k * 47) % 160) - 160;
          let d = `M${off} ${y}`;
          for (let x = off; x < 1240; x += 80) d += ` q 20 -10 40 0 t 40 0`;
          return <path key={k} d={d} fill="none" stroke={TE} strokeOpacity={0.12} strokeWidth={3} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: NV}} />
      <div style={{position: 'absolute', left: 56, top: 172, width: 250, height: 64, borderRadius: 32, backgroundColor: NV}} />
      <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: W, letterSpacing: 2}}>AWS · EKS</div>
    </AbsoluteFill>
  );
};

const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', left: 80, top: 285, width: 880, height: 1100, ...style}}>{children}</div>;
/* ============================== END THEME ============================== */

const crates = (n: number, seed = 0) => Array.from({length: n}, (_, i) => ({c: BOX[(i + seed) % BOX.length]}));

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

/** Spinning "watch → compare → fix" loop. */
const Loop: React.FC<{size?: number; from: number; labels?: [string, string, string]; on?: [number, number, number]; spinAt?: number; color?: string}> = ({size = 300, from, labels, on = [0, 0, 0], spinAt = 0, color = TE}) => {
  const frame = useCurrentFrame();
  const rot = frame >= spinAt ? (frame - spinAt) * 3 : Math.max(0, frame - from) * 0.8;
  const r = size / 2 - 20;
  return (
    <div style={{position: 'relative', width: size, height: size, flexShrink: 0}}>
      <svg width={size} height={size} style={{position: 'absolute', left: 0, top: 0, transform: `rotate(${rot}deg)`}}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeOpacity={0.25} strokeWidth={14} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={14} strokeDasharray={`${r * 1.6} ${r * 0.5}`} strokeLinecap="round" />
        {[0, 1, 2].map((k) => {
          const a = (k * 2 * Math.PI) / 3 + 0.9;
          const x = size / 2 + r * Math.cos(a);
          const y = size / 2 + r * Math.sin(a);
          return <path key={k} d={`M${x - 14} ${y - 10} L${x + 4} ${y} L${x - 14} ${y + 10}`} fill="none" stroke={color} strokeWidth={6} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} />;
        })}
      </svg>
      {labels
        ? labels.map((t, k) => {
            const a = (k * 2 * Math.PI) / 3 - Math.PI / 2;
            const lit = on[k] > 0 && frame >= on[k];
            return (
              <div key={t} style={{position: 'absolute', left: size / 2 + (r - 6) * Math.cos(a), top: size / 2 + (r - 6) * Math.sin(a), transform: `translate(-50%,-50%) scale(${1 + 0.15 * bounce(frame, on[k])})`}}>
                <Chip color={lit ? color : W} ink={lit ? W : NV} size={28} style={{border: `2px solid ${color}`}}>
                  {t}
                </Chip>
              </div>
            );
          })
        : null}
    </div>
  );
};

const SpinIcon: React.FC<{size?: number; color?: string}> = ({size = 54, color = NV}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={size} height={size} viewBox="0 0 54 54" style={{transform: `rotate(${frame * 4}deg)`}}>
      <path d="M27 8 A19 19 0 1 1 9 22" fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" />
      <path d="M2 16 L9 24 L16 15" fill="none" stroke={color} strokeWidth={5} />
    </svg>
  );
};

const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{fontFamily: HEAD, ...(inReel ? {} : {backgroundColor: BG})}}>
    {inReel ? null : (
      <>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: NV}} />
        <div style={{position: 'absolute', left: 56, top: 172, width: 250, height: 64, borderRadius: 32, backgroundColor: NV}} />
        <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: W, letterSpacing: 2}}>AWS · EKS</div>
      </>
    )}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <Chip color={TE} mono size={34} style={{letterSpacing: 2}}>
        {COVER.kicker}
      </Chip>
      <div style={{fontWeight: 700, fontSize: 96, lineHeight: 1.08, letterSpacing: -2, color: NV, marginTop: 30}}>
        <div>{COVER.l1}</div>
        <div style={{color: RD}}>{COVER.l2}</div>
      </div>
      <div style={{fontWeight: 600, fontSize: 48, color: TE, marginTop: 18}}>{COVER.sub}</div>
      <div style={{marginTop: 46}}>
        <div style={{...card(), position: 'relative', width: 880, height: 440, overflow: 'hidden', backgroundColor: '#EAF3F5'}}>
          <CoverVisual />
        </div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1540, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: NV}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Harbour theme. */
export const ReelCqEks6Cover: React.FC = () => <CoverBody />;


/** Series map: where this part sits in the 6-part journey. */
const SeriesMap: React.FC<{cur: number; at: number}> = ({cur, at: a}) => {
  const frame = useCurrentFrame();
  const names = ['why', 'apply', 'network', 'scale', 'security', 'journey'];
  return (
    <div style={{display: 'flex', gap: 8}}>
      {names.map((t, k) => {
        const me = k + 1 === cur;
        const done = k + 1 < cur;
        return (
          <div key={t} style={{flex: 1, height: 64, borderRadius: 14, backgroundColor: me ? NV : done ? T_TE : W, border: `2px solid ${me ? NV : done ? TE : LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontFamily: HEAD, fontWeight: 700, fontSize: 23, color: me ? W : done ? TE : MUT, opacity: prog(frame, a + k * 3, 8), transform: `scale(${me ? 1 + 0.06 * Math.sin(frame / 8) : 1})`, whiteSpace: 'nowrap'}}>
            {k + 1} · {t}
          </div>
        );
      })}
    </div>
  );
};

/** Terminal line card. */
const Term: React.FC<{lines: {t: string; at: number; color?: string; cps?: number}[]; h?: number; style?: React.CSSProperties}> = ({lines, h = 200, style}) => {
  const frame = useCurrentFrame();
  const shown = lines.filter((l) => frame >= l.at);
  return (
    <div style={{...card(NV), backgroundColor: NV, height: h, padding: '20px 26px', fontFamily: MONO, fontSize: 36, lineHeight: 1.5, color: '#E6F2F4', overflow: 'hidden', ...style}}>
      <div style={{display: 'flex', gap: 10, marginBottom: 6}}>
        {[RD, '#E2B23A', TE].map((c) => (
          <div key={c} style={{width: 16, height: 16, borderRadius: 8, backgroundColor: c}} />
        ))}
      </div>
      {shown.map((l, k) => (
        <div key={k} style={{color: l.color ?? '#E6F2F4', whiteSpace: 'nowrap'}}>
          {typed(l.t, frame, l.at, l.cps ?? 30)}
          {k === shown.length - 1 && Math.floor(frame / 12) % 2 ? '▌' : ''}
        </div>
      ))}
    </div>
  );
};

/** Outline of a pod that has no home yet. */
const Pending: React.FC<{w?: number; h?: number; label?: string; solid?: string; style?: React.CSSProperties}> = ({w = 110, h = 84, label, solid, style}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{width: w, height: h, borderRadius: 10, border: solid ? `3px solid rgba(20,50,74,0.35)` : `4px dashed ${OR}`, backgroundColor: solid ?? 'rgba(238,122,47,0.08)', backgroundImage: solid ? 'repeating-linear-gradient(90deg, rgba(0,0,0,0.14) 0 3px, transparent 3px 12px)' : undefined, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: solid ? W : OR, flexShrink: 0, opacity: solid ? 1 : 0.75 + 0.25 * Math.sin(frame / 7), ...style}}>
      {label}
    </div>
  );
};


const COVER = {kicker: 'KUBERNETES ON AWS', l1: '1 tap.', l2: 'Follow the request.', sub: 'The full EKS journey · Part 6'};
const STOPS = ['tap', 'DNS', 'ALB', 'pods', 'service', 'DB'];

/** The request's route, with stops lit up to `upto` (index) from time `at`. */
const Journey: React.FC<{upto: number; at: number; cur?: number}> = ({upto, at: a, cur}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{...card(), height: 84, display: 'flex', alignItems: 'center', gap: 4, padding: '0 12px'}}>
      {STOPS.map((t, k) => {
        const on = k <= upto && frame >= a + k * 4;
        const me = k === cur;
        return (
          <React.Fragment key={t}>
            {k ? <div style={{flex: 1, height: 4, backgroundColor: on ? OR : TRACK, borderRadius: 2}} /> : null}
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 23, color: on ? W : MUT, backgroundColor: me ? OR : on ? NV : TRACK, borderRadius: 10, padding: '6px 10px', whiteSpace: 'nowrap', transform: `scale(${me ? 1 + 0.06 * Math.sin(frame / 7) : 1})`}}>{t}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Our own simple phone with a shop screen. */
const Phone: React.FC<{pressAt: number; doneAt: number; w?: number; h?: number}> = ({pressAt, doneAt, w = 380, h = 700}) => {
  const frame = useCurrentFrame();
  const pressed = frame >= pressAt && frame < pressAt + 8;
  const waiting = frame >= pressAt && frame < doneAt;
  const done = frame >= doneAt;
  return (
    <div style={{width: w, height: h, borderRadius: 50, backgroundColor: NV, padding: 14, boxSizing: 'border-box', boxShadow: SHADOW}}>
      <div style={{width: '100%', height: '100%', borderRadius: 38, backgroundColor: W, position: 'relative', overflow: 'hidden', padding: '50px 24px', boxSizing: 'border-box'}}>
        <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 36, color: NV}}>Your cart</div>
        {['Headphones', 'Charger'].map((t, k) => (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 20}}>
            <div style={{width: 60, height: 60, borderRadius: 12, backgroundColor: k ? T_SD : T_TE}} />
            <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 28, color: NV}}>{t}</div>
          </div>
        ))}
        <div style={{position: 'absolute', left: 24, right: 24, bottom: 50, height: 90, borderRadius: 20, backgroundColor: done ? TE : OR, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pressed ? 0.94 : 1})`, fontFamily: HEAD, fontWeight: 800, fontSize: 34, color: W}}>
          {done ? 'Order confirmed ✓' : waiting ? '•'.repeat(1 + (Math.floor(frame / 6) % 3)) : 'Place order'}
        </div>
        {frame >= pressAt && frame < pressAt + 20 ? <div style={{position: 'absolute', left: '50%', bottom: 80, width: 40 + (frame - pressAt) * 6, height: 40 + (frame - pressAt) * 6, borderRadius: '50%', border: `4px solid ${OR}`, transform: 'translate(-50%, 50%)', opacity: 1 - (frame - pressAt) / 20}} /> : null}
      </div>
    </div>
  );
};

/** Database cylinder glyph. */
const Db: React.FC<{size?: number; color?: string}> = ({size = 120, color = NV}) => (
  <svg width={size} height={size * 1.1} viewBox="0 0 100 110">
    <ellipse cx={50} cy={16} rx={44} ry={14} fill={color} />
    <path d="M6 16 V92 A44 14 0 0 0 94 92 V16 A44 14 0 0 1 6 16 Z" fill={color} opacity={0.85} />
    <path d="M6 44 A44 14 0 0 0 94 44 M6 70 A44 14 0 0 0 94 70" stroke={W} strokeOpacity={0.4} strokeWidth={3} fill="none" />
  </svg>
);

const Sign: React.FC<{name: string; w?: number; size?: number}> = ({name, w = 360, size = 30}) => (
  <div style={{width: w, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <div style={{width: w, borderRadius: 14, backgroundColor: TE, padding: '10px 14px', boxSizing: 'border-box', textAlign: 'center', border: `4px solid ${W}`, boxShadow: SHADOW, fontFamily: MONO, fontWeight: 700, fontSize: size, color: W, whiteSpace: 'nowrap'}}>{name}</div>
    <div style={{width: 10, height: 20, backgroundColor: NV}} />
  </div>
);

const AlbBox: React.FC<{on?: boolean; w?: number; h?: number; size?: number; style?: React.CSSProperties}> = ({on = true, w = 260, h = 100, size = 52, style}) => (
  <div style={{width: w, height: h, borderRadius: 18, backgroundColor: on ? OR : TRACK, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW, ...style}}>
    <Big size={size} color={on ? W : MUT}>
      ALB
    </Big>
  </div>
);

const CoverVisual: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 30, top: 30, transform: 'scale(0.52)', transformOrigin: 'top left'}}>
      <Phone pressAt={-100} doneAt={-50} />
    </div>
    <div style={{position: 'absolute', left: 260, top: 60, width: 590, display: 'flex', flexDirection: 'column', gap: 16}}>
      {['DNS', 'ALB', 'order pods', 'payment-service', 'database'].map((t, k) => (
        <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{width: 40, height: 40, borderRadius: 20, backgroundColor: OR, color: W, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22}}>{k + 1}</div>
          <Chip color={NV} size={30}>
            {t}
          </Chip>
        </div>
      ))}
    </div>
  </>
);

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const place = atW('place', 1);
  const dabaya = atW('दबाया', 1);
  const kuch = atW('कुछ', 1);
  const conf = atW('confirmed', 1);
  const series = atW('series', 1);
  const chalo = atW('चलो', 1);
  const ms = frame < dabaya ? 0 : Math.round(interpolate(frame, [dabaya, conf], [0, 280], clamp));
  return (
    <Segment n={1}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0}}>
          <Pop at={10}>
            <Phone pressAt={dabaya} doneAt={conf} h={760} />
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 420, top: 0, width: 460}}>
          <Ghost show={place} at={kuch}>
            <div style={{...card(NV), borderWidth: 3, height: 220, padding: '18px 22px'}}>
              <Mono size={26} color={MUT}>
                TIME TO ANSWER
              </Mono>
              <Big size={90} color={frame >= conf ? TE : OR} font={MONO}>
                {ms} ms
              </Big>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 420, top: 250, width: 460}}>
          <Ghost show={conf} at={series}>
            <div style={{...card(), height: 510, padding: '18px 22px'}}>
              <Big size={34} color={NV}>
                It passed through every part of this series:
              </Big>
              <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14}}>
                {['1 · the brain (EKS)', '2 · kubectl apply', '3 · networking', '4 · scaling', '5 · security'].map((t, k) => (
                  <div key={t} style={{fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: frame >= series + 10 + k * 6 ? W : MUT, backgroundColor: frame >= series + 10 + k * 6 ? NV : TRACK, borderRadius: 12, padding: '8px 14px', transform: `scale(${1 + 0.05 * bounce(frame, series + 10 + k * 6)})`, transformOrigin: 'left center'}}>{t}</div>
                ))}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 800, width: 880}}>
          <Ghost show={series} at={chalo}>
            <div style={{...card(OR), borderWidth: 3, height: 230, padding: '18px 22px'}}>
              <Big size={44} color={NV} style={{marginBottom: 20}}>
                Let's follow the request →
              </Big>
              <Journey upto={5} at={chalo} />
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. DNS and ALB ----------
const DnsAlb: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const route = atW('Route', 2);
  const dns = atW('D', 2);
  const alb = atW('A', 2);
  const haath = atW('हाथ', 2);
  const ingress = atW('Ingress', 2);
  const ctrl = atW('Load', 2);
  const built = atW('बनाया', 2, 1);
  return (
    <Segment n={2}>
      <Box>
        <Journey upto={2} at={a} cur={frame >= alb ? 2 : 1} />
        <div style={{position: 'absolute', left: 0, top: 120, width: 880}}>
          <Ghost show={a + 6} at={route}>
            <div style={{...card(), height: 320, position: 'relative'}}>
              <Wire pts={[[120, 170], [330, 170]]} from={route} color={NV} dots={2} speed={22} />
              <Wire pts={[[560, 170], [640, 170]]} from={alb - 6} color={OR} dots={2} speed={18} />
              <div style={{position: 'absolute', left: 30, top: 110, fontSize: 90}}>📱</div>
              <div style={{position: 'absolute', left: 330, top: 90, width: 230, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
                <div style={{width: 230, borderRadius: 16, backgroundColor: NV, padding: '12px 0', textAlign: 'center'}}>
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: W}}>Route 53</div>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 22, color: '#BFD4DE'}}>DNS</div>
                </div>
              </div>
              <div style={{position: 'absolute', left: 30, top: 24, opacity: prog(frame, dns, 8), fontFamily: MONO, fontSize: 28, color: NV, backgroundColor: SD, borderRadius: 10, padding: '6px 12px'}}>shop.example.com → ALB</div>
              <div style={{position: 'absolute', left: 640, top: 120, transform: `scale(${1 + 0.08 * bounce(frame, alb)})`}}>
                <AlbBox on={frame >= alb} w={210} h={100} />
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 470, width: 880}}>
          <Ghost show={a + 30} at={haath}>
            <div style={{...card(TE), borderWidth: 3, height: 590, padding: '18px 22px', position: 'relative'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <div style={{fontSize: 60, position: 'relative'}}>
                  ✋
                  {frame >= haath ? (
                    <div style={{position: 'absolute', left: 6, top: 4}}>
                      <Tick at={haath} color={RD} mark="✕" size={56} />
                    </div>
                  ) : null}
                </div>
                <Big size={42} color={NV}>
                  Nobody built this ALB by hand.
                </Big>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 40}}>
                <div style={{width: 300, height: 170, fontFamily: MONO, fontSize: 28, lineHeight: 1.5, color: NV, backgroundColor: SD, borderRadius: 14, padding: '14px 16px', boxSizing: 'border-box', opacity: 0.3 + 0.7 * prog(frame, ingress, 8)}}>
                  {typed('kind: Ingress\npath: /orders\npath: /cart', frame, ingress, 34)
                    .split('\n')
                    .map((l, k) => (
                      <div key={k}>{l}</div>
                    ))}
                </div>
                <div style={{fontSize: 44, color: frame >= ctrl ? TE : GREY}}>→</div>
                <div style={{width: 220, height: 170, borderRadius: 16, border: `3px solid ${frame >= ctrl ? TE : GREY}`, backgroundColor: frame >= ctrl ? T_TE : '#EEF4F6', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
                  <SpinIcon size={60} color={frame >= ctrl ? TE : GREY} />
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: NV, textAlign: 'center'}}>LB Controller</div>
                </div>
              </div>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20}}>
                <div style={{fontSize: 44, color: frame >= built ? OR : GREY}}>↓ builds</div>
                <div style={{position: 'relative', overflow: 'hidden', borderRadius: 18, transform: `scale(${frame >= built ? springAt(frame, built, 10) : 0.9})`}}>
                  <AlbBox on={frame >= built} w={300} h={120} size={60} />
                  <Sweep at={built} dur={30} color="rgba(255,255,255,0.5)" />
                </div>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. To the pod ----------
const ToPod: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const path = atW('path', 3);
  const orders = atW('orders', 3);
  const svc = atW('order', 3);
  const ready = atW('readiness', 3);
  const pass = atW('पास', 3);
  const vpc = atW('V', 3);
  const direct = atW('सीधे', 3);
  const SX = [0, 310, 620];
  return (
    <Segment n={3}>
      <Box>
        <Journey upto={3} at={a} cur={3} />
        <div style={{position: 'absolute', left: 0, top: 120, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(OR), borderWidth: 3, height: 200, padding: '16px 20px', display: 'flex', gap: 22, alignItems: 'center'}}>
              <AlbBox w={200} h={120} />
              <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 12}}>
                {[
                  {p: '/orders', s: 'order-service', on: frame >= orders},
                  {p: '/cart', s: 'cart-service', on: false},
                ].map((r) => (
                  <div key={r.p} style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: r.on ? NV : MUT, backgroundColor: r.on ? T_OR : 'transparent', borderRadius: 10, padding: '4px 10px', opacity: frame >= path || r.on ? 1 : 0.5}}>
                    {r.p} <span style={{color: r.on ? OR : MUT}}>→</span> {r.s}
                  </div>
                ))}
              </div>
            </div>
          </Pop>
        </div>
        {SX.map((x, k) => (
          <Wire key={k} pts={[[440, 320], [440, 360], [x + 130, 360], [x + 130, 420]]} from={svc + k * 5} color={OR} dots={2} speed={24} stopAt={k === 1 && frame >= ready ? ready : 1e9} />
        ))}
        {SX.map((x, k) => {
          const notReady = k === 1 && frame >= ready;
          return (
            <div key={k} style={{position: 'absolute', left: x, top: 440}}>
              <Ghost show={a + 20} at={svc}>
                <Ship label={`node-${k + 1}`} w={260} crates={[{c: notReady ? GREY : OR}, {c: BOX[(k + 2) % 5]}]} bw={70} bh={54} deckH={70} phase={k} />
              </Ghost>
              <div style={{position: 'absolute', left: 40, top: 160, opacity: prog(frame, k === 1 ? ready : pass, 8)}}>
                <Chip color={notReady ? RD : TE} size={24}>
                  {notReady ? 'not ready ✕' : 'ready ✓'}
                </Chip>
              </div>
              <div style={{position: 'absolute', left: 120, top: -30, opacity: prog(frame, vpc, 8)}}>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 20, color: W, backgroundColor: NV, borderRadius: 6, padding: '2px 8px'}}>10.0.{k + 3}.{20 + k * 7}</div>
              </div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 0, top: 690, width: 880}}>
          <Ghost show={a + 40} at={orders}>
            <div style={{...card(), height: 340, padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: 20}}>
              {[
                {t: 'path /orders → order-service', at: orders},
                {t: 'only pods that passed readiness', at: pass},
                {t: 'straight to the pod IP, no extra hop', at: direct},
              ].map((x) => (
                <div key={x.t} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: 0.3 + 0.7 * prog(frame, x.at, 8)}}>
                  <Tick at={x.at} size={48} />
                  <Big size={38} color={NV}>
                    {x.t}
                  </Big>
                </div>
              ))}
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Inside the cluster ----------
const Inside: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const order = atW('Order', 4);
  const pay = atW('payment', 4, 1);
  const call = atW('call', 4);
  const healthy = atW('healthy', 4);
  const save = atW('Order', 4, 1);
  const pi = atW('Pod', 4);
  const db = atW('database', 4);
  const back = atW('जवाब', 4);
  const conf = atW('confirmed', 4);
  return (
    <Segment n={4}>
      <Box>
        <Journey upto={5} at={a} cur={frame >= db ? 5 : 4} />
        <div style={{position: 'absolute', left: 0, top: 120, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(), height: 620, position: 'relative', backgroundColor: '#EAF3F5'}}>
              <Wire pts={[[200, 150], [480, 150]]} from={call - 10} color={TE} dots={2} speed={22} />
              <Wire pts={[[640, 210], [640, 330]]} from={healthy - 10} color={TE} dots={2} speed={20} />
              <Wire pts={[[115, 255], [115, 420]]} from={db - 16} color={OR} dots={2} speed={20} />
              <Wire pts={[[25, 160], [25, 40], [850, 40], [850, 10]]} from={back} color={NV} dots={3} speed={30} />
              <div style={{position: 'absolute', left: 40, top: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 0.4 + 0.6 * prog(frame, order, 8)}}>
                <Crate c={OR} w={150} h={110} />
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: NV}}>order pod</div>
              </div>
              <div style={{position: 'absolute', left: 470, top: 110, opacity: 0.4 + 0.6 * prog(frame, pay, 8)}}>
                <Sign name="payment-service" w={340} size={28} />
              </div>
              <div style={{position: 'absolute', left: 570, top: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 0.4 + 0.6 * prog(frame, healthy, 8)}}>
                <Crate c={TE} w={140} h={100} />
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: NV}}>healthy payment pod</div>
              </div>
              <div style={{position: 'absolute', left: 50, top: 420, display: 'flex', alignItems: 'center', gap: 14, opacity: 0.4 + 0.6 * prog(frame, save, 8)}}>
                <Db size={130} />
                <div>
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: NV}}>database</div>
                  <div style={{opacity: prog(frame, pi, 8), marginTop: 8}}>
                    <Chip color={TE} size={24}>
                      🔑 via Pod Identity
                    </Chip>
                  </div>
                </div>
              </div>
              {frame >= db ? (
                <div style={{position: 'absolute', left: 230, top: 300}}>
                  <Pop at={db}>
                    <Chip color={OR} size={26}>
                      write order #4821
                    </Chip>
                  </Pop>
                </div>
              ) : null}
              <div style={{position: 'absolute', left: 230, top: 200, opacity: prog(frame, call, 8)}}>
                <div style={{fontFamily: MONO, fontSize: 24, color: NV, backgroundColor: W, borderRadius: 8, padding: '4px 10px'}}>calls by name</div>
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 770, width: 880}}>
          <Ghost show={a + 30} at={back}>
            <div style={{...card(frame >= conf ? TE : LINE), borderWidth: 3, height: 270, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 24, backgroundColor: frame >= conf ? T_TE : W}}>
              <div style={{fontSize: 90, transform: `translateY(${3 * Math.sin(frame / 10)}px)`}}>📱</div>
              <div>
                <Mono size={26} color={MUT}>
                  SAME ROAD BACK
                </Mono>
                <Big size={56} color={frame >= conf ? TE : MUT} style={{transform: `scale(${1 + 0.08 * bounce(frame, conf)})`, transformOrigin: 'left center'}}>
                  Order confirmed ✓
                </Big>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. Meanwhile at 8 PM ----------
const Meanwhile: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const lakhon = atW('लाखों', 5);
  const cpu = atW('C', 5);
  const hpa = atW('H', 5);
  const nodes = atW('Nodes', 5);
  const karp = atW('Karpenter', 5);
  const cp = atW('control', 5);
  const aws = atW('A', 5);
  const extra = (k: number) => (frame >= hpa + 6 + k * 6 ? 2 : 0);
  const shipIn = springAt(frame, karp + 10, 14);
  return (
    <Segment n={5}>
      <Box>
        <Pop at={a + 2}>
          <div style={{...card(NV), backgroundColor: NV, height: 130, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 70, height: 70, borderRadius: 35, backgroundColor: '#F3E7C0', boxShadow: `inset -16px -6px 0 0 ${NV}`}} />
            <Big size={60} color={W} font={MONO}>
              8:00 PM
            </Big>
            <span style={{marginLeft: 'auto', opacity: prog(frame, lakhon, 8)}}>
              <Chip color={OR} size={30}>
                huge rush of orders
              </Chip>
            </span>
          </div>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 210, width: 880}}>
          <Ghost show={a + 6} at={cp}>
            <Tower title={<><Helm size={40} color={W} /> control plane <span style={{marginLeft: 'auto', opacity: prog(frame, aws, 8)}}><Chip color={OR} size={24}>run by AWS</Chip></span></>} style={{height: 220}}>
              <div style={{display: 'flex', gap: 14, padding: 18}}>
                {[
                  {t: 'HPA', at: hpa},
                  {t: 'Karpenter', at: karp},
                  {t: 'scheduler', at: karp + 20},
                ].map((x) => (
                  <div key={x.t} style={{flex: 1, height: 100, borderRadius: 14, border: `3px solid ${frame >= x.at ? TE : GREY}`, backgroundColor: frame >= x.at ? T_TE : '#EEF4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}>
                    <SpinIcon size={40} color={frame >= x.at ? TE : GREY} />
                    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: NV}}>{x.t}</div>
                  </div>
                ))}
              </div>
            </Tower>
          </Ghost>
        </div>
        {[0, 1, 2, 3].map((k) => (
          <Wire key={k} pts={[[440, 430], [440, 470], [k * 220 + 105, 470], [k * 220 + 105, 520]]} from={k < 3 ? cp : Math.max(cp, karp + 20)} color={TE} dots={1} speed={30} />
        ))}
        <div style={{position: 'absolute', left: 0, top: 540, width: 880, height: 190}}>
          {[0, 1, 2, 3].map((k) => (
            <div key={k} style={{position: 'absolute', left: k * 220, top: 0, transform: k === 3 ? `translateX(${(1 - shipIn) * 300}px)` : undefined, opacity: k === 3 ? (frame >= karp + 10 ? 1 : 0) : 1}}>
              <Ship label={k === 3 ? 'new' : `node-${k + 1}`} w={210} crates={crates(k === 3 ? (frame >= karp + 40 ? 4 : 0) : 4 + extra(k), k)} bw={36} bh={28} deckH={80} phase={k} />
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 0, top: 770, width: 880}}>
          <Ghost show={a + 30} at={cpu}>
            <div style={{...card(), height: 280, padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: 20}}>
              {[
                {t: 'CPU up → HPA adds pods', at: hpa},
                {t: 'ships full → Karpenter adds a ship', at: nodes},
                {t: 'all watched by the AWS-run brain', at: cp},
              ].map((x) => (
                <div key={x.t} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: 0.3 + 0.7 * prog(frame, x.at, 8)}}>
                  <Tick at={x.at} size={46} />
                  <Big size={38} color={NV}>
                    {x.t}
                  </Big>
                </div>
              ))}
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

type PS = 'off' | 'pending' | 'serving' | 'draining' | 'gone' | 'failed';
const PodCard: React.FC<{v: string; st: PS; c: string}> = ({v, st, c}) => {
  const frame = useCurrentFrame();
  const label: Record<PS, string> = {off: 'waiting', pending: 'readiness…', serving: 'serving', draining: 'finishing requests', gone: 'removed', failed: 'failed ✕'};
  const col = st === 'serving' ? TE : st === 'draining' ? OR : st === 'failed' ? RD : GREY;
  return (
    <div style={{width: 270, height: 150, borderRadius: 16, border: `3px ${st === 'off' || st === 'gone' ? 'dashed' : 'solid'} ${col}`, backgroundColor: st === 'failed' ? T_RD : st === 'off' || st === 'gone' ? '#EEF4F6' : W, padding: '12px 14px', boxSizing: 'border-box', opacity: st === 'gone' ? 0.4 : 1}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
        {st === 'off' || st === 'gone' ? <div style={{width: 60, height: 46, border: `3px dashed ${GREY}`, borderRadius: 6}} /> : st === 'pending' ? <Pending w={60} h={46} /> : <Crate c={st === 'failed' ? RD : c} w={60} h={46} />}
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: NV}}>{v}</div>
        {st === 'serving' ? <div style={{marginLeft: 'auto', width: 16, height: 16, borderRadius: 8, backgroundColor: TE, opacity: 0.4 + 0.6 * Math.abs(Math.sin(frame / 5))}} /> : null}
      </div>
      <div style={{marginTop: 14, fontFamily: HEAD, fontWeight: 700, fontSize: 25, color: col, whiteSpace: 'nowrap'}}>{label[st]}</div>
      {st === 'serving' || st === 'draining' ? (
        <div style={{position: 'relative', height: 8, marginTop: 8, borderRadius: 4, backgroundColor: TRACK, overflow: 'hidden'}}>
          <div style={{position: 'absolute', top: 0, left: ((frame * (st === 'serving' ? 7 : 2)) % 300) - 40, width: 40, height: 8, borderRadius: 4, backgroundColor: col}} />
        </div>
      ) : null}
    </div>
  );
};

// ---------- 6. Rolling update ----------
const Rolling: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const img = atW('Image', 6);
  const apply = atW('kubectl', 6);
  const roll = atW('rolling', 6);
  const n1 = atW('नया', 6, 1);
  const ready = atW('readiness', 6);
  const join = atW('जुड़ता', 6);
  const old1 = atW('पुराना', 6);
  const gone1 = atW('हटता', 6);
  const oneByOne = atW('एक-एक', 6);
  const users = atW('Users', 6);
  const fail = atW('fail', 6);
  const paused = atW('rollout', 6);
  const keep = atW('पुराने', 6);
  const f = frame;
  const oldSt = (k: number): PS => (k === 0 ? (f < old1 ? 'serving' : f < gone1 ? 'draining' : 'gone') : k === 1 ? (f < oneByOne + 20 ? 'serving' : f < oneByOne + 40 ? 'draining' : 'gone') : 'serving');
  const newSt = (k: number): PS => (k === 0 ? (f < n1 ? 'off' : f < join ? 'pending' : 'serving') : k === 1 ? (f < oneByOne ? 'off' : f < oneByOne + 14 ? 'pending' : 'serving') : f < fail - 20 ? 'off' : f < fail ? 'pending' : 'failed');
  const serving = [0, 1, 2].filter((k) => oldSt(k) === 'serving').length + [0, 1, 2].filter((k) => newSt(k) === 'serving').length;
  const isPaused = f >= paused;
  return (
    <Segment n={6}>
      <Box>
        <Pop at={a + 4}>
          <Term lines={[{t: '# image: order:v1 → order:v2', at: img - 6, color: '#8FA7B5', cps: 40}, {t: '$ kubectl apply -f order.yaml', at: apply - 4, cps: 40}]} h={170} />
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 200, width: 880}}>
          <Ghost show={a + 10} at={roll}>
            <div style={{...card(isPaused ? RD : NV), borderWidth: 3, height: 520, padding: '16px 18px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <AlbBox w={140} h={70} size={36} />
                <Big size={34} color={NV}>
                  sends to {serving} serving pods
                </Big>
                <span style={{marginLeft: 'auto'}}>
                  <Chip color={isPaused ? RD : TE} size={26}>
                    {isPaused ? '⏸ rollout paused' : 'rolling update'}
                  </Chip>
                </span>
              </div>
              <Mono size={26} color={MUT} style={{marginTop: 20}}>
                OLD · v1
              </Mono>
              <div style={{display: 'flex', gap: 14, marginTop: 8}}>
                {[0, 1, 2].map((k) => (
                  <PodCard key={k} v="v1" st={oldSt(k)} c={NV} />
                ))}
              </div>
              <Mono size={26} color={MUT} style={{marginTop: 20}}>
                NEW · v2
              </Mono>
              <div style={{display: 'flex', gap: 14, marginTop: 8}}>
                {[0, 1, 2].map((k) => (
                  <PodCard key={k} v="v2" st={newSt(k)} c={TE} />
                ))}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 750, width: 880}}>
          <Ghost show={a + 40} at={ready}>
            <div style={{...card(), height: 310, padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: 16}}>
              {[
                {t: 'new pod joins only after readiness', at: ready, ok: true},
                {t: 'old pod finishes its requests, then leaves', at: old1, ok: true},
                {t: 'users notice nothing · 0 errors', at: users, ok: true},
                {t: 'new pod fails → old pods keep serving', at: keep, ok: false},
              ].map((x) => (
                <div key={x.t} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: 0.3 + 0.7 * prog(frame, x.at, 8)}}>
                  <Tick at={x.at} color={x.ok ? TE : OR} mark={x.ok ? '✓' : '!'} size={42} />
                  <Big size={33} color={NV}>
                    {x.t}
                  </Big>
                </div>
              ))}
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 7. Recap + CTA ----------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const brain = atW('दिमाग़', 7);
  const desired = atW('desired', 7);
  const watchers = atW('watchers', 7);
  const sach = atW('सच', 7);
  const kaun = atW('कौन', 7);
  const comment = atW('Comment', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(NV), borderWidth: 3, height: 540, padding: '18px 24px'}}>
              <Mono size={28} color={MUT}>
                THAT'S EKS
              </Mono>
              <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 14}}>
                {[
                  {icon: <Helm size={70} color={W} />, bg: NV, t: 'AWS runs the brain', at: brain},
                  {icon: <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, color: NV}}>yaml</div>, bg: SD, t: 'You declare the desired state', at: desired},
                  {icon: <Loop size={80} from={a} spinAt={a} />, bg: T_TE, t: 'Watchers keep it true', at: watchers},
                ].map((r) => (
                  <div key={r.t} style={{display: 'flex', alignItems: 'center', gap: 20, height: 130, borderRadius: 18, backgroundColor: frame >= r.at ? '#F5F9FA' : 'transparent', padding: '0 14px', opacity: 0.3 + 0.7 * prog(frame, r.at, 8), transform: `scale(${1 + 0.04 * bounce(frame, r.at)})`}}>
                    <div style={{width: 110, height: 110, borderRadius: 18, backgroundColor: r.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{r.icon}</div>
                    <Big size={46} color={NV}>
                      {r.t}
                    </Big>
                    {r.at === watchers && frame >= sach ? (
                      <span style={{marginLeft: 'auto'}}>
                        <Tick at={sach} size={50} />
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 570, width: 880}}>
          <Ghost show={a + 30} at={kaun}>
            <div style={{...card(OR), borderWidth: 3, height: 330, padding: '20px 24px'}}>
              <Big size={46} color={NV}>
                Which part should go deeper?
              </Big>
              <div style={{marginTop: 22}}>
                <SeriesMap cur={6} at={kaun} />
              </div>
              <Big size={38} color={OR} style={{marginTop: 26, opacity: prog(frame, comment, 8)}}>
                Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 10 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
              </Big>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 960, width: 880, display: 'flex', justifyContent: 'center'}}>
          <Ghost show={a + 50} at={follow}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, backgroundColor: NV, borderRadius: 999, padding: '18px 40px 18px 22px', transform: `scale(${breathe})`}}>
              <LogoMark size={86} bg />
              <Big size={46} color={W}>
                Follow →
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

export const ReelCqEks6Hi: React.FC = () => (
  <R.Shell series="" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <DnsAlb />
      <ToPod />
      <Inside />
      <Meanwhile />
      <Rolling />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
