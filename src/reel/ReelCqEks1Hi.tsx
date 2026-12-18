import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-eks1-hi.json';
import {Big, Mono, Pop, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS EKS part 1 · Why Kubernetes, and what EKS manages (Hinglish audio, English visuals). */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_EKS1_FRAMES = R.FRAMES;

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

/** Shown dimmed (a placeholder) from `show`, comes fully alive at `at`, so the frame is filled early. */
const Ghost: React.FC<{show: number; at: number; style?: React.CSSProperties; children: React.ReactNode}> = ({show, at, style, children}) => {
  const frame = useCurrentFrame();
  const st = Math.min(show, at);
  if (frame < st) return null;
  const s = springAt(frame, st, 12);
  const on = prog(frame, at, 10);
  return <div style={{...style, opacity: Math.min(1, s * 1.5) * (0.3 + 0.7 * on), transform: `translateY(${(1 - s) * 30}px) scale(${1 + 0.04 * bounce(frame, at)})`, filter: on < 1 ? `grayscale(${1 - on})` : undefined}}>{children}</div>;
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
    </AbsoluteFill>
  );
};

const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', left: 80, top: 285, width: 880, height: 1100, ...style}}>{children}</div>;
/* ============================== END THEME ============================== */

const crates = (n: number, seed = 0) => Array.from({length: n}, (_, i) => ({c: BOX[(i + seed) % BOX.length]}));

// ---------- Cover / opening card ----------
const CoverVisual: React.FC = () => (
  <div style={{...card(), position: 'relative', width: 880, height: 440, overflow: 'hidden', backgroundColor: '#EAF3F5'}}>
    <div style={{position: 'absolute', left: 30, top: 80, width: 250, height: 300}}>
      <Tower title={<><Helm size={34} color={W} /> control</>} style={{height: 300}}>
        {['API server', 'etcd', 'scheduler'].map((r) => (
          <div key={r} style={{margin: '14px 16px 0', height: 50, borderRadius: 10, backgroundColor: T_TE, display: 'flex', alignItems: 'center', padding: '0 12px', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: NV}}>{r}</div>
        ))}
      </Tower>
    </div>
    {[0, 1, 2].map((k) => (
      <div key={k} style={{position: 'absolute', left: 320 + k * 185, top: 190}}>
        <Ship label={`node-${k + 1}`} w={170} crates={crates(k === 1 ? 4 : 5, k)} bw={30} bh={24} deckH={60} dim={k === 1} phase={k} />
      </div>
    ))}
    <div style={{position: 'absolute', left: 520, top: 120}}>
      <Chip color={RD} size={28}>
        down at 2 AM
      </Chip>
    </div>
  </div>
);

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
        KUBERNETES ON AWS
      </Chip>
      <div style={{fontWeight: 700, fontSize: 96, lineHeight: 1.08, letterSpacing: -2, color: NV, marginTop: 30}}>
        <div>Server died at 2 AM.</div>
        <div style={{color: RD}}>Who restarts it?</div>
      </div>
      <div style={{fontWeight: 600, fontSize: 48, color: TE, marginTop: 18}}>How Kubernetes + EKS work · Part 1</div>
      <div style={{marginTop: 46}}>
        <CoverVisual />
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1540, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: NV}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Harbour theme. */
export const ReelCqEks1Cover: React.FC = () => <CoverBody />;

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

/** Dark night card with moon, stars and a clock. */
const Night: React.FC<{clockAt: number; h?: number; right?: React.ReactNode}> = ({clockAt, h = 150, right}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{...card(NV), height: h, backgroundColor: NV, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 22}}>
      {Array.from({length: 14}, (_, k) => (
        <div key={k} style={{position: 'absolute', left: (k * 137) % 860, top: 14 + ((k * 53) % (h - 30)), width: 5, height: 5, borderRadius: 3, backgroundColor: W, opacity: 0.3 + 0.5 * Math.abs(Math.sin(frame / 14 + k))}} />
      ))}
      <div style={{width: 74, height: 74, borderRadius: 37, backgroundColor: '#F3E7C0', boxShadow: `inset -18px -6px 0 0 ${NV}`, flexShrink: 0, position: 'relative'}} />
      <Big size={64} color={W} font={MONO} style={{opacity: prog(frame, clockAt, 8), position: 'relative'}}>
        2:00 AM
      </Big>
      {right ? <div style={{marginLeft: 'auto', position: 'relative'}}>{right}</div> : null}
    </div>
  );
};

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const pachas = atW('पचास', 1);
  const das = atW('दस', 1);
  const raat = atW('रात', 1);
  const band = atW('बंद', 1);
  const gaye = atW('गए', 1);
  const kaun = atW('कौन', 1);
  const kis = atW('किस', 1);
  const kaise = atW('कैसे', 1);
  const k8s = atW('Kubernetes', 1);
  const on = atW('on', 1);
  const eng = atW('engineer', 1);
  const DOWN = 6;
  const sink = prog(frame, band, 24);
  const fall = prog(frame, gaye - 20, 26);
  return (
    <Segment n={1}>
      <Box>
        <Pop at={10}>
          <Night clockAt={raat} right={<Chip color={T_SD} ink={NV} size={28}>{frame >= das ? '50 containers · 10 servers' : '50 containers'}</Chip>} />
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 180, width: 880, height: 440}}>
          {Array.from({length: 10}, (_, k) => {
            const x = (k % 5) * 178;
            const y = Math.floor(k / 5) * 215;
            const down = k === DOWN && frame >= band;
            return (
              <div key={k} style={{position: 'absolute', left: x, top: y, transform: down ? `translateY(${sink * 40}px)` : undefined, opacity: prog(frame, pachas - 10 + k * 3, 10)}}>
                <Ship label={`node-${k + 1}`} w={168} crates={down ? [] : crates(5, k)} bw={34} bh={28} deckH={66} dim={down} phase={k * 0.9} />
              </div>
            );
          })}
          {frame >= band
            ? Array.from({length: 5}, (_, i) => (
                <div key={i} style={{position: 'absolute', left: 178 + 30 + i * 22, top: 220 + 10 + fall * (120 + i * 18), transform: `rotate(${fall * (i % 2 ? 40 : -35)}deg)`, opacity: 1 - fall * 0.7}}>
                  <Crate c={BOX[(i + DOWN) % 5]} w={34} h={28} />
                </div>
              ))
            : null}
          {frame >= band ? (
            <div style={{position: 'absolute', left: 150, top: 200}}>
              <Pop at={band + 6}>
                <Chip color={RD} size={30}>
                  server down
                </Chip>
              </Pop>
            </div>
          ) : null}
        </div>
        <div style={{position: 'absolute', left: 0, top: 640, width: 880}}>
          <Ghost show={band + 20} at={kaun}>
            <div style={{...card(), height: 290, padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 14}}>
              {[
                {t: 'Who restarts them?', at: kaun},
                {t: 'Which server?', at: kis},
                {t: 'Who even knows?', at: kaise},
              ].map((q, k) => (
                <div key={q.t} style={{opacity: prog(frame, q.at, 8), transform: `translateX(${(1 - springAt(frame, q.at, 12)) * -40}px)`, display: 'flex', alignItems: 'center', gap: 16}}>
                  <div style={{width: 50, height: 50, borderRadius: 25, backgroundColor: k === 2 ? RD : OR, color: W, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 800, fontSize: 32}}>?</div>
                  <Big size={46} color={NV}>
                    {q.t}
                  </Big>
                </div>
              ))}
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 960, width: 880}}>
          <Ghost show={band + 30} at={k8s}>
            <div style={{...card(frame >= eng ? RD : LINE), borderWidth: 2.5, height: 140, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20, backgroundColor: frame >= eng ? T_RD : W}}>
              <div style={{fontSize: 64, transform: `rotate(${frame >= on ? 14 * Math.sin((frame - on) / 2.2) : 0}deg)`}}>📱</div>
              <div>
                <Mono size={27} color={MUT} style={{letterSpacing: 0}}>
                  without Kubernetes
                </Mono>
                <Big size={44} color={NV} style={{opacity: prog(frame, eng - 6, 8)}}>
                  😵 on-call, woken up
                </Big>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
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

// ---------- 2. Desired state ----------
const Desired: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const aap = atW('आप', 2);
  const pay = atW('payment', 2);
  const paanch = atW('पाँच', 2);
  const dekhta = atW('देखता', 2);
  const chaar = atW('चार', 2);
  const nayi = atW('नई', 2);
  const chheh = atW('छह', 2);
  const hata = atW('हटा', 2);
  const dekho = atW('देखो', 2);
  const milao = atW('मिलाओ', 2);
  const theek = atW('ठीक', 2);
  const loop = atW('loop', 2);
  const desired = atW('desired', 2);
  // slot states: 0..5 (6 slots)
  const alive = (i: number) => {
    if (i < 5) return !(i === 2 && frame >= chaar - 6 && frame < nayi + 4);
    return frame >= chheh - 6 && frame < hata + 6;
  };
  const count = [0, 1, 2, 3, 4, 5].filter(alive).length;
  const off = count !== 5;
  const yaml = ['kind: Deployment', 'name: payment-service', 'replicas: 5'];
  const shown = typed(yaml.join('\n'), frame, pay - 6, 34).split('\n');
  return (
    <Segment n={2}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <Panel title="payment.yaml" right={<Chip color={TE} size={26}>desired</Chip>} border={TE} style={{height: 300}}>
              <div style={{padding: '18px 26px', fontFamily: MONO, fontSize: 40, lineHeight: 1.45, color: NV, minHeight: 200}}>
                {frame < pay - 6 ? (
                  <div style={{color: MUT, opacity: prog(frame, aap, 8)}}>{'# you say what you want'}</div>
                ) : (
                  shown.map((l, k) => (
                    <div key={k} style={{backgroundColor: k === 2 && frame >= paanch ? T_OR : undefined, borderRadius: 8, padding: '0 8px', marginLeft: -8, fontWeight: k === 2 ? 700 : 500}}>
                      {l}
                      {k === shown.length - 1 && Math.floor(frame / 12) % 2 ? '▌' : ''}
                    </div>
                  ))
                )}
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 330, width: 880}}>
          <Ghost show={a + 20} at={dekhta}>
            <div style={{...card(off ? RD : LINE), borderWidth: 3, height: 330, padding: '18px 26px', position: 'relative', overflow: 'hidden'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Mono size={30} color={MUT}>
                  ACTUAL · RUNNING NOW
                </Mono>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 10}}>
                  <Big size={84} color={off ? RD : TE} font={MONO} style={{transform: `scale(${1 + 0.12 * (bounce(frame, chaar) + bounce(frame, nayi + 4) + bounce(frame, chheh) + bounce(frame, hata + 6))})`}}>
                    {count}
                  </Big>
                  <Big size={44} color={MUT} font={MONO}>
                    / 5
                  </Big>
                </div>
              </div>
              <div style={{marginTop: 26}}>
                <Ship label="pods" w={828} crates={[]} deckH={0} phase={1} />
                <div style={{position: 'absolute', left: 26 + 828 * 0.12, top: 118, width: 828 * 0.76, display: 'flex', justifyContent: 'center', gap: 14}}>
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const ok = alive(i);
                    const isNew = (i === 2 && frame >= nayi) || i === 5;
                    return (
                      <div key={i} style={{width: 82, height: 74, borderRadius: 8, border: `3px dashed ${i === 5 ? 'transparent' : GREY}`, position: 'relative', boxSizing: 'border-box', transform: `translateY(${4 * Math.sin(frame / 15 + 1)}px)`}}>
                        {ok ? <Crate c={i === 5 ? RD : BOX[i % 5]} w={82} h={74} style={{position: 'absolute', left: -3, top: -3, transform: `scale(${isNew ? springAt(frame, i === 5 ? chheh - 6 : nayi, 10) : 1})`}} /> : null}
                      </div>
                    );
                  })}
                </div>
              </div>
              {frame >= chaar - 6 && frame < nayi + 20 ? (
                <div style={{position: 'absolute', left: 26, bottom: 16}}>
                  <Chip color={frame >= nayi ? TE : RD} size={28}>
                    {frame >= nayi ? '+1 new pod created' : 'one pod died'}
                  </Chip>
                </div>
              ) : null}
              {frame >= chheh - 6 && frame < hata + 30 ? (
                <div style={{position: 'absolute', left: 26, bottom: 16}}>
                  <Chip color={frame >= hata ? TE : RD} size={28}>
                    {frame >= hata ? '−1 extra pod removed' : 'one too many'}
                  </Chip>
                </div>
              ) : null}
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 690, width: 880}}>
          <Ghost show={a + 40} at={dekho}>
            <div style={{...card(TE), borderWidth: 3, height: 400, padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 30, backgroundColor: frame >= desired ? T_TE : W}}>
              <Loop size={340} from={a + 40} labels={['watch', 'compare', 'fix']} on={[dekho, milao, theek]} spinAt={loop} />
              <div style={{flex: 1}}>
                <Big size={40} color={NV}>
                  This loop never stops.
                </Big>
                <div style={{marginTop: 22, opacity: prog(frame, desired - 4, 10), transform: `scale(${1 + 0.06 * bounce(frame, desired)})`, transformOrigin: 'left center'}}>
                  <Mono size={28} color={MUT}>
                    IT'S CALLED
                  </Mono>
                  <Big size={60} color={TE}>
                    desired state
                  </Big>
                </div>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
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

// ---------- 3. Brain and hands ----------
const BrainHands: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const cp = atW('Control', 3);
  const brain = atW('दिमाग़', 3);
  const worker = atW('worker', 3);
  const haath = atW('हाथ', 3);
  const api = atW('A', 3);
  const etcd = atW('etcd', 3);
  const sched = atW('Scheduler', 3);
  const node = atW('node', 3);
  const ctrl = atW('controllers', 3);
  const kubelet = atW('kubelet', 3);
  const order = atW('order', 3);
  const SX = [0, 305, 610];
  const fly = prog(frame, node - 10, 22);
  const landed = frame >= node + 12;
  return (
    <Segment n={3}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 60, width: 880}}>
          <Ghost show={a + 4} at={cp}>
            <Tower
              title={
                <>
                  <Helm size={40} color={W} /> control plane
                  <span style={{marginLeft: 'auto', opacity: prog(frame, brain, 8)}}>
                    <Chip color={OR} size={26}>
                      the brain
                    </Chip>
                  </span>
                </>
              }
              style={{height: 470}}
            >
              <div style={{display: 'flex', gap: 14, padding: '18px 18px 0'}}>
                <Room name="etcd" sub="desired state" at={etcd} icon={<Ledger />} w={276} />
                <Room name="scheduler" sub="picks a node" at={sched} icon={<Pointer />} w={276} />
                <Room name="controllers" sub="run the loop" at={ctrl} icon={<SpinIcon />} w={276} />
              </div>
              <div style={{display: 'flex', justifyContent: 'space-around', padding: '0 90px', height: 40, alignItems: 'center'}}>
                {[etcd, sched, ctrl].map((t, k) => (
                  <div key={k} style={{fontSize: 34, color: frame >= Math.max(t, api) ? TE : GREY, transform: `translateY(${frame >= Math.max(t, api) ? 4 * Math.sin(frame / 6 + k) : 0}px)`}}>⇅</div>
                ))}
              </div>
              <div style={{padding: '0 18px'}}>
                <Room name="API server" sub="every request goes through here" at={api} h={110} color={OR} />
              </div>
            </Tower>
          </Ghost>
        </div>
        {[0, 1, 2].map((k) => (
          <Wire key={k} pts={[[440, 520], [440, 610], [SX[k] + 135, 610], [SX[k] + 135, 700]]} from={kubelet + 8 + k * 4} color={OR} dots={2} speed={36} />
        ))}
        {frame >= sched + 10 && !landed ? (
          <div style={{position: 'absolute', left: interpolate(fly, [0, 1], [440, SX[2] + 150]), top: interpolate(fly, [0, 1], [230, 760]) - 120 * Math.sin(Math.PI * fly), zIndex: 6, transform: `scale(${springAt(frame, sched + 10, 10)})`}}>
            <Crate c={OR} w={40} h={30} style={{boxShadow: `0 0 0 4px ${W}`}} />
          </div>
        ) : null}
        {[0, 1, 2].map((k) => (
          <div key={k} style={{position: 'absolute', left: SX[k], top: 700}}>
            <Ghost show={a + 20} at={worker}>
              <Ship label={`node-${k + 1}`} w={270} crates={crates(k === 2 ? (landed ? 4 : 3) : 5, k)} phase={k * 1.3} badge={<Kubelet at={kubelet} />} />
            </Ghost>
          </div>
        ))}
        <div style={{position: 'absolute', left: 0, top: 900, width: 880, display: 'flex', alignItems: 'center', gap: 16}}>
          <Ghost show={a + 30} at={worker}>
            <Chip color={NV} size={32}>
              worker nodes
            </Chip>
          </Ghost>
          {frame >= haath ? (
            <Pop at={haath}>
              <Chip color={OR} size={32}>
                the hands
              </Chip>
            </Pop>
          ) : null}
        </div>
        <div style={{position: 'absolute', left: 0, top: 980, width: 880}}>
          <Ghost show={a + 40} at={kubelet}>
            <div style={{...card(), height: 110, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 18}}>
              <Kubelet at={a + 40} />
              <Big size={31} color={NV}>
                takes <span style={{color: OR}}>orders</span> from the API server{frame >= order ? <span style={{color: TE}}>, runs containers</span> : ''}
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. The hard part ----------
const Hard: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const mushkil = atW('मुश्किल', 4);
  const backup = atW('backup', 4);
  const upg = atW('upgrades', 4);
  const cert = atW('certificates', 4);
  const ha = atW('high', 4);
  const gir = atW('गिर', 4);
  const andha = atW('अंधा', 4);
  const nahi1 = atW('कोई', 4, 0);
  const nahi2 = atW('ठीक', 4);
  const items = [
    {t: 'etcd backups', at: backup},
    {t: 'Kubernetes upgrades', at: upg},
    {t: 'certificates', at: cert},
    {t: 'high availability', at: ha},
  ];
  const load = items.filter((i) => frame >= i.at).length;
  const dark = frame >= gir;
  const shake = dark ? 0 : wiggle(frame, backup, 1.5 * load, 9999);
  const SX = [0, 305, 610];
  return (
    <Segment n={4}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 60, width: 880, transform: `rotate(${shake * 0.3}deg) translateY(${dark ? prog(frame, gir, 14) * 20 : 0}px)`}}>
          <Pop at={a + 4}>
            <Tower
              dark={dark}
              title={
                <>
                  <Helm size={40} color={W} /> control plane
                  <span style={{marginLeft: 'auto'}}>
                    <Chip color={dark ? RD : frame >= mushkil ? OR : 'rgba(255,255,255,0.2)'} size={26}>
                      {dark ? 'DOWN' : 'you run it'}
                    </Chip>
                  </span>
                </>
              }
              style={{height: 480}}
            >
              <div style={{padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 12}}>
                {items.map((it, k) => {
                  const on = frame >= it.at;
                  return (
                    <div key={it.t} style={{height: 82, borderRadius: 14, border: `3px ${on ? 'solid' : 'dashed'} ${on ? OR : GREY}`, backgroundColor: on ? T_OR : 'transparent', display: 'flex', alignItems: 'center', gap: 18, padding: '0 18px', opacity: on ? 1 : 0.5, transform: `translateY(${on ? (1 - springAt(frame, it.at, 12)) * -60 : 0}px)`}}>
                      <div style={{width: 46, height: 46, borderRadius: 8, backgroundColor: on ? OR : GREY, color: W, fontFamily: MONO, fontWeight: 700, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k + 1}</div>
                      <Big size={40} color={on ? NV : MUT}>
                        {it.t}
                      </Big>
                      {on ? <span style={{marginLeft: 'auto'}}><Chip color={OR} size={24}>on you</Chip></span> : null}
                    </div>
                  );
                })}
              </div>
            </Tower>
          </Pop>
        </div>
        {[0, 1, 2].map((k) => (
          <Wire key={k} pts={[[440, 545], [440, 625], [SX[k] + 135, 625], [SX[k] + 135, 700]]} from={a + 10} color={OR} dots={2} speed={36} stopAt={gir} />
        ))}
        {[0, 1, 2].map((k) => (
          <div key={k} style={{position: 'absolute', left: SX[k], top: 700}}>
            <Pop at={a + 12 + k * 4}>
              <Ship label={`node-${k + 1}`} w={270} crates={crates(4, k)} phase={k * 1.3} badge={<Kubelet at={a + 12} dead={dark} />} />
            </Pop>
            {dark ? (
              <div style={{position: 'absolute', left: 90, top: -14, opacity: prog(frame, gir + 6 + k * 4, 8), fontFamily: HEAD, fontWeight: 800, fontSize: 60, color: RD}}>?</div>
            ) : null}
          </div>
        ))}
        <div style={{position: 'absolute', left: 0, top: 900, width: 880}}>
          <Ghost show={a + 30} at={andha}>
            <div style={{...card(RD), borderWidth: 3, height: 190, padding: '16px 26px', backgroundColor: frame >= andha ? T_RD : W}}>
              <Big size={52} color={RD}>
                The cluster goes blind.
              </Big>
              <div style={{display: 'flex', gap: 16, marginTop: 18}}>
                {[
                  {t: 'no new containers', at: nahi1},
                  {t: 'no fixes', at: nahi2},
                ].map((x) => (
                  <div key={x.t} style={{display: 'flex', alignItems: 'center', gap: 10, opacity: 0.3 + 0.7 * prog(frame, x.at, 8)}}>
                    <Tick at={x.at} color={RD} mark="✕" size={44} />
                    <Big size={36} color={NV}>
                      {x.t}
                    </Big>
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

// ---------- 5. What EKS does ----------
const Eks: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const eks = atW('E', 5);
  const cpw = atW('control', 5);
  const api = atW('A', 5, 2);
  const etcd = atW('etcd', 5);
  const teen = atW('तीन', 5);
  const acct = atW('account', 5);
  const patch = atW('Patching', 5);
  const scal = atW('scaling', 5);
  const back = atW('backup', 5);
  const endp = atW('endpoint', 5);
  const worker = atW('worker', 5);
  const ec2 = atW('E', 5, 2);
  const farg = atW('Fargate', 5);
  const auto = atW('Auto', 5);
  const lift = springAt(frame, cpw, 14);
  return (
    <Segment n={5}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880, transform: `translateY(${(1 - lift) * 120}px)`}}>
          <Ghost show={a + 4} at={cpw}>
            <div style={{borderRadius: 24, border: `4px dashed ${OR}`, backgroundColor: 'rgba(253,231,216,0.55)', height: 400, padding: '14px 18px', boxSizing: 'border-box', position: 'relative'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <Chip color={OR} size={30}>
                  AWS-managed
                </Chip>
                <Big size={32} color={NV}>
                  control plane
                </Big>
                <span style={{marginLeft: 'auto', opacity: prog(frame, acct - 4, 8)}}>
                  <Chip color={W} ink={NV} size={24} style={{border: `2px solid ${OR}`}}>
                    in AWS's own account
                  </Chip>
                </span>
              </div>
              <div style={{display: 'flex', gap: 14, marginTop: 14}}>
                {['AZ-a', 'AZ-b', 'AZ-c'].map((z, k) => {
                  const on = k === 0 ? frame >= api : frame >= teen + k * 6;
                  return (
                    <div key={z} style={{flex: 1, height: 210, borderRadius: 14, border: `3px ${on ? 'solid' : 'dashed'} ${on ? NV : GREY}`, backgroundColor: W, padding: 10, boxSizing: 'border-box', opacity: on ? 1 : 0.5, transform: `scale(${1 + 0.05 * bounce(frame, k === 0 ? api : teen + k * 6)})`}}>
                      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: MUT, textAlign: 'center'}}>{z}</div>
                      <div style={{marginTop: 8, height: 64, borderRadius: 10, backgroundColor: on ? T_OR : TRACK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: NV}}>API server</div>
                      <div style={{marginTop: 10, height: 64, borderRadius: 10, backgroundColor: on && frame >= etcd ? T_TE : TRACK, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: NV}}>
                        <Ledger size={34} /> etcd
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{display: 'flex', gap: 26, marginTop: 16, justifyContent: 'center'}}>
                {[
                  {t: 'patching', at: patch},
                  {t: 'scaling', at: scal},
                  {t: 'backups', at: back},
                ].map((x) => (
                  <div key={x.t} style={{display: 'flex', alignItems: 'center', gap: 10, opacity: 0.35 + 0.65 * prog(frame, x.at, 8)}}>
                    <Tick at={x.at} size={42} />
                    <Big size={34} color={NV}>
                      {x.t}
                    </Big>
                  </div>
                ))}
              </div>
            </div>
          </Ghost>
          {frame < cpw ? (
            <div style={{position: 'absolute', left: 300, top: 150, opacity: prog(frame, eks, 8), transform: `scale(${springAt(frame, eks, 10)})`}}>
              <Chip color={NV} size={80} style={{padding: '10px 50px'}}>
                EKS
              </Chip>
            </div>
          ) : null}
        </div>
        <Wire pts={[[440, 400], [440, 520]]} from={endp} color={NV} dots={2} speed={30} />
        <div style={{position: 'absolute', left: 470, top: 432, opacity: prog(frame, endp, 8)}}>
          <Chip color={NV} size={28} mono>
            one endpoint
          </Chip>
        </div>
        <div style={{position: 'absolute', left: 0, top: 520, width: 880}}>
          <Ghost show={a + 30} at={worker}>
            <div style={{borderRadius: 24, border: `4px dashed ${TE}`, backgroundColor: 'rgba(220,240,239,0.6)', height: 270, padding: '12px 18px', boxSizing: 'border-box', position: 'relative'}}>
              <Chip color={TE} size={28}>
                your VPC · your job
              </Chip>
              <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14, padding: '0 10px'}}>
                {[0, 1, 2].map((k) => (
                  <Ship key={k} label={`node-${k + 1}`} w={240} crates={crates(4, k)} bw={34} bh={26} deckH={66} phase={k * 1.3} />
                ))}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 815, width: 880, display: 'flex', flexDirection: 'column', gap: 12}}>
          {[
            {h: 'EC2 node groups', s: 'your machines', at: ec2, c: NV},
            {h: 'Fargate', s: 'no servers to see', at: farg, c: TE},
            {h: 'Auto Mode', s: 'AWS manages nodes too', at: auto, c: OR},
          ].map((o) => (
            <Ghost key={o.h} show={worker + 10} at={o.at}>
              <div style={{...card(frame >= o.at ? o.c : LINE), borderWidth: 3, height: 76, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 16}}>
                <div style={{width: 18, height: 18, borderRadius: 9, backgroundColor: o.c}} />
                <Big size={36} color={NV}>
                  {o.h}
                </Big>
                <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 30, color: MUT, marginLeft: 'auto'}}>{o.s}</div>
              </div>
            </Ghost>
          ))}
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. Back to 2 AM ----------
const Back: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const raat = atW('रात', 6);
  const server = atW('Server', 6);
  const kubelet = atW('kubelet', 6);
  const stop = atW('बंद', 6, 1);
  const nr = atW('not', 6);
  const mins = atW('मिनटों', 6);
  const cont = atW('containers', 6);
  const eng = atW('Engineer', 6);
  const aapka = atW('आपका', 6);
  const yaml = atW('Y', 6);
  const size = atW('size', 6);
  const upg = atW('version', 6);
  const SX = [0, 310, 620];
  const dead = frame >= server;
  const notReady = frame >= nr;
  const moveAt = (i: number) => cont - 6 + i * 8;
  const landedN = (side: number) => [0, 1, 2, 3].filter((i) => i % 2 === side && frame >= moveAt(i) + 22).length;
  return (
    <Segment n={6}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 2}>
            <Night clockAt={raat} h={130} right={frame >= mins ? <Chip color={OR} size={28}>⏱ a few minutes</Chip> : null} />
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 200, width: 880}}>
          <Pop at={a + 8}>
            <Tower title={<><Helm size={40} color={W} /> control plane <span style={{marginLeft: 'auto', fontSize: 26, fontFamily: MONO, opacity: 0.8}}>AWS-managed</span></>} style={{height: 190}}>
              <div style={{display: 'flex', gap: 12, padding: '16px 18px'}}>
                {[0, 1, 2].map((k) => {
                  const bad = k === 1 && notReady;
                  return (
                    <div key={k} style={{flex: 1, height: 74, borderRadius: 12, backgroundColor: bad ? T_RD : T_TE, border: `3px solid ${bad ? RD : TE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: NV, transform: `scale(${1 + 0.08 * (k === 1 ? bounce(frame, nr) : 0)})`}}>
                      node-{k + 1}
                      <span style={{color: bad ? RD : TE}}>{bad ? 'NotReady' : 'Ready'}</span>
                    </div>
                  );
                })}
              </div>
            </Tower>
          </Pop>
        </div>
        {[0, 1, 2].map((k) => (
          <Wire key={k} pts={[[SX[k] + 130, 520], [SX[k] + 130, 395]]} from={k === 1 ? kubelet - 30 : a + 20} color={TE} dots={2} speed={24} stopAt={k === 1 ? stop : 1e9} />
        ))}
        {[0, 1, 2].map((k) => {
          const isDead = k === 1 && dead;
          const base = crates(4, k);
          const extra = k === 1 ? [] : Array.from({length: landedN(k === 0 ? 0 : 1)}, (_, i) => ({c: BOX[(i * 2 + (k === 0 ? 0 : 1) + 1) % 5]}));
          const list = k === 1 ? (frame >= cont - 6 ? base.filter((_, i) => frame < moveAt(i)) : base) : [...base, ...extra];
          return (
            <div key={k} style={{position: 'absolute', left: SX[k], top: 520, transform: isDead ? `translateY(${prog(frame, server, 20) * 20}px)` : undefined}}>
              <Pop at={a + 10 + k * 4}>
                <Ship label={`node-${k + 1}`} w={260} crates={list} bw={36} bh={28} phase={k * 1.3} dim={isDead} badge={<Kubelet at={a + 10} dead={isDead} />} />
              </Pop>
            </div>
          );
        })}
        {[0, 1, 2, 3].map((i) => {
          const t = prog(frame, moveAt(i), 22);
          if (frame < moveAt(i) || t >= 1) return null;
          const tx = i % 2 === 0 ? SX[0] + 100 : SX[2] + 100;
          return (
            <div key={i} style={{position: 'absolute', left: interpolate(t, [0, 1], [SX[1] + 110, tx]), top: 560 - 110 * Math.sin(Math.PI * t), zIndex: 6}}>
              <Crate c={BOX[(i + 1) % 5]} w={36} h={28} style={{boxShadow: `0 0 0 3px ${W}`}} />
            </div>
          );
        })}
        {frame >= stop ? (
          <div style={{position: 'absolute', left: SX[1] + 160, top: 430, opacity: prog(frame, stop, 8)}}>
            <Chip color={RD} size={24}>
              no heartbeat
            </Chip>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 730, width: 880}}>
          <Ghost show={a + 30} at={eng}>
            <div style={{...card(TE), borderWidth: 3, height: 110, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 18, backgroundColor: frame >= eng ? T_TE : W}}>
              <div style={{fontSize: 56, transform: `translateY(${3 * Math.sin(frame / 20)}px)`}}>😴</div>
              <Big size={42} color={NV}>
                on-call engineer: <span style={{color: TE}}>still asleep</span>
              </Big>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 870, width: 880}}>
          <Ghost show={a + 60} at={aapka}>
            <div style={{...card(SD), borderWidth: 3, height: 230, padding: '14px 26px', backgroundColor: T_SD, borderLeft: `14px solid ${OR}`}}>
              <Mono size={28} color={OR}>
                STILL YOUR JOB
              </Mono>
              {[
                {t: 'write the app YAML', at: yaml},
                {t: 'pick node size', at: size},
                {t: 'press the upgrade button', at: upg},
              ].map((x) => (
                <div key={x.t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, opacity: 0.35 + 0.65 * prog(frame, x.at, 8)}}>
                  <Tick at={x.at} color={OR} size={40} />
                  <Big size={36} color={NV}>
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

// ---------- 7. CTA ----------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const desired = atW('desired', 7);
  const eks = atW('E', 7);
  const brain = atW('दिमाग़', 7);
  const next = atW('अगले', 7);
  const kubectl = atW('kubectl', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 20, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(TE), borderWidth: 3, height: 290, padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 26}}>
              <Loop size={200} from={a} spinAt={desired} />
              <Big size={48} color={NV}>
                Kubernetes keeps your <span style={{color: TE, backgroundColor: frame >= desired ? T_TE : undefined, borderRadius: 8, padding: '0 6px'}}>desired state</span> true.
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 340, width: 880}}>
          <Ghost show={a + 20} at={eks}>
            <div style={{...card(OR), borderWidth: 3, height: 260, padding: '20px 26px', display: 'flex', alignItems: 'center', gap: 26}}>
              <div style={{width: 160, height: 160, borderRadius: 20, backgroundColor: NV, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `rotate(${frame >= brain ? 6 * Math.sin((frame - brain) / 10) : 0}deg)`}}>
                <Helm size={110} color={W} />
              </div>
              <Big size={48} color={NV}>
                In EKS, <span style={{color: OR}}>AWS runs its brain.</span>
              </Big>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 650, width: 880}}>
          <Ghost show={a + 40} at={next}>
            <div style={{...card(NV), borderWidth: 3, height: 300, padding: '22px 26px'}}>
              <Mono size={28} color={MUT}>
                NEXT · PART 2
              </Mono>
              <Big size={46} color={NV} style={{marginTop: 8}}>
                What happens after kubectl apply?
              </Big>
              <div style={{marginTop: 18, height: 72, borderRadius: 12, backgroundColor: NV, padding: '0 20px', display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 32, color: '#BFE6E4'}}>
                $ {typed('kubectl apply -f app.yaml', frame, kubectl, 22)}
                {Math.floor(frame / 12) % 2 ? '▌' : ''}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 1010, width: 880, display: 'flex', justifyContent: 'center'}}>
          <Ghost show={a + 60} at={follow}>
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

export const ReelCqEks1Hi: React.FC = () => (
  <R.Shell series="AWS · EKS" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Desired />
      <BrainHands />
      <Hard />
      <Eks />
      <Back />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
