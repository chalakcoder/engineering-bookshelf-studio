import React from 'react';
import {useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-cq-update-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Stagger, bump, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · DDIA Ch5 · Why apps force you to update: backward/forward compatibility (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_UPDATE_FRAMES = R.FRAMES;

/** Start frame of the n-th (0-based) word containing `needle`, at or after segment `seg`. */
const atN = (needle: string, seg: number, n: number) => {
  const ws = data.words.filter((w) => w.seg >= seg && w.t.includes(needle));
  if (!ws[n]) throw new Error(`word "${needle}" #${n} not found from segment ${seg}`);
  return Math.round(ws[n].s * 30);
};

const CHAT = '#25B86A';

// ---------- 1. Hook: the update wall ----------
const Bubble: React.FC<{me?: boolean; text: string; on: number}> = ({me, text, on}) => (
  <Pop at={on} from={me ? 'right' : 'left'} style={{alignSelf: me ? 'flex-end' : 'flex-start', marginTop: 16}}>
    <div style={{backgroundColor: me ? '#1F5C3F' : '#262C3D', borderRadius: 22, padding: '12px 22px', fontSize: 34, fontWeight: 600, color: PALE}}>{text}</div>
  </Pop>
);
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const modal = at('This');
  const ver = at('version');
  const upd = at('Update');
  const why = at('क्यों');
  const dimP = prog(frame, modal, 10);
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Pop at={4}>
          <div style={{width: 540, height: 760, borderRadius: 60, border: `8px solid ${PALE}`, backgroundColor: '#141826', overflow: 'hidden', position: 'relative', boxSizing: 'border-box'}}>
            <div style={{backgroundColor: CHAT, padding: '30px 30px 22px', display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{width: 56, height: 56, borderRadius: 28, backgroundColor: '#ffffff55'}} />
              <div>
                <Big size={36} color={INK}>
                  Mom
                </Big>
                <Mono size={22} color={INK} style={{letterSpacing: 1}}>
                  online
                </Mono>
              </div>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', padding: '10px 26px'}}>
              <Bubble text="Reached office?" on={10} />
              <Bubble me text="Leaving now" on={18} />
              <Bubble text="Call me 📞" on={26} />
            </div>
            {/* message field */}
            <div style={{position: 'absolute', left: 22, right: 22, bottom: 26, height: 80, borderRadius: 40, backgroundColor: '#262C3D', display: 'flex', alignItems: 'center', padding: '0 28px', opacity: 1 - 0.6 * dimP}}>
              <div style={{flex: 1, fontSize: 32, color: DIM}}>
                {frame >= at('message') && frame < modal ? 'On my way' : 'Type a message'}
                {frame < modal ? <span style={{opacity: Math.floor(frame / 12) % 2}}>|</span> : null}
              </div>
              <div style={{width: 58, height: 58, borderRadius: 29, backgroundColor: frame >= modal ? LINE : CHAT, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: INK}}>➤</div>
            </div>
            {/* overlay + modal */}
            <div style={{position: 'absolute', inset: 0, backgroundColor: `rgba(5,7,12,${0.7 * dimP})`}} />
            <div style={{position: 'absolute', left: 34, right: 34, top: 170}}>
              <Pop at={modal}>
                <div style={{backgroundColor: CARD, borderRadius: 34, border: `5px solid ${AMBER}`, padding: '34px 30px', textAlign: 'center', boxShadow: `0 0 ${40 * bump(frame, modal, 24)}px ${AMBER}88`}}>
                  <div style={{fontSize: 70}}>⚠️</div>
                  <Big size={44} style={{marginTop: 10}}>
                    This version is
                  </Big>
                  <Big size={44} color={AMBER} style={{transform: `scale(${1 + 0.1 * bump(frame, ver, 14)})`}}>
                    out of date.
                  </Big>
                  <Pop at={upd} style={{marginTop: 30}}>
                    <div style={{backgroundColor: CHAT, borderRadius: 24, padding: '20px 0', transform: `scale(${1 + 0.08 * bump(frame, upd + 4, 16)})`, boxShadow: `0 0 ${30 * bump(frame, upd + 4, 20)}px ${CHAT}`}}>
                      <Big size={56} color={INK}>
                        UPDATE NOW
                      </Big>
                    </div>
                  </Pop>
                </div>
              </Pop>
            </div>
          </div>
        </Pop>
        <div style={{marginTop: 50, textAlign: 'center'}}>
          <Big size={84}>
            <Stagger text="Why can't it just work?" at={why} gap={2} color={(w) => (w === 'work?' ? AMBER : undefined)} />
          </Big>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. Many versions, one server ----------
const CHIPS: {v: string; x: number; y: number; tag?: string; color?: string}[] = [
  {v: 'v2.40', x: 0, y: 0, tag: 'updated today', color: GREEN},
  {v: 'v2.31', x: 0, y: 315},
  {v: 'v2.36', x: 0, y: 630},
  {v: 'v2.24', x: 590, y: 0, tag: '6 months old', color: AMBER},
  {v: 'v2.18', x: 590, y: 315},
  {v: 'v2.40', x: 590, y: 630},
];
const CW = 290;
const CH = 130;
const Versions: React.FC = () => {
  const frame = useCurrentFrame();
  const phones = at('phones', 2);
  const srv = at('server', 2);
  const tags = [at('आज', 2), at('छह', 2)];
  const pulse = frame >= srv ? 1 + 0.03 * Math.sin((frame - srv) / 5) : 1;
  const SX = 440;
  const SY = 380;
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="Millions of phones…" at={segFrom(2) + 4} color={(w) => (w === 'Millions' ? BLUE : undefined)} />
        </Big>
        <div style={{position: 'relative', height: 760, marginTop: 50}}>
          <svg width={880} height={760} style={{position: 'absolute', left: 0, top: 0}}>
            {CHIPS.map((c, i) => {
              const cx = c.x === 0 ? CW : c.x;
              const cy = c.y + CH / 2;
              const p = prog(frame, srv + i * 2, 12);
              const tx = cx + (SX - cx) * p;
              const ty = cy + (SY - cy) * p;
              const dot = frame >= srv + 14 ? ((frame + i * 7) % 30) / 30 : -1;
              return (
                <g key={i}>
                  <line x1={cx} y1={cy} x2={tx} y2={ty} stroke={BLUE} strokeWidth={6} strokeLinecap="round" opacity={p > 0 ? 0.8 : 0} />
                  {dot >= 0 ? <circle cx={cx + (SX - cx) * dot} cy={cy + (SY - cy) * dot} r={9} fill={AMBER} /> : null}
                </g>
              );
            })}
          </svg>
          {CHIPS.map((c, i) => {
            const on = phones + i * 4;
            const tagI = c.tag ? (c.color === GREEN ? 0 : 1) : -1;
            const tagOn = tagI >= 0 ? tags[tagI] : 1e9;
            const lit = frame >= tagOn;
            return (
              <div key={i} style={{position: 'absolute', left: c.x, top: c.y, width: CW}}>
                <Pop at={on} from={c.x === 0 ? 'left' : 'right'}>
                  <div style={{height: CH, boxSizing: 'border-box', borderRadius: 26, backgroundColor: CARD, border: `5px solid ${lit ? c.color : LINE}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', boxShadow: `0 0 ${40 * bump(frame, tagOn, 24)}px ${c.color ?? BLUE}88`}}>
                    <div style={{fontSize: 56}}>📱</div>
                    <div>
                      <Mono size={40} color={PALE}>
                        {c.v}
                      </Mono>
                      {c.tag ? (
                        <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 600, color: c.color, opacity: prog(frame, tagOn, 8), whiteSpace: 'nowrap'}}>{c.tag}</div>
                      ) : null}
                    </div>
                  </div>
                </Pop>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: SX - 140, top: SY - 90, width: 280}}>
            <Pop at={srv}>
              <div style={{height: 180, borderRadius: 30, backgroundColor: '#22304F', border: `6px solid ${BLUE}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${pulse})`, boxShadow: `0 0 ${20 + 30 * bump(frame, srv, 24)}px ${BLUE}88`}}>
                <div style={{fontSize: 70}}>🗄️</div>
                <Big size={44}>1 server</Big>
              </div>
            </Pop>
          </div>
        </div>
        <div style={{marginTop: 40, textAlign: 'center'}}>
          <Badge at={at('versions', 2)} color={AMBER} size={54}>
            Old + new versions, all at once
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 3. A new field ----------
const Line: React.FC<{k: string; v: string; color?: string; style?: React.CSSProperties}> = ({k, v, color = PALE, style}) => (
  <div style={{fontFamily: MONO, fontSize: 46, fontWeight: 600, color: PALE, padding: '6px 14px', borderRadius: 14, ...style}}>
    <span style={{color: DIM}}>{k}:</span> <span style={{color}}>{v}</span>
  </div>
);
const NewField: React.FC = () => {
  const frame = useCurrentFrame();
  const heart = atN('reaction', 3, 0);
  const msg = at('message', 3);
  const field = at('field', 3);
  const react2 = atN('reaction', 3, 1);
  const old = at('पुराने', 3);
  const huh = at('समझ', 3);
  const hl = prog(frame, field, 10);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="New feature: reactions" at={segFrom(3) + 4} color={(w) => (w === 'reactions' ? RED : undefined)} />
          <span style={{display: 'inline-block', transform: `scale(${springAt(frame, heart)}) rotate(${wiggle(frame, heart + 4, 10)}deg)`}}>❤️</span>
        </Big>
        <Pop at={msg} style={{marginTop: 40}}>
          <Frame label="MESSAGE FROM NEW APP" color={GREEN} height={390}>
            <Mono size={40} color={DIM}>
              {'{'}
            </Mono>
            <Line k="text" v={'"Hi"'} />
            <Line k="time" v={'"9:01"'} />
            <div style={{opacity: hl, transform: `translateX(${(1 - hl) * -60}px)`, display: 'flex', alignItems: 'center', gap: 16}}>
              <Line k="reaction" v={'"❤️"'} color={RED} style={{backgroundColor: `${GREEN}33`, border: `4px solid ${GREEN}`, transform: `scale(${1 + 0.08 * bump(frame, react2, 14)})`}} />
              <div style={{backgroundColor: GREEN, borderRadius: 12, padding: '4px 14px', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: INK}}>NEW</div>
            </div>
          </Frame>
        </Pop>
        <div style={{height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(frame, old, 8)}}>
          <Big size={60} color={DIM}>
            ↓
          </Big>
        </div>
        <Pop at={old}>
          <Frame label="OLD APP v2.24 READS…" color={frame >= huh ? RED : PALE} height={390} glow={bump(frame, huh, 24)}>
            <Mono size={40} color={DIM}>
              {'{'}
            </Mono>
            <Line k="text" v={'"Hi"'} />
            <Line k="time" v={'"9:01"'} />
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <Line k="reaction" v="???" color={RED} style={{border: `4px dashed ${RED}`}} />
              <div style={{opacity: prog(frame, huh, 6), transform: `scale(${springAt(frame, huh)}) rotate(${wiggle(frame, huh + 4, 12)}deg)`}}>
                <Big size={60} color={RED}>
                  🤔 unknown
                </Big>
              </div>
            </div>
          </Frame>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 4. Two compatibility rules ----------
const Compat: React.FC = () => {
  const frame = useCurrentFrame();
  const back = at('Backward', 4);
  const read = at('पढ़', 4);
  const fwd = at('Forward', 4);
  const crash = at('crash', 4);
  const skip = at('छोड़', 4);
  const skipP = prog(frame, skip, 10);
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="Good systems follow 2 rules" at={segFrom(4) + 4} gap={2} color={(w) => (w === '2' ? GREEN : undefined)} />
        </Big>
        <Pop at={back} from="left" style={{marginTop: 56}}>
          <div style={{borderLeft: `14px solid ${GREEN}`, backgroundColor: CARD, borderRadius: 24, padding: '34px 36px', boxShadow: `0 0 ${36 * bump(frame, read, 24)}px ${GREEN}55`}}>
            <Mono size={32} color={GREEN}>
              BACKWARD COMPATIBLE
            </Mono>
            <Big size={64} style={{marginTop: 10}}>
              New code reads old data
            </Big>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 30}}>
              <Mono size={36} color={PALE} style={{border: `4px solid ${LINE}`, borderRadius: 14, padding: '8px 16px', letterSpacing: 1}}>
                old data
              </Mono>
              <Big size={48} color={DIM}>
                →
              </Big>
              <Mono size={36} color={PALE} style={{border: `4px solid ${GREEN}`, borderRadius: 14, padding: '8px 16px', letterSpacing: 1}}>
                new app
              </Mono>
              <div style={{marginLeft: 'auto', transform: `scale(${springAt(frame, read)})`}}>
                <Big size={70} color={GREEN}>
                  ✓
                </Big>
              </div>
            </div>
          </div>
        </Pop>
        <Pop at={fwd} from="right" style={{marginTop: 50}}>
          <div style={{borderLeft: `14px solid ${BLUE}`, backgroundColor: CARD, borderRadius: 24, padding: '34px 36px', boxShadow: `0 0 ${36 * bump(frame, skip, 24)}px ${BLUE}55`}}>
            <Mono size={32} color={BLUE}>
              FORWARD COMPATIBLE
            </Mono>
            <Big size={64} style={{marginTop: 10}}>
              Old code ignores unknown fields
            </Big>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 30}}>
              <div style={{fontFamily: MONO, fontSize: 38, fontWeight: 600, color: PALE, lineHeight: 1.4}}>
                <div>
                  <span style={{color: DIM}}>text:</span> "Hi" ✓
                </div>
                <div style={{position: 'relative', display: 'inline-block', opacity: 1 - 0.55 * skipP}}>
                  <span style={{color: DIM}}>reaction:</span> "❤️"
                  <div style={{position: 'absolute', left: 0, top: '50%', height: 5, width: `${100 * skipP}%`, backgroundColor: RED}} />
                </div>
                <span style={{marginLeft: 16, color: AMBER, opacity: skipP}}>skipped</span>
              </div>
              <div style={{marginLeft: 'auto', textAlign: 'center', opacity: prog(frame, crash, 8), transform: `scale(${0.8 + 0.2 * springAt(frame, crash)})`}}>
                <Big size={64} color={GREEN}>
                  ✓
                </Big>
                <Mono size={26} color={GREEN}>
                  no crash
                </Mono>
              </div>
            </div>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 5. When the change is too big: forced update ----------
const GATE = [
  {v: 'v2.24', ok: false},
  {v: 'v2.31', ok: false},
  {v: 'v2.40', ok: true},
];
const Forced: React.FC = () => {
  const frame = useCurrentFrame();
  const enc = at('encryption', 5);
  const fmt = at('format', 5);
  const cant = at('संभाल', 5);
  const min = at('minimum', 5);
  const older = at('पुराने', 5);
  const upd = at('update', 5);
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="But a BIG change?" at={segFrom(5) + 4} color={(w) => (w === 'BIG' ? RED : undefined)} />
        </Big>
        <div style={{display: 'flex', gap: 20, marginTop: 40}}>
          <Badge at={enc} color={AMBER} size={46}>
            🔐 New encryption
          </Badge>
          <Badge at={fmt} color={AMBER} size={46}>
            New format
          </Badge>
        </div>
        <Pop at={at('पुराना', 5)} style={{marginTop: 44}}>
          <div style={{backgroundColor: CARD, borderRadius: 28, border: `5px solid ${frame >= cant ? RED : LINE}`, padding: '32px 32px', display: 'flex', alignItems: 'center', gap: 26, boxShadow: `0 0 ${36 * bump(frame, cant, 24)}px ${RED}66`}}>
            <div style={{fontSize: 70}}>📱</div>
            <div style={{flex: 1}}>
              <Mono size={28} color={DIM}>
                OLD APP v2.24 GETS
              </Mono>
              <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 600, color: PALE, marginTop: 4}}>x9#@!%&amp;Q7…</div>
            </div>
            <div style={{textAlign: 'center', opacity: prog(frame, cant, 6), transform: `scale(${springAt(frame, cant)}) rotate(${wiggle(frame, cant + 4, 6)}deg)`}}>
              <Big size={66} color={RED}>
                ✗
              </Big>
              <Mono size={24} color={RED} style={{letterSpacing: 1}}>
                can't read
              </Mono>
            </div>
          </div>
        </Pop>
        <Pop at={min} style={{marginTop: 60}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{flex: 1, height: 8, borderRadius: 4, backgroundImage: `repeating-linear-gradient(90deg, ${AMBER} 0 26px, transparent 26px 40px)`}} />
            <Mono size={34} color={AMBER}>
              MINIMUM VERSION: v2.40
            </Mono>
            <div style={{flex: 1, height: 8, borderRadius: 4, backgroundImage: `repeating-linear-gradient(90deg, ${AMBER} 0 26px, transparent 26px 40px)`}} />
          </div>
        </Pop>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 30}}>
          {GATE.map((g, i) => {
            const judged = frame >= older + i * 4;
            const col = !judged ? LINE : g.ok ? GREEN : RED;
            return (
              <Pop key={g.v} at={min + 6 + i * 4} style={{width: 270}}>
                <div style={{height: 240, boxSizing: 'border-box', borderRadius: 30, backgroundColor: CARD, border: `5px solid ${col}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `rotate(${g.ok ? 0 : wiggle(frame, older + i * 4, 4)}deg)`}}>
                  <div style={{fontSize: 60}}>📱</div>
                  <Mono size={38} color={PALE}>
                    {g.v}
                  </Mono>
                  <div style={{opacity: judged ? 1 : 0, marginTop: 4}}>
                    <Mono size={28} color={col} style={{letterSpacing: 1}}>
                      {g.ok ? '✓ OK' : '✗ blocked'}
                    </Mono>
                  </div>
                </div>
              </Pop>
            );
          })}
        </div>
        <div style={{marginTop: 50, textAlign: 'center'}}>
          <Badge at={upd} color={RED} size={72}>
            Update required
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const Takeaway: React.FC = () => {
  const a = segFrom(6);
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 40}}>
        <RuleHead at={a + 4} text="THE LESSON" />
        <Pop at={at('chapter', 6)}>
          <Big size={64}>
            DDIA, <span style={{color: AMBER}}>Chapter 5</span>, says:
          </Big>
        </Pop>
        <RuleCard at={at('data,', 6)} label="Data outlives code" pick="evolve formats safely" color={GREEN} pickSize={64} />
        <RuleCard at={at('पुराने', 6)} label="Old + new versions" pick="must coexist" color={BLUE} from="right" pickSize={74} />
        <RuleCard at={at('forced', 6)} label="Forced update" pick="last resort" color={RED} pickSize={74} />
      </div>
    </Segment>
  );
};

export const ReelCqUpdateHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 5" cq="update" glow={[AMBER, BLUE, RED, GREEN, GREEN, AMBER, AMBER]}>
    <Hook />
    <Versions />
    <NewField />
    <Compat />
    <Forced />
    <Takeaway />
    <R.Cta n={7} ask="Do you update apps right away?" />
  </R.Shell>
);
