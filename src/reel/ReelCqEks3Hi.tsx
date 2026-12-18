import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-eks3-hi.json';
import {Big, Mono, Pop, clamp, createReel, prog, springAt} from './kit';

/** Curiosity reel · AWS EKS part 3 (Hinglish audio, English visuals). Harbour theme shared by all 6 parts. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_EKS3_FRAMES = R.FRAMES;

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
const T_RD = '#F8DEDE';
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
const bounce = (frame: number, a: number, len = 12) => (frame >= a ? 1 - prog(frame, a, len) : 0);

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
export const ReelCqEks3Cover: React.FC = () => <CoverBody />;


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


const COVER = {kicker: 'KUBERNETES ON AWS', l1: 'Pod IP changed.', l2: 'How does traffic find it?', sub: 'EKS networking · Part 3'};

/** A Service: a fixed name sign on a post. */
const Sign: React.FC<{name: string; sub?: string; on?: boolean; w?: number; size?: number}> = ({name, sub, on = true, w = 420, size = 40}) => (
  <div style={{position: 'relative', width: w, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <div style={{width: w, borderRadius: 16, backgroundColor: on ? TE : GREY, padding: '12px 18px', boxSizing: 'border-box', textAlign: 'center', boxShadow: SHADOW, border: `4px solid ${W}`}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: size, color: W, whiteSpace: 'nowrap'}}>{name}</div>
      {sub ? <div style={{fontFamily: MONO, fontWeight: 600, fontSize: size * 0.6, color: '#D8F3F1', whiteSpace: 'nowrap'}}>{sub}</div> : null}
    </div>
    <div style={{width: 12, height: 26, backgroundColor: NV}} />
  </div>
);

const IpTag: React.FC<{ip: string; color?: string; size?: number; style?: React.CSSProperties}> = ({ip, color = NV, size = 24, style}) => (
  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: size, color: W, backgroundColor: color, borderRadius: 8, padding: '3px 10px', border: `3px solid ${W}`, whiteSpace: 'nowrap', ...style}}>{ip}</div>
);

const CoverVisual: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 230, top: 30}}>
      <Sign name="payment-service" w={420} />
    </div>
    {[0, 1, 2].map((k) => (
      <div key={k} style={{position: 'absolute', left: 40 + k * 275, top: 230}}>
        <Ship label={`node-${k + 1}`} w={250} crates={[{c: k === 1 ? GREY : OR}]} bw={56} bh={42} deckH={56} dim={k === 1} phase={k} />
      </div>
    ))}
    <div style={{position: 'absolute', left: 330, top: 190}}>
      <IpTag ip="10.0.3.27 ✕" color={RD} />
    </div>
    <div style={{position: 'absolute', left: 600, top: 190}}>
      <IpTag ip="10.0.5.81" color={TE} />
    </div>
  </>
);

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const restart = atW('restart', 1);
  const pehle = atW('पहले', 1);
  const old = atW('दस', 1);
  const ab = atW('अब', 1);
  const neu = atW('दस', 1, 1);
  const cart = atW('Cart', 1);
  const call = atW('call', 1);
  const errors = atW('errors', 1);
  const jab = atW('जब', 1);
  const moved = frame >= ab;
  const mv = prog(frame, ab, 24);
  const flick = frame >= restart && frame < ab ? (Math.floor(frame / 5) % 2 ? 0.35 : 1) : 1;
  return (
    <Segment n={1}>
      <Box>
        <Pop at={10}>
          <div style={{...card(), height: 470, position: 'relative', overflow: 'hidden', backgroundColor: '#EAF3F5'}}>
            <div style={{position: 'absolute', left: 22, top: 16}}>
              <Mono size={28} color={MUT}>
                THE CLUSTER
              </Mono>
            </div>
            {[0, 1, 2].map((k) => (
              <div key={k} style={{position: 'absolute', left: 20 + k * 285, top: 230}}>
                <Ship label={`node-${k + 1}`} w={260} crates={k === 0 ? [{c: TE}] : []} bw={70} bh={54} deckH={70} phase={k} />
              </div>
            ))}
            <div style={{position: 'absolute', left: 20 + 85, top: 180}}>
              <Chip color={TE} size={26}>
                cart
              </Chip>
            </div>
            {frame >= pehle ? (
              <>
                {moved ? <div style={{position: 'absolute', left: 305 + 95, top: 246, width: 70, height: 54, border: `4px dashed ${RD}`, borderRadius: 6, boxSizing: 'border-box'}} /> : null}
                <div style={{position: 'absolute', left: interpolate(mv, [0, 1], [305 + 95, 590 + 95]), top: 246 - 90 * Math.sin(Math.PI * mv), opacity: flick}}>
                  <Crate c={OR} w={70} h={54} />
                </div>
                <div style={{position: 'absolute', left: 305 + 40, top: 120, opacity: prog(frame, old, 8)}}>
                  <IpTag ip="10.0.3.27" color={moved ? RD : NV} style={{textDecoration: moved ? 'line-through' : undefined}} />
                </div>
                <div style={{position: 'absolute', left: 305 + 60, top: 196}}>
                  <Chip color={OR} size={24}>
                    payment
                  </Chip>
                </div>
              </>
            ) : null}
            {frame >= neu ? (
              <div style={{position: 'absolute', left: 590 + 40, top: 120, transform: `scale(${springAt(frame, neu, 10)})`}}>
                <IpTag ip="10.0.5.81" color={TE} />
              </div>
            ) : null}
            <Wire pts={[[20 + 165, 250], [20 + 165, 160], [305 + 130, 160], [305 + 130, 175]]} from={call - 6} color={frame >= errors ? RD : TE} dots={2} speed={22} />
            {frame >= restart && frame < ab ? (
              <div style={{position: 'absolute', right: 22, top: 14}}>
                <Chip color={OR} size={26}>
                  restarting…
                </Chip>
              </div>
            ) : null}
          </div>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 500, width: 880}}>
          <Ghost show={ab} at={cart}>
            <Term
              lines={[
                {t: 'cart → 10.0.3.27 …', at: cart, color: '#E6F2F4'},
                {t: '✕ connection refused', at: errors, color: '#FF9C9C'},
                {t: '✕ connection refused', at: errors + 12, color: '#FF9C9C'},
                {t: '✕ timeout', at: errors + 24, color: '#FF9C9C'},
              ]}
              h={300}
            />
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 830, width: 880}}>
          <Ghost show={errors} at={jab}>
            <div style={{...card(OR), borderWidth: 3, height: 210, padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{width: 80, height: 80, borderRadius: 40, backgroundColor: OR, color: W, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 800, fontSize: 50, flexShrink: 0, transform: `rotate(${8 * Math.sin(frame / 10)}deg)`}}>?</div>
              <Big size={46} color={NV}>
                Pods keep moving. How does traffic find them?
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. VPC CNI ----------
const Cni: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const cni = atW('V', 2);
  const har = atW('हर', 2);
  const subnet = atW('subnet', 2);
  const aapas = atW('आपस', 2);
  const baaki = atW('बाक़ी', 2);
  const khata = atW('खाता', 2);
  const small = atW('Subnet', 2);
  const khatam = atW('ख़त्म', 2);
  const atak = atW('अटक', 2);
  const bade = atW('बड़े', 2);
  const N = 24;
  const used = frame < har ? 0 : frame < khata ? Math.min(6, Math.floor((frame - har) / 8) + 1) : Math.min(N, 6 + Math.floor((frame - khata) / 3.2));
  const left = N - used;
  return (
    <Segment n={2}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={cni}>
            <Panel title={`subnet 10.0.3.0/27 · ${frame >= small ? 'small' : 'your VPC'}`} right={<Chip color={left === 0 ? RD : TE} size={26} mono>{left} IPs left</Chip>} border={left === 0 ? RD : TE} style={{height: 470}}>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, padding: 18}}>
                {Array.from({length: N}, (_, i) => {
                  const u = i < used;
                  return (
                    <div key={i} style={{width: 126, height: 54, borderRadius: 10, backgroundColor: u ? NV : T_TE, border: `2px solid ${u ? NV : TE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: u ? W : TE, boxSizing: 'border-box', transform: `scale(${1 + 0.12 * bounce(frame, har + i * 8, 8) * (i < 6 ? 1 : 0)})`}}>
                      {u ? 'pod' : `.${i + 4}`}
                    </div>
                  );
                })}
              </div>
              <div style={{padding: '0 22px', display: 'flex', alignItems: 'center', gap: 14, opacity: prog(frame, subnet, 8)}}>
                <Crate c={OR} w={44} h={34} />
                <Big size={32} color={NV}>
                  Every pod gets a real VPC IP from the subnet
                </Big>
              </div>
            </Panel>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 500, width: 880}}>
          <Ghost show={a + 30} at={aapas}>
            <div style={{...card(), height: 230, position: 'relative'}}>
              <div style={{position: 'absolute', left: 22, top: 16}}>
                <Mono size={26} color={MUT}>
                  SO PODS TALK DIRECTLY
                </Mono>
              </div>
              <Wire pts={[[200, 140], [420, 140]]} from={aapas} color={TE} dots={2} speed={26} />
              <Wire pts={[[520, 140], [640, 140]]} from={baaki} color={OR} dots={2} speed={26} />
              <div style={{position: 'absolute', left: 30, top: 100}}>
                <IpTag ip="pod .11" color={TE} size={28} />
              </div>
              <div style={{position: 'absolute', left: 380, top: 100}}>
                <IpTag ip="pod .12" color={TE} size={28} />
              </div>
              <div style={{position: 'absolute', left: 630, top: 96, opacity: 0.3 + 0.7 * prog(frame, baaki, 8)}}>
                <Chip color={OR} size={30}>
                  AWS service
                </Chip>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 760, width: 880}}>
          <Ghost show={a + 60} at={small}>
            <div style={{...card(RD), borderWidth: 3, height: 300, padding: '16px 24px', backgroundColor: frame >= khatam ? T_RD : W}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                {[
                  {t: 'small subnet', at: small},
                  {t: 'IPs run out', at: khatam},
                  {t: 'pods stuck', at: atak},
                ].map((x, k) => (
                  <React.Fragment key={x.t}>
                    {k ? <div style={{fontSize: 36, color: frame >= x.at ? RD : GREY}}>→</div> : null}
                    <Chip color={frame >= x.at ? RD : TRACK} ink={frame >= x.at ? W : MUT} size={30}>
                      {x.t}
                    </Chip>
                  </React.Fragment>
                ))}
              </div>
              <div style={{display: 'flex', gap: 16, marginTop: 20, alignItems: 'center'}}>
                {[0, 1, 2].map((k) => (
                  <Pending key={k} w={100} h={74} label={frame >= atak ? 'no IP' : ''} style={{opacity: prog(frame, atak + k * 5, 8)}} />
                ))}
                <div style={{marginLeft: 'auto', opacity: prog(frame, bade, 8), transform: `scale(${1 + 0.08 * bounce(frame, bade)})`}}>
                  <Chip color={TE} size={30}>
                    ✓ plan big subnets
                  </Chip>
                </div>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Service ----------
const Service: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const svc = atW('Service', 3);
  const naam = atW('पक्का', 3);
  const ip = atW('पक्की', 3);
  const labels = atW('labels', 3);
  const mara = atW('मरा', 3);
  const naya = atW('नया', 3);
  const nayi = atW('नई', 3);
  const cart = atW('Cart', 3);
  const dns = atW('D', 3);
  const svc2 = atW('Service', 3, 2);
  const healthy = atW('healthy', 3);
  const PX = [60, 330, 600];
  const dead = frame >= mara && frame < naya + 6;
  const fresh = frame >= naya + 6;
  return (
    <Segment n={3}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={svc}>
            <div style={{...card(TE), borderWidth: 3, height: 250, padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 24}}>
              <Sign name="payment-service" w={430} size={38} sub={frame >= ip ? 'fixed IP 172.20.0.10' : ' '} />
              <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
                <Chip color={frame >= naam ? NV : TRACK} ink={frame >= naam ? W : MUT} size={28}>
                  fixed name
                </Chip>
                <Chip color={frame >= ip ? NV : TRACK} ink={frame >= ip ? W : MUT} size={28}>
                  fixed IP
                </Chip>
                <Chip color={frame >= labels ? OR : TRACK} ink={frame >= labels ? W : MUT} size={26} mono>
                  app=payment
                </Chip>
              </div>
            </div>
          </Ghost>
        </div>
        {PX.map((x, k) => (
          <Wire key={k} pts={[[440, 250], [440, 290], [x + 110, 290], [x + 110, 350]]} from={labels + k * 5} color={k === 1 && dead ? GREY : OR} dots={1} speed={30} stopAt={k === 1 && dead ? mara : 1e9} />
        ))}
        {PX.map((x, k) => (
          <div key={k} style={{position: 'absolute', left: x - 20, top: 380}}>
            <Ghost show={a + 20} at={labels - 10}>
              <Ship label={`node-${k + 1}`} w={260} crates={[{c: k === 1 && dead ? RD : OR, style: k === 1 && dead ? {opacity: 1 - prog(frame, mara, 14), transform: `translateY(${prog(frame, mara, 14) * 40}px)`} : k === 1 && fresh ? {transform: `scale(${springAt(frame, naya + 6, 10)})`} : undefined}]} bw={70} bh={54} deckH={70} phase={k} />
            </Ghost>
            <div style={{position: 'absolute', left: 50, top: -36, opacity: prog(frame, labels, 8)}}>
              <IpTag ip={k === 1 ? (frame >= nayi ? '10.0.5.81' : dead ? '✕' : '10.0.3.27') : k === 0 ? '10.0.3.14' : '10.0.4.9'} color={k === 1 && dead ? RD : k === 1 && frame >= nayi ? TE : NV} size={22} />
            </div>
          </div>
        ))}
        {frame >= nayi + 10 ? (
          <div style={{position: 'absolute', left: 500, top: 560}}>
            <Pop at={nayi + 10}>
              <Chip color={TE} size={28}>
                sign still points right ✓
              </Chip>
            </Pop>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 640, width: 880}}>
          <Ghost show={a + 40} at={cart}>
            <div style={{...card(), height: 330, padding: '18px 22px', position: 'relative'}}>
              <Mono size={26} color={MUT}>
                HOW CART FINDS PAYMENT
              </Mono>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 40, position: 'relative'}}>
                {[
                  {t: 'cart', at: cart, c: TE},
                  {t: 'DNS', at: dns, c: NV},
                  {t: 'Service', at: svc2, c: TE},
                  {t: 'healthy pod', at: healthy, c: OR},
                ].map((s, k) => (
                  <React.Fragment key={s.t}>
                    {k ? <div style={{fontSize: 40, color: frame >= s.at ? s.c : GREY, transform: `translateX(${frame >= s.at ? 4 * Math.sin(frame / 5) : 0}px)`}}>→</div> : null}
                    <div style={{height: 100, minWidth: 140, borderRadius: 16, border: `3px solid ${frame >= s.at ? s.c : GREY}`, backgroundColor: frame >= s.at ? W : '#EEF4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 14px', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: frame >= s.at ? NV : MUT, transform: `scale(${1 + 0.08 * bounce(frame, s.at)})`, whiteSpace: 'nowrap'}}>{s.t}</div>
                  </React.Fragment>
                ))}
              </div>
              <div style={{marginTop: 30, fontFamily: MONO, fontSize: 30, color: NV, backgroundColor: SD, borderRadius: 10, padding: '10px 16px', display: 'inline-block'}}>{typed('http://payment-service/charge', frame, cart + 10, 30)}</div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Only ready pods ----------
const Ready: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const probe = atW('readiness', 4);
  const taiyar = atW('तैयार', 4);
  const traffic = atW('traffic', 4);
  const gira = atW('गिरा', 4);
  const list = atW('list', 4);
  const kuch = atW('कुछ', 4);
  const P = [
    {n: 'pod-a', ip: '10.0.3.14', ready: () => true},
    {n: 'pod-b', ip: '10.0.5.81', ready: () => frame >= kuch + 10},
    {n: 'pod-c', ip: '10.0.4.9', ready: () => frame < gira},
  ];
  return (
    <Segment n={4}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880, display: 'flex', justifyContent: 'center'}}>
          <Pop at={a + 4}>
            <Sign name="payment-service" w={460} size={38} />
          </Pop>
        </div>
        {P.map((p, k) => (
          <Wire key={p.n} pts={[[440, 110], [440, 150], [60, 150], [60, 230 + k * 175 + 60], [110, 230 + k * 175 + 60]]} from={a + 20} color={TE} dots={2} speed={40} stopAt={p.ready() ? 1e9 : 0} />
        ))}
        <div style={{position: 'absolute', left: 120, top: 230, width: 760, display: 'flex', flexDirection: 'column', gap: 15}}>
          {P.map((p, k) => {
            const r = p.ready();
            const checked = frame >= probe + k * 6;
            return (
              <div key={p.n} style={{...card(r ? TE : RD), borderWidth: 3, height: 160, padding: '0 20px', display: 'flex', alignItems: 'center', gap: 18, opacity: 0.3 + 0.7 * prog(frame, a + 10 + k * 6, 10), backgroundColor: r ? W : T_RD}}>
                <Crate c={r ? OR : GREY} w={80} h={62} style={{transform: k === 2 && !r ? `rotate(${prog(frame, gira, 12) * 20}deg)` : undefined}} />
                <div>
                  <Big size={40} color={NV} font={MONO}>
                    {p.n}
                  </Big>
                  <div style={{fontFamily: MONO, fontSize: 24, color: MUT}}>{p.ip}</div>
                </div>
                <div style={{marginLeft: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, opacity: checked ? 1 : 0.3}}>
                  <Chip color={r ? TE : k === 1 ? OR : RD} size={26}>
                    {r ? 'ready ✓' : k === 1 ? 'starting… not ready' : 'failed ✕'}
                  </Chip>
                  <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 24, color: r ? TE : RD, opacity: prog(frame, traffic, 8)}}>{r ? 'gets traffic' : 'no traffic'}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 0, top: 800, width: 880}}>
          <Ghost show={a + 30} at={taiyar}>
            <Panel title="endpoints of payment-service" right={frame >= kuch ? <Chip color={TE} size={24}>automatic</Chip> : undefined} style={{height: 250}}>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, padding: 20}}>
                {P.map((p, k) => {
                  const r = p.ready();
                  const leaving = k === 2 && frame >= list;
                  if (!r && !(k === 2 && frame < list + 14)) return null;
                  return (
                    <div key={p.n} style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: leaving ? RD : NV, backgroundColor: leaving ? T_RD : T_TE, borderRadius: 10, padding: '10px 16px', textDecoration: k === 2 && !r ? 'line-through' : undefined, opacity: leaving ? 1 - prog(frame, list, 14) : 1, transform: k === 1 ? `scale(${springAt(frame, kuch + 10, 10)})` : undefined}}>{p.ip}</div>
                  );
                })}
              </div>
            </Panel>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. Traffic from outside ----------
const Outside: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const bahar = atW('बाहर', 5);
  const type = atW('type', 5);
  const nlb = atW('N', 5);
  const ingress = atW('Ingress', 5);
  const ctrl = atW('Load', 5);
  const alb = atW('A', 5, 2);
  const s1 = atW('Slash', 5);
  const s2 = atW('Slash', 5, 1);
  const kai = atW('कई', 5);
  return (
    <Segment n={5}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(), height: 100, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{fontSize: 46}}>🌍</div>
              <Big size={38} color={NV}>
                Users, from outside
              </Big>
              <span style={{marginLeft: 'auto', opacity: 0.3 + 0.7 * prog(frame, bahar, 8)}}>
                <Chip color={OR} size={26}>
                  inside → outside
                </Chip>
              </span>
            </div>
          </Pop>
        </div>
        <Wire pts={[[850, 100], [850, 215], [760, 215]]} from={type} color={OR} dots={2} speed={22} />
        <Wire pts={[[860, 100], [860, 500]]} from={ingress} color={OR} dots={2} speed={30} />
        <div style={{position: 'absolute', left: 0, top: 130, width: 880}}>
          <Ghost show={a + 20} at={type}>
            <div style={{...card(NV), borderWidth: 3, height: 170, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 16}}>
              <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                OPTION 1
              </Mono>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: NV, backgroundColor: SD, borderRadius: 10, padding: '8px 12px'}}>type: LoadBalancer</div>
              <div style={{fontSize: 40, color: frame >= nlb ? OR : GREY}}>→</div>
              <div style={{transform: `scale(${springAt(frame, nlb, 10)})`, opacity: frame >= nlb ? 1 : 0}}>
                <Chip color={OR} size={40}>
                  NLB
                </Chip>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 330, width: 880}}>
          <Ghost show={a + 40} at={ingress}>
            <div style={{...card(OR), borderWidth: 3, height: 730, padding: '16px 22px', position: 'relative'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                  OPTION 2
                </Mono>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: NV, backgroundColor: SD, borderRadius: 10, padding: '8px 12px'}}>kind: Ingress</div>
                <div style={{fontSize: 40, color: frame >= ctrl ? TE : GREY}}>→</div>
                <div style={{opacity: 0.3 + 0.7 * prog(frame, ctrl, 8), display: 'flex', alignItems: 'center', gap: 8, border: `3px solid ${TE}`, borderRadius: 14, padding: '6px 12px', backgroundColor: T_TE}}>
                  <SpinIcon size={36} color={TE} />
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: NV, lineHeight: 1.1}}>LB<br />Controller</div>
                </div>
              </div>
              <div style={{position: 'absolute', left: 250, top: 140, width: 336, height: 120, borderRadius: 18, backgroundColor: frame >= alb ? OR : TRACK, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.06 * bounce(frame, alb)})`, boxShadow: SHADOW, zIndex: 4}}>
                <Big size={60} color={frame >= alb ? W : MUT}>
                  ALB
                </Big>
              </div>
              <Wire pts={[[418, 260], [418, 320], [170, 320], [170, 420]]} from={s1} color={TE} dots={2} speed={26} />
              <Wire pts={[[418, 260], [418, 320], [660, 320], [660, 420]]} from={s2} color={NV} dots={2} speed={26} />
              {[
                {p: '/cart', svc: 'cart-service', at: s1, x: 20, c: TE},
                {p: '/pay', svc: 'payment-service', at: s2, x: 480, c: NV},
              ].map((r) => (
                <div key={r.p} style={{position: 'absolute', left: r.x, top: 300, width: 340, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.3 + 0.7 * prog(frame, r.at, 8)}}>
                  <div style={{position: 'relative', zIndex: 5, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: W, backgroundColor: r.c, borderRadius: 10, padding: '4px 14px', marginLeft: r.x ? 120 : -120}}>{r.p}</div>
                  <div style={{marginTop: 60}}>
                    <Sign name={r.svc} w={330} size={28} on={frame >= r.at} />
                  </div>
                  <div style={{display: 'flex', gap: 8}}>
                    {[0, 1, 2].map((k) => (
                      <Crate key={k} c={r.c === TE ? TE : OR} w={60} h={46} style={{transform: `translateY(${3 * Math.sin(frame / 14 + k)}px)`}} />
                    ))}
                  </div>
                </div>
              ))}
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 24, textAlign: 'center', opacity: prog(frame, kai, 8), transform: `scale(${1 + 0.06 * bounce(frame, kai)})`}}>
                <Chip color={NV} size={34}>
                  1 ALB · many services
                </Chip>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. Straight to the pod ----------
const Straight: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const asli = atW('असली', 6);
  const seedhe = atW('सीधे', 6);
  const extra = atW('extra', 6);
  const andar = atW('अंदर', 6);
  const bahar = atW('बाहर', 6);
  const pods = atW('Pods', 6);
  const rasta = atW('रास्ता', 6);
  const flipN = frame >= pods ? Math.floor((frame - pods) / 20) : 0;
  const IPS = ['10.0.5.81', '10.0.4.33', '10.0.6.12', '10.0.3.50'];
  return (
    <Segment n={6}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(), height: 520, position: 'relative', overflow: 'hidden', backgroundColor: '#EAF3F5'}}>
              <div style={{position: 'absolute', left: 272, top: 24, width: 336, height: 100, borderRadius: 18, backgroundColor: OR, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 4}}>
                <Big size={52} color={W}>
                  ALB
                </Big>
              </div>
              <svg style={{position: 'absolute', left: 0, top: 0}} width={880} height={520}>
                <path d="M330 124 L170 250 L170 330" fill="none" stroke={GREY} strokeWidth={5} strokeDasharray="12 10" opacity={prog(frame, a + 10, 10)} />
              </svg>
              <div style={{position: 'absolute', left: 50, top: 230, opacity: prog(frame, a + 10, 10)}}>
                <Chip color={frame >= extra ? RD : GREY} size={24}>
                  {frame >= extra ? '✕ extra hop' : 'via another node'}
                </Chip>
              </div>
              <Wire pts={[[520, 124], [620, 330]]} from={seedhe} color={TE} dots={2} speed={20} />
              <div style={{position: 'absolute', left: 590, top: 150, opacity: prog(frame, seedhe, 8)}}>
                <Chip color={TE} size={26}>
                  straight to pod IP
                </Chip>
              </div>
              <div style={{position: 'absolute', left: 40, top: 330}}>
                <Ship label="node-1" w={300} crates={crates(3, 1)} bw={56} bh={44} deckH={60} phase={0} />
              </div>
              <div style={{position: 'absolute', left: 500, top: 330}}>
                <Ship label="node-3" w={300} crates={[{c: OR, style: {boxShadow: frame >= seedhe ? `0 0 0 5px ${TE}` : undefined}}, {c: BOX[2]}]} bw={56} bh={44} deckH={60} phase={1} />
              </div>
              <div style={{position: 'absolute', left: 690, top: 300, opacity: prog(frame, asli, 8)}}>
                <IpTag ip="10.0.5.81" color={TE} size={22} />
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 550, width: 880}}>
          <Ghost show={a + 30} at={andar}>
            <div style={{...card(), height: 260, padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'center'}}>
              {[
                {k: 'Inside', v: 'the Service name', at: andar, c: TE},
                {k: 'Outside', v: 'the ALB', at: bahar, c: OR},
              ].map((r) => (
                <div key={r.k} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: 0.3 + 0.7 * prog(frame, r.at, 8)}}>
                  <div style={{width: 200}}>
                    <Chip color={r.c} size={32}>
                      {r.k}
                    </Chip>
                  </div>
                  <div style={{fontSize: 40, color: r.c}}>→</div>
                  <Big size={44} color={NV}>
                    {r.v}
                  </Big>
                </div>
              ))}
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 840, width: 880}}>
          <Ghost show={a + 50} at={pods}>
            <div style={{...card(TE), borderWidth: 3, height: 200, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 22, backgroundColor: frame >= rasta ? T_TE : W}}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 170}}>
                <IpTag ip={IPS[flipN % 4]} color={NV} size={24} />
                <Crate c={OR} w={70} h={54} style={{transform: `scale(${1 + 0.1 * bounce(frame, pods + flipN * 20, 8)})`}} />
              </div>
              <Big size={42} color={NV}>
                Pods change. <span style={{color: TE}}>The route stays.</span>
              </Big>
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
  const badal = atW('बदलती', 7);
  const svc = atW('Service', 7);
  const next = atW('अगले', 7);
  const das = atW('दस', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  const flip = frame >= badal ? Math.floor((frame - badal) / 18) % 2 : 0;
  const many = frame >= das ? Math.min(10, 3 + Math.floor((frame - das) / 5)) : 3;
  return (
    <Segment n={7}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <SeriesMap cur={3} at={a} />
        </div>
        <div style={{position: 'absolute', left: 0, top: 100, width: 880}}>
          <Pop at={a + 6}>
            <div style={{...card(TE), borderWidth: 3, height: 360, padding: '22px 26px'}}>
              <Big size={48} color={NV}>
                A pod's IP changes. <span style={{color: TE, opacity: 0.3 + 0.7 * prog(frame, svc, 8)}}>The Service name doesn't.</span>
              </Big>
              <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 26}}>
                <IpTag ip={flip ? '10.0.5.81' : '10.0.3.27'} color={RD} size={30} />
                <div style={{opacity: prog(frame, svc, 8)}}>
                  <Sign name="payment-service" w={420} size={34} />
                </div>
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 490, width: 880}}>
          <Ghost show={a + 30} at={next}>
            <div style={{...card(NV), borderWidth: 3, height: 380, padding: '20px 26px'}}>
              <Mono size={28} color={MUT}>
                NEXT · PART 4
              </Mono>
              <Big size={44} color={NV} style={{marginTop: 8}}>
                Traffic ×10 at 8 PM. How do pods and machines grow by themselves?
              </Big>
              <div style={{display: 'flex', gap: 8, marginTop: 20, flexWrap: 'wrap'}}>
                {Array.from({length: many}, (_, k) => (
                  <Crate key={k} c={BOX[k % 5]} w={60} h={46} style={{transform: `scale(${k >= 3 ? springAt(frame, das + (k - 3) * 5, 10) : 1})`}} />
                ))}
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

export const ReelCqEks3Hi: React.FC = () => (
  <R.Shell series="" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Cni />
      <Service />
      <Ready />
      <Outside />
      <Straight />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
