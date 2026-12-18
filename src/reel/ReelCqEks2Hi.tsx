import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-eks2-hi.json';
import {Big, Mono, Pop, clamp, createReel, prog, springAt} from './kit';

/** Curiosity reel · AWS EKS part 2 (Hinglish audio, English visuals). Harbour theme shared by all 6 parts. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_EKS2_FRAMES = R.FRAMES;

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

const Panel: React.FC<{title: React.ReactNode; right?: React.ReactNode; border?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({title, right, border = LINE, style, children}) => (
  <div style={{...card(border), overflow: 'hidden', position: 'relative', ...style}}>
    <div style={{height: 58, backgroundColor: '#EAF3F5', borderBottom: `2px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px'}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 27, color: NV, whiteSpace: 'nowrap'}}>{title}</div>
      {right}
    </div>
    {children}
  </div>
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

/** Room inside the tower. */
const Room: React.FC<{name: string; sub?: string; at: number; icon?: React.ReactNode; h?: number; w?: number | string; color?: string}> = ({name, sub, at: a, icon, h = 190, w = '100%', color = TE}) => {
  const frame = useCurrentFrame();
  const on = frame >= a;
  return (
    <div style={{width: w, height: h, borderRadius: 14, border: `3px ${on ? 'solid' : 'dashed'} ${on ? color : GREY}`, backgroundColor: on ? (color === OR ? T_OR : T_TE) : '#F3F7F8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, boxSizing: 'border-box', transform: `scale(${1 + 0.06 * bounce(frame, a)})`, position: 'relative', overflow: 'hidden'}}>
      <div style={{opacity: on ? 1 : 0.35}}>{icon}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: on ? NV : MUT, whiteSpace: 'nowrap'}}>{name}</div>
      {sub ? <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 24, color: MUT, opacity: on ? 1 : 0, whiteSpace: 'nowrap'}}>{sub}</div> : null}
      <Sweep at={a} dur={26} />
    </div>
  );
};

const Ledger: React.FC<{size?: number; color?: string}> = ({size = 54, color = NV}) => (
  <svg width={size} height={size} viewBox="0 0 54 54">
    <rect x={8} y={6} width={38} height={44} rx={4} fill="none" stroke={color} strokeWidth={4} />
    <line x1={16} y1={6} x2={16} y2={50} stroke={color} strokeWidth={4} />
    {[18, 27, 36].map((y) => (
      <line key={y} x1={22} y1={y} x2={40} y2={y} stroke={color} strokeWidth={3} />
    ))}
  </svg>
);

const Pointer: React.FC<{size?: number; color?: string}> = ({size = 54, color = NV}) => (
  <svg width={size} height={size} viewBox="0 0 54 54">
    <rect x={6} y={30} width={18} height={16} rx={3} fill={OR} />
    <path d="M18 26 Q24 8 44 10" fill="none" stroke={color} strokeWidth={4} />
    <path d="M36 4 L46 10 L38 18" fill="none" stroke={color} strokeWidth={4} />
  </svg>
);

const SpinIcon: React.FC<{size?: number; color?: string}> = ({size = 54, color = NV}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={size} height={size} viewBox="0 0 54 54" style={{transform: `rotate(${frame * 4}deg)`}}>
      <path d="M27 8 A19 19 0 1 1 9 22" fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" />
      <path d="M2 16 L9 24 L16 15" fill="none" stroke={color} strokeWidth={5} />
    </svg>
  );
};

const Kubelet: React.FC<{at: number; dead?: boolean}> = ({at: a, dead}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  return (
    <div style={{transform: `scale(${springAt(frame, a, 10)})`}}>
      <Chip color={dead ? GREY : TE} size={24} mono style={{padding: '4px 14px', border: `3px solid ${W}`}}>
        kubelet
      </Chip>
    </div>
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
export const ReelCqEks2Cover: React.FC = () => <CoverBody />;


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


const COVER = {kicker: 'KUBERNETES ON AWS', l1: '1 command.', l2: 'What happens next?', sub: 'kubectl apply, step by step · Part 2'};
const RUN = ['kubectl', 'API server', 'etcd', 'controllers', 'scheduler', 'kubelet'];

const CoverVisual: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 30, top: 40, width: 820}}>
      <Term lines={[{t: '$ kubectl apply -f app.yaml', at: -100}]} h={120} />
    </div>
    <div style={{position: 'absolute', left: 30, top: 200, display: 'flex', gap: 10, flexWrap: 'wrap', width: 820}}>
      {RUN.map((t, k) => (
        <Chip key={t} color={k === 0 ? NV : W} ink={k === 0 ? W : NV} size={28} style={{border: `2px solid ${NV}`}}>
          {k + 1}. {t}
        </Chip>
      ))}
    </div>
    <div style={{position: 'absolute', left: 290, top: 305}}>
      <Ship label="node-2" w={300} crates={[{c: OR}]} bw={50} bh={36} deckH={46} />
    </div>
  </>
);

/** Six relay runners in a snake; `lit[k]` is when runner k lights up; baton runs from `baton`. */
const Relay: React.FC<{lit: number[]; baton: number; speed?: number; h?: number; sw?: number}> = ({lit, baton, speed = 120, h = 110, sw = 250}) => {
  const frame = useCurrentFrame();
  const gx = (880 - sw) / 2;
  const pos = RUN.map((_, k) => (k < 3 ? [k * gx, 0] : [(5 - k) * gx, h + 90]));
  const pts = pos.map((p) => [p[0] + sw / 2, p[1] + h / 2] as [number, number]);
  return (
    <div style={{position: 'relative', width: 880, height: 2 * h + 90}}>
      <Wire pts={pts} from={baton} color={OR} dots={1} speed={speed} />
      {RUN.map((t, k) => {
        const on = frame >= lit[k];
        return (
          <div key={t} style={{position: 'absolute', left: pos[k][0], top: pos[k][1], width: sw, height: h, borderRadius: 18, backgroundColor: on ? W : '#EEF4F6', border: `3px ${on ? 'solid' : 'dashed'} ${on ? NV : GREY}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', boxSizing: 'border-box', zIndex: 4, transform: `scale(${1 + 0.08 * bounce(frame, lit[k])})`}}>
            <div style={{width: 46, height: 46, borderRadius: 23, backgroundColor: on ? OR : GREY, color: W, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, flexShrink: 0}}>{k + 1}</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: on ? NV : MUT, whiteSpace: 'nowrap'}}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const kubectl = atW('kubectl', 1);
  const enter = atW('Enter', 1);
  const kuch = atW('कुछ', 1);
  const teen = atW('तीन', 1);
  const relay = atW('relay', 1);
  const chheh = atW('छह', 1);
  const baton = atW('baton', 1);
  return (
    <Segment n={1}>
      <Box>
        <Pop at={10}>
          <Term lines={[{t: '$ kubectl apply -f app.yaml', at: kubectl - 6, cps: 28}, {t: 'deployment.apps/app created', at: enter, color: '#7FD6D0'}]} h={210} />
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 240, width: 880}}>
          <Ghost show={enter + 6} at={teen}>
            <div style={{...card(), height: 250, padding: '14px 22px', position: 'relative', overflow: 'hidden'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Chip color={frame >= kuch ? T_SD : TRACK} ink={NV} size={26}>
                  a few seconds later
                </Chip>
                <Big size={38} color={TE} style={{opacity: prog(frame, teen, 8)}}>
                  3 copies running ✓
                </Big>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 20}}>
                {[0, 1, 2].map((k) => (
                  <Ship key={k} label={`node-${k + 1}`} w={250} crates={frame >= teen + k * 5 ? [{c: OR}] : []} bw={52} bh={40} deckH={52} phase={k} />
                ))}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 520, width: 880}}>
          <Ghost show={teen + 20} at={relay}>
            <div style={{...card(OR), borderWidth: 3, height: 540, padding: '18px 0 0'}}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 16, padding: '0 26px'}}>
                <Big size={46} color={NV}>
                  Inside: a relay race
                </Big>
                <Big size={34} color={OR} style={{opacity: prog(frame, chheh, 8)}}>
                  6 runners
                </Big>
              </div>
              <div style={{marginTop: 50, transform: 'scale(0.94)', transformOrigin: 'top center'}}>
                <Relay lit={RUN.map((_, k) => chheh + k * 9)} baton={baton} speed={90} />
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

/** One check gate at the API server door, with a PASS stamp. */
const Gate: React.FC<{n: number; q: string; who: string; qAt: number; whoAt: number; pass: number}> = ({n, q, who, qAt, whoAt, pass}) => {
  const frame = useCurrentFrame();
  const on = frame >= qAt;
  const st = springAt(frame, pass, 8);
  return (
    <div style={{height: 120, borderRadius: 16, border: `3px ${on ? 'solid' : 'dashed'} ${on ? OR : GREY}`, backgroundColor: on ? T_OR : 'transparent', display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px', position: 'relative', opacity: on ? 1 : 0.5, transform: `scale(${1 + 0.04 * bounce(frame, qAt)})`}}>
      <div style={{width: 54, height: 54, borderRadius: 27, backgroundColor: on ? OR : GREY, color: W, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30}}>{n}</div>
      <div>
        <Big size={42} color={NV}>
          {q}
        </Big>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 27, color: TE, opacity: prog(frame, whoAt, 8)}}>{who}</div>
      </div>
      {frame >= pass ? (
        <div style={{position: 'absolute', right: 24, top: 26, transform: `rotate(-12deg) scale(${2 - st})`, opacity: Math.min(1, st * 1.5), border: `5px solid ${TE}`, borderRadius: 12, padding: '2px 16px', fontFamily: MONO, fontWeight: 800, fontSize: 40, color: TE, backgroundColor: 'rgba(255,255,255,0.7)'}}>PASS</div>
      ) : null}
    </div>
  );
};

// ---------- 2. API server ----------
const ApiStep: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const kubectl = atW('kubectl', 2);
  const bhejta = atW('भेजता', 2);
  const kaun = atW('कौन', 2);
  const iam = atW('I', 2, 2);
  const ijazat = atW('इजाज़त', 2);
  const rbac = atW('R', 2);
  const sahi = atW('सही', 2);
  const yaml2 = atW('Y', 2, 1);
  const paas = atW('पास', 2);
  const record = atW('record', 2);
  const save = atW('save', 2);
  const container = atW('container', 2);
  return (
    <Segment n={2}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(), height: 130, position: 'relative'}}>
              <div style={{position: 'absolute', left: 22, top: 30, display: 'flex', gap: 10, alignItems: 'center'}}>
                <Chip color={frame >= kubectl ? NV : GREY} size={30} mono>
                  app.yaml
                </Chip>
              </div>
              <Wire pts={[[250, 65], [600, 65]]} from={kubectl} color={frame >= bhejta ? OR : GREY} dots={frame >= bhejta ? 3 : 1} speed={frame >= bhejta ? 24 : 50} />
              <div style={{position: 'absolute', right: 22, top: 30}}>
                <Chip color={frame >= bhejta ? OR : GREY} size={30} mono>
                  API server
                </Chip>
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 160, width: 880}}>
          <Ghost show={a + 20} at={bhejta + 20}>
            <Panel title="API server · 3 checks at the door" border={OR} style={{height: 480}}>
              <div style={{padding: 18, display: 'flex', flexDirection: 'column', gap: 14}}>
                <Gate n={1} q="Who are you?" who="your IAM identity" qAt={kaun} whoAt={iam} pass={paas} />
                <Gate n={2} q="Are you allowed?" who="RBAC rules" qAt={ijazat} whoAt={rbac} pass={paas + 6} />
                <Gate n={3} q="Is the YAML valid?" who="schema check" qAt={yaml2 - 10} whoAt={sahi} pass={paas + 12} />
              </div>
            </Panel>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 670, width: 880}}>
          <Ghost show={a + 40} at={record}>
            <div style={{...card(TE), borderWidth: 3, height: 220, padding: '18px 24px', display: 'flex', gap: 22, alignItems: 'center', position: 'relative', overflow: 'hidden'}}>
              <div style={{width: 130, height: 150, borderRadius: 16, backgroundColor: T_TE, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, flexShrink: 0}}>
                <Ledger size={70} />
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: NV}}>etcd</div>
              </div>
              <div style={{flex: 1}}>
                <div style={{fontFamily: MONO, fontSize: 32, color: NV, backgroundColor: SD, borderRadius: 10, padding: '10px 14px', minHeight: 48}}>{typed('Deployment · app · replicas: 3', frame, record, 34)}</div>
                <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 12, opacity: prog(frame, save, 8)}}>
                  <Tick at={save} size={40} />
                  <Big size={36} color={TE}>
                    saved
                  </Big>
                </div>
              </div>
              <Sweep at={save} />
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 920, width: 880}}>
          <Ghost show={save + 10} at={container}>
            <div style={{...card(RD), borderWidth: 3, height: 150, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20, backgroundColor: frame >= container ? T_RD : W}}>
              <Pending w={100} h={76} style={{borderColor: RD}} />
              <div>
                <Big size={40} color={RD}>
                  No container yet.
                </Big>
                <Big size={32} color={NV}>
                  Just a record.
                </Big>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

/** A controller that watches records, with a spinning loop. */
const Watcher: React.FC<{name: string; at: number; w?: number; color?: string}> = ({name, at: a, w = 330, color = TE}) => {
  const frame = useCurrentFrame();
  const on = frame >= a;
  return (
    <div style={{width: w, height: 130, borderRadius: 16, border: `3px solid ${on ? color : GREY}`, backgroundColor: on ? T_TE : '#EEF4F6', display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', boxSizing: 'border-box', flexShrink: 0, transform: `scale(${1 + 0.05 * bounce(frame, a)})`}}>
      <SpinIcon size={50} color={on ? color : GREY} />
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 27, color: on ? NV : MUT, lineHeight: 1.2}}>{name}</div>
    </div>
  );
};

// ---------- 3. Controllers ----------
const Controllers: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const dep = atW('Deployment', 3);
  const rs = atW('ReplicaSet', 3);
  const rsc = atW('ReplicaSet', 3, 1);
  const teen = atW('तीन', 3);
  const pod = atW('pod', 3);
  const machine = atW('machine', 3);
  const pending = atW('pending', 3);
  return (
    <Segment n={3}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={dep}>
            <div style={{...card(), height: 190, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 16, position: 'relative'}}>
              <Watcher name="Deployment controller" at={dep} />
              <div style={{fontSize: 50, color: frame >= rs ? OR : GREY, transform: `translateX(${frame >= rs ? 6 * Math.sin(frame / 6) : 0}px)`}}>→</div>
              <div style={{opacity: 0.35 + 0.65 * prog(frame, rs, 8), transform: `scale(${1 + 0.08 * bounce(frame, rs)})`}}>
                <Mono size={24} color={MUT} style={{letterSpacing: 0}}>
                  new record
                </Mono>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: NV, backgroundColor: SD, borderRadius: 10, padding: '8px 14px', marginTop: 4}}>ReplicaSet · app</div>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 220, width: 880}}>
          <Ghost show={a + 30} at={rsc}>
            <div style={{...card(), height: 190, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 16}}>
              <Watcher name="ReplicaSet controller" at={rsc} />
              <div style={{fontSize: 50, color: frame >= pod ? OR : GREY}}>→</div>
              <div>
                <Mono size={24} color={MUT} style={{letterSpacing: 0, opacity: prog(frame, teen, 8)}}>
                  wants 3 → makes 3
                </Mono>
                <div style={{display: 'flex', gap: 8, marginTop: 4}}>
                  {[1, 2, 3].map((k) => (
                    <div key={k} style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: NV, backgroundColor: SD, borderRadius: 10, padding: '8px 10px', opacity: 0.25 + 0.75 * prog(frame, pod + k * 6, 6), transform: `scale(${1 + 0.1 * bounce(frame, pod + k * 6)})`}}>pod-{k}</div>
                  ))}
                </div>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 440, width: 880}}>
          <Ghost show={a + 50} at={pod + 10}>
            <div style={{...card(), height: 400, position: 'relative', overflow: 'hidden', backgroundColor: '#EAF3F5'}}>
              <div style={{position: 'absolute', left: 22, top: 16}}>
                <Mono size={28} color={MUT}>
                  THE DOCK
                </Mono>
              </div>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, backgroundColor: SD, borderTop: `6px solid #D6C3A2`}} />
              <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', justifyContent: 'space-around'}}>
                {[1, 2, 3].map((k) => (
                  <div key={k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, transform: `translateY(${(1 - springAt(frame, pod + 10 + k * 6, 12)) * -80}px)`}}>
                    <Pending w={170} h={120} label={`pod-${k}`} />
                    <div style={{opacity: prog(frame, pending + k * 4, 8), transform: `scale(${1 + 0.15 * bounce(frame, pending + k * 4)})`}}>
                      <Chip color={OR} size={26}>
                        Pending
                      </Chip>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{position: 'absolute', right: 22, top: 14, opacity: prog(frame, machine, 8)}}>
                <Chip color={RD} size={26}>
                  no ship assigned
                </Chip>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 870, width: 880}}>
          <Ghost show={a + 70} at={pending}>
            <div style={{...card(OR), borderWidth: 3, height: 170, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 20}}>
              <Big size={58} color={NV} font={MONO}>
                status:
              </Big>
              <Big size={58} color={OR} font={MONO} style={{transform: `scale(${1 + 0.05 * pulse(frame, pending)})`}}>
                Pending
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

const NODES = [
  {cpu: 0.15, mem: 0.2, score: 0},
  {cpu: 0.7, mem: 0.65, score: 92},
  {cpu: 0.45, mem: 0.4, score: 61},
];

const Bar: React.FC<{label: string; v: number; on: boolean; bad?: boolean}> = ({label, v, on, bad}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
    <div style={{width: 150, fontFamily: MONO, fontWeight: 600, fontSize: 24, color: MUT}}>{label}</div>
    <div style={{width: 200, height: 22, borderRadius: 11, backgroundColor: TRACK, overflow: 'hidden'}}>
      <div style={{width: `${v * 100 * (on ? 1 : 0.0001)}%`, height: '100%', backgroundColor: bad ? RD : TE, transition: 'none'}} />
    </div>
  </div>
);

// ---------- 4. Scheduler ----------
const Scheduler: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const sch = atW('scheduler', 4);
  const parakh = atW('परखता', 4);
  const chhant = atW('छाँटता', 4);
  const mem = atW('memory', 4);
  const score = atW('score', 4);
  const best = atW('अच्छा', 4);
  const likh = atW('लिख', 4);
  return (
    <Segment n={4}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={sch}>
            <div style={{...card(NV), borderWidth: 3, height: 200, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{width: 120, height: 120, borderRadius: 18, backgroundColor: T_TE, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Pointer size={80} />
              </div>
              <div style={{flex: 1}}>
                <Big size={44} color={NV} font={MONO}>
                  scheduler
                </Big>
                <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 30, color: MUT, marginTop: 4}}>pod-1 needs 1 CPU · 1 GiB</div>
              </div>
              <Pending w={120} h={90} label="pod-1" />
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 230, width: 880, display: 'flex', flexDirection: 'column', gap: 14}}>
          {NODES.map((nd, k) => {
            const full = k === 0 && frame >= mem;
            const isBest = k === 1 && frame >= best;
            return (
              <Ghost key={k} show={a + 20 + k * 6} at={parakh + k * 8}>
                <div style={{...card(isBest ? TE : full ? RD : LINE), borderWidth: 3, height: 175, padding: '0 18px', display: 'flex', alignItems: 'center', gap: 18, opacity: full ? 0.55 : 1, backgroundColor: isBest ? T_TE : W}}>
                  <Ship label={`node-${k + 1}`} w={210} crates={crates(k === 0 ? 6 : k === 1 ? 2 : 4, k)} bw={30} bh={24} deckH={58} phase={k} dim={full} />
                  <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
                    <Bar label="CPU free" v={nd.cpu} on={frame >= chhant} bad={k === 0} />
                    <Bar label="mem free" v={nd.mem} on={frame >= chhant} bad={k === 0} />
                  </div>
                  <div style={{marginLeft: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6}}>
                    {full ? (
                      <Chip color={RD} size={26}>
                        full ✕
                      </Chip>
                    ) : frame >= score ? (
                      <Big size={50} color={isBest ? TE : NV} font={MONO} style={{transform: `scale(${1 + 0.1 * bounce(frame, score + k * 5)})`}}>
                        {Math.round(nd.score * prog(frame, score + k * 5, 14))}
                      </Big>
                    ) : null}
                    {isBest ? (
                      <Chip color={TE} size={24}>
                        best
                      </Chip>
                    ) : null}
                  </div>
                </div>
              </Ghost>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 0, top: 830, width: 880}}>
          <Ghost show={score} at={likh}>
            <Term lines={[{t: '# scheduler writes:', at: likh - 20, color: '#8FA7B5'}, {t: 'pod-1 → nodeName: node-2', at: likh, color: '#FFC08F'}]} h={220} />
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. Kubelet ----------
const KubeletStep: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const kub = atW('kubelet', 5);
  const pod = atW('pod', 5);
  const image = atW('image', 5);
  const cni = atW('V', 5);
  const ip = atW('I', 5, 1);
  const start = atW('start', 5);
  const running = atW('running', 5);
  const fly = prog(frame, image - 8, 26);
  const started = frame >= start;
  const SHIP_X = 340;
  return (
    <Segment n={5}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <Room name="API server" at={a + 8} h={110} color={OR} />
          </Pop>
        </div>
        <Wire pts={[[SHIP_X + 470, 320], [SHIP_X + 470, 110]]} from={running - 10} color={TE} dots={2} speed={20} />
        {frame >= running ? (
          <div style={{position: 'absolute', left: SHIP_X + 200, top: 170}}>
            <Pop at={running}>
              <Chip color={TE} size={34} mono>
                Running ✓
              </Chip>
            </Pop>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 200, width: 300}}>
          <Ghost show={a + 20} at={image - 20}>
            <div style={{height: 380, position: 'relative'}}>
              <svg width={300} height={70} style={{position: 'absolute', top: 0}}>
                <path d="M0 70 L150 6 L300 70 Z" fill={NV} />
              </svg>
              <div style={{position: 'absolute', top: 70, left: 10, right: 10, bottom: 0, backgroundColor: SD, borderRadius: '0 0 16px 16px', border: `3px solid #D6C3A2`, padding: 14, boxSizing: 'border-box'}}>
                <Big size={34} color={NV} font={MONO}>
                  ECR
                </Big>
                <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 26, color: MUT}}>image warehouse</div>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16}}>
                  {['app:v1', 'web:v3', 'db:v2'].map((t, k) => (
                    <div key={t} style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: W, backgroundColor: BOX[k], borderRadius: 8, padding: '6px 10px', opacity: k === 0 && frame >= image - 8 ? 0.35 : 1}}>{t}</div>
                  ))}
                </div>
              </div>
            </div>
          </Ghost>
        </div>
        {frame >= image - 8 && fly < 1 ? (
          <div style={{position: 'absolute', left: interpolate(fly, [0, 1], [40, SHIP_X + 220]), top: 360 - 160 * Math.sin(Math.PI * fly), zIndex: 6, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: W, backgroundColor: BOX[0], borderRadius: 8, padding: '6px 10px', boxShadow: `0 0 0 4px ${W}`}}>app:v1</div>
        ) : null}
        <div style={{position: 'absolute', left: SHIP_X, top: 320}}>
          <Ghost show={a + 10} at={kub}>
            <Ship label="node-2" w={540} crates={[{c: BOX[1]}, {c: BOX[3]}, {c: started ? OR : 'transparent', style: started ? {transform: `scale(${1 + 0.1 * bounce(frame, start)})`} : {border: `4px dashed ${OR}`, backgroundImage: 'none'}}]} bw={110} bh={80} deckH={96} phase={0.5} badge={<Kubelet at={kub} />} />
          </Ghost>
        </div>
        {frame >= ip ? (
          <div style={{position: 'absolute', left: SHIP_X + 300, top: 268, transform: `scale(${springAt(frame, ip, 10)})`, zIndex: 5}}>
            <Chip color={NV} size={26} mono style={{border: `3px solid ${W}`}}>
              IP 10.0.3.27
            </Chip>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 640, width: 880}}>
          <Ghost show={a + 30} at={pod}>
            <div style={{...card(), height: 420, padding: '18px 26px', display: 'flex', flexDirection: 'column', gap: 18}}>
              <Mono size={28} color={MUT}>
                KUBELET ON NODE-2
              </Mono>
              {[
                {t: 'sees pod-1 assigned to me', at: pod},
                {t: 'pulls image from ECR', at: image},
                {t: 'VPC CNI gives the pod an IP', at: cni},
                {t: 'starts it, reports: Running', at: running},
              ].map((x) => (
                <div key={x.t} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: 0.3 + 0.7 * prog(frame, x.at, 8)}}>
                  <Tick at={x.at} size={46} />
                  <Big size={40} color={NV}>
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

// ---------- 6. The big idea ----------
const BigIdea: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const call = atW('call', 6);
  const notice = atW('notice', 6);
  const badla = atW('बदला', 6);
  const theek = atW('ठीक', 6);
  const del = atW('delete', 6);
  const do2 = atW('दो', 6);
  const relay = atW('relay', 6);
  const back = relay + 6 * 7 + 6;
  const W4 = [
    {t: 'Deployment ctrl', x: 0, y: 0},
    {t: 'ReplicaSet ctrl', x: 600, y: 0},
    {t: 'scheduler', x: 0, y: 470},
    {t: 'kubelet', x: 600, y: 470},
  ];
  const count = frame >= back ? 3 : frame >= del ? 2 : 3;
  return (
    <Segment n={6}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 590}}>
          {W4.map((w, k) => (
            <Wire key={k} pts={[[w.x + 140, w.y + 50], [k % 2 ? 630 : 250, k < 2 ? 175 : 415]]} from={a + 20 + k * 6} color={TE} dots={1} speed={30 + k * 4} />
          ))}
          <Ghost show={a + 4} at={notice}>
            <div style={{position: 'absolute', left: 250, top: 175, width: 380, height: 240, borderRadius: 18, backgroundColor: SD, border: `6px solid #B89B6E`, boxSizing: 'border-box', padding: 14, zIndex: 4}}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: NV, textAlign: 'center'}}>API server</div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10, justifyContent: 'center'}}>
                {['replicas: 3', 'pod-1: Running', 'pod-2: Pending'].map((t, k) => (
                  <div key={t} style={{fontFamily: MONO, fontSize: 23, fontWeight: 600, color: NV, backgroundColor: k === 2 && frame >= badla ? '#FFE9A8' : W, borderRadius: 6, padding: '4px 8px', transform: `rotate(${(k - 1) * 2}deg)`, boxShadow: SHADOW}}>{t}</div>
                ))}
              </div>
            </div>
          </Ghost>
          {frame >= notice ? (
            <div style={{position: 'absolute', left: 250, top: 425, width: 380, textAlign: 'center', zIndex: 4}}>
              <Pop at={notice}>
                <Chip color={NV} size={28}>
                  the notice board
                </Chip>
              </Pop>
            </div>
          ) : null}
          {W4.map((w, k) => (
            <div key={w.t} style={{position: 'absolute', left: w.x, top: w.y, zIndex: 4}}>
              <Pop at={a + 8 + k * 5}>
                <div style={{width: 280, height: 100, borderRadius: 16, backgroundColor: W, border: `3px solid ${TE}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', boxSizing: 'border-box', boxShadow: SHADOW}}>
                  <div style={{fontSize: 34}}>👀</div>
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 23, color: NV, whiteSpace: 'nowrap'}}>{w.t}</div>
                </div>
              </Pop>
            </div>
          ))}
          {frame >= call ? (
            <>
              <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 3}} width={1} height={1}>
                <path d="M280 520 H600" stroke={RD} strokeWidth={5} strokeDasharray="12 10" opacity={prog(frame, call, 10)} />
              </svg>
              <div style={{position: 'absolute', left: 400, top: 488, zIndex: 5, transform: `scale(${springAt(frame, call, 9)})`}}>
                <Tick at={call} color={RD} mark="✕" size={60} />
              </div>
              <div style={{position: 'absolute', left: 300, top: 545, width: 280, textAlign: 'center', zIndex: 5, opacity: prog(frame, call + 6, 8), fontFamily: HEAD, fontWeight: 700, fontSize: 26, color: RD}}>no direct calls</div>
            </>
          ) : null}
        </div>
        <div style={{position: 'absolute', left: 0, top: 640, width: 880}}>
          <Ghost show={a + 40} at={theek}>
            <div style={{...card(frame >= del && frame < back ? RD : TE), borderWidth: 3, height: 430, padding: '16px 24px', position: 'relative', overflow: 'hidden'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Big size={42} color={NV}>
                  It heals itself
                </Big>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 8}}>
                  <Big size={70} color={count === 3 ? TE : RD} font={MONO} style={{transform: `scale(${1 + 0.15 * (bounce(frame, do2) + bounce(frame, back))})`}}>
                    {count}
                  </Big>
                  <Big size={36} color={MUT} font={MONO}>
                    of 3
                  </Big>
                </div>
              </div>
              <div style={{display: 'flex', gap: 22, alignItems: 'flex-end', marginTop: 12}}>
                <Ship label="node-2" w={330} crates={[{c: OR}, {c: frame >= del && frame < back ? RD : OR, style: frame >= del && frame < back ? {opacity: 1 - prog(frame, del, 16), transform: `translateY(${prog(frame, del, 16) * 50}px) rotate(${prog(frame, del, 16) * 30}deg)`} : frame >= back ? {transform: `scale(${springAt(frame, back, 10)})`} : undefined}, {c: OR}]} bw={70} bh={54} deckH={70} phase={0.3} />
                <div style={{flex: 1, display: 'flex', flexWrap: 'wrap', gap: 8}}>
                  {RUN.slice(1).map((t, k) => {
                    const lit = frame >= relay + k * 7;
                    return (
                      <div key={t} style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: lit ? W : MUT, backgroundColor: lit ? OR : TRACK, borderRadius: 10, padding: '6px 12px', transform: `scale(${1 + 0.12 * bounce(frame, relay + k * 7)})`}}>{t}</div>
                    );
                  })}
                </div>
              </div>
              <div style={{position: 'absolute', left: 24, bottom: 18, opacity: prog(frame, del, 8)}}>
                <Term lines={[{t: '$ kubectl delete pod app-2', at: del - 6, cps: 40}]} h={90} style={{padding: '8px 18px', fontSize: 28, width: 620, boxSizing: 'border-box'}} />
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
  const watchers = atW('watchers', 7);
  const sach = atW('सच', 7);
  const next = atW('अगले', 7);
  const ip = atW('I', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <SeriesMap cur={2} at={a} />
        </div>
        <div style={{position: 'absolute', left: 0, top: 100, width: 880}}>
          <Pop at={a + 6}>
            <div style={{...card(TE), borderWidth: 3, height: 360, padding: '24px 26px'}}>
              <Big size={48} color={NV}>
                1 command → a chain of <span style={{color: TE}}>watchers</span> → <span style={{backgroundColor: frame >= sach ? T_TE : undefined, borderRadius: 8, padding: '0 6px'}}>it comes true.</span>
              </Big>
              <div style={{display: 'flex', gap: 8, marginTop: 22, flexWrap: 'wrap'}}>
                {RUN.map((t, k) => (
                  <div key={t} style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: frame >= watchers + k * 6 ? W : MUT, backgroundColor: frame >= watchers + k * 6 ? NV : TRACK, borderRadius: 10, padding: '6px 12px'}}>{t}</div>
                ))}
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 490, width: 880}}>
          <Ghost show={a + 30} at={next}>
            <div style={{...card(NV), borderWidth: 3, height: 380, padding: '20px 26px', display: 'flex', gap: 24, alignItems: 'center'}}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, flexShrink: 0}}>
                <Chip color={frame >= ip ? RD : NV} size={26} mono>
                  {frame >= ip ? '10.0.5.81' : '10.0.3.27'}
                </Chip>
                <Crate c={OR} w={110} h={84} style={{transform: `rotate(${frame >= ip ? 8 * Math.sin((frame - ip) / 4) * Math.max(0, 1 - (frame - ip) / 40) : 0}deg)`}} />
              </div>
              <div>
                <Mono size={28} color={MUT}>
                  NEXT · PART 3
                </Mono>
                <Big size={44} color={NV} style={{marginTop: 8}}>
                  Pods keep getting new IPs. How does traffic find them?
                </Big>
              </div>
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

export const ReelCqEks2Hi: React.FC = () => (
  <R.Shell series="" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <ApiStep />
      <Controllers />
      <Scheduler />
      <KubeletStep />
      <BigIdea />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
