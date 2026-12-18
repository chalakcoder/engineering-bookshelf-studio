// Instagram feed (1080×1350) and story (1080×1920) still kit, in the channel's brand.
import React from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import {loadFont as loadDeva} from '@remotion/google-fonts/Mukta';
import {LogoMark} from '../brand';
import {BODY, C, HEAD, MONO} from '../common';

const DEVA = loadDeva('normal', {weights: ['500', '700', '800'], subsets: ['devanagari', 'latin']}).fontFamily;
export const FH = `${HEAD}, ${DEVA}`;
export const FB = `${BODY}, ${DEVA}`;
export const FM = MONO;
export const INK = '#11141C';
export const AMBER = '#FFB938';
export const SKY = '#8FA8FF';
export const PALE = '#E9ECF5';
export const W = 1080;
export const H = 1350;
export const SH = 1920;
export {C};

const DarkCtx = React.createContext(false);
export const useDark = () => React.useContext(DarkCtx);

const Dots: React.FC<{dark: boolean}> = ({dark}) => (
  <AbsoluteFill
    style={{
      backgroundImage: `radial-gradient(${dark ? 'rgba(255,255,255,0.07)' : 'rgba(21,24,33,0.07)'} 1.6px, transparent 1.6px)`,
      backgroundSize: '44px 44px',
    }}
  />
);

export const Chip: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({children, color = C.blue, style}) => (
  <div
    style={{
      display: 'inline-block',
      fontFamily: FM,
      fontWeight: 600,
      fontSize: 28,
      letterSpacing: 2,
      color: '#fff',
      backgroundColor: color,
      padding: '8px 20px',
      borderRadius: 12,
      ...style,
    }}
  >
    {children}
  </div>
);


/** Scales slide content up (or slightly down) so it fills the content box; Spacers then share what's left. */
const Fit: React.FC<{w: number; h: number; children: React.ReactNode}> = ({w, h, children}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [handle] = React.useState(() => delayRender('fit'));
  React.useLayoutEffect(() => {
    const el = ref.current!;
    const fits = (z: number) => {
      el.style.zoom = String(z);
      el.style.width = `${w / z}px`;
      el.style.height = 'auto';
      if (el.getBoundingClientRect().height > h * 0.95) return false;
      for (const c of Array.from(el.querySelectorAll<HTMLElement>('*'))) {
        if (c.scrollWidth > c.clientWidth + 2 && c.clientWidth > 0) return false;
      }
      return true;
    };
    const run = () => {
      let z = 1.4;
      while (z > 0.6 && !fits(z)) z -= 0.02;
      el.style.height = `${h / z}px`;
    };
    document.fonts.ready
      .then(() => new Promise((r) => setTimeout(r, 400)))
      .then(() => document.fonts.ready)
      .then(() => {
        run();
        continueRender(handle);
      });
  }, [handle, h, w]);
  return (
    <div ref={ref} style={{display: 'flex', flexDirection: 'column', width: w}}>
      {children}
    </div>
  );
};

/** One feed slide (or story with `story`). `n`/`of` print the page count and a swipe hint. */
export const Slide: React.FC<{
  dark?: boolean;
  chip?: React.ReactNode;
  chipColor?: string;
  n?: number;
  of?: number;
  story?: boolean;
  children: React.ReactNode;
  pad?: number;
}> = ({dark = false, chip, chipColor, n, of, story = false, children, pad = 72}) => {
  const fg = dark ? '#C8CCD8' : C.muted;
  return (
    <DarkCtx.Provider value={dark}>
      <AbsoluteFill style={{backgroundColor: dark ? INK : C.bg, fontFamily: FB, color: dark ? '#fff' : C.ink}}>
        <Dots dark={dark} />
        <div style={{position: 'absolute', left: pad, right: pad, top: story ? 150 : 64, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          {chip ? <Chip color={chipColor}>{chip}</Chip> : <div />}
          {n && of ? <div style={{fontFamily: FM, fontSize: 28, color: fg, fontWeight: 600}}>{n}/{of}</div> : null}
        </div>
        <div
          style={{
            position: 'absolute',
            left: pad,
            right: pad,
            top: story ? 270 : 160,
            bottom: story ? 300 : 130,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {story ? children : <Fit w={W - 2 * pad} h={H - 160 - 130}>{children}</Fit>}
        </div>
        <div style={{position: 'absolute', left: pad, right: pad, bottom: story ? 170 : 46, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <LogoMark size={52} bg={!dark} />
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 28, color: fg}}>@engineeringbookshelf</div>
          </div>
          {n && of && n < of ? <div style={{fontFamily: FH, fontWeight: 700, fontSize: 30, color: dark ? AMBER : C.blue}}>swipe →</div> : null}
        </div>
      </AbsoluteFill>
    </DarkCtx.Provider>
  );
};

export const Hd: React.FC<{size?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({size = 72, children, style}) => (
  <div style={{fontFamily: FH, fontWeight: 700, fontSize: size, lineHeight: 1.12, letterSpacing: -size * 0.015, ...style}}>{children}</div>
);

/** Highlighted words: amber on dark slides, blue on light. */
export const Ac: React.FC<{children: React.ReactNode; c?: string}> = ({children, c}) => {
  const dark = useDark();
  return <span style={{color: c ?? (dark ? AMBER : C.blue)}}>{children}</span>;
};

export const P: React.FC<{size?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({size = 38, children, style}) => {
  const dark = useDark();
  return <div style={{fontSize: size, lineHeight: 1.4, color: dark ? '#C8CCD8' : C.muted, ...style}}>{children}</div>;
};

export const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties; tone?: 'white' | 'good' | 'bad' | 'blue' | 'amber' | 'ink'}> = ({
  children,
  style,
  tone = 'white',
}) => {
  const t = {
    white: [C.card, C.line, C.ink],
    good: [C.goodSoft, '#A9DCC0', C.ink],
    bad: [C.badSoft, '#F2B8B3', C.ink],
    blue: [C.blueSoft, '#B9C8F4', C.ink],
    amber: [C.amberSoft, '#EFD29A', C.ink],
    ink: ['#1C2130', '#2E3547', '#fff'],
  }[tone];
  return (
    <div style={{backgroundColor: t[0], border: `3px solid ${t[1]}`, color: t[2], borderRadius: 28, padding: '30px 36px', ...style}}>{children}</div>
  );
};

/** Label + text row, e.g. "MYTH" / "FACT". */
export const Tag: React.FC<{color: string; children: React.ReactNode; style?: React.CSSProperties}> = ({color, children, style}) => (
  <span style={{display: 'inline-block', fontFamily: FM, fontWeight: 600, fontSize: 26, letterSpacing: 2, color: '#fff', backgroundColor: color, padding: '4px 14px', borderRadius: 10, ...style}}>
    {children}
  </span>
);

export const Code: React.FC<{children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({children, size = 30, style}) => (
  <div
    style={{
      fontFamily: FM,
      fontWeight: 500,
      fontSize: size,
      lineHeight: 1.55,
      backgroundColor: INK,
      color: PALE,
      borderRadius: 22,
      padding: '26px 32px',
      whiteSpace: 'pre',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Down: React.FC<{color?: string; label?: string}> = ({color = C.muted, label}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, margin: '10px 0 10px 40px'}}>
    <svg width={40} height={54} viewBox="0 0 40 54">
      <path d="M20 2 V44 M6 32 L20 48 L34 32" stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    {label ? <div style={{fontSize: 30, color, fontWeight: 600}}>{label}</div> : null}
  </div>
);

/** Numbered step row. */
export const Step: React.FC<{n: number | string; title: React.ReactNode; children?: React.ReactNode; color?: string; active?: boolean}> = ({
  n,
  title,
  children,
  color = C.blue,
  active = true,
}) => (
  <div style={{display: 'flex', gap: 26, alignItems: 'flex-start', opacity: active ? 1 : 0.35}}>
    <div
      style={{
        flex: '0 0 72px',
        height: 72,
        borderRadius: 36,
        backgroundColor: color,
        color: '#fff',
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: 38,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {n}
    </div>
    <div style={{flex: 1}}>
      <div style={{fontFamily: FH, fontWeight: 700, fontSize: 42, lineHeight: 1.2}}>{title}</div>
      {children ? <div style={{fontSize: 32, lineHeight: 1.4, color: C.muted, marginTop: 6}}>{children}</div> : null}
    </div>
  </div>
);

/** Quiz option. */
export const Opt: React.FC<{k: string; children: React.ReactNode; story?: boolean}> = ({k, children, story}) => (
  <div style={{display: 'flex', gap: 24, alignItems: 'center', backgroundColor: '#1C2130', border: '3px solid #2E3547', borderRadius: 24, padding: story ? '28px 30px' : '22px 28px'}}>
    <div style={{flex: '0 0 64px', height: 64, borderRadius: 16, backgroundColor: AMBER, color: INK, fontFamily: HEAD, fontWeight: 700, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {k}
    </div>
    <div style={{fontFamily: FB, fontSize: 36, lineHeight: 1.3, color: '#fff', fontWeight: 600}}>{children}</div>
  </div>
);

/** Horizontal pipeline with one highlighted stage (LSM write path). */
export const Pipeline: React.FC<{stages: string[]; at: number; sub?: string[]}> = ({stages, at, sub}) => (
  <div style={{display: 'flex', alignItems: 'stretch', gap: 10}}>
    {stages.map((s, i) => (
      <React.Fragment key={s}>
        <div
          style={{
            flex: 1,
            borderRadius: 20,
            padding: '18px 8px',
            textAlign: 'center',
            backgroundColor: i === at ? C.blue : i < at ? C.blueSoft : C.card,
            color: i === at ? '#fff' : i < at ? C.blue : C.muted,
            border: `3px solid ${i === at ? C.blue : i < at ? '#B9C8F4' : C.line}`,
          }}
        >
          <div style={{fontFamily: FH, fontWeight: 700, fontSize: 28, lineHeight: 1.15}}>{s}</div>
          {sub ? <div style={{fontFamily: FM, fontSize: 20, marginTop: 6, opacity: 0.85}}>{sub[i]}</div> : null}
        </div>
        {i < stages.length - 1 ? <div style={{alignSelf: 'center', fontSize: 34, color: C.muted, fontWeight: 700}}>→</div> : null}
      </React.Fragment>
    ))}
  </div>
);

export const Spacer: React.FC<{h?: number}> = ({h}) => (h ? <div style={{height: h}} /> : <div style={{flex: 1}} />);

/** Closing slide: where to watch + save prompt. */
export const Cta: React.FC<{n: number; of: number; kicker: React.ReactNode; title: React.ReactNode; when?: React.ReactNode}> = ({n, of, kicker, title, when}) => (
  <Slide dark n={n} of={of}>
    <Spacer />
    <P size={36} style={{color: SKY, fontFamily: FM, fontWeight: 600, letterSpacing: 1}}>{kicker}</P>
    <Hd size={74} style={{marginTop: 18}}>{title}</Hd>
    {when ? <Hd size={46} style={{marginTop: 26, color: AMBER}}>{when}</Hd> : null}
    <Spacer h={70} />
    <div style={{display: 'flex', gap: 22}}>
      <Box tone="ink" style={{flex: 1, textAlign: 'center'}}>
        <div style={{fontSize: 56}}>🔖</div>
        <div style={{fontFamily: FH, fontWeight: 700, fontSize: 34, marginTop: 8}}>Save it</div>
        <div style={{fontSize: 26, color: '#C8CCD8', marginTop: 4}}>for revision</div>
      </Box>
      <Box tone="ink" style={{flex: 1, textAlign: 'center'}}>
        <div style={{fontSize: 56}}>▶️</div>
        <div style={{fontFamily: FH, fontWeight: 700, fontSize: 34, marginTop: 8}}>Full video</div>
        <div style={{fontSize: 26, color: '#C8CCD8', marginTop: 4}}>YouTube · link in bio</div>
      </Box>
    </div>
    <Spacer />
    <P size={24} style={{color: '#8A90A2'}}>Based on Designing Data-Intensive Applications, 2nd ed. (Kleppmann &amp; Riccomini, O’Reilly)</P>
  </Slide>
);
