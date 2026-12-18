import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-cq-gdoc-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, DIM, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · DDIA Ch6 · Two people, same Google Doc line: conflicts and operational transformation (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REELCQ_GDOC_FRAMES = R.FRAMES;

const DOC_INK = '#1D2230';

// ---------- Monospace character row with positions underneath ----------
type Ch = {c: string; pop?: number; color?: string; bg?: string};
const CharRow: React.FC<{chars: Ch[]; cw?: number; size?: number; idx?: boolean; slots?: number; mark?: number[]; markColor?: string; color?: string; dx?: number}> = ({
  chars,
  cw = 66,
  size = 60,
  idx = true,
  slots = 0,
  mark = [],
  markColor = AMBER,
  color = PALE,
  dx = 0,
}) => {
  const frame = useCurrentFrame();
  const cells = [...chars, ...Array.from({length: slots}, () => null as Ch | null)];
  return (
    <div style={{display: 'flex', transform: `translateX(${dx}px)`}}>
      {cells.map((ch, i) => {
        const s = ch?.pop !== undefined ? springAt(frame, ch.pop, 10) : 1;
        const marked = mark.includes(i);
        return (
          <div key={i} style={{width: cw, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div
              style={{
                width: cw - 6,
                height: size * 1.35,
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: ch?.bg ?? (ch ? 'rgba(255,255,255,0.06)' : 'transparent'),
                border: ch ? (marked ? `4px solid ${markColor}` : '4px solid transparent') : `4px dashed ${marked ? markColor : LINE}`,
                boxSizing: 'border-box',
                opacity: ch ? Math.min(1, s * 1.4) : 1,
                transform: `scale(${ch ? 0.4 + 0.6 * s : 1}) translateY(${(1 - s) * -30}px)`,
              }}
            >
              <span style={{fontFamily: MONO, fontWeight: 600, fontSize: ch?.c === ' ' ? size * 0.55 : size, color: ch?.c === ' ' ? DIM : ch?.color ?? color}}>{ch ? (ch.c === ' ' ? '␣' : ch.c) : ''}</span>
            </div>
            {idx ? (
              <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 600, color: marked ? markColor : DIM, marginTop: 6}}>{i}</div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
const chars = (s: string, extra: Partial<Ch> = {}): Ch[] => s.split('').map((c) => ({c, ...extra}));

/** Little name flag for a cursor. */
const Flag: React.FC<{name: string; color: string; size?: number}> = ({name, color, size = 26}) => (
  <div style={{backgroundColor: color, color: INK, fontFamily: MONO, fontWeight: 600, fontSize: size, padding: '2px 12px', borderRadius: 8, whiteSpace: 'nowrap'}}>{name}</div>
);

/** Inline zero-width text cursor with a name flag above it. */
const Caret: React.FC<{name: string; color: string; o: number; h?: number}> = ({name, color, o, h = 56}) => {
  const frame = useCurrentFrame();
  const blink = Math.floor(frame / 12) % 2 === 0 ? 1 : 0.35;
  return (
    <span style={{position: 'relative', display: 'inline-block', width: 0, height: h, verticalAlign: 'middle', opacity: o}}>
      <span style={{position: 'absolute', left: -2, top: 0, width: 5, height: h, backgroundColor: color, opacity: blink}} />
      <span style={{position: 'absolute', left: -2, top: -42}}>
        <Flag name={name} color={color} />
      </span>
    </span>
  );
};

// ---------- 1. Hook: two cursors, one line ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const you = at('आप');
  const riya = at('दोस्त');
  const typing = at('दोनों');
  const breaks = at('टूटता');
  const lost = at('गायब');
  const how = at('कैसे');
  const RIYA_T = 'Our ';
  const BASE = 'project plan';
  const YOU_T = ' for Friday';
  const nR = Math.max(0, Math.min(RIYA_T.length, Math.floor((frame - typing) / 7)));
  const nY = Math.max(0, Math.min(YOU_T.length, Math.floor((frame - typing - 3) / 5)));
  const ok = prog(frame, breaks, 12);
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Pop at={at('College')}>
          <div style={{backgroundColor: '#F7F8FB', borderRadius: 28, padding: '28px 36px', height: 560, boxSizing: 'border-box', boxShadow: `0 0 ${60 * ok}px ${GREEN}66, 0 20px 60px rgba(0,0,0,0.5)`, overflow: 'hidden', border: `5px solid ${ok > 0 ? GREEN : '#F7F8FB'}`}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <div style={{width: 46, height: 58, borderRadius: 6, backgroundColor: BLUE, position: 'relative'}}>
                  {[0, 1, 2].map((i) => (
                    <div key={i} style={{position: 'absolute', left: 10, right: 10, top: 16 + i * 11, height: 5, backgroundColor: '#fff', borderRadius: 2}} />
                  ))}
                </div>
                <Big size={46} color={DOC_INK}>
                  College project
                </Big>
              </div>
              <div style={{display: 'flex', gap: 8}}>
                <Pop at={you}>
                  <div style={{width: 54, height: 54, borderRadius: 27, backgroundColor: BLUE, color: INK, fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Y</div>
                </Pop>
                <Pop at={riya}>
                  <div style={{width: 54, height: 54, borderRadius: 27, backgroundColor: GREEN, color: INK, fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>R</div>
                </Pop>
              </div>
            </div>
            <div style={{fontFamily: MONO, fontSize: 24, color: '#7A8194', marginTop: 8, marginLeft: 64}}>shared doc · 2 editing</div>
            <div style={{height: 3, backgroundColor: '#E1E4EC', margin: '20px 0 26px'}} />
            {[0.92, 0.7].map((w, i) => (
              <div key={i} style={{height: 20, width: `${w * 100}%`, backgroundColor: '#E1E4EC', borderRadius: 10, marginBottom: 22}} />
            ))}
            {/* the shared line */}
            <div style={{marginTop: 50, backgroundColor: `rgba(127,155,255,${0.12 * prog(frame, at('line'), 10)})`, borderRadius: 12, padding: '10px 10px', fontFamily: MONO, fontWeight: 600, fontSize: 44, color: DOC_INK, whiteSpace: 'pre', height: 76, boxSizing: 'border-box', display: 'flex', alignItems: 'center'}}>
              <span style={{color: "#1E9E62", whiteSpace: "pre"}}>{RIYA_T.slice(0, nR)}</span>
              <Caret name="Riya" color={GREEN} o={prog(frame, riya, 8)} />
              <span style={{whiteSpace: "pre"}}>{BASE}</span>
              <span style={{color: "#3F5FD6", whiteSpace: "pre"}}>{YOU_T.slice(0, nY)}</span>
              <Caret name="You" color={BLUE} o={prog(frame, you, 8)} />
            </div>
            {[0.85, 0.95, 0.55].map((w, i) => (
              <div key={i} style={{height: 20, width: `${w * 100}%`, backgroundColor: '#E1E4EC', borderRadius: 10, marginTop: i === 0 ? 40 : 22}} />
            ))}
          </div>
        </Pop>
        <div style={{display: 'flex', gap: 20, marginTop: 26, height: 80}}>
          <Badge at={at('second')} color={AMBER} size={44}>
            ⏱ Same line, same second
          </Badge>
        </div>
        <div style={{marginTop: 30}}>
          <Big size={74}>
            <Stagger text="Nothing breaks." at={breaks} color={(w) => (w === 'breaks.' ? GREEN : undefined)} />
          </Big>
          <Big size={74} style={{marginTop: 10}}>
            <Stagger text="Nothing is lost." at={lost} color={(w) => (w === 'lost.' ? GREEN : undefined)} />
          </Big>
          <Pop at={how} style={{marginTop: 14}}>
            <Big size={110} color={AMBER} style={{transform: `rotate(${wiggle(frame, how + 6, 5)}deg)`, display: 'inline-block'}}>
              How?
            </Big>
          </Pop>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. Everyone has a copy ----------
const Browser: React.FC<{name: string; color: string; glow?: number; children: React.ReactNode}> = ({name, color, glow = 0, children}) => (
  <div style={{width: 410, height: 330, borderRadius: 24, border: `5px solid ${color}`, backgroundColor: CARD, overflow: 'hidden', boxShadow: `0 0 ${50 * glow}px ${color}88`, boxSizing: 'border-box'}}>
    <div style={{height: 56, backgroundColor: '#252B3B', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px'}}>
      {[RED, AMBER, GREEN].map((c) => (
        <div key={c} style={{width: 16, height: 16, borderRadius: 8, backgroundColor: c, opacity: 0.8}} />
      ))}
      <div style={{flex: 1}} />
      <Flag name={name} color={color} size={28} />
    </div>
    <div style={{margin: 22, backgroundColor: '#F7F8FB', borderRadius: 14, height: 200, padding: '20px 22px', boxSizing: 'border-box'}}>
      <div style={{height: 14, width: '70%', backgroundColor: '#E1E4EC', borderRadius: 7, marginBottom: 26}} />
      {children}
    </div>
  </div>
);

const Copies: React.FC = () => {
  const frame = useCurrentFrame();
  const browser = at('browser', 2);
  const copy = at('copy', 2);
  const type = at('टाइप', 2);
  const instant = at('तुरंत', 2);
  const server = at('server', 2);
  const wait = at('इंतज़ार', 2);
  const lag = at('lag', 2);
  const bang = type + 8;
  const s = springAt(frame, bang, 9);
  // a packet crawls slowly towards the server after the local edit
  const pkt = interpolate(frame, [wait, segTo(2)], [0, 1], clamp);
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="Everyone has a copy" at={browser} color={(w) => (w === 'copy' ? AMBER : undefined)} />
        </Big>
        <div style={{position: 'relative', height: 640, marginTop: 30}}>
          {/* server */}
          <Pop at={browser + 6} style={{position: 'absolute', left: 300, top: 0}}>
            <div style={{width: 280, height: 120, borderRadius: 22, border: `5px solid ${frame >= server ? AMBER : LINE}`, backgroundColor: CARD, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, boxShadow: `0 0 ${40 * bump(frame, server, 24)}px ${AMBER}88`, boxSizing: 'border-box'}}>
              <span style={{fontSize: 50}}>🗄</span>
              <Big size={44} color={frame >= server ? AMBER : DIM}>
                Server
              </Big>
            </div>
          </Pop>
          {/* dotted sync lines */}
          <svg width={880} height={640} style={{position: 'absolute', left: 0, top: 0, opacity: prog(frame, copy, 12)}}>
            <path d="M 205 290 L 360 120" stroke={BLUE} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" strokeDashoffset={-frame * 0.6} fill="none" />
            <path d="M 675 290 L 520 120" stroke={GREEN} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" strokeDashoffset={-frame * 0.6} fill="none" />
            {frame >= wait ? <circle cx={205 + (360 - 205) * pkt} cy={290 + (120 - 290) * pkt} r={13} fill={AMBER} /> : null}
          </svg>
          <Pop at={copy} from="left" style={{position: 'absolute', left: 0, top: 290}}>
            <Browser name="You" color={BLUE} glow={bump(frame, bang, 22)}>
              <div style={{display: 'flex', alignItems: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 64, color: DOC_INK}}>
                Hello
                <span style={{display: 'inline-block', color: '#3F5FD6', opacity: Math.min(1, s * 1.5), transform: `scale(${0.3 + 0.7 * s})`}}>!</span>
                <span style={{display: 'inline-block', width: 5, height: 64, backgroundColor: BLUE, marginLeft: 4}} />
              </div>
            </Browser>
          </Pop>
          <Pop at={copy + 4} from="right" style={{position: 'absolute', left: 470, top: 290}}>
            <Browser name="Riya" color={GREEN}>
              <div style={{display: 'flex', alignItems: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 64, color: DOC_INK}}>Hello</div>
            </Browser>
          </Pop>
          {/* keycap */}
          <Pop at={type} style={{position: 'absolute', left: 300, top: 220}}>
            <div style={{width: 84, height: 84, borderRadius: 16, backgroundColor: PALE, border: `5px solid ${BLUE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${8 * bump(frame, bang - 4, 10)}px)`, boxShadow: '0 8px 0 #9AA3BD'}}>
              <Big size={54} color={INK} font={MONO}>
                !
              </Big>
            </div>
          </Pop>
          <div style={{position: 'absolute', left: 0, top: 630, width: 880, display: 'flex', justifyContent: 'space-between'}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: -20}}>
          <Pop at={at('अपनी', 2)} style={{width: 410, textAlign: 'center'}}>
            <Mono color={BLUE}>YOUR COPY</Mono>
          </Pop>
          <Pop at={at('अपनी', 2) + 4} style={{width: 410, textAlign: 'center'}}>
            <Mono color={GREEN}>RIYA'S COPY</Mono>
          </Pop>
        </div>
        <Slot height={140} style={{marginTop: 40}}>
          <Step from={instant} until={server} tag="APPLIED LOCALLY" text="Instantly, on your screen" color={BLUE} />
          <Step from={server} until={lag} tag="NO WAITING" text="Server syncs in the background" color={AMBER} />
          <div style={{position: 'absolute', left: 0, top: 10}}>
            <Badge at={lag} color={GREEN} size={60}>
              ⚡ Typing never lags
            </Badge>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. The conflict ----------
const RowCard: React.FC<{color: string; who: string; op?: React.ReactNode; opAt?: number; glow?: number; shake?: number; children: React.ReactNode}> = ({color, who, op, opAt = 0, glow = 0, shake = 0, children}) => (
  <div style={{borderLeft: `14px solid ${color}`, backgroundColor: CARD, borderRadius: 24, padding: '16px 26px 14px', boxShadow: `0 0 ${50 * glow}px ${color}77`, transform: `translateX(${shake}px)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 20, height: 46, marginBottom: 8}}>
      <Mono size={32} color={color}>
        {who}
      </Mono>
      {op ? (
        <Pop at={opAt} from="left">
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: PALE, backgroundColor: '#252B3B', borderRadius: 10, padding: '4px 14px', whiteSpace: 'nowrap'}}>{op}</div>
        </Pop>
      ) : null}
    </div>
    {children}
  </div>
);

const Conflict: React.FC = () => {
  const frame = useCurrentFrame();
  const hello = at('Hello', 3);
  const excl = at('exclamation', 3);
  const pos = at('position', 3);
  const riya = at('शुरुआत', 3);
  const hi = at('Hi', 3);
  const theirs = at('उसकी', 3);
  const lands = at('लगे', 3);
  const jam = at('घुस', 3);
  const broken = at('बिगड़', 3);
  const youChars: Ch[] = [...chars('Hello'), ...(frame >= excl + 10 ? [{c: '!', pop: excl + 10, color: BLUE}] : [])];
  const riyaChars: Ch[] = [...(frame >= hi ? chars('Hi ').map((c, i) => ({...c, pop: hi + i * 3, color: GREEN})) : []), ...chars('Hello')];
  const naive: Ch[] = frame >= jam ? [...chars('Hi He'), {c: '!', pop: jam, color: RED, bg: 'rgba(255,138,128,0.2)'}, ...chars('llo')] : chars('Hi Hello');
  const shake = wiggle(frame, jam + 6, 14, 26);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
          <Big size={80}>
            The <span style={{color: RED}}>conflict</span>
          </Big>
          <Pop at={hello}>
            <Mono size={30}>START: "Hello"</Mono>
          </Pop>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 26}}>
          <Pop at={hello}>
            <RowCard color={BLUE} who="YOU" op="insert '!' at 5" opAt={pos} glow={bump(frame, excl + 10, 22)}>
              <CharRow chars={youChars} slots={frame >= excl + 10 ? 0 : 1} mark={frame >= pos ? [5] : []} markColor={BLUE} />
            </RowCard>
          </Pop>
          <Pop at={riya - 4}>
            <RowCard color={GREEN} who="RIYA" op="insert 'Hi ' at 0" opAt={riya} glow={bump(frame, hi, 22)}>
              <CharRow chars={riyaChars} />
            </RowCard>
          </Pop>
          <Pop at={theirs}>
            <RowCard color={frame >= jam ? RED : AMBER} who="NAIVE:" op="your op on Riya's copy" opAt={theirs + 4} glow={bump(frame, jam, 30)} shake={shake}>
              <div style={{position: 'relative'}}>
                <CharRow chars={naive} mark={frame >= lands && frame < jam ? [5] : frame >= jam ? [5] : []} markColor={frame >= jam ? RED : AMBER} />
                {frame >= lands && frame < jam + 4 ? (
                  <div style={{position: 'absolute', left: 5 * 66 + 33 - 22, top: -46, fontSize: 40, color: AMBER, opacity: prog(frame, lands, 6), transform: `translateY(${6 * Math.sin(frame / 3)}px)`}}>▼</div>
                ) : null}
              </div>
            </RowCard>
          </Pop>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 36, height: 100}}>
          <Badge at={broken} color={RED} size={58}>
            ✗ "Hi He!llo"
          </Badge>
          <Pop at={broken + 6}>
            <Big size={52} color={RED}>
              Text broken!
            </Big>
          </Pop>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 4. Transform the edit ----------
const Transform: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const direct = at('सीधे', 4);
  const tf = at('transform', 4);
  const three = at('तीन', 4);
  const chars3 = at('characters', 4);
  const shift = at('खिसककर', 4);
  const eight = at('आठ', 4);
  const both = at('दोनों', 4);
  const ot = at('operational', 4);
  const move = interpolate(frame, [shift, eight + 6], [0, 1], clamp);
  const idx = 5 + 3 * move;
  const placed = eight + 12;
  const num = Math.round(idx);
  const CW = 66;
  const riyaRow: Ch[] = [...chars('Hi ', {bg: frame >= three ? 'rgba(95,211,154,0.22)' : undefined, color: GREEN}), ...chars('Hello'), ...(frame >= placed ? [{c: '!', pop: placed, color: GREEN}] : [])];
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Pop at={a}>
          <Mono color={GREEN}>THE FIX</Mono>
        </Pop>
        <Big size={80} style={{marginTop: 4, height: 90}}>
          {frame < tf ? (
            <Pop at={direct}>
              <span>
                Don't apply it <span style={{color: RED}}>as-is</span>
              </span>
            </Pop>
          ) : (
            <Stagger text="Transform the edit" at={tf} color={(w) => (w === 'Transform' ? GREEN : undefined)} />
          )}
        </Big>
        {/* the operation being rewritten */}
        <Pop at={at('बदलाव', 4)} style={{marginTop: 24}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, backgroundColor: CARD, borderRadius: 24, padding: '16px 28px', borderLeft: `14px solid ${BLUE}`}}>
            <Big size={50} font={MONO} color={PALE}>
              insert '!' at
            </Big>
            <div style={{minWidth: 84, height: 84, borderRadius: 16, backgroundColor: frame >= eight ? GREEN : AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.25 * bump(frame, eight, 14)})`}}>
              <Big size={60} font={MONO} color={INK}>
                {num}
              </Big>
            </div>
            <Pop at={three}>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <Big size={52} color={GREEN}>
                  +3
                </Big>
                <div style={{fontFamily: MONO, fontSize: 26, color: DIM, whiteSpace: 'nowrap', opacity: prog(frame, chars3, 10)}}>'Hi ' came first</div>
              </div>
            </Pop>
          </div>
        </Pop>
        {/* Riya's copy with a moving insert marker */}
        <Pop at={three - 6} style={{marginTop: 30}}>
          <div style={{backgroundColor: CARD, borderRadius: 24, padding: '14px 26px', borderLeft: `14px solid ${GREEN}`}}>
            <Mono size={30} color={GREEN}>
              ON RIYA'S COPY
            </Mono>
            <div style={{position: 'relative', marginTop: 54}}>
              <div style={{position: 'absolute', left: idx * CW + CW / 2 - 20, top: -50, fontSize: 40, color: frame >= eight ? GREEN : AMBER, opacity: prog(frame, three, 8)}}>▼</div>
              <CharRow chars={riyaRow} cw={CW} slots={frame >= placed ? 0 : 1} mark={frame >= eight ? [8] : [5]} markColor={frame >= eight ? GREEN : AMBER} />
            </div>
          </div>
        </Pop>
        {/* both copies agree */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 30}}>
          {[
            {who: 'YOU', color: BLUE, d: 0},
            {who: 'RIYA', color: GREEN, d: 6},
          ].map(({who, color, d}) => (
            <Pop key={who} at={both + d} from="left">
              <div style={{display: 'flex', alignItems: 'center', backgroundColor: CARD, borderRadius: 20, padding: '10px 22px', border: `4px solid ${GREEN}`, boxShadow: `0 0 ${36 * bump(frame, at('Hello!', 4), 24)}px ${GREEN}66`}}>
                <Mono size={30} color={color} style={{width: 120}}>
                  {who}
                </Mono>
                <CharRow chars={chars('Hi Hello!')} cw={54} size={46} idx={false} />
                <Big size={60} color={GREEN} style={{marginLeft: 20}}>
                  ✓
                </Big>
              </div>
            </Pop>
          ))}
        </div>
        <div style={{marginTop: 30}}>
          <Badge at={ot} color={GREEN} size={56}>
            Operational transformation
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. Why not last write wins? ----------
const EditLine: React.FC<{who: string; color: string; text: string; time: string; o?: number; strike?: number; tag?: React.ReactNode}> = ({who, color, text, time, o = 1, strike = 0, tag}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 76, opacity: o}}>
    <Flag name={who} color={color} size={28} />
    <div style={{position: 'relative'}}>
      <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 48, color: PALE, whiteSpace: 'nowrap'}}>{text}</span>
      <div style={{position: 'absolute', left: -6, top: '50%', height: 7, borderRadius: 4, backgroundColor: RED, width: `${strike * 110}%`}} />
    </div>
    <div style={{fontFamily: MONO, fontSize: 26, color: DIM}}>{time}</div>
    {tag}
  </div>
);

const LastWrite: React.FC = () => {
  const frame = useCurrentFrame();
  const lww = at('last', 5);
  const later = at('बाद', 5);
  const wins = at('जीतेगा', 5);
  const silent = at('चुपचाप', 5);
  const gone = at('गायब', 5);
  const collab = at('collaborative', 5);
  const crdt = at('CRDTs', 5);
  const keep = at('बचाते', 5);
  const strike = prog(frame, gone, 12);
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={76}>
          Why not <span style={{color: AMBER}}>“last write wins”</span>?
        </Big>
        <Pop at={lww} style={{marginTop: 30}}>
          <div style={{borderRadius: 26, border: `5px solid ${frame >= gone ? RED : AMBER}`, backgroundColor: CARD, padding: '20px 28px', boxShadow: `0 0 ${50 * bump(frame, gone, 30)}px ${RED}88`}}>
            <Mono size={32} color={frame >= gone ? RED : AMBER}>
              LAST WRITE WINS
            </Mono>
            <div style={{marginTop: 10}}>
              <EditLine who="You" color={BLUE} text="Hello!" time="10:00:01" o={1 - 0.55 * strike} strike={strike} />
              <EditLine
                who="Riya"
                color={GREEN}
                text="Hi Hello"
                time="10:00:02"
                tag={
                  <Pop at={later}>
                    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: INK, backgroundColor: AMBER, borderRadius: 10, padding: '4px 12px', whiteSpace: 'nowrap'}}>LATER</div>
                  </Pop>
                }
              />
            </div>
            <div style={{height: 3, backgroundColor: LINE, margin: '14px 0'}} />
            <Pop at={wins}>
              <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
                <Mono size={30}>RESULT</Mono>
                <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 52, color: PALE}}>Hi Hello</span>
                <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 52, color: RED, opacity: 1 - strike, textDecoration: 'line-through'}}>!</span>
              </div>
            </Pop>
            <div style={{height: 70, marginTop: 10}}>
              <Pop at={silent}>
                <div style={{transform: `rotate(${wiggle(frame, gone, 3)}deg)`, transformOrigin: 'left'}}>
                  <Big size={50} color={RED}>
                    ✗ Your “!” silently lost
                  </Big>
                </div>
              </Pop>
            </div>
          </div>
        </Pop>
        <Pop at={collab} from="right" style={{marginTop: 30}}>
          <div style={{borderRadius: 26, border: `5px solid ${GREEN}`, backgroundColor: CARD, padding: '20px 28px', boxShadow: `0 0 ${50 * bump(frame, keep, 30)}px ${GREEN}88`}}>
            <Mono size={32} color={GREEN}>
              COLLABORATIVE APPS
            </Mono>
            <Big size={64} style={{marginTop: 8}}>
              OT{' '}
              <span style={{opacity: prog(frame, crdt, 8), color: GREEN}}>/ CRDTs</span>
            </Big>
            <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 14, height: 70}}>
              <Pop at={keep}>
                <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 52, color: PALE}}>
                  <span style={{color: GREEN}}>Hi </span>Hello<span style={{color: BLUE}}>!</span>
                </span>
              </Pop>
              <Pop at={keep + 6}>
                <Big size={46} color={GREEN}>
                  ✓ keeps both edits
                </Big>
              </Pop>
            </div>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const ml = at('multi-leader', 6);
  const when = at('जब', 6);
  const conf = at('conflicts', 6);
  const q = at('सवाल', 6);
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <RuleHead at={a} text="TAKEAWAY" />
        <Pop at={ml} style={{marginTop: 30}}>
          <Big size={70}>
            <span style={{color: AMBER}}>Multi-leader</span> replication
          </Big>
          <Mono size={30} style={{marginTop: 8}}>
            DDIA · CHAPTER 6
          </Mono>
        </Pop>
        <div style={{display: 'flex', gap: 20, marginTop: 30, height: 80}}>
          {['Copy A', 'Copy B', 'Copy C'].map((c, i) => (
            <Pop key={c} at={when + i * 4}>
              <div style={{border: `4px solid ${[BLUE, GREEN, AMBER][i]}`, borderRadius: 18, padding: '8px 22px', backgroundColor: CARD, transform: `translateY(${-10 * bump(frame, when + 12 + i * 6, 12)}px)`}}>
                <Big size={40} color={[BLUE, GREEN, AMBER][i]}>
                  ✎ {c}
                </Big>
              </div>
            </Pop>
          ))}
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 26, marginTop: 34}}>
          <RuleCard at={conf} label="Many places can write?" pick="Conflicts will happen" color={RED} pickSize={66} />
          <RuleCard at={q} label="The real question" pick="Resolve, lose no data" color={GREEN} pickSize={62} from="right" />
        </div>
      </div>
    </Segment>
  );
};

export const ReelCqGdocHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 6" cq="gdoc" glow={[AMBER, BLUE, RED, GREEN, GREEN, AMBER, AMBER]}>
    <Hook />
    <Copies />
    <Conflict />
    <Transform />
    <LastWrite />
    <Takeaway />
    <R.Cta n={7} ask="Which tool does your group project use?" />
  </R.Shell>
);
