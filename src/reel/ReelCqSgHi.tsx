import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD} from '../common';
import data from '../reel-cq-sg-hi.json';
import {bump, createReel, prog, springAt} from './kit';
import {Bubble, OUT, Pill, SW, Sparkles, Title, squash} from './cartoon/Toon';
import {Flow, ServerBot, Stars} from './cartoon/Props';
import {Corridor, FlatDoor, Packet, Pawar, Scooter, Shady, Society, Sunny, Uncle} from './cartoon/net/SgArt';

/** Curiosity reel · AWS Networking #3 · Security Group vs NACL. Cartoon style; cast: Sunny, Kulkarni uncle, Pawar. */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_SG_FRAMES = R.FRAMES;

const YELLOW = '#FFD84A';
const MINT = '#7CE0A3';
const SKYB = '#8FD3FF';
const CORAL = '#FF7B72';
const PINK = '#FF9AA2';
const GREEN_D = '#1E9E58';
const RED_D = '#D92B3A';

const txt = (size: number, color = OUT): React.CSSProperties => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.12});
const ease = (v: number) => v * v * (3 - 2 * v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Eased move from `from` to `to` between frames a and a+len. */
const mv = (frame: number, a: number, len: number, from: number, to: number) => lerp(from, to, ease(prog(frame, a, len)));

const Card: React.FC<{at: number; until?: number; x: number; y: number; w: number; bg?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, until, x, y, w, bg = '#fff', children, style}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', background: bg, border: `${SW}px solid ${OUT}`, borderRadius: 36, boxShadow: `0 12px 0 ${OUT}`, transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 18) * 0.5}deg)`, ...style}}>
      {children}
    </div>
  );
};

/** Pops in at `a` (keeps its layout height before that). */
const In: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, children, style}) => {
  const frame = useCurrentFrame();
  const s = frame < a ? 0 : springAt(frame, a, 10);
  return <div style={{opacity: Math.min(1, s * 1.6), transform: `translateX(${(1 - s) * -40}px) scale(${0.85 + 0.15 * s})`, transformOrigin: '0 50%', ...style}}>{children}</div>;
};

const Chip: React.FC<{bg: string; color?: string; size?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({bg, color = OUT, size = 30, children, style}) => (
  <span style={{display: 'inline-block', background: bg, color, border: `4px solid ${OUT}`, borderRadius: 14, padding: '2px 14px', ...txt(size, color), ...style}}>{children}</span>
);

/** One rule line: optional number, ALLOW/DENY chip, text. */
const RuleRow: React.FC<{at: number; n?: string; act: 'ALLOW' | 'DENY'; text: string; hi?: number; stamp?: number}> = ({at: a, n, act, text, hi = 0, stamp = -1}) => {
  const frame = useCurrentFrame();
  return (
    <In at={a} style={{marginTop: 14}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '8px 12px', borderRadius: 18, background: hi > 0 ? `rgba(255,216,74,${0.35 + 0.5 * hi})` : 'transparent', border: hi > 0 ? `4px solid ${OUT}` : '4px solid transparent', position: 'relative'}}>
        {n !== undefined ? <span style={{...txt(36), width: 76, textAlign: 'center', flexShrink: 0}}>{n}</span> : null}
        <Chip bg={act === 'ALLOW' ? MINT : CORAL} size={30} style={{flexShrink: 0, width: 120, textAlign: 'center'}}>
          {act}
        </Chip>
        <span style={{...txt(34), whiteSpace: 'nowrap'}}>{text}</span>
        {stamp >= 0 && frame >= stamp ? (
          <span style={{position: 'absolute', right: 10, top: -20, transform: `scale(${squash(frame, stamp)[0]}) rotate(-12deg)`, ...txt(30, '#fff'), background: RED_D, border: `4px solid ${OUT}`, borderRadius: 12, padding: '2px 12px'}}>BLOCKED</span>
        ) : null}
      </div>
    </In>
  );
};

/** Window onto a full 1080×1920 scene, cropped at (cx, cy) and scaled by k. */
const Inset: React.FC<{at: number; until?: number; x: number; y: number; w: number; h: number; cx: number; cy: number; k: number; label: string; labelBg: string; children: React.ReactNode}> = ({at: a, until, x, y, w, h, cx, cy, k, label, labelBg, children}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 20 + x) * 0.6}deg)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 36, overflow: 'hidden', border: `${SW}px solid ${OUT}`, boxShadow: `0 12px 0 ${OUT}`, background: '#fff'}}>
        <div style={{position: 'absolute', left: -cx * k, top: -cy * k, width: 1080, height: 1920, transform: `scale(${k})`, transformOrigin: '0 0'}}>{children}</div>
      </div>
      <div style={{position: 'absolute', left: 22, top: -26, background: labelBg, border: `5px solid ${OUT}`, borderRadius: 999, padding: '4px 22px', ...txt(34)}}>{label}</div>
    </div>
  );
};

/** Packet travelling along a polyline between frames a and a+len (fades at the end unless `stay`). */
const Trip: React.FC<{a: number; len: number; pts: [number, number][]; label: string; color?: string; bounce?: boolean}> = ({a, len, pts, label, color, bounce}) => {
  const frame = useCurrentFrame();
  if (frame < a || frame > a + len + 14) return null;
  const t = Math.min(1, (frame - a) / len);
  let x: number;
  let y: number;
  if (bounce) {
    // go to pts[1], bounce back towards pts[0]
    const go = Math.min(1, t / 0.55);
    const back = t > 0.55 ? (t - 0.55) / 0.45 : 0;
    x = lerp(pts[0][0], pts[1][0], ease(go)) + (pts[0][0] - pts[1][0]) * 0.5 * back;
    y = lerp(pts[0][1], pts[1][1], ease(go)) - Math.sin(back * Math.PI) * 90 + back * 60;
  } else {
    const segs = pts.length - 1;
    const u = ease(t) * segs;
    const i = Math.min(segs - 1, Math.floor(u));
    const f = u - i;
    x = lerp(pts[i][0], pts[i + 1][0], f);
    y = lerp(pts[i][1], pts[i + 1][1], f) - Math.sin(f * Math.PI) * 30;
  }
  const fade = frame > a + len ? 1 - (frame - a - len) / 14 : 1;
  const s = bounce ? 1 : t > 0.8 ? 1 - (t - 0.8) * 2 : 1;
  return <Packet x={x} y={y} label={label} color={color} s={s} rot={Math.sin(frame / 4) * 4} opacity={fade} />;
};

/** Big red X stamp. */
const XStamp: React.FC<{at: number; x: number; y: number; until?: number}> = ({at: a, x, y, until}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <svg width={140} height={140} viewBox="-70 -70 140 140" style={{position: 'absolute', left: x - 70, top: y - 70, transform: `scale(${sx}) rotate(${Math.sin(frame / 3) * 6}deg)`}}>
      <circle r={60} fill="#fff" stroke={OUT} strokeWidth={SW} />
      <path d="M-28,-28 L28,28 M28,-28 L-28,28" stroke={RED_D} strokeWidth={18} strokeLinecap="round" />
    </svg>
  );
};

// door geometry shared by segments 2 and 3
const DX = 100;
const DY = 860;
const LOCK: [number, number] = [DX + 377, DY + 254];
const INSIDE: [number, number] = [DX + 150, DY + 300];
const OUTSIDE: [number, number] = [1080, 1290];

// ------------------------------------------------------------------ 1. Hook
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const deliv = at('Delivery');
  const gate = at('gate');
  const flat = at('flat');
  const two = at('दो');
  const chk = at('check');
  const aws = at('AWS');
  const exam = at('exam');
  const pakka = at('पक्का');
  const sg = at('Security');
  const nacl = at('NACL');
  const cutB = flat - 4;
  const cutC = aws - 3;
  const scx = mv(frame, deliv, gate - 6 - deliv, -260, 700);
  const riding = frame < gate + 10;
  const sunnyX = mv(frame, cutB, 34, -120, 250);
  return (
    <Segment n={1}>
      {frame < cutB + 6 ? (
        <>
          <Pill at={2} until={cutB} y={300} bg={YELLOW} size={50} rot={-2}>
            Pune · a housing society 🏡
          </Pill>
          <Pill at={gate + 2} until={cutB} y={440} bg={CORAL} size={46} rot={2}>
            Check #1 · society gate 🚧
          </Pill>
          <Pawar x={170} y={1770} s={0.85} enter={12} book write={frame >= gate + 26} block={frame < gate + 26 ? springAt(frame, gate, 9) : 0} mood={frame >= gate + 30 ? 'happy' : 'stern'} talk={[[gate, gate + 22]]} />
          <Bubble at={gate + 3} until={cutB} x={40} y={1010} tail={0.3} size={40}>
            Stop! Which flat? ✋
          </Bubble>
          <Scooter x={scx} y={1760} s={0.9} ride={frame < gate - 4} />
          {riding ? <Sunny x={scx - 85} y={1784} s={0.8} ride mood="grin" /> : null}
          {!riding ? <Sunny x={500} y={1775} s={0.8} enter={gate + 10} bag mood="happy" talk={[[gate + 22, gate + 40]]} /> : null}
          <Bubble at={gate + 22} until={cutB} x={470} y={1040} tail={0.3} size={40}>
            Flat 302! 🍕
          </Bubble>
        </>
      ) : null}
      {frame >= cutB && frame < cutC + 6 ? (
        <>
          <FlatDoor x={380} y={860} num="302" name="Kulkarni" lock={frame >= cutB + 22 ? 'scan' : 'idle'} pulse={bump(frame, cutB + 22, 16)} />
          <Pill at={cutB + 4} until={two - 2} y={440} bg={CORAL} size={46} rot={-2}>
            Check #2 · flat door 🚪
          </Pill>
          <Sunny x={sunnyX} y={1790} s={0.85} bag walk={frame < cutB + 34} mood={frame >= two ? 'worried' : 'happy'} />
          <Bubble at={cutB + 24} until={cutC} x={640} y={930} tail={0.4} size={36}>
            Scanning… 🔐
          </Bubble>
          <Title
            y={300}
            size={86}
            until={cutC}
            lines={[
              {text: 'Why check', at: two},
              {text: 'TWICE? 🤔', at: chk, color: YELLOW},
            ]}
          />
        </>
      ) : null}
      {frame >= cutC ? (
        <>
          <Pill at={aws} y={282} bg={SKYB} size={52} rot={-2}>
            AWS does the same! ☁️
          </Pill>
          <Inset at={aws + 4} x={100} y={410} w={880} h={370} cx={0} cy={880} k={0.815} label="1 · Society gate" labelBg={YELLOW}>
            <Society nacl={frame >= nacl} flash={bump(frame, nacl, 20)} />
            <Pawar x={170} y={1520} s={0.85} book />
            <Sunny x={540} y={1530} s={0.8} bag />
          </Inset>
          <Inset at={aws + 10} x={100} y={850} w={880} h={370} cx={0} cy={800} k={0.815} label="2 · Flat door" labelBg={YELLOW}>
            <Corridor />
            <FlatDoor x={380} y={860} num="302" name="Kulkarni" lock={frame >= sg ? 'ok' : 'scan'} tag={frame >= sg} pulse={bump(frame, sg, 18)} />
            <Sunny x={250} y={1420} s={0.75} bag />
          </Inset>
          <Flow from={[[540, 720]]} to={[[540, 900]]} start={aws + 24} per={2} period={30} color={YELLOW} r={14} arc={0} />
          <Pill at={exam} until={sg - 4} y={1280} bg={YELLOW} size={46} rot={-3}>
            Almost always in the exam 📝
          </Pill>
          <Sparkles at={pakka} x={540} y={1320} r={160} n={9} />
          <Pill at={sg} y={1170} bg={MINT} size={56} rot={-2}>
            Security Group 🔐
          </Pill>
          <Pill at={nacl} y={730} bg={CORAL} size={56} rot={2}>
            NACL 🚧
          </Pill>
        </>
      ) : null}
    </Segment>
  );
};

// ------------------------------------------------------------------ 2. Security Group = the flat's own door
const SgDoor: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const server = at('server', 2);
  const ism = at('इसमें', 2);
  const allow = at('allow', 2);
  const port = at('port', 2);
  const sabko = at('सबको', 2);
  const ssh = at('SSH', 2);
  const office = at('office', 2);
  const jo = at('जो', 2);
  const nahi = at('नहीं', 2);
  const har = at('हर', 2);
  const p1 = sabko;
  const p2 = office;
  const p3 = jo + 4;
  const near = (p: number, len: number) => frame >= p + len * 0.5 && frame < p + len + 6;
  const lock = near(p3, 40) ? 'no' : near(p1, 40) || near(p2, 40) ? 'ok' : frame >= ism ? 'scan' : 'idle';
  const open = Math.max(bump(frame, p1 + 26, 26), bump(frame, p2 + 26, 26));
  const many = frame >= har - 4;
  return (
    <Segment n={2}>
      {!many ? (
        <>
          <FlatDoor x={DX} y={DY} num="302" name="Kulkarni" lock={lock} open={open} tag={frame >= a + 8} pulse={bump(frame, a + 8, 18) + bump(frame, p3 + 22, 16)} until={har - 4} />
          <Title
            y={290}
            size={68}
            until={ism}
            lines={[
              {text: 'Security Group', at: a + 2, color: MINT},
              {text: '= your server’s door', at: at('दरवाज़ा', 2)},
            ]}
          />
          <Pill at={server} until={har - 4} x={250} y={720} bg="#fff" size={36} rot={3}>
            Flat = server (EC2)
          </Pill>
          {frame >= ism && frame < har ? (
            <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={`M${LOCK[0] + 30},${LOCK[1] - 40} Q620,1000 640,930`} stroke={OUT} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-frame} fill="none" opacity={prog(frame, ism, 10)} />
            </svg>
          ) : null}
          <Card at={ism} until={har - 4} x={500} y={300} w={510} style={{padding: '20px 24px'}}>
            <div style={txt(40)}>🔐 Security Group</div>
            <div style={{...txt(30, '#6A6380'), marginTop: 4}}>lock on this one server</div>
            <In at={allow} style={{marginTop: 14}}>
              <Chip bg={MINT} size={32}>
                ALLOW rules only ✓
              </Chip>
            </In>
            <RuleRow at={port} act="ALLOW" text="HTTPS 443 · all" hi={near(p1, 40) ? 1 : 0} />
            <RuleRow at={ssh} act="ALLOW" text="SSH 22 · office IP" hi={near(p2, 40) ? 1 : 0} />
            <In at={nahi} style={{marginTop: 18}}>
              <div style={{...txt(32, RED_D), background: '#FFE3E6', border: `4px solid ${OUT}`, borderRadius: 16, padding: '8px 14px'}}>Not on the list = no entry ✗</div>
            </In>
          </Card>
          <Trip a={p1} len={40} pts={[OUTSIDE, LOCK, INSIDE]} label="HTTPS 443 🌐" color={YELLOW} />
          <Trip a={p2} len={40} pts={[OUTSIDE, LOCK, INSIDE]} label="SSH · office" color={SKYB} />
          <Trip a={p3} len={40} pts={[OUTSIDE, LOCK]} label="SSH · stranger" color={PINK} bounce />
          <XStamp at={p3 + 22} until={har - 4} x={LOCK[0] + 30} y={LOCK[1] - 120} />
          <Sunny x={820} y={1830} s={0.68} bag mood={frame >= p3 + 22 ? 'surprised' : 'happy'} until={har - 4} />
        </>
      ) : null}
      {many ? (
        <>
          <Title
            y={300}
            size={80}
            lines={[
              {text: 'Each server gets', at: har},
              {text: 'its own SG 🔐', at: har + 8, color: MINT},
            ]}
          />
          {[0, 1, 2].map((i) => (
            <React.Fragment key={i}>
              <FlatDoor x={40 + i * 330} y={1030} w={220} h={470} num={`EC2-${i + 1}`} lock={(Math.floor((frame - har) / 14) + i) % 3 === 0 ? 'ok' : 'scan'} tag enter={har + 6 + i * 6} pulse={bump(frame, at('अलग', 2) + i * 6, 16)} />
              <Pill at={at('अलग', 2) + i * 6} x={150 + i * 330} y={880} bg={MINT} size={34} rot={i % 2 ? 3 : -3}>
                own SG ✓
              </Pill>
            </React.Fragment>
          ))}
          <Pill at={at('लगता', 2)} y={620} bg="#fff" size={44} rot={-2}>
            Attached per server, separately
          </Pill>
        </>
      ) : null}
    </Segment>
  );
};

// ------------------------------------------------------------------ 3. Stateful
const Stateful: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const stf = at('stateful', 3);
  const yaad = at('याद', 3);
  const req = at('request', 3);
  const reply = at('जवाब', 3);
  const alag = at('अलग', 3);
  const jaise = at('जैसे', 3);
  const uncle = at('uncle', 3);
  const pizza = at('pizza', 3);
  const hand = at('उन्होंने', 3);
  const back = at('लौटते', 3);
  const lockState = (frame >= req + 18 && frame < req + 46) || (frame >= reply + 6 && frame < reply + 40) || frame >= back ? 'ok' : 'scan';
  const open = Math.max(bump(frame, req + 30, 22), springAt(frame, jaise + 6, 12));
  const sunX = frame < back ? mv(frame, jaise, 26, 1180, 640) : mv(frame, back, 66, 640, 1260);
  return (
    <Segment n={3}>
      <FlatDoor x={DX} y={DY} num="302" name="Kulkarni" lock={lockState} open={open} tag pulse={bump(frame, back, 18) + bump(frame, reply + 14, 16)} />
      <Title
        y={290}
        size={84}
        until={req - 4}
        lines={[
          {text: 'Its superpower?', at: a + 2},
          {text: 'STATEFUL 🧠', at: stf, color: YELLOW},
        ]}
      />
      <Pill at={yaad} until={req - 4} y={540} bg={MINT} size={50} rot={-2}>
        = it remembers ✓
      </Pill>
      <Card at={req - 2} x={470} y={300} w={540} style={{padding: '20px 24px'}}>
        <div style={txt(40)}>🧠 The lock’s memory</div>
        <In at={req + 4} style={{marginTop: 14}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <Chip bg={YELLOW}>IN</Chip>
            <span style={txt(32)}>request · 443 ✓</span>
          </div>
        </In>
        <In at={reply + 6} style={{marginTop: 14}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <Chip bg={MINT}>OUT</Chip>
            <span style={txt(32)}>its reply → auto ✓</span>
          </div>
        </In>
        <In at={alag} style={{marginTop: 16}}>
          <div style={{...txt(30, GREEN_D), background: '#E3FFEE', border: `4px solid ${OUT}`, borderRadius: 16, padding: '8px 14px'}}>No separate rule needed</div>
        </In>
      </Card>
      <Trip a={req} len={40} pts={[OUTSIDE, LOCK, INSIDE]} label="Request →" color={YELLOW} />
      <Trip a={reply + 4} len={40} pts={[INSIDE, LOCK, OUTSIDE]} label="↩ Reply" color={MINT} />
      <Uncle x={DX + 150} y={1540} s={0.95} enter={jaise + 10} mood={frame >= pizza ? 'happy' : 'smile'} pizza={frame >= hand} nod={frame >= back ? 1 : 0} talk={[[uncle + 10, uncle + 40]]} />
      <Bubble at={uncle + 14} x={40} y={880} tail={0.5} size={42} kind="thought">
        I ordered it! 🍕
      </Bubble>
      <Sunny x={sunX} y={1810} s={0.8} bag={frame < hand} walk={(frame >= jaise && frame < jaise + 26) || frame >= back} mood={frame >= back ? 'grin' : 'happy'} mirror={frame >= back} />
      <Pill at={back} x={700} y={800} bg={MINT} size={42} rot={3}>
        Remembers → lets him out ✓
      </Pill>
      <Sparkles at={back + 4} x={LOCK[0] + 30} y={LOCK[1]} r={110} n={8} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 4. NACL = society gate
const NaclGate: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const net = at('Network', 4);
  const subnet = at('subnet', 4);
  const ism = at('इसमें', 4);
  const allow = at('allow', 4);
  const deny = at('deny', 4);
  const rules = at('rules', 4);
  const number = at('number', 4);
  const chhote = at('छोटे', 4);
  const sless = at('stateless', 4);
  const aate = at('आते', 4);
  const jaate = at('जाते', 4);
  const kuch = at('कुछ', 4);
  const isliye = at('इसलिए', 4);
  const jawab = at('जवाब', 4);
  const eph = at('ephemeral', 4);
  const scan = frame >= chhote && frame < sless - 6 ? Math.floor((frame - chhote) / 14) % 3 : -1;
  // Sunny: walks in to the gate, walks back, gets stopped, finally leaves
  const sunX = frame < jaate ? mv(frame, aate - 20, 34, -160, 520) : frame < eph ? mv(frame, jaate, 16, 520, 420) : mv(frame, eph + 6, 40, 420, 1250);
  const walking = (frame >= aate - 20 && frame < aate + 14) || (frame >= jaate && frame < jaate + 16) || frame >= eph + 6;
  return (
    <Segment n={4}>
      <Title
        y={290}
        size={84}
        until={ism - 4}
        lines={[
          {text: 'NACL 🚧', at: a + 2, color: CORAL},
          {text: '= Network ACL', at: net},
        ]}
      />
      <Pill at={subnet} until={ism - 4} y={540} bg={MINT} size={46} rot={-2}>
        Gate of the whole subnet 🏢
      </Pill>
      <Card at={ism} until={sless - 6} x={80} y={300} w={920} bg="#FFF8E7" style={{padding: '20px 26px'}}>
        <div style={txt(40)}>🚧 Gate rules · INBOUND</div>
        <RuleRow at={allow} n="100" act="ALLOW" text="HTTPS 443 · everyone" hi={scan === 0 ? 1 : bump(frame, number, 20)} />
        <RuleRow at={deny} n="200" act="DENY" text="Port 23 · everyone" hi={scan === 1 ? 1 : bump(frame, number + 4, 20)} />
        <RuleRow at={rules} n="*" act="DENY" text="everything else" hi={scan === 2 ? 1 : bump(frame, number + 8, 20)} />
      </Card>
      <Pill at={chhote} until={sless - 6} y={700} bg={YELLOW} size={46} rot={2}>
        Lowest number checked first ⬇
      </Pill>
      <Title
        y={290}
        size={84}
        until={isliye - 4}
        lines={[
          {text: 'It’s STATELESS', at: sless, color: YELLOW},
          {text: 'remembers nothing', at: kuch},
        ]}
      />
      <Pill at={aate} until={isliye - 4} y={560} bg={MINT} size={44} rot={-2}>
        Coming in: checked ✓
      </Pill>
      <Pill at={jaate} until={isliye - 4} y={680} bg={CORAL} size={44} rot={2}>
        Going out: checked AGAIN ✋
      </Pill>
      <Card at={isliye} x={80} y={300} w={920} bg="#FFF8E7" style={{padding: '20px 26px'}}>
        <div style={txt(40)}>🚧 Gate rules · OUTBOUND</div>
        <RuleRow at={jawab} n="100" act="ALLOW" text="ports 1024–65535 (replies)" hi={bump(frame, eph, 30)} />
        <In at={eph} style={{marginTop: 16}}>
          <div style={{...txt(32, GREEN_D), background: '#E3FFEE', border: `4px solid ${OUT}`, borderRadius: 16, padding: '8px 14px'}}>Ephemeral ports = return traffic 🔁</div>
        </In>
      </Card>
      <Pawar
        x={170}
        y={1770}
        s={0.85}
        enter={a + 4}
        book
        write={frame >= aate && frame < jaate}
        block={frame >= jaate && frame < eph ? springAt(frame, jaate + 2, 9) : 0}
        mood={frame >= eph ? 'happy' : frame >= kuch ? 'puzzled' : 'stern'}
        talk={[[jaate, jaate + 20]]}
      />
      <Bubble at={kuch} until={isliye + 30} x={30} y={1010} tail={0.3} size={40}>
        Who are you? 🤨
      </Bubble>
      {frame >= aate - 20 ? <Sunny x={sunX} y={1790} s={0.8} bag walk={walking} mood={frame >= jaate + 10 && frame < eph ? 'worried' : 'happy'} /> : null}
    </Segment>
  );
};

// ------------------------------------------------------------------ 5. When to use which
const WhenWhich: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const roz = at('रोज़', 5);
  const par = at('पर', 5);
  const koi = at('कोई', 5);
  const ip = at('IP', 5);
  const baar = at('बार-बार', 5);
  const poore = at('पूरे', 5);
  const nacl = at('NACL', 5);
  const deny = at('deny', 5);
  const kyunki = at('क्योंकि', 5);
  const attacking = frame >= ip && frame < deny + 4;
  const lunge = attacking ? Math.max(0, Math.sin((frame - ip) / 4.5)) : 0;
  const shX = frame < deny + 20 ? 700 - 50 * lunge : mv(frame, deny + 20, 80, 700, 1250);
  return (
    <Segment n={5}>
      <Title y={300} size={84} until={roz - 2} lines={[{text: 'Which one, when? 🤔', at: a + 2}]} />
      <Card at={roz} until={par - 2} x={80} y={300} w={920} bg="#E3FFEE" style={{padding: '24px 28px', textAlign: 'center'}}>
        <div style={txt(44)}>Daily work 🗓️</div>
        <div style={{...txt(64, GREEN_D), marginTop: 8}}>→ Security Group 🔐</div>
      </Card>
      <Uncle x={830} y={1780} s={0.8} enter={roz + 4} until={par - 2} paper mood="happy" />
      <Bubble at={roz + 12} until={par - 2} x={640} y={1040} tail={0.6} size={38}>
        My door, my rules!
      </Bubble>
      <Pill at={baar} until={poore - 4} y={300} bg={CORAL} size={50} rot={-2}>
        Same IP attacking again & again ⚠️
      </Pill>
      <Pill at={poore} until={nacl - 4} y={300} bg="#fff" size={46} rot={2}>
        Keep him out of the WHOLE subnet
      </Pill>
      <Card at={nacl} x={80} y={300} w={920} bg="#FFF8E7" style={{padding: '20px 26px'}}>
        <div style={txt(40)}>🚧 NACL · INBOUND</div>
        <RuleRow at={deny} n="50" act="DENY" text="IP 203.0.113.9" stamp={deny + 10} hi={bump(frame, deny, 30)} />
        <RuleRow at={nacl + 6} n="100" act="ALLOW" text="HTTPS 443 · everyone" />
      </Card>
      <Pill at={kyunki} y={740} bg="#fff" size={46} rot={-2}>
        Security Group has NO deny ✗
      </Pill>
      <Pawar x={170} y={1770} s={0.85} book block={frame >= deny ? springAt(frame, deny, 9) : lunge * 0.4} mood={frame >= deny ? 'angry' : 'stern'} talk={[[deny, deny + 20]]} />
      <Shady x={shX} y={1790} s={0.8} enter={koi} lunge={lunge} sad={frame >= deny + 10} mirror={frame >= deny + 20} />
      {frame < deny + 20 ? (
        <Pill at={ip} x={700} y={1170} bg={PINK} size={36} rot={3}>
          IP 203.0.113.9 😈
        </Pill>
      ) : null}
      <XStamp at={deny + 6} until={kyunki} x={560} y={1340} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 6. Takeaway: exam table + traffic path
const Cell: React.FC<{at: number; children: React.ReactNode; color?: string; w: number}> = ({at: a, children, color = OUT, w}) => {
  const frame = useCurrentFrame();
  const s = frame < a ? 0 : springAt(frame, a, 10);
  return <div style={{width: w, textAlign: 'center', ...txt(36, color), opacity: Math.min(1, s * 1.6), transform: `scale(${0.6 + 0.4 * s})`}}>{children}</div>;
};

const MiniGate: React.FC<{hi: number}> = ({hi}) => (
  <svg width={150} height={150} viewBox="0 0 150 150" style={{transform: `scale(${1 + 0.15 * hi})`}}>
    <rect x={8} y={20} width={24} height={124} fill="#E2B98A" stroke={OUT} strokeWidth={5} />
    <rect x={118} y={20} width={24} height={124} fill="#E2B98A" stroke={OUT} strokeWidth={5} />
    {Array.from({length: 6}).map((_, i) => (
      <rect key={i} x={38 + i * 13} y={50} width={8} height={94} fill="#4A4458" stroke={OUT} strokeWidth={2} />
    ))}
    <rect x={0} y={4} width={150} height={30} rx={8} fill={CORAL} stroke={OUT} strokeWidth={5} />
  </svg>
);
const MiniDoor: React.FC<{hi: number}> = ({hi}) => (
  <svg width={150} height={150} viewBox="0 0 150 150" style={{transform: `scale(${1 + 0.15 * hi})`}}>
    <rect x={20} y={6} width={84} height={138} fill="#A8612F" stroke={OUT} strokeWidth={5} />
    <circle cx={92} cy={78} r={6} fill="#F2C14E" stroke={OUT} strokeWidth={3} />
    <rect x={112} y={56} width={30} height={50} rx={6} fill="#2B2D3F" stroke={OUT} strokeWidth={4} />
    <rect x={117} y={62} width={20} height={14} rx={3} fill="#3BE07A" />
  </svg>
);

const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const sg = at('Security', 6);
  const server = at('server', 6);
  const sf = at('stateful', 6);
  const only = at('सिर्फ़', 6);
  const nacl = at('NACL', 6);
  const subnet = at('subnet', 6);
  const sl = at('stateless', 6);
  const allow = at('और', 6) - 10;
  const numb = at('numbered', 6);
  const traffic = at('traffic', 6);
  const gate = at('gate', 6);
  const door = at('दरवाज़ा', 6);
  const W0 = 200;
  const W1 = 330;
  const rows: {label: string; sg: string; sgAt: number; n: string; nAt: number}[] = [
    {label: 'Level', sg: 'Instance', sgAt: server, n: 'Subnet', nAt: subnet},
    {label: 'Memory', sg: 'Stateful', sgAt: sf, n: 'Stateless', nAt: sl},
    {label: 'Rules', sg: 'Allow only', sgAt: only, n: 'Allow + Deny', nAt: allow},
    {label: 'Order', sg: 'All checked', sgAt: numb, n: 'Numbered, low first', nAt: numb + 6},
  ];
  // packet path along the bottom diagram
  const PX = [150, 410, 670, 920];
  const PY = 1150;
  const cyc = 75;
  const t = frame >= traffic + 10 ? ((frame - traffic - 10) % cyc) / cyc : -1;
  const pxx = t >= 0 ? lerp(PX[0], PX[3], ease(Math.min(1, t * 1.15))) : 0;
  const near = (x: number) => (t >= 0 ? Math.max(0, 1 - Math.abs(pxx - x) / 80) : 0);
  return (
    <Segment n={6}>
      <Title y={280} size={74} lines={[{text: 'Exam cheat-sheet 📝', at: a + 2, color: YELLOW}]} />
      <Card at={at('Solutions', 6)} x={50} y={400} w={980} style={{padding: '18px 10px'}}>
        <div style={{display: 'flex', alignItems: 'center', paddingBottom: 12, borderBottom: `4px solid ${OUT}`}}>
          <div style={{width: W0}} />
          <Cell at={sg} w={W1}>
            <Chip bg={MINT} size={36}>
              Security Group
            </Chip>
          </Cell>
          <Cell at={nacl} w={W1}>
            <Chip bg={CORAL} size={36}>
              NACL
            </Chip>
          </Cell>
        </div>
        {rows.map((r, i) => (
          <div key={r.label} style={{display: 'flex', alignItems: 'center', height: 92, borderBottom: i < rows.length - 1 ? '3px dashed #C9C3D3' : undefined, background: bump(frame, r.sgAt, 30) + bump(frame, r.nAt, 30) > 0 ? `rgba(255,216,74,${0.4 * Math.min(1, bump(frame, r.sgAt, 30) + bump(frame, r.nAt, 30))})` : undefined}}>
            <div style={{width: W0, paddingLeft: 14, ...txt(32, '#6A6380')}}>{r.label}</div>
            <Cell at={r.sgAt} w={W1} color={GREEN_D}>
              {r.sg}
            </Cell>
            <Cell at={r.nAt} w={W1} color={RED_D}>
              {r.n}
            </Cell>
          </div>
        ))}
      </Card>
      {frame >= a + 20 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: prog(frame, a + 20, 10) * (frame >= traffic ? 1 : 0.55)}}>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M${PX[0]},${PY} L${PX[3]},${PY}`} stroke={OUT} strokeWidth={8} strokeDasharray="20 16" strokeDashoffset={-frame * 2} />
          </svg>
          <div style={{position: 'absolute', left: PX[0] - 70, top: PY - 70, width: 140, height: 140, borderRadius: '50%', background: SKYB, border: `${SW}px solid ${OUT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70}}>🌐</div>
          <div style={{position: 'absolute', left: PX[1] - 75, top: PY - 80}}>
            <MiniGate hi={near(PX[1]) + bump(frame, gate, 20)} />
          </div>
          <div style={{position: 'absolute', left: PX[2] - 75, top: PY - 80}}>
            <MiniDoor hi={near(PX[2]) + bump(frame, door, 20)} />
          </div>
          <ServerBot x={PX[3]} y={PY + 90} w={120} mood={near(PX[3]) > 0.3 ? 'happy' : 'happy'} />
          {[
            ['Internet', PX[0]],
            ['NACL', PX[1]],
            ['SG', PX[2]],
            ['EC2', PX[3]],
          ].map(([l, x]) => (
            <div key={l as string} style={{position: 'absolute', left: (x as number) - 100, width: 200, top: PY + 104, textAlign: 'center', ...txt(32)}}>
              {l}
            </div>
          ))}
          {t >= 0 && t < 0.9 ? <Packet x={pxx} y={PY - 110} label="🍕" color={YELLOW} s={0.9} /> : null}
        </div>
      ) : null}
      <Pill at={gate} x={380} y={950} bg={CORAL} size={34} rot={-4}>
        1st · gate
      </Pill>
      <Pill at={door} x={720} y={950} bg={MINT} size={34} rot={4}>
        2nd · door
      </Pill>
      <Sunny x={300} y={1870} s={0.55} enter={a + 10} thumb={frame >= traffic} mood="grin" />
      <Pawar x={790} y={1870} s={0.55} enter={a + 16} mood="happy" book />
      <Bubble at={sg + 4} until={traffic - 4} x={110} y={1380} tail={0.4} size={34} kind="thought">
        SG = door 🔐
      </Bubble>
      <Bubble at={nacl + 4} until={traffic - 4} x={600} y={1380} tail={0.4} size={34} kind="thought">
        NACL = gate 🚧
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 7. CTA
const Outro: React.FC = () => {
  const a = segFrom(7);
  return (
    <Segment n={7}>
      <Sunny x={360} y={1800} s={0.5} enter={a + 8} wave mood="grin" />
      <Pawar x={720} y={1800} s={0.5} enter={a + 14} wave mood="happy" />
    </Segment>
  );
};

// ------------------------------------------------------------------ backdrop
const Plain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, #5B4BB0 0%, #7A5FC8 55%, #B07AD0 100%)'}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 3px, transparent 3px)', backgroundSize: '64px 64px', backgroundPosition: `${(frame * 0.4) % 64}px ${(frame * 0.3) % 64}px`}} />
    </AbsoluteFill>
  );
};

const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const cutB = at('flat') - 4;
  const cutC = at('AWS') - 3;
  const gate1 = at('gate');
  const s2 = segFrom(2);
  const s4 = segFrom(4);
  const s6 = segFrom(6);
  const s7 = segFrom(7);
  const aate = at('आते', 4);
  const jaate = at('जाते', 4);
  const eph = at('ephemeral', 4);
  const subnet4 = at('subnet', 4);
  const ism4 = at('इसमें', 4);
  const ip5 = at('IP', 5);
  const deny5 = at('deny', 5);
  const poore5 = at('पूरे', 5);
  const gateOpen = springAt(frame, aate - 4, 14) * (1 - springAt(frame, jaate - 6, 14)) + springAt(frame, eph + 2, 14);
  const sub = prog(frame, subnet4, 14) * (1 - prog(frame, ism4, 10)) + prog(frame, poore5, 14) * (1 - prog(frame, segFrom(6) - 10, 10));
  const alarm = frame >= ip5 && frame < deny5 + 12 ? 1 : 0;
  const layers: {from: number; to: number; el: React.ReactNode}[] = [
    {from: -100, to: cutB + 8, el: <Society hiWin={prog(frame, gate1 + 22, 10)} flash={bump(frame, gate1, 18)} />},
    {from: cutB, to: cutC + 8, el: <Corridor />},
    {from: cutC, to: s2 + 8, el: <Plain />},
    {from: s2, to: s4 + 8, el: <Corridor />},
    {from: s4, to: s6 + 8, el: <Society nacl gate={Math.min(1, gateOpen)} subnet={sub} alarm={alarm} flash={bump(frame, s4, 20) + bump(frame, deny5, 20)} />},
    {from: s6, to: s7 + 8, el: <Plain />},
    {
      from: s7,
      to: 1e9,
      el: (
        <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, #160F2E 0%, #24174D 55%, #3A2670 100%)'}}>
          <Stars n={30} />
        </AbsoluteFill>
      ),
    },
  ];
  return (
    <>
      {layers.map((l, i) => {
        if (frame < l.from || frame >= l.to) return null;
        const o = i === 0 ? 1 : prog(frame, l.from, 8);
        return (
          <AbsoluteFill key={i} style={{opacity: o}}>
            {l.el}
          </AbsoluteFill>
        );
      })}
    </>
  );
};

export const ReelCqSgHi: React.FC = () => (
  <R.Shell series="AWS NETWORKING · #3" glow={[]} noHook>
    <Backdrop />
    <Hook />
    <SgDoor />
    <Stateful />
    <NaclGate />
    <WhenWhich />
    <Takeaway />
    <Outro />
    <div style={{position: 'absolute', left: 58, top: 180, width: 420, height: 54, borderRadius: 27, background: 'rgba(43,34,51,0.8)'}} />
    <R.Cta n={7} ask="How strict is your society's guard?" sub="AWS Networking series · Part 3" subAt="Networking" />
  </R.Shell>
);

// ------------------------------------------------------------------ cover
const outlined = (size: number, color = '#fff'): React.CSSProperties => ({...txt(size, color), WebkitTextStroke: `${Math.round(size / 9)}px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 ${size / 11}px 0 ${OUT}`});

export const ReelCqSgCover: React.FC = () => (
  <AbsoluteFill>
    <Society nacl hiWin={1} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(43,34,51,0.5) 0%, rgba(43,34,51,0.2) 40%, transparent 55%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
      <div style={outlined(118)}>Why check twice</div>
      <div style={outlined(118, YELLOW)}>for one pizza?</div>
      <div style={{display: 'inline-block', marginTop: 26, transform: 'rotate(-3deg)', background: YELLOW, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '12px 48px', boxShadow: `0 12px 0 ${OUT}`, ...txt(72), fontStyle: 'italic'}}>Gate first, then door 🍕</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '8px 34px', ...txt(42), boxShadow: `0 8px 0 ${OUT}`}}>AWS Networking #3 · SAA-C03</div>
    </div>
    {/* door inset */}
    <div style={{position: 'absolute', left: 640, top: 1020, width: 380, height: 400, borderRadius: 36, overflow: 'hidden', border: `${SW}px solid ${OUT}`, boxShadow: `0 12px 0 ${OUT}`, transform: 'rotate(3deg)', background: '#fff'}}>
      <div style={{position: 'absolute', left: -150, top: -360, width: 1080, height: 1920, transform: 'scale(0.5)', transformOrigin: '0 0'}}>
        <Corridor />
        <FlatDoor x={380} y={860} num="302" name="Kulkarni" lock="ok" tag />
        <Uncle x={500} y={1560} s={0.8} pizza mood="happy" />
      </div>
      <div style={{position: 'absolute', left: 12, bottom: 12, background: MINT, border: `4px solid ${OUT}`, borderRadius: 999, padding: '2px 14px', ...txt(30)}}>Security Group</div>
    </div>
    <Pawar x={170} y={1790} s={0.9} book block={1} mood="stern" />
    <Sunny x={500} y={1800} s={0.95} bag mood="grin" />
  </AbsoluteFill>
);
