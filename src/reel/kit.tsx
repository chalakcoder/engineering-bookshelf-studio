import React from 'react';
import {AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {HEAD, MONO, prog} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import {CQ_HOOKS, HOOKS, HookIntro} from './hooks';

/**
 * Shared building blocks for the vertical (1080×1920) Hinglish reels.
 * Narration is Hinglish; everything on screen is English. No subtitles: short designed callouts.
 * Safe area: content within x 80–960, y 270–1300. Moving parts stay inside clipped frames.
 */

export const REEL_FPS = 30;
export const INK = '#0F121A';
export const BLUE = '#7F9BFF';
export const AMBER = '#FFB938';
export const GREEN = '#5FD39A';
export const RED = '#FF8A80';
export const PALE = '#E9ECF5';
export const DIM = '#8C93A8';
export const CARD = '#1A1F2D';
export const LINE = '#3A4156';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export {prog};

/** Springy 0→1 (small overshoot) from absolute frame `a`. */
export const springAt = (frame: number, a: number, damping = 11) => (frame < a ? 0 : spring({frame: frame - a, fps: REEL_FPS, config: {damping, stiffness: 150, mass: 0.8}}));
/** 0→1→0 bump starting at `a`. */
export const bump = (frame: number, a: number, len = 14) => interpolate(frame, [a, a + len / 2, a + len], [0, 1, 0], clamp);
/** Decaying wiggle in degrees starting at `a`. */
export const wiggle = (frame: number, a: number, amp = 6, len = 24) => (frame < a || frame > a + len ? 0 : Math.sin((frame - a) * 0.9) * amp * (1 - (frame - a) / len));

type Word = {t: string; s: number; e: number; seg: number};
type ReelData = {audio: string; duration: number; segments: {n: number; title: string; start: number}[]; words: Word[]};

/** Timing helpers bound to one reel's narration data. */
export const createReel = (data: ReelData, tail = 1.4) => {
  const f = (sec: number) => Math.round(sec * REEL_FPS);
  const FRAMES = Math.ceil((data.duration + tail) * REEL_FPS);
  const SEGS = data.segments;
  /** Start frame of the first word containing `needle`, at or after segment `seg`. */
  const at = (needle: string, seg = 1) => {
    const w = data.words.find((x) => x.seg >= seg && x.t.includes(needle));
    if (!w) throw new Error(`word "${needle}" not found from segment ${seg}`);
    return f(w.s);
  };
  /** End frame of that word. */
  const end = (needle: string, seg = 1) => {
    const w = data.words.find((x) => x.seg >= seg && x.t.includes(needle));
    if (!w) throw new Error(`word "${needle}" not found from segment ${seg}`);
    return f(w.e);
  };
  const segFrom = (n: number) => f(SEGS[n - 1].start);
  const segTo = (n: number) => (n < SEGS.length ? f(SEGS[n].start) : FRAMES);

  /** Each part fades and settles in over its own window; children use absolute frames. */
  const Segment: React.FC<{n: number; children: React.ReactNode}> = ({n, children}) => {
    const frame = useCurrentFrame();
    const a = segFrom(n);
    const b = segTo(n);
    if (frame < a - 1 || frame > b + 1) return null;
    const o = n === SEGS.length ? Math.min(1, (frame - a) / 8) : interpolate(frame, [a, a + 8, b - 6, b], [0, 1, 1, 0], clamp);
    const settle = prog(frame, a, 14);
    return <AbsoluteFill style={{opacity: o, transform: `translateY(${(1 - settle) * 24}px)`}}>{children}</AbsoluteFill>;
  };

  /** Drifting dot grid plus a soft glow tinted per part. */
  const Background: React.FC<{glow: string[]}> = ({glow}) => {
    const frame = useCurrentFrame();
    return (
      <>
        {glow.map((c, i) => {
          const a = segFrom(i + 1);
          const b = segTo(i + 1);
          const o = interpolate(frame, [a - 10, a + 10, b - 10, b + 10], [0, 1, 1, 0], clamp);
          if (o <= 0) return null;
          const x = 50 + 18 * Math.sin(frame / 70 + i);
          const y = 38 + 8 * Math.cos(frame / 90 + i);
          return <AbsoluteFill key={i} style={{opacity: o * 0.22, backgroundImage: `radial-gradient(circle at ${x}% ${y}%, ${c} 0%, transparent 55%)`}} />;
        })}
        <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 2px, transparent 2px)', backgroundSize: '54px 54px', backgroundPosition: `${(frame * 0.3) % 54}px ${(frame * 0.6) % 54}px`}} />
      </>
    );
  };

  /** Audio, background, series tag and progress bar around the parts. */
  const Shell: React.FC<{series: string; glow: string[]; noHook?: boolean; cq?: string; children: React.ReactNode}> = ({series, glow, noHook, cq, children}) => {
    const frame = useCurrentFrame();
    // Hook-first opening card, looked up from the series tag ("DDIA · CHAPTER N"). Pass noHook to skip it.
    const hookCh = noHook || cq ? 0 : Number(series.match(/CHAPTER (\d+)/)?.[1] ?? 0);
    return (
      <AbsoluteFill style={{backgroundColor: INK, fontFamily: HEAD, color: '#fff'}}>
        <Audio src={staticFile(data.audio)} />
        <Background glow={glow} />
        {children}
        <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: DIM, letterSpacing: 2}}>{series}</div>
        <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(frame / FRAMES) * 100}%`, backgroundColor: AMBER}} />
        {cq && CQ_HOOKS[cq] ? <HookIntro hook={CQ_HOOKS[cq]} chapter={CQ_HOOKS[cq].chapter} /> : hookCh && HOOKS[hookCh] ? <HookIntro hook={HOOKS[hookCh]} chapter={hookCh} /> : null}
      </AbsoluteFill>
    );
  };

  /** Closing part: logo builds, channel name, follow button breathes. */
  const Cta: React.FC<{n?: number; ask?: string; sub?: string; subAt?: string}> = ({n = SEGS.length, ask, sub = 'Full chapter on YouTube', subAt = 'YouTube'}) => {
    const frame = useCurrentFrame();
    const a = segFrom(n);
    const follow = at('Follow', n);
    const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
    return (
      <Segment n={n}>
        <div style={{position: 'absolute', left: 80, top: 300, width: 880, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          {ask ? (
            <Pop at={a + 4}>
              <div style={{border: `4px solid ${AMBER}`, borderRadius: 36, padding: '34px 44px', backgroundColor: CARD, marginBottom: 50}}>
                <Big size={64}>{ask}</Big>
                <Big size={50} color={AMBER} style={{marginTop: 18}}>Tell me in the comments 👇</Big>
              </div>
            </Pop>
          ) : null}
          <Pop at={a}>
            <LogoMark size={ask ? 170 : 260} grow={prog(frame, a + 2, 45)} />
          </Pop>
          <Pop at={at(subAt, n)} style={{marginTop: ask ? 36 : 50}}>
            <Big size={76}>{CHANNEL}</Big>
            <Big size={60} color={DIM} style={{marginTop: 20}}>
              {sub}
            </Big>
          </Pop>
          <Pop at={follow} style={{marginTop: 60}}>
            <div style={{backgroundColor: AMBER, borderRadius: 999, padding: '18px 56px', transform: `scale(${breathe})`, boxShadow: `0 0 ${20 + 20 * (breathe - 1) * 25}px ${AMBER}66`}}>
              <Big size={72} color={INK}>
                Follow for more →
              </Big>
            </div>
          </Pop>
        </div>
      </Segment>
    );
  };

  return {FRAMES, at, end, segFrom, segTo, Segment, Shell, Cta};
};

// ---------- Timing-free pieces ----------
type From = 'up' | 'left' | 'right';
/** Pop-in with a spring: scale + fade, sliding from a direction. */
export const Pop: React.FC<{at: number; from?: From; style?: React.CSSProperties; children: React.ReactNode}> = ({at: a, from = 'up', style, children}) => {
  const frame = useCurrentFrame();
  const s = springAt(frame, a);
  const o = Math.min(1, prog(frame, a, 8));
  const d = 1 - s;
  const move = from === 'left' ? `translateX(${d * -120}px)` : from === 'right' ? `translateX(${d * 120}px)` : `translateY(${d * 40}px)`;
  return <div style={{...style, opacity: o, transform: `${move} scale(${0.82 + 0.18 * s})`}}>{children}</div>;
};

export const Big: React.FC<{size?: number; color?: string; font?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({size = 96, color = '#fff', font = HEAD, style, children}) => (
  <div style={{fontFamily: font, fontWeight: 800, fontSize: size, lineHeight: 1.08, color, ...style}}>{children}</div>
);

export const Mono: React.FC<{size?: number; color?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({size = 34, color = DIM, style, children}) => (
  <div style={{fontFamily: MONO, fontSize: size, fontWeight: 600, color, letterSpacing: 2, ...style}}>{children}</div>
);

/** Words that spring in one after another. */
export const Stagger: React.FC<{text: string; at: number; gap?: number; color?: (w: string) => string | undefined}> = ({text, at: a, gap = 3, color}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {text.split(' ').map((w, i) => {
        const s = springAt(frame, a + i * gap, 10);
        return (
          <span key={i} style={{display: 'inline-block', marginRight: '0.25em', opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 50}px)`, color: color?.(w)}}>
            {w}
          </span>
        );
      })}
    </>
  );
};

/** A bordered box whose content is clipped to it. */
export const Frame: React.FC<{label?: string; color: string; height: number; opacity?: number; glow?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({label, color, height, opacity = 1, glow = 0, style, children}) => (
  <div style={{border: `5px solid ${color}`, borderRadius: 28, padding: '22px 26px', height, boxSizing: 'border-box', overflow: 'hidden', opacity, boxShadow: `0 0 ${36 * glow}px ${color}66`, position: 'relative', ...style}}>
    {label ? <div style={{fontFamily: MONO, fontSize: 32, color, fontWeight: 600, marginBottom: 14}}>{label}</div> : null}
    {children}
  </div>
);

/** Short English cue that lands on the spoken word (sound-off support, not a subtitle). */
export const Step: React.FC<{from: number; until: number; tag: string; text: string; color: string}> = ({from, until, tag, text, color}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= until) return null;
  const p = prog(frame, from, 12);
  const bar = prog(frame, from, 10);
  const out = interpolate(frame, [until - 6, until], [1, 0], clamp);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, right: 0, opacity: out, display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{width: 14, height: 110 * bar, borderRadius: 7, backgroundColor: color, flexShrink: 0}} />
      <div style={{opacity: p, transform: `translateX(${(1 - p) * -40}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color, letterSpacing: 3}}>{tag}</div>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, color: '#fff', lineHeight: 1.1}}>{text}</div>
      </div>
    </div>
  );
};

/** Fixed-height area where cues and badges take turns. */
export const Slot: React.FC<{height: number; style?: React.CSSProperties; children: React.ReactNode}> = ({height, style, children}) => <div style={{position: 'relative', height, marginTop: 24, ...style}}>{children}</div>;

/** Solid pill badge with a little wiggle when it lands. */
export const Badge: React.FC<{at: number; color: string; size?: number; children: React.ReactNode}> = ({at: a, color, size = 66, children}) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={a}>
      <div style={{display: 'inline-block', backgroundColor: color, borderRadius: 22, padding: '10px 30px', transform: `rotate(${wiggle(frame, a + 4, 4)}deg)`}}>
        <Big size={size} color={INK}>
          {children}
        </Big>
      </div>
    </Pop>
  );
};

/** Rule-of-thumb card: question, nudging arrow + pick, small print. */
export const RuleCard: React.FC<{at: number; label: string; pick: string; color: string; who?: string; from?: From; pickSize?: number}> = ({at: a, label, pick, color, who, from = 'left', pickSize = 80}) => {
  const frame = useCurrentFrame();
  const nudge = frame >= a + 10 ? Math.max(0, Math.sin((frame - a) / 5)) * 14 : 0;
  return (
    <Pop at={a} from={from}>
      <div style={{borderLeft: `14px solid ${color}`, backgroundColor: CARD, borderRadius: 24, padding: '26px 34px', boxShadow: `0 0 ${36 * bump(frame, a + 6, 26)}px ${color}55`}}>
        <Big size={58}>{label}</Big>
        <Big size={pickSize} color={color} style={{marginTop: 6}}>
          <span style={{display: 'inline-block', transform: `translateX(${nudge}px)`, marginRight: 22}}>→</span>
          {pick}
        </Big>
        {who ? <div style={{fontFamily: MONO, fontSize: 32, color: DIM, marginTop: 8, opacity: prog(frame, a + 14)}}>{who}</div> : null}
      </div>
    </Pop>
  );
};

/** Rule-of-thumb heading with an underline that draws in. */
export const RuleHead: React.FC<{at: number; text?: string}> = ({at: a, text = 'RULE OF THUMB'}) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={a}>
      <Mono size={40} color={GREEN}>
        {text}
      </Mono>
      <div style={{height: 6, width: 320 * prog(frame, a + 4, 18), backgroundColor: GREEN, borderRadius: 3, marginTop: 10}} />
    </Pop>
  );
};

/** Animated integer counter. */
export const Count: React.FC<{from?: number; to: number; at: number; len?: number; suffix?: string; style?: React.CSSProperties}> = ({from = 0, to, at: a, len = 30, suffix = '', style}) => {
  const frame = useCurrentFrame();
  const v = Math.round(interpolate(frame, [a, a + len], [from, to], clamp));
  return <span style={style}>{v.toLocaleString('en-IN') + suffix}</span>;
};
