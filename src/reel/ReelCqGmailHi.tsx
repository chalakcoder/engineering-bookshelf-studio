import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-cq-gmail-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Stagger, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · DDIA Ch4 · How email search finds 10 years of mail in 0.4 s: the inverted index (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_GMAIL_FRAMES = R.FRAMES;

const QUERY = 'train ticket';

/** Colours the query words inside a line of text. */
const Hl: React.FC<{text: string; on?: boolean}> = ({text, on = true}) => (
  <>
    {text.split(' ').map((w, i) => {
      const hit = on && /^(train|ticket)/i.test(w);
      return (
        <span key={i} style={{color: hit ? AMBER : undefined, marginRight: '0.25em'}}>
          {w}
        </span>
      );
    })}
  </>
);

/** Search bar that types the query from `typeAt` to `typeEnd`. */
const SearchBar: React.FC<{typeAt: number; typeEnd: number; glow?: number}> = ({typeAt, typeEnd, glow = 0}) => {
  const frame = useCurrentFrame();
  const n = Math.floor(interpolate(frame, [typeAt, typeEnd], [0, QUERY.length], clamp));
  const typed = QUERY.slice(0, n);
  const cursor = Math.floor(frame / 8) % 2 === 0;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 20, height: 96, boxSizing: 'border-box', borderRadius: 48, backgroundColor: '#242A3B', border: `4px solid ${n > 0 ? BLUE : LINE}`, padding: '0 34px', boxShadow: `0 0 ${34 * glow}px ${BLUE}88`}}>
      <div style={{fontSize: 46}}>🔍</div>
      <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 600, color: n > 0 ? '#fff' : DIM}}>
        {n > 0 ? typed : 'Search mail'}
        <span style={{opacity: cursor && n < QUERY.length ? 1 : 0, color: BLUE}}>|</span>
      </div>
    </div>
  );
};

const MailRow: React.FC<{from: string; subject: string; hl?: boolean; dim?: boolean}> = ({from, subject, hl, dim}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22, height: 92, boxSizing: 'border-box', padding: '0 20px', borderRadius: 18, backgroundColor: hl ? '#232B40' : 'transparent', border: `3px solid ${hl ? `${AMBER}88` : 'transparent'}`, opacity: dim ? 0.45 : 1}}>
    <div style={{width: 58, height: 58, borderRadius: 29, backgroundColor: hl ? AMBER : LINE, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
      <Big size={30} color={INK}>
        {from[0]}
      </Big>
    </div>
    <div style={{minWidth: 0}}>
      <Mono size={24} color={DIM} style={{letterSpacing: 1}}>
        {from}
      </Mono>
      <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 600, color: PALE, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
        <Hl text={subject} on={hl} />
      </div>
    </div>
  </div>
);

// ---------- 1. Hook: 50,000 emails, found in 0.4 s ----------
const INBOX = [
  {from: 'Office', subject: 'Q3 review notes'},
  {from: 'Mom', subject: 'Call me when free'},
  {from: 'Bank', subject: 'Your monthly statement'},
  {from: 'Shop', subject: 'Order shipped!'},
];
const RESULTS = [
  {from: 'Railways', subject: 'Train ticket booked: Patna'},
  {from: 'Railways', subject: 'Your train ticket PNR'},
  {from: 'Friend', subject: 'Train ticket for Diwali?'},
];
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const yrs = at('दस');
  const num = at('पचास');
  const srch = at('search');
  const type = at('"train');
  const typeEnd = at('और');
  const res = at('आधे');
  const sec = at('second');
  const q = at('क्या');
  const every = at('एक-एक');
  const found = frame >= res;
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Pop at={0}>
          <div style={{borderRadius: 40, border: `6px solid ${PALE}`, backgroundColor: CARD, padding: '28px 30px', height: 790, boxSizing: 'border-box', overflow: 'hidden'}}>
            <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
              <Big size={50}>✉ Inbox</Big>
              <div style={{textAlign: 'right'}}>
                <Big size={50} color={BLUE}>
                  <Count to={50000} at={num} len={20} /> emails
                </Big>
                <Pop at={yrs}>
                  <Mono size={28} color={DIM}>
                    10 YEARS OF MAIL
                  </Mono>
                </Pop>
              </div>
            </div>
            <Pop at={srch} style={{marginTop: 22}}>
              <SearchBar typeAt={type} typeEnd={typeEnd} glow={bump(frame, type, 20)} />
            </Pop>
            <div style={{marginTop: 22, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <Mono size={28} color={found ? GREEN : DIM}>
                {found ? '3 RESULTS' : 'ALL MAIL'}
              </Mono>
            </div>
            <div style={{marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6}}>
              {found
                ? RESULTS.map((r, i) => (
                    <Pop key={i} at={res + i * 3} from="left">
                      <MailRow from={r.from} subject={r.subject} hl />
                    </Pop>
                  ))
                : INBOX.map((r, i) => <MailRow key={i} from={r.from} subject={r.subject} dim={frame >= type} />)}
            </div>
            <div style={{position: 'absolute', right: 30, bottom: 34}}>
              <Badge at={sec} color={GREEN} size={64}>
                ⚡ 0.4 s
              </Badge>
            </div>
          </div>
        </Pop>
        <div style={{marginTop: 50, textAlign: 'center'}}>
          <Big size={84}>
            <Stagger text="Does it read every email?" at={q} color={(w) => (w === 'every' ? AMBER : undefined)} />
          </Big>
          <div style={{marginTop: 10, opacity: prog(frame, every, 10)}}>
            <Mono size={34} color={DIM}>
              one… by… one…?
            </Mono>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. The slow way: full scan ----------
const SCAN_ROWS = ['Q3 review notes', 'Goa photos 2016', 'Electricity bill', 'Train ticket booked', 'Team lunch Friday', 'Password reset', 'Your train ticket PNR', 'Weekly newsletter', 'Call me when free', 'Order shipped!'];
const FullScan: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const start = at('शुरू', 2);
  const full = at('full', 2);
  const slow = at('धीमा', 2);
  const users = at('करोड़ों', 2);
  const imp = at('नामुमकिन', 2);
  const scanning = frame >= start;
  const t = Math.max(0, frame - start);
  // rows slide past a fixed scan line, one every 4 frames
  const ROW = 78;
  const off = Math.floor(t / 4) * ROW;
  const scanned = Math.min(50000, Math.round(t * 11.3));
  const pct = scanned / 50000;
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>
          <Stagger text="The slow way" at={a + 4} color={(w) => (w === 'slow' ? RED : undefined)} />
        </Big>
        <Pop at={a + 8} style={{marginTop: 26}}>
          <Frame label="CHECK EVERY EMAIL…" color={scanning ? AMBER : LINE} height={420}>
            <div style={{position: 'relative', height: 320, overflow: 'hidden', maskImage: 'linear-gradient(transparent 0%, #000 22%, #000 78%, transparent 100%)', WebkitMaskImage: 'linear-gradient(transparent 0%, #000 22%, #000 78%, transparent 100%)'}}>
              {Array.from({length: 7}).map((_, k) => {
                const idx = Math.floor(off / ROW) + k - 2;
                const y = (k - 2) * ROW - (off % ROW) + 120;
                const subj = SCAN_ROWS[((idx % SCAN_ROWS.length) + SCAN_ROWS.length) % SCAN_ROWS.length];
                const onLine = Math.abs(y - 120) < ROW / 2;
                if (idx < 0) return null;
                return (
                  <div key={k} style={{position: 'absolute', left: 0, right: 0, top: y, height: 64, display: 'flex', alignItems: 'center', gap: 18, padding: '0 16px', borderRadius: 14, backgroundColor: '#222838', opacity: onLine ? 1 : 0.5}}>
                    <Mono size={24} color={DIM} style={{width: 150, letterSpacing: 1}}>
                      #{(Math.max(0, idx) + 1).toLocaleString('en-IN')}
                    </Mono>
                    <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: PALE}}>{subj}</div>
                  </div>
                );
              })}
              {/* scan line */}
              <div style={{position: 'absolute', left: -6, right: -6, top: 112, height: 80, border: `5px solid ${AMBER}`, borderRadius: 16, opacity: scanning ? 1 : 0, boxShadow: `0 0 24px ${AMBER}66`}} />
              <div style={{position: 'absolute', right: 14, top: 124, fontSize: 44, opacity: scanning ? 1 : 0}}>👀</div>
            </div>
          </Frame>
        </Pop>
        <div style={{marginTop: 24, opacity: prog(frame, start, 10)}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <Mono size={30} color={AMBER}>
              SCANNED {scanned.toLocaleString('en-IN')} / 50,000
            </Mono>
            <Mono size={30} color={DIM}>
              {(pct * 100).toFixed(1)}%
            </Mono>
          </div>
          <div style={{marginTop: 12, height: 26, borderRadius: 13, backgroundColor: '#242A3B', overflow: 'hidden'}}>
            <div style={{height: '100%', width: `${Math.max(1.5, pct * 100)}%`, backgroundColor: AMBER, borderRadius: 13}} />
          </div>
        </div>
        <Pop at={full} from="left" style={{marginTop: 30}}>
          <div style={{borderLeft: `14px solid ${AMBER}`, backgroundColor: CARD, borderRadius: 22, padding: '16px 28px', boxShadow: `0 0 ${36 * bump(frame, full + 4, 24)}px ${AMBER}55`}}>
            <Mono size={30} color={AMBER}>
              FULL SCAN
            </Mono>
            <Big size={54} style={{marginTop: 4}}>
              50,000 emails per search
            </Big>
          </div>
        </Pop>
        <div style={{marginTop: 28, display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'nowrap'}}>
          <Pop at={users} from="left">
            <Big size={52} color={PALE}>
              × crores of users
            </Big>
          </Pop>
          <div style={{opacity: prog(frame, slow, 8), display: frame >= users ? 'none' : 'block'}}>
            <Big size={52} color={PALE}>
              1 inbox: slow 🐢
            </Big>
          </div>
          <Badge at={imp} color={RED} size={52}>
            = impossible
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 3. The book index ----------
const BOOK = [
  {w: 'page', p: '5, 19'},
  {w: 'search', p: '7, 31, 90'},
  {w: 'ticket', p: '48, 77'},
  {w: 'train', p: '12, 48, 203'},
];
const BookIndex: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const back = at('पीछे', 3);
  const word = at('शब्द', 3);
  const pages = at('pages', 3);
  const look = at('ढूँढते', 3);
  const pg = at('page', 3);
  const whole = at('पूरी', 3);
  const ROW_Y0 = 190;
  const ROW_H = 100;
  const PAGE_X = 380;
  const ti = 3; // the "train" row
  const slide = interpolate(frame, [pg - 4, pg + 10], [0, 1], clamp);
  const fx = 40 + (PAGE_X + 40 - 40) * slide;
  const pageLit = frame >= pg + 8;
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={78}>
          <Stagger text="Like a book's index" at={a + 4} color={(w) => (w === 'index' ? AMBER : undefined)} />
        </Big>
        <Pop at={back} style={{marginTop: 34}}>
          <div style={{position: 'relative', height: 690, marginLeft: 30, width: 820, borderRadius: 18, backgroundColor: '#F3EBD8', boxShadow: '14px 14px 0 #C9BFA6', transform: 'rotate(-1.2deg)', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 40, top: 34, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 58, color: INK, letterSpacing: 6}}>INDEX</div>
            <div style={{position: 'absolute', right: 40, top: 50, fontFamily: MONO, fontSize: 26, color: '#7A715E'}}>BACK OF THE BOOK</div>
            <div style={{position: 'absolute', left: 40, top: ROW_Y0 - 50, opacity: prog(frame, word, 8), fontFamily: MONO, fontSize: 26, fontWeight: 600, color: BLUE, letterSpacing: 2}}>WORD</div>
            <div style={{position: 'absolute', left: PAGE_X, top: ROW_Y0 - 50, opacity: prog(frame, pages, 8), fontFamily: MONO, fontSize: 26, fontWeight: 600, color: '#C2410C', letterSpacing: 2}}>PAGES</div>
            {BOOK.map((r, i) => {
              const isT = i === ti;
              const on = isT && frame >= look;
              return (
                <div key={r.w} style={{position: 'absolute', left: 20, right: 20, top: ROW_Y0 + i * ROW_H, height: 80, borderRadius: 14, backgroundColor: on ? `rgba(255,185,56,${0.35 * prog(frame, look, 8)})` : 'transparent', opacity: Math.min(1, prog(frame, back + 4 + i * 4, 8))}}>
                  <div style={{position: 'absolute', left: 20, top: 8, fontFamily: 'Georgia, serif', fontSize: 52, fontWeight: 700, color: INK, transform: `scale(${1 + 0.08 * (isT ? bump(frame, look, 14) : 0)})`, transformOrigin: 'left'}}>{r.w}</div>
                  <div style={{position: 'absolute', left: 230, right: 820 - 40 - PAGE_X + 40, top: 46, borderBottom: '5px dotted #A89F8A'}} />
                  <div style={{position: 'absolute', left: PAGE_X - 20, top: 8, fontFamily: 'Georgia, serif', fontSize: 52, fontWeight: 700, color: isT && pageLit ? '#C2410C' : INK, transform: `scale(${1 + 0.1 * (isT ? bump(frame, pg + 8, 16) : 0)})`, transformOrigin: 'left'}}>
                    p. {r.p}
                  </div>
                </div>
              );
            })}
            {/* finger: points at the word, then slides to its pages */}
            <div style={{position: 'absolute', left: fx, top: ROW_Y0 + ti * ROW_H + 82, fontSize: 80, opacity: prog(frame, look, 6), transform: `translateY(${(1 - springAt(frame, look)) * 60}px)`}}>👆</div>
          </div>
        </Pop>
        <div style={{marginTop: 46, display: 'flex', justifyContent: 'center'}}>
          <Badge at={whole} color={GREEN} size={46}>
            No need to read the whole book
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 4. Inverted index ----------
const Chip: React.FC<{text: string; color?: string; size?: number; glow?: number; style?: React.CSSProperties}> = ({text, color = BLUE, size = 36, glow = 0, style}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 600, fontSize: size, backgroundColor: color, color: INK, borderRadius: 14, padding: '6px 16px', boxShadow: `0 0 ${30 * glow}px ${color}`, whiteSpace: 'nowrap', ...style}}>{text}</span>
);
const LISTS = [
  {w: 'train', ids: ['#12', '#48', '#203']},
  {w: 'ticket', ids: ['#48', '#77', '#203']},
  {w: 'patna', ids: ['#203']},
  {w: 'booked', ids: ['#77', '#203']},
];
const CHIP_X = [0, 180, 380, 580];
const Inverted: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const nw = at('नया', 4);
  const split = at('तोड़े', 4);
  const list = at('list', 4);
  const trainW = at('train', 4);
  const ticketW = at('ticket', 4);
  const inv = at('inverted', 4);
  const CHIPS_Y = 330;
  const FRAME_Y = 430;
  const ROW_Y0 = FRAME_Y + 86;
  const ROW_H = 96;
  const rowGlow = [bump(frame, trainW, 26), bump(frame, ticketW, 26), 0, 0];
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880, height: 1030}}>
        <Big size={74}>
          <Stagger text="Every new email…" at={a + 4} color={(w) => (w === 'new' ? BLUE : undefined)} />
        </Big>
        {/* the incoming email */}
        <div style={{position: 'absolute', left: 0, top: 110, width: 880}}>
          <Pop at={nw} from="right">
            <div style={{backgroundColor: CARD, borderRadius: 26, border: `5px solid ${BLUE}`, padding: '18px 28px', boxShadow: `0 0 ${36 * bump(frame, nw, 24)}px ${BLUE}88`}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <Mono size={26} color={BLUE}>
                  ✉ NEW EMAIL
                </Mono>
                <Mono size={26} color={AMBER}>
                  ID #203
                </Mono>
              </div>
              <Big size={52} color={frame >= split ? DIM : '#fff'} style={{marginTop: 8}}>
                Train ticket booked: Patna
              </Big>
            </div>
          </Pop>
          <div style={{position: 'absolute', right: 20, top: 168, opacity: prog(frame, split, 8)}}>
            <Mono size={26} color={DIM}>
              ✂ split into words ↓
            </Mono>
          </div>
        </div>
        {/* index of word → email IDs */}
        <div style={{position: 'absolute', left: 0, top: FRAME_Y, width: 880}}>
          <Pop at={list - 8}>
            <Frame label="INDEX · word → email IDs" color={frame >= inv ? GREEN : BLUE} height={480} glow={bump(frame, inv, 28)}>
              <div />
            </Frame>
          </Pop>
        </div>
        {LISTS.map((r, i) => {
          const y = ROW_Y0 + i * ROW_H;
          const land = list + 4 + i * 6;
          return (
            <div key={r.w} style={{position: 'absolute', left: 30, top: y, width: 820, height: 80, borderRadius: 16, backgroundColor: `rgba(255,185,56,${0.2 * rowGlow[i]})`, opacity: prog(frame, land + 8, 6)}}>
              <div style={{position: 'absolute', left: 200, top: 14, fontFamily: MONO, fontSize: 40, color: DIM}}>→</div>
              <div style={{position: 'absolute', left: 260, top: 12, display: 'flex', gap: 14}}>
                {r.ids.map((id, j) => {
                  const pa = land + 12 + j * 4;
                  const isNew = id === '#203';
                  return (
                    <Pop key={id} at={pa}>
                      <Chip text={id} color={isNew ? AMBER : PALE} size={34} glow={isNew ? bump(frame, pa + 2, 20) : 0} />
                    </Pop>
                  );
                })}
              </div>
            </div>
          );
        })}
        {/* word chips: appear under the email, then drop into their lists */}
        {LISTS.map((r, i) => {
          const pop = split + 4 + i * 4;
          const land = list + 4 + i * 6;
          const s = springAt(frame, land, 14);
          const x = interpolate(s, [0, 1], [CHIP_X[i], 40]);
          const y = interpolate(s, [0, 1], [CHIPS_Y, ROW_Y0 + i * ROW_H + 10]);
          const g = rowGlow[i];
          return (
            <div key={r.w} style={{position: 'absolute', left: x, top: y, opacity: prog(frame, pop, 6), transform: `scale(${(0.7 + 0.3 * springAt(frame, pop)) * (1 + 0.1 * g)})`, transformOrigin: 'left'}}>
              <Chip text={r.w} color={BLUE} size={38} glow={g} style={{transform: `rotate(${frame < land ? wiggle(frame, pop + 2, 6) : 0}deg)`}} />
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 0, top: FRAME_Y + 510, width: 880, display: 'flex', justifyContent: 'center'}}>
          <Badge at={inv} color={GREEN} size={60}>
            Inverted index
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. The search: intersect two lists ----------
const TRAIN = ['#12', '#48', '#203'];
const TICKET = ['#48', '#77', '#203'];
const COL_W = 330;
const COL_TOP = 140;
const ID_Y0 = 120;
const ID_H = 104;
const Column: React.FC<{word: string; ids: string[]; on: number; match: number; x: number; from: 'left' | 'right'}> = ({word, ids, on, match, x, from}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: COL_TOP, width: COL_W}}>
      <Pop at={on} from={from}>
        <div style={{height: 450, boxSizing: 'border-box', borderRadius: 28, border: `5px solid ${BLUE}`, backgroundColor: CARD, position: 'relative'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center'}}>
            <Chip text={word} color={BLUE} size={42} />
          </div>
          {ids.map((id, j) => {
            const hit = TRAIN.includes(id) && TICKET.includes(id);
            const lit = hit && frame >= match;
            return (
              <div key={id} style={{position: 'absolute', left: 30, right: 30, top: ID_Y0 + j * ID_H, height: 84, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: lit ? GREEN : '#242A3B', opacity: frame >= match && !hit ? 0.35 : Math.min(1, prog(frame, on + 4 + j * 3, 6)), transform: `scale(${1 + 0.1 * (lit ? bump(frame, match, 14) : 0)})`, boxShadow: lit ? `0 0 26px ${GREEN}88` : undefined}}>
                <Big size={50} color={lit ? INK : PALE} font={MONO}>
                  {id}
                </Big>
              </div>
            );
          })}
        </div>
      </Pop>
    </div>
  );
};
const Search: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const lists = at('lists', 5);
  const tr = at('है,', 5) + 10; // spoken "train" (the list)
  const tk = at('और', 5) + 3; // spoken "ticket" (the list)
  const both = at('दोनों', 5);
  const fifty = at('पचास', 5);
  const ids = at('IDs', 5);
  const half = at('आधे', 5);
  const RX = 880 - COL_W;
  const lineP = prog(frame, both, 12);
  // connector endpoints (right edge of left col → left edge of right col)
  const yOf = (j: number) => COL_TOP + ID_Y0 + j * ID_H + 42;
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880, height: 1030}}>
        <Pop at={a + 4}>
          <SearchBar typeAt={a + 4} typeEnd={a + 20} />
        </Pop>
        <div style={{position: 'absolute', left: 0, right: 0, top: COL_TOP + 10, textAlign: 'center', opacity: prog(frame, lists, 8)}}>
          <Mono size={30} color={DIM}>
            2 LISTS
          </Mono>
          <Big size={60} color={frame >= both ? GREEN : DIM}>
            ∩
          </Big>
        </div>
        <Column word="train" ids={TRAIN} on={Math.min(lists + 6, tr)} match={both} x={0} from="left" />
        <Column word="ticket" ids={TICKET} on={tk} match={both} x={RX} from="right" />
        <svg width={880} height={700} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
          {[
            [1, 0],
            [2, 2],
          ].map(([l, r], k) => {
            const x1 = COL_W - 26;
            const y1 = yOf(l);
            const x2 = RX + 26;
            const y2 = yOf(r);
            return <line key={k} x1={x1} y1={y1} x2={x1 + (x2 - x1) * lineP} y2={y1 + (y2 - y1) * lineP} stroke={GREEN} strokeWidth={8} strokeLinecap="round" opacity={frame >= both ? 1 : 0} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: 0, top: COL_TOP + 480, width: 880}}>
          <Pop at={both + 10}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, backgroundColor: CARD, borderRadius: 26, borderLeft: `14px solid ${GREEN}`, padding: '18px 26px', boxShadow: `0 0 ${36 * bump(frame, both + 14, 24)}px ${GREEN}55`}}>
              <div>
                <Mono size={26} color={GREEN}>
                  IN BOTH LISTS
                </Mono>
                <div style={{display: 'flex', gap: 14, marginTop: 8}}>
                  <Chip text="#48" color={GREEN} size={40} />
                  <Chip text="#203" color={GREEN} size={40} />
                </div>
              </div>
              <div style={{marginLeft: 'auto'}}>
                <Badge at={half} color={AMBER} size={60}>
                  ⚡ 0.4 s
                </Badge>
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: COL_TOP + 660, width: 880}}>
          <Pop at={fifty} from="left">
            <Big size={60}>
              Compare <span style={{color: GREEN, opacity: prog(frame, ids - 6, 8)}}>a few hundred IDs</span>
            </Big>
          </Pop>
          <Pop at={fifty + 8} from="left" style={{marginTop: 10}}>
            <Big size={60} color={DIM}>
              not{' '}
              <span style={{position: 'relative', color: RED}}>
                50,000 emails
                <span style={{position: 'absolute', left: -6, top: '52%', height: 8, borderRadius: 4, width: `${104 * prog(frame, fifty + 18, 10)}%`, backgroundColor: RED}} />
              </span>
            </Big>
          </Pop>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const cost = at('क़ीमत', 6);
  const nw = at('नए', 6);
  const upd = at('update', 6);
  const ddia = at('DDIA', 6);
  const wr = at('writes', 6);
  const rd = at('reads', 6);
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 26}}>
        <RuleHead at={a + 4} text="THE TRADE-OFF" />
        <Big size={70}>
          <Stagger text="But it has a cost" at={cost - 4} color={(w) => (w === 'cost' ? RED : undefined)} />
        </Big>
        <Pop at={nw} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 20, backgroundColor: CARD, borderRadius: 24, padding: '20px 26px', border: `4px solid ${frame >= upd ? AMBER : LINE}`}}>
            <Chip text="✉ new email" color={BLUE} size={34} />
            <Big size={50} color={DIM}>
              →
            </Big>
            <div style={{opacity: prog(frame, upd, 8), transform: `rotate(${wiggle(frame, upd + 2, 4)}deg)`}}>
              <Chip text="update index ✎" color={AMBER} size={34} />
            </div>
          </div>
        </Pop>
        <Pop at={ddia}>
          <Mono size={32} color={DIM}>
            DDIA · CHAPTER 4 SAYS…
          </Mono>
        </Pop>
        <RuleCard at={wr} label="An index" pick="slower writes" color={RED} pickSize={70} />
        <RuleCard at={rd} label="But" pick="much faster reads" color={GREEN} from="right" pickSize={70} />
      </div>
    </Segment>
  );
};

export const ReelCqGmailHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 4" cq="gmail" glow={[AMBER, BLUE, RED, GREEN, GREEN, AMBER, AMBER]}>
    <Hook />
    <FullScan />
    <BookIndex />
    <Inverted />
    <Search />
    <Takeaway />
    <R.Cta n={7} ask="How many unread emails do you have?" />
  </R.Shell>
);

