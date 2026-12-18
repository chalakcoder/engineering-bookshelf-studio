import React from 'react';
import {useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch13-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, createReel, prog, springAt, wiggle} from './kit';

/** Reel · DDIA Ch13 · The double-tap UPI payment: end-to-end request IDs (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REEL13_FRAMES = R.FRAMES;

const REQ = '7f3a-91c2';

/** Expanding ring where a finger taps. */
const Ripple: React.FC<{at: number; color?: string}> = ({at: a, color = '#fff'}) => {
  const frame = useCurrentFrame();
  if (frame < a || frame > a + 24) return null;
  const p = (frame - a) / 24;
  return <div style={{position: 'absolute', left: '50%', top: '50%', width: 60 + 260 * p, height: 60 + 260 * p, marginLeft: -(30 + 130 * p), marginTop: -(30 + 130 * p), borderRadius: '50%', border: `6px solid ${color}`, opacity: 1 - p}} />;
};

// ---------- 1. Hook: double tap ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const t1 = at('भेजे');
  const spin = at('spinner');
  const t2 = at('Pay');
  const q = at('पैसा');
  const spinning = frame >= spin;
  const press = (a: number) => bump(frame, a, 10);
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Pop at={at('UPI')}>
          <div style={{width: 600, height: 640, borderRadius: 60, border: `8px solid ${PALE}`, backgroundColor: CARD, padding: '36px 40px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative'}}>
            <Mono size={34} color={DIM}>
              UPI · SEND MONEY
            </Mono>
            <Big size={46} color={PALE} style={{marginTop: 20}}>
              To: Sharma Kirana
            </Big>
            <Big size={130} color="#fff" style={{marginTop: 16}}>
              ₹<Count to={1100} at={at('ग्यारह')} len={16} />
            </Big>
            <div style={{height: 90, marginTop: 10, display: 'flex', alignItems: 'center', gap: 18, opacity: spinning ? 1 : 0}}>
              <div style={{width: 56, height: 56, borderRadius: '50%', border: `8px solid ${LINE}`, borderTopColor: AMBER, transform: `rotate(${(frame - spin) * 14}deg)`}} />
              <Big size={44} color={AMBER}>
                Processing…
              </Big>
            </div>
            <div style={{position: 'relative', marginTop: 24}}>
              <div style={{backgroundColor: AMBER, borderRadius: 26, padding: '20px 110px', transform: `scale(${1 - 0.08 * (press(t1) + press(t2))})`}}>
                <Big size={64} color={INK}>
                  PAY
                </Big>
              </div>
              <Ripple at={t1} />
              <Ripple at={t2} color={RED} />
            </div>
            <div style={{position: 'absolute', right: -50, bottom: -40}}>
              <Badge at={t2} color={RED} size={52}>
                TAP ×2
              </Badge>
            </div>
          </div>
        </Pop>
        <div style={{marginTop: 50, textAlign: 'center'}}>
          <Big size={88}>
            <Stagger text="Charged twice?" at={q} color={(w) => (w === 'twice?' ? RED : undefined)} />
          </Big>
          <div style={{marginTop: 16, opacity: prog(frame, q + 12), transform: `rotate(${wiggle(frame, q + 14, 4)}deg)`}}>
            <Big size={72} color={RED}>
              −₹2,200 ?
            </Big>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. TCP: one connection only ----------
const Lane: React.FC<{label: string; color: string; appear: number; pkts: string[]; dupAt?: number; tone?: string; pw?: number}> = ({label, color, appear, pkts, dupAt, tone, pw = 140}) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - appear);
  return (
    <Pop at={appear}>
      <Frame label={label} color={color} height={280}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', height: 180}}>
          <div style={{fontSize: 90, zIndex: 2}}>📱</div>
          <div style={{position: 'absolute', left: 110, right: 110, top: 87, height: 6, backgroundColor: LINE}} />
          {pkts.map((p, i) => {
            const span = 818 - 200 - pw;
            const x = 100 + ((t * 3 + (i * span) / pkts.length) % span);
            const isDup = dupAt !== undefined && i === 1 && frame >= dupAt;
            return (
              <div key={i} style={{position: 'absolute', left: x, top: 58, width: pw, textAlign: 'center', backgroundColor: isDup ? 'rgba(255,138,128,0.2)' : CARD, border: `4px solid ${isDup ? RED : tone ?? color}`, borderRadius: 14, padding: '6px 0', fontFamily: MONO, fontSize: 30, fontWeight: 600, color: isDup ? RED : PALE, opacity: isDup ? 1 - 0.6 * prog(frame, dupAt! + 14) : 1, textDecoration: isDup ? 'line-through' : undefined}}>
                {p}
              </div>
            );
          })}
          <div style={{fontSize: 90, zIndex: 2}}>🏦</div>
        </div>
      </Frame>
    </Pop>
  );
};
const Tcp: React.FC = () => {
  const dup = at('duplicate', 2);
  const second = at('दूसरा', 2);
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={84}>
          Who stops it? <span style={{color: BLUE}}>TCP?</span>
        </Big>
        <div style={{marginTop: 30}}>
          <Lane label="TCP CONNECTION A · tap 1" color={BLUE} appear={at('TCP', 2)} pkts={['pkt 7', 'pkt 7', 'pkt 8']} dupAt={dup} />
        </div>
        <div style={{marginTop: 30}}>
          <Lane label="TCP CONNECTION B · tap 2" color={RED} appear={second} pkts={['Pay ₹1,100']} pw={230} />
        </div>
        <Slot height={130} style={{marginTop: 30}}>
          <Step from={dup} until={second} tag="TCP DEDUPS" text="Only inside one connection" color={BLUE} />
          <Step from={second} until={at('नए', 2)} tag="TAP 2" text="A brand-new request" color={RED} />
          <div style={{position: 'absolute', left: 0, top: 0}}>
            <Badge at={at('नए', 2)} color={RED} size={54}>
              ✗ TCP can't see the duplicate
            </Badge>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. Transactions and exactly-once also miss it ----------
const TxnRow: React.FC<{n: number; at: number}> = ({n, at: a}) => {
  const frame = useCurrentFrame();
  const ok = prog(frame, a + 14, 8);
  return (
    <Pop at={a} from="left">
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: CARD, borderRadius: 18, padding: '16px 22px', marginTop: 14}}>
        <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 600, color: PALE}}>TXN {n} · debit ₹1,100</div>
        <div style={{opacity: ok, transform: `scale(${0.8 + 0.2 * ok})`}}>
          <Big size={42} color={GREEN}>
            COMMIT ✓
          </Big>
        </div>
      </div>
    </Pop>
  );
};
const LAYERS = ['TCP', 'DB transaction', 'Exactly-once stream'];
const Txn: React.FC = () => {
  const frame = useCurrentFrame();
  const db = at('database', 3);
  const two = at('दूसरी', 3);
  const valid = at('valid', 3);
  const eo = at('Exactly-once', 3);
  const no = at('मानेगी', 3);
  const bal = frame < db + 14 ? 10000 : frame < two + 14 ? 8900 : 7800;
  const stamps = [segFrom(3), valid, no];
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={80}>Database transaction?</Big>
        <div style={{marginTop: 26}}>
          <Frame label="BANK DATABASE" color={BLUE} height={400} glow={bump(frame, valid, 24)}>
            <TxnRow n={1} at={db} />
            <TxnRow n={2} at={two} />
            <div style={{display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 24}}>
              <Mono size={34}>BALANCE</Mono>
              <Big size={66} color={bal < 8000 ? RED : PALE} style={{transform: `scale(${1 + 0.1 * bump(frame, two + 14, 14)})`}}>
                ₹{bal.toLocaleString('en-IN')}
              </Big>
            </div>
          </Frame>
        </div>
        <div style={{marginTop: 28, backgroundColor: CARD, borderRadius: 26, padding: '20px 30px', border: `4px solid ${frame >= eo ? RED : LINE}`, boxShadow: `0 0 ${36 * bump(frame, no, 24)}px ${RED}66`}}>
          <Mono size={32} color={DIM}>
            WHO CATCHES TAP 2?
          </Mono>
          {LAYERS.map((l, i) => {
            const a = i === 2 ? eo : stamps[i];
            const x = springAt(frame, i === 2 ? no : a + 6, 10);
            return (
              <div key={l} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, opacity: prog(frame, a - 4, 10)}}>
                <Big size={54} color={PALE}>
                  {l}
                </Big>
                <div style={{transform: `scale(${x})`}}>
                  <Big size={60} color={RED}>
                    ✗
                  </Big>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Segment>
  );
};

// ---------- 4. Request ID + UNIQUE ----------
const IdChip: React.FC<{color?: string}> = ({color = AMBER}) => <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 36, backgroundColor: color, color: INK, borderRadius: 12, padding: '4px 14px'}}>{REQ}</span>;
const RequestId: React.FC = () => {
  const frame = useCurrentFrame();
  const id = at('unique', 4);
  const retry = at('retry', 4);
  const uq = at('UNIQUE', 4);
  const ins = at('insert', 4);
  const once = at('पैसा', 4);
  const bounce = frame >= ins ? Math.sin(Math.min(Math.PI, ((frame - ins) / 16) * Math.PI)) : 0;
  const rejected = frame >= ins + 8;
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={84} color={AMBER}>
          <Stagger text="Fix it on the phone" at={at('phone', 4)} />
        </Big>
        <Pop at={id} style={{marginTop: 26}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24, backgroundColor: CARD, borderRadius: 24, padding: '18px 26px', boxShadow: `0 0 ${36 * bump(frame, id + 4, 24)}px ${AMBER}66`}}>
            <div style={{fontSize: 70}}>📱</div>
            <div>
              <Mono size={32} color={DIM}>
                REQUEST ID, MADE ON TAP
              </Mono>
              <div style={{marginTop: 8}}>
                <IdChip />
              </div>
            </div>
          </div>
        </Pop>
        <div style={{display: 'flex', gap: 20, marginTop: 24}}>
          <Pop at={id + 12} from="left" style={{flex: 1}}>
            <div style={{border: `4px solid ${BLUE}`, borderRadius: 18, padding: '12px 18px'}}>
              <Mono size={32} color={BLUE}>
                TAP 1
              </Mono>
              <div style={{marginTop: 6}}>
                <IdChip />
              </div>
            </div>
          </Pop>
          <Pop at={retry} from="right" style={{flex: 1}}>
            <div style={{border: `4px solid ${RED}`, borderRadius: 18, padding: '12px 18px'}}>
              <Mono size={32} color={RED}>
                TAP 2 · RETRY
              </Mono>
              <div style={{marginTop: 6}}>
                <IdChip />
              </div>
            </div>
          </Pop>
        </div>
        <Pop at={at('Database', 4)} style={{marginTop: 26}}>
          <Frame label="payments · UNIQUE(request_id)" color={GREEN} height={290} glow={bump(frame, uq, 24)}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: CARD, borderRadius: 16, padding: '14px 20px'}}>
              <IdChip color={GREEN} />
              <Big size={46}>₹1,100 ✓</Big>
            </div>
            <div style={{position: 'relative', marginTop: 14, height: 80}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: `4px dashed ${RED}`, borderRadius: 16, padding: '10px 20px', opacity: frame >= ins - 10 ? (rejected ? 0.55 : 1) : 0, transform: `translateX(${bounce * 120 + wiggle(frame, ins + 8, 10)}px)`}}>
                <IdChip color={RED} />
                <Big size={44} color={RED}>
                  {rejected ? '✗ duplicate key' : 'insert…'}
                </Big>
              </div>
            </div>
          </Frame>
        </Pop>
        <div style={{marginTop: 26, height: 90}}>
          <Badge at={once} color={GREEN} size={58}>
            ✓ Charged once: −₹1,100
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. Rule: end-to-end ----------
const PATH = ['📱', 'TCP', 'Txn', 'Stream', '🏦'];
const Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const dot = ((frame - a) % 60) / 60;
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 30}}>
        <RuleHead at={a} text="END-TO-END ARGUMENT" />
        <Pop at={at('end-to-end', 5)}>
          <div style={{position: 'relative', height: 140, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{position: 'absolute', left: 60, right: 60, top: 68, height: 6, backgroundColor: LINE}} />
            <div style={{position: 'absolute', left: 60 + 760 * dot - 14, top: 57, width: 28, height: 28, borderRadius: 14, backgroundColor: AMBER, boxShadow: `0 0 20px ${AMBER}`}} />
            {PATH.map((p, i) => {
              const end = i === 0 || i === PATH.length - 1;
              return (
                <div key={p} style={{zIndex: 2, width: end ? 130 : 150, height: end ? 130 : 84, borderRadius: end ? 65 : 16, border: `5px solid ${end ? GREEN : LINE}`, backgroundColor: end ? 'rgba(95,211,154,0.16)' : INK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: end ? 64 : 32, fontWeight: 600, color: end ? '#fff' : DIM}}>
                  {p}
                </div>
              );
            })}
          </div>
        </Pop>
        <RuleCard at={at('बनाओ', 5)} label="Create the ID" pick="On the phone" color={AMBER} />
        <RuleCard at={at('check', 5)} label="Check it" pick="UNIQUE in the DB" color={GREEN} from="right" pickSize={72} />
        <Big size={62}>
          <Stagger text="Only the two ends know it's the same payment." at={at('पहुँचता', 5)} gap={2} color={(w) => (w === 'two' || w === 'ends' ? GREEN : undefined)} />
        </Big>
      </div>
    </Segment>
  );
};

export const ReelCh13Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 13" glow={[RED, BLUE, RED, AMBER, GREEN, AMBER]}>
    <Hook />
    <Tcp />
    <Txn />
    <RequestId />
    <Rule />
    <R.Cta />
  </R.Shell>
);
